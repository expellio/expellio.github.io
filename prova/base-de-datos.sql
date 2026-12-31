-- EXPELLIO · pégalo entero en Supabase > SQL Editor y pulsa Run
create table if not exists public.progreso (
  id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  nombre text not null default 'Mago' check (char_length(nombre) between 1 and 12),
  datos jsonb not null default '{}'::jsonb check (octet_length(datos::text) < 60000),
  creado timestamptz not null default now(),
  actualizado timestamptz not null default now()
);

-- cada jugador solo puede ver y cambiar lo suyo
alter table public.progreso enable row level security;
revoke all on public.progreso from anon, authenticated;
grant select, insert, update on public.progreso to authenticated;

drop policy if exists "ver lo mio" on public.progreso;
drop policy if exists "crear lo mio" on public.progreso;
drop policy if exists "cambiar lo mio" on public.progreso;
create policy "ver lo mio" on public.progreso for select to authenticated using ((select auth.uid()) = id);
create policy "crear lo mio" on public.progreso for insert to authenticated with check ((select auth.uid()) = id);
create policy "cambiar lo mio" on public.progreso for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create or replace function public.pon_fecha() returns trigger language plpgsql set search_path = '' as $$
begin new.actualizado = now(); return new; end $$;
drop trigger if exists progreso_fecha on public.progreso;
create trigger progreso_fecha before update on public.progreso for each row execute function public.pon_fecha();
