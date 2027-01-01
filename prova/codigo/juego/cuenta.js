/* ═════════════ CUENTA Y PERFIL ═════════════
   Todo lo que un jugador consigue sale por CUENTA.progreso() en un solo paquete y vuelve a entrar por CUENTA.aplica().
   Hoy el invitado se guarda en este navegador; cuando haya sesión, ese mismo paquete irá a la base de datos. */
const EST0 = () => ({ duelos: 0, victorias: 0, racha: 0, mejor: 0, amigo: 0, usos: {} }),
  EST = (() => {
    let e = {};
    try {
      e = JSON.parse(mem.get('est') || '{}');
    } catch {}
    if (e.usos && mem.get('nom') !== '2') e.usos = renombra(e.usos);
    mem.set('nom', '2');
    return { ...EST0(), ...e };
  })();
const CUENTA = {
  tipo: null,
  estado: '',
  get dentro() {
    return !!this.tipo;
  },
  progreso() {
    return {
      v: 1,
      nom: 2,
      col: COL.v,
      magos: sel.p,
      mazos: COL.maz,
      mz: COL.mz,
      ac: COL.ac,
      cartas: COL.c,
      sobres: COL.sob,
      estadisticas: EST,
      bolsa: BOL,
      orden: ORD,
      misiones: MIS,
      tuto: TUTO,
      exp: EXPE,
      notas: +mem.get('notas') || 0,
    };
  },
  aplica(p) {
    if (p?.v !== 1) return false;
    const c = JSON.parse(JSON.stringify(p));
    (c.magos || []).slice(0, 2).forEach((m, i) => mem.set('mago2.' + i, JSON.stringify(m)));
    Object.assign(BOL, saneaBol(c.bolsa));
    ORD = saneaOrd(c.orden);
    MIS = saneaMis(c.misiones);
    TUTO = Math.max(0, Math.min(2, c.tuto | 0));
    EXPE = Math.max(0, c.exp | 0);
    mem.set('notas', String(c.notas | 0));
    sel.p = [perfil(0), perfil(1)];
    Object.assign(COL, saneaCol({ v: c.col, nom: c.nom, maz: c.mazos, mz: c.mz, ac: c.ac, c: c.cartas || {}, sob: c.sobres ?? 3 }));
    Object.assign(EST, EST0(), c.estadisticas);
    if (c.nom !== 2) EST.usos = renombra(EST.usos);
    this.guarda();
    return true;
  },
  guarda() {
    mem.set('est', JSON.stringify(EST));
    guardaCol();
    guardaBol();
    mem.set('orden', JSON.stringify(ORD));
    MISION.guarda();
    mem.set('tuto', String(TUTO));
    mem.set('exp', String(EXPE));
    sel.p.forEach((p, i) => mem.set('mago2.' + i, JSON.stringify(p)));
  },
  usa(id) {
    MISION.suma(D[id].k);
    EST.usos[id] = (EST.usos[id] || 0) + 1;
  },
  acaba(gana, amigo) {
    if (amigo) EST.amigo++;
    else {
      EST.duelos++;
      if (gana) {
        EST.victorias++;
        EST.racha++;
        EST.mejor = Math.max(EST.mejor, EST.racha);
      } else EST.racha = 0;
    }
    this.guarda();
  },
  invitado() {
    if (mem.get('dueno') && !mem.get('pend')) this.suelta();
    this.tipo = 'invitado';
  },
  /* quita de este navegador lo de la cuenta y devuelve lo que tenía el invitado */
  suelta() {
    this.tipo = null;
    let inv = null;
    try {
      inv = JSON.parse(mem.get('invitado') || 'null');
    } catch {}
    mem.set('dueno', '');
    if (inv) this.aplica(inv);
  },
  /* entra con la sesión abierta. Cuenta nueva: se lleva lo que tenías de invitado. Cuenta con progreso: se carga el suyo y lo del invitado se guarda aparte */
  async abre(solo) {
    const suyo = await NUBE.lee();
    if (solo && this.dentro) return;
    let marca = mem.get('dueno');
    if (marca && marca !== NUBE.ses.id) {
      const n = sel.p[0].nom;
      this.suelta();
      sel.p[0].nom = n;
      marca = '';
    }
    if (!marca) mem.set('invitado', JSON.stringify(this.progreso()));
    this.tipo = 'cuenta';
    mem.set('dueno', NUBE.ses.id);
    if (suyo && !(marca === NUBE.ses.id && mem.get('pend'))) this.aplica(suyo);
    clearTimeout(this.t);
    await this.sube();
    AMI.carga();
  },
  /* guarda en la nube un momento después del último cambio; si no hay internet lo deja pendiente */
  anota() {
    if (this.tipo !== 'cuenta') return;
    mem.set('pend', '1');
    this.estado = 'Guardando…';
    clearTimeout(this.t);
    this.t = setTimeout(() => this.sube().catch(() => {}), 1500);
  },
  async sube() {
    if (this.tipo !== 'cuenta') return;
    const foto = JSON.stringify(this.progreso());
    try {
      await NUBE.guarda((sel.p[0].nom || 'Mago').slice(0, 12), JSON.parse(foto));
      if (foto === JSON.stringify(this.progreso())) {
        mem.set('pend', '');
        this.estado = 'Guardado en tu cuenta';
      }
    } catch (e) {
      this.estado = 'Sin conexión: se guardará cuando vuelva';
      clearTimeout(this.t);
      if (NUBE.ses) this.t = setTimeout(() => this.sube().catch(() => {}), 20000);
      else this.estado = 'Tienes que volver a entrar para guardar';
      throw e;
    } finally {
      const x = $('#perfil .est_');
      if (x) x.textContent = this.estado;
    }
  },
  async sale() {
    AMI.calla();
    if (this.tipo === 'cuenta') {
      clearTimeout(this.t);
      if (mem.get('pend')) await this.sube();
      this.suelta();
      await NUBE.sale();
    }
    this.tipo = null;
  },
};
mem.oye = () => CUENTA.anota();
addEventListener('online', () => {
  if (mem.get('pend')) CUENTA.sube().catch(() => {});
});
/* formulario de entrar o crear cuenta, en el sitio del menú */
function acceso(M, nueva_, listo, volver) {
  M.className = 'menu cambia acceso';
  M.innerHTML = `<form novalidate><h3>${nueva_ ? 'Crea tu cuenta' : 'Entra en tu cuenta'}</h3>${nueva_ ? '<input name="nombre" maxlength="12" autocomplete="nickname" placeholder="Nombre de mago" aria-label="Nombre de mago">' : ''}<input name="correo" type="email" autocomplete="email" placeholder="Correo" aria-label="Correo"><input name="clave" type="password" autocomplete="${nueva_ ? 'new' : 'current'}-password" placeholder="${nueva_ ? 'Contraseña (8 letras o más)' : 'Contraseña'}" aria-label="Contraseña"><p role="alert"></p><div><button type="button" class="btn" data-v>Volver</button><button class="btn pri">${nueva_ ? 'Crear cuenta' : 'Entrar'}</button></div></form>`;
  const f = M.querySelector('form'),
    av = f.querySelector('p'),
    b = f.querySelector('.pri');
  f.querySelector('[data-v]').onclick = volver;
  f.querySelector('input').focus({ preventScroll: true });
  f.onkeydown = (e) => e.stopPropagation();
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (b.disabled) return;
    const v = (k) => (f.elements[k]?.value || '').trim(),
      c = v('correo'),
      k = f.elements.clave.value,
      n = v('nombre'),
      di = (t) => {
        av.textContent = t;
        S.mal();
      };
    if (nueva_ && !n) return di('Pon un nombre para tu mago');
    if (!/^\S+@\S+\.\S+$/.test(c)) return di('Escribe un correo válido');
    if (nueva_ ? k.length < 8 : !k) return di(nueva_ ? 'La contraseña necesita 8 letras o más' : 'Escribe tu contraseña');
    b.disabled = true;
    av.textContent = '';
    b.textContent = 'Un momento…';
    const nom = sel.p[0].nom;
    try {
      if (nueva_) {
        if (!(await NUBE.registra(c, k))) {
          f.innerHTML = `<h3>Mira tu correo</h3><p class="ok">Te hemos enviado un enlace a ${limpio(c)}. Confírmalo y después entra con Login.</p><div><button type="button" class="btn">Volver</button></div>`;
          f.querySelector('button').onclick = volver;
          return;
        }
        sel.p[0].nom = n;
      } else await NUBE.entra(c, k);
      await CUENTA.abre();
      S.luz();
      listo();
    } catch (x) {
      if (CUENTA.tipo !== 'cuenta') sel.p[0].nom = nom;
      else return listo();
      b.disabled = false;
      b.textContent = nueva_ ? 'Crear cuenta' : 'Entrar';
      di(x.txt || 'Algo ha fallado. Vuelve a probar');
    }
  };
}
/* códigos de regalo: uno por jugador. Se guarda cuáles has usado, también en tu cuenta */
const REGALOS = { welcome: 500 };
function regalo_() {
  const o = capaOv(
      `<div class="falta_ avi_ reg_"><h2>Código de regalo</h2><p>Escribe tu código y quédate el premio.</p><input maxlength="24" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="código" aria-label="Código de regalo"><small role="status"></small><div class="fin"><button class="btn" data-n>Cerrar</button><button class="btn pri" data-s>Canjear</button></div></div>`,
    ),
    I = o.querySelector('input'),
    av = o.querySelector('small'),
    ya = () => {
      const k = I.value.trim().toLowerCase(),
        n = Object.hasOwn(REGALOS, k) ? REGALOS[k] : 0,
        no = (t) => {
          av.textContent = t;
          av.className = 'no';
          S.mal();
          I.classList.remove('no_');
          I.offsetWidth;
          I.classList.add('no_');
        };
      if (!k) return I.focus();
      if (!n) return no('Ese código no existe. Mira que esté bien escrito');
      if (BOL.g.includes(k)) return no('Ese código ya lo has usado');
      BOL.g.push(k);
      BOL.m += n;
      guardaBol();
      SONT.compra();
      S.perfecto?.();
      fx.burst(800, 430, ['#ffd9f4', '#c98bff', '#8fe2ff'], 120, 640);
      o.querySelector('.reg_').innerHTML =
        `<h2>¡Regalo!</h2><div class="pretu_"><b>+${n}</b>${ic('luz')}</div><p>Ahora tienes ${BOL.m} monedas.</p><button class="btn pri" data-n>¡Genial!</button>`;
      o.querySelector('button').focus({ preventScroll: true });
    };
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if ('n' in b.dataset) {
      S.carta();
      o.remove();
    } else ya();
  };
  I.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') ya();
    if (e.key === 'Escape') o.remove();
  };
  I.oninput = () => {
    av.textContent = '';
  };
  if (!MOV.tac) I.focus({ preventScroll: true });
}
/* quién eres y cómo salir: arriba a la derecha, solo en el menú */
function placa_(s) {
  s.querySelector('.placa_')?.remove();
  if (!CUENTA.dentro) return;
  const c = CUENTA.tipo === 'cuenta',
    e = document.createElement('div');
  e.className = 'placa_';
  e.innerHTML = `<i class="${c ? 'si_' : ''}"></i><b>${c ? limpio(sel.p[0].nom) : 'Invitado'}</b><button>${c ? 'Cerrar sesión' : NUBE.lista ? 'Entrar con cuenta' : 'Salir'}</button>`;
  s.append(e);
  const b = e.querySelector('button'),
    t = b.textContent;
  b.onclick = () => {
    if (!s.classList.contains('listo') || s.classList.contains('vuela')) return;
    S.carta();
    b.disabled = true;
    b.textContent = c ? 'Guardando…' : t;
    CUENTA.sale()
      .then(() => titulo())
      .catch(() => {
        b.disabled = false;
        b.textContent = 'Sin conexión: prueba otra vez';
        S.mal();
        setTimeout(() => {
          if (b.isConnected) b.textContent = t;
        }, 3500);
      });
  };
}
/* las secciones del perfil */
const PEST_ = (k) =>
    `<div class="pest_" role="tablist">${[
      ['perfil', 'persona', 'Tarjeta de perfil'],
      ['cole', 'cartas', 'Cartas y mazo'],
      ['amigos', 'amigos', 'Amigos'],
    ]
      .map(
        ([i, c, t]) =>
          `<button role="tab" data-pst="${i}" aria-selected="${i === k}" ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${IMENU[i === 'amigos' ? 'duelo2' : c]}</svg>${t}${i === 'amigos' ? (AMI.pide ? `<small class="sob_">${AMI.pide}</small>` : '') : i === 'cole' && !LIBRE && COL.sob ? `<small class="sob_">${COL.sob} ${COL.sob > 1 ? 'sobres' : 'sobre'}</small>` : ''}</button>`,
      )
      .join('')}</div>`,
  vaPest = (k, yo) => {
    if (k === yo) return;
    S.carta();
    k === 'cole' ? coleccion() : k === 'amigos' ? verAmigos() : verPerfil();
  };
function verPerfil() {
  limpia();
  MUSICA.pon('crear');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'perfil';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[0],
    M = S3.magos[0];
  S3.pon(1, { x: 2600, ver: false });
  M.dis = 1;
  M.viste(p.mago);
  S3.pon(0, { x: 360, y: 806, s: 1.6 });
  S3.salta(0);
  suelo(TINTAS[p.mago.tinta].c);
  /* quieto en su pose, respirando */ const n = COLECC.filter(tengo).length,
    pc = EST.duelos ? Math.round((EST.victorias / EST.duelos) * 100) + ' %' : '–',
    fav = Object.entries(EST.usos)
      .filter(([k]) => D[k] && !D[k].ini)
      .sort((a, b) => b[1] - a[1])[0];
  s.innerHTML = `<button class="btn vol_" data-v>Volver al menú</button>${PEST_('perfil')}<div class="ficha"><div class="quien_">${ORD ? `<i class="mio_" title="${NORD[ORD.c].join(' ')}">${escudo(ORD.c)}</i>` : ''}<h2>${limpio(p.nom)}</h2><span>${CUENTA.tipo === 'cuenta' ? 'Tu cuenta' : 'Invitado'}</span></div><p class="est_">${CUENTA.tipo === 'cuenta' ? CUENTA.estado || 'Guardado en tu cuenta' : 'Tu progreso se guarda solo en este navegador.'}</p>${barraN()}
    <div class="cifras">${[
      [EST.duelos, 'duelos'],
      [EST.victorias, 'victorias'],
      [pc, 'ganados'],
      [EST.mejor, 'mejor racha'],
    ]
      .map(([a, b]) => `<div><b>${a}</b><small>${b}</small></div>`)
      .join('')}</div>
    <div class="datos"><div class="dato" style="--c:${TIPO.ali.c}"><i>${retrato(p.fam)}</i><span><small>Mascota</small><b>${D[p.fam].n}</b></span></div><button class="dato" data-c style="--c:#6a5fb5">${ic('roba')}<span><small>Cartas</small><b>${n} de ${COLECC.length}</b></span></button><div class="dato" style="--c:${fav ? colorDe(fav[0]) : '#39324f'}">${fav ? `<i>${dibujo(fav[0])}</i>` : ic('varita')}<span><small>Tu carta favorita</small><b>${fav ? D[fav[0]].n : 'Aún no tienes'}</b></span></div><div class="dato" style="--c:#7d5fd0"><i class="mv"><img alt="" src="${mini('varita_' + (p.mago.varita + 1), p.mago.tinta)}"></i><span><small>${CADA(VARITAS[p.mago.varita])} ${VARITAS[p.mago.varita].t}</small><b>${VARITAS[p.mago.varita].n}</b></span></div></div>
    <div class="opts"><button class="btn pri" data-m>Cambiar mi mago</button><button class="btn" data-rg>Código de regalo</button></div></div>`;
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.pst) return vaPest(d.pst, 'perfil');
    S.carta();
    if ('v' in d) titulo();
    else if ('c' in d) coleccion();
    else if ('m' in d) {
      crea(0, verPerfil);
    } else if ('rg' in d) regalo_();
  };
  /* fin del tutorial: las monedas de premio y el aviso de que ya está todo abierto. Se queda en el Perfil: cada uno decide a dónde va */
  if (etapa() === 2)
    setTimeout(
      () => {
        if (!s.isConnected || $('.ov') || etapa() !== 2) return;
        avanza(2);
        BOL.m += P_TUTO;
        guardaBol();
        const t = p.mago.tinta,
          o = capaOv(
            `<div class="falta_ avi_"><h2>¡Tutorial completado!</h2><div class="pretu_"><b>+${P_TUTO}</b>${ic('luz')}</div><p>Ya están abiertas todas las tiendas del Mercado Mágico. Ve cuando quieras: está en el menú.</p><div class="tres_i">${['sombrero_4', 'capa_1', 'varita_3', 'escoba_3'].map((k) => `<img alt="" src="${mini(k, t)}">`).join('')}</div><button class="btn pri" data-ok>¡Genial!</button></div>`,
          ),
          b = o.querySelector('button');
        SONT.compra();
        S.perfecto?.();
        b.onclick = () => {
          S.turno();
          o.remove();
        };
        b.focus({ preventScroll: true });
      },
      quieto ? 0 : 900,
    );
}
