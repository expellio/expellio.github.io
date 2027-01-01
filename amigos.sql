-- EXPELLIO · AMIGOS · pégalo entero en Supabase > SQL Editor > New query y pulsa Run.
-- No borra ni cambia nada de lo que ya hay. Se puede pulsar más de una vez sin problema.

-- la ficha que ven tus amigos: nada de correos ni de datos privados
create table if not exists public.fichas (
  id uuid primary key references auth.users (id) on delete cascade,
  codigo text not null unique check (codigo ~ '^[A-Z2-9]{6}$'),
  nombre text not null default 'Mago' check (char_length(nombre) between 1 and 12),
  publico jsonb not null default '{}'::jsonb check (octet_length(publico::text) < 4000),
  visto timestamptz not null default now()
);
create table if not exists public.amistades (
  de uuid not null references auth.users (id) on delete cascade,
  a uuid not null references auth.users (id) on delete cascade,
  ok boolean not null default false,
  creado timestamptz not null default now(),
  primary key (de, a),
  check (de <> a)
);
create unique index if not exists amistades_pareja on public.amistades (least(de, a), greatest(de, a));
create index if not exists amistades_a on public.amistades (a);
create table if not exists public.duelos_amigos (
  sala text primary key check (char_length(sala) between 8 and 60),
  gana uuid not null references auth.users (id) on delete cascade,
  pierde uuid not null references auth.users (id) on delete cascade,
  creado timestamptz not null default now(),
  check (gana <> pierde)
);
create index if not exists duelos_gana on public.duelos_amigos (gana, pierde);
create index if not exists duelos_pierde on public.duelos_amigos (pierde, gana);

-- nadie toca las tablas directamente: solo se llega por las funciones de abajo
alter table public.fichas enable row level security;
alter table public.amistades enable row level security;
alter table public.duelos_amigos enable row level security;
revoke all on public.fichas, public.amistades, public.duelos_amigos from public, anon, authenticated;

-- guarda mi ficha y me dice mi código de amigo (se crea la primera vez)
create or replace function public.mi_ficha(p_nombre text, p_publico jsonb)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); c text; n text := left(coalesce(nullif(trim(p_nombre), ''), 'Mago'), 12);
begin
  if yo is null then raise exception 'sesion' using errcode = '28000'; end if;
  update public.fichas set nombre = n, publico = coalesce(p_publico, '{}'::jsonb), visto = now() where id = yo returning codigo into c;
  if c is not null then return c; end if;
  for i in 1..30 loop
    c := (select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + floor(random() * 31)::int, 1), '') from generate_series(1, 6));
    begin
      insert into public.fichas (id, codigo, nombre, publico) values (yo, c, n, coalesce(p_publico, '{}'::jsonb));
      return c;
    exception when unique_violation then
      select codigo into c from public.fichas where id = yo; if c is not null then return c; end if;
    end;
  end loop;
  raise exception 'codigo';
end $$;

-- amigos y peticiones. estado: 'amigo', 'recibida' o 'enviada'. La ficha entera solo se ve si ya sois amigos
create or replace function public.mis_amigos()
returns table (id uuid, codigo text, nombre text, publico jsonb, estado text, visto timestamptz, mias bigint, suyas bigint)
language sql stable security definer set search_path = '' as $$
  select f.id, f.codigo, f.nombre, case when m.ok then f.publico else '{}'::jsonb end,
    case when m.ok then 'amigo' when m.a = auth.uid() then 'recibida' else 'enviada' end,
    case when m.ok then f.visto end,
    (select count(*) from public.duelos_amigos d where d.gana = auth.uid() and d.pierde = f.id),
    (select count(*) from public.duelos_amigos d where d.pierde = auth.uid() and d.gana = f.id)
  from public.amistades m
  join public.fichas f on f.id = case when m.de = auth.uid() then m.a else m.de end
  where auth.uid() in (m.de, m.a)
  order by m.ok, f.visto desc;
$$;

-- pedir amistad con el código. Si esa persona ya te la había pedido, sois amigos al momento
create or replace function public.pide_amistad(p_codigo text)
returns text language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid(); el uuid; m public.amistades%rowtype;
begin
  if yo is null then return 'sesion'; end if;
  select id into el from public.fichas where codigo = upper(trim(p_codigo));
  if el is null then return 'no_existe'; end if;
  if el = yo then return 'tu'; end if;
  select * into m from public.amistades where least(de, a) = least(yo, el) and greatest(de, a) = greatest(yo, el);
  if found then
    if m.ok then return 'ya'; end if;
    if m.de = yo then return 'enviada'; end if;
    update public.amistades set ok = true where de = el and a = yo; return 'amigo';
  end if;
  if (select count(*) from public.amistades where yo in (de, a)) >= 100 then return 'llena'; end if;
  if (select count(*) from public.amistades where a = el and not ok) >= 100 then return 'llena'; end if;
  insert into public.amistades (de, a) values (yo, el) on conflict do nothing;
  return 'enviada';
end $$;

-- contestar a una petición que te han mandado
create or replace function public.contesta_amistad(p_id uuid, p_ok boolean)
returns void language plpgsql volatile security definer set search_path = '' as $$
begin
  if p_ok then update public.amistades set ok = true where de = p_id and a = auth.uid();
  else delete from public.amistades where de = p_id and a = auth.uid() and not ok; end if;
end $$;

-- dejar de ser amigos, o retirar una petición que mandaste tú
create or replace function public.quita_amigo(p_id uuid)
returns void language sql volatile security definer set search_path = '' as $$
  delete from public.amistades where (de = auth.uid() and a = p_id) or (a = auth.uid() and de = p_id and ok);
$$;

-- apunta un duelo entre amigos. Cada sala cuenta una sola vez, la apunte quien la apunte
create or replace function public.apunta_duelo(p_sala text, p_con uuid, p_gano boolean)
returns void language plpgsql volatile security definer set search_path = '' as $$
declare yo uuid := auth.uid();
begin
  if yo is null or p_con is null or p_con = yo then return; end if;
  if not exists (select 1 from public.amistades where ok and least(de, a) = least(yo, p_con) and greatest(de, a) = greatest(yo, p_con)) then return; end if;
  if (select count(*) from public.duelos_amigos where yo in (gana, pierde) and creado > now() - interval '1 day') >= 200 then return; end if;
  insert into public.duelos_amigos (sala, gana, pierde) values (p_sala, case when p_gano then yo else p_con end, case when p_gano then p_con else yo end) on conflict do nothing;
end $$;

revoke all on function public.mi_ficha(text, jsonb), public.mis_amigos(), public.pide_amistad(text), public.contesta_amistad(uuid, boolean), public.quita_amigo(uuid), public.apunta_duelo(text, uuid, boolean) from public, anon;
grant execute on function public.mi_ficha(text, jsonb), public.mis_amigos(), public.pide_amistad(text), public.contesta_amistad(uuid, boolean), public.quita_amigo(uuid), public.apunta_duelo(text, uuid, boolean) to authenticated;
notify pgrst, 'reload schema';
