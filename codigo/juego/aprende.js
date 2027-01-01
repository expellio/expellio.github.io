/* ═════════════ APRENDE A JUGAR ═════════════ un duelo de verdad, corto y preparado: una luz señala cada cosa y solo se puede tocar lo que toca. Las cartas, la tienda y el rival están escritos aquí */
const LEC = {
  /* mano de cada turno tuyo y lo que juega el rival */ mano: [
    ['apuntes', 'arcano', 'fregar', 'guardia', 'infusion'],
    ['tropiezos', 'estatua', 'danza', 'guardia', 'infusion'],
    ['sello', 'fregar', 'infusion'],
  ],
  rival: [['rata', 'lazo'], ['fregar']],
  tienda: ['mapaest', 'velo', 'tropiezos', 'oleada'],
};
const apr_ = () => mem.get('apr') === '1';
/* la pestaña del Club de duelo */
function aprende_(M, volver) {
  M.className = 'menu cambia antes red_ apr_';
  M.innerHTML = `<div class="caja">${clubT_('apr')}<div class="aprl_"><p>Un duelo guiado de tres turnos. Te voy diciendo qué es cada cosa y qué tocar: tus cartas, la tienda, las mascotas, defenderte y el definitivo.</p><div class="aprp_">${apr_() ? '<span>Ya la has hecho. Puedes repetirla cuando quieras</span>' : `<span>Premio por acabarla</span><b>+100 ${ic('luz')}</b><b>+1 ${ic('roba')} sobre</b>`}</div></div><button class="btn pri gra_" data-lec>${apr_() ? 'Repetir la lección' : 'Empezar la lección'}</button><div class="fin_"><button class="btn" data-v>Volver</button><button class="btn" data-reg>Ver todas las reglas</button></div></div>`;
  M.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.club) return d.club === 'apr' ? 0 : aClub_(d.club, M, volver);
    S.carta();
    if ('v' in d) {
      M.onclick = null;
      volver();
    } else if ('reg' in d) reglas();
    else if ('lec' in d) {
      M.onclick = null;
      S.luz();
      leccion();
    }
  };
  M.querySelector('[data-lec]').focus({ preventScroll: true });
}
/* de una pestaña a otra */ const aClub_ = (k, M, volver) => {
  S.carta();
  M.onclick = null;
  k === 'ia' ? antes(M, CLUB_ ? CLUB_[0] : duelo, volver) : k === 'ami' ? conAmigo(M, volver) : aprende_(M, volver);
};
/* ── el duelo preparado ── */
function leccion() {
  if (!listoJ()) return titulo();
  const n0 = sel.nivel,
    m0 = sel.meta;
  LEC.pide = true;
  sel.nivel = 0;
  sel.meta = 1;
  try {
    duelo();
  } finally {
    sel.nivel = n0;
    sel.meta = m0;
    LEC.pide = false;
  }
  guion_().catch((e) => {
    if (e !== 'fin') throw e;
  });
}
/* deja el duelo listo para la lección (antes de empezar) */ function preparaLec_() {
  G.lec = { t: [0, 0] };
  G.meta = 1;
  for (const j of G.j) {
    j.aliados = [];
    j.llegan = [];
    j.esc = j.esq = 0;
    j.cv = 0;
    j.carga = 0;
  }
  G.j[1].nom = 'Maestro';
  G.claustro = LEC.tienda.map(nueva);
}
/* reparte lo que toca en cada turno */ async function reparteLec_(j) {
  const n = G.lec.t[j.i]++,
    L = (j.i ? LEC.rival : LEC.mano)[n] || ['fregar', 'infusion'];
  if (!j.i) {
    j.guarda && L.includes(j.guarda.id) ? (j.guarda = null) : 0;
    const b = j.prox.find((c) => c.id === L[0]);
    if (b) j.mazo = j.mazo.filter((c) => c !== b);
    j.prox = [];
    if (n === 2) {
      j.carga = CARGA;
      j.usado = false;
    }
  }
  for (const id of L) {
    j.mano.push(nueva(id));
    if (!j.i) S.carta();
    pinta();
    await Pau(j.i ? 20 : 80);
  }
}
/* el maestro: juega lo escrito y no se complica */ const MAESTRO = {
  ...IA,
  async blanco() {
    return null;
  },
  async defiende() {
    return false;
  },
  async responde() {
    return false;
  },
  traza: null,
  async turno(j) {
    while (j.mano.length && !G.ronda_fin) {
      j.usos = 3;
      await juega(j, j.mano[0]);
    }
  },
};
/* ── la guía: una luz con un globo de texto ── */
const GUIA = {
  e: null,
  deja: null,
  sale() {
    this.e?.remove();
    this.e = null;
    this.deja = null;
  },
  /* q = función que da lo que hay que mirar (o nada) · t título · x texto · hasta = cuándo se acaba; sin él, sale un botón */
  paso({ q, t, x, hasta, pon, ancho = 430, b = 'Seguir' }) {
    const id = juego;
    this.sale();
    const e = (this.e = document.createElement('div'));
    e.id = 'guia';
    e.innerHTML = `<i class="foco_g"></i><div class="glo_" role="status" style="width:${ancho}px"><h3>${t}</h3><p>${x}</p>${hasta ? '<small>Te toca a ti</small>' : `<button class="btn pri" data-g>${b}</button>`}<button class="sal_" data-sal>Salir de la lección</button></div>`;
    $('#stage').append(e);
    const F = e.querySelector('.foco_g'),
      L = e.querySelector('.glo_');
    this.deja = hasta ? q : null;
    let u = '';
    return new Promise((ok, no) => {
      const fin = () => {
        clearInterval(r);
        if (GUIA.e === e) GUIA.sale();
        ok();
      };
      const mira = () => {
        if (id !== juego) {
          clearInterval(r);
          e.remove();
          return no('fin');
        }
        if (hasta?.()) return fin();
        e.classList.toggle('calla_', !!$('#lupa') || !!$('#dibujo'));
        const o = [q?.()].flat().filter(Boolean),
          z = $('#stage').getBoundingClientRect(),
          R = o.map((a) => a.getBoundingClientRect()).filter((a) => a.width),
          m = MOV.on ? 1.3 : 1;
        let c = null;
        if (R.length) {
          const a = [
            Math.min(...R.map((r) => r.left)),
            Math.min(...R.map((r) => r.top)),
            Math.max(...R.map((r) => r.right)),
            Math.max(...R.map((r) => r.bottom)),
          ].map((v, i) => (v - (i % 2 ? z.top : z.left)) / escala);
          c = [a[0] - 10, Math.max(-10, a[1] - 10), a[2] + 10, Math.min(912, a[3] + 10)];
        }
        const k = (c || []).map(Math.round).join() + L.offsetHeight;
        if (k === u) return;
        u = k;
        if (c) {
          F.style.cssText = `left:${c[0]}px;top:${c[1]}px;width:${c[2] - c[0]}px;height:${c[3] - c[1]}px`;
        } else F.style.cssText = 'left:800px;top:450px;width:0;height:0;border:0';
        /* el globo va donde quepa: encima, debajo o al lado */ const w = ancho * m,
          h = L.offsetHeight * m,
          li = -MOV.lado + 12,
          ld = 1600 + MOV.lado - 12;
        let X = 800 - w / 2,
          Y = 300;
        if (c) {
          const cx = (c[0] + c[2]) / 2;
          X = Math.max(li, Math.min(ld - w, cx - w / 2));
          if (pon === 'lado' || (c[1] - h - 24 < 6 && c[3] + h + 24 > 894)) {
            X = cx < 800 ? Math.min(ld - w, c[2] + 26) : Math.max(li, c[0] - w - 26);
            Y = Math.max(10, Math.min(890 - h, (c[1] + c[3]) / 2 - h / 2));
          } else Y = c[1] - h - 24 >= 6 ? c[1] - h - 24 : c[3] + 24;
        }
        L.style.left = X + 'px';
        L.style.top = Y + 'px';
        L.style.scale = m;
        L.style.transformOrigin = '0 0';
      };
      const r = setInterval(mira, 90);
      mira();
      e.onclick = (a) => {
        const b = a.target.closest('button');
        if (!b) return;
        S.carta();
        if ('sal' in b.dataset) {
          GUIA.sale();
          titulo();
        } else fin();
      };
      if (!hasta) e.querySelector('[data-g]').focus({ preventScroll: true });
    });
  },
};
/* mientras hay guía, solo responde lo que está iluminado */
for (const k of ['click', 'pointerdown', 'keydown'])
  addEventListener(
    k,
    (e) => {
      if (!G?.lec || G.fin) return;
      const t = e.target;
      if (k === 'keydown') {
        if (/^[1-9]$/.test(e.key)) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
        return;
      }
      if (!t.closest || t.closest('#guia,#lupa,#dibujo,#tools,#gira,#rul,.ov:has(#rul)')) return;
      const o = GUIA.e && GUIA.deja ? [GUIA.deja()].flat().filter(Boolean) : [];
      if (o.some((a) => a === t || a.contains(t))) return;
      if (!t.closest('#stage')) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (k === 'click' && GUIA.e) {
        const g = GUIA.e.querySelector('.glo_');
        g.classList.remove('ojo_');
        g.offsetWidth;
        g.classList.add('ojo_');
      }
    },
    true,
  );
/* ── lo que se cuenta, paso a paso ── */
async function guion_() {
  const id = juego,
    esp = (f) =>
      new Promise((ok, no) => {
        const r = setInterval(() => {
          if (id !== juego) {
            clearInterval(r);
            return no('fin');
          }
          let v;
          try {
            v = f();
          } catch {}
          if (v) {
            clearInterval(r);
            ok(v);
          }
        }, 80);
      }),
    yo = G.j[0],
    el = (k) => {
      const c = yo.mano.find((c) => c.id === k);
      return c && els.get(c.u);
    },
    libre = () => finTurno && !bloqueado && !G.elige,
    P = (o) => GUIA.paso(o),
    usa = (k, t, x) => P({ q: () => el(k), t, x, hasta: () => !yo.mano.some((c) => c.id === k) }),
    toca_ = MOV.on ? 'Tócala y dale a «Usar carta»' : 'Haz clic en ella';
  const turno = (n) => esp(() => G.turno === 0 && G.lec.t[0] === n && libre() && yo.mano.length >= Math.min(5, LEC.mano[n - 1].length));
  /* turno 1 */ await turno(1);
  await P({ t: '¡Bienvenido al Club de duelo!', x: 'Vas a echar un duelo de práctica con el Maestro. Yo te digo qué es cada cosa.', b: '¡Vamos!' });
  await P({
    q: () => $('#w0'),
    t: 'Este eres tú',
    x: 'La barra es tu <b>vida</b>: tienes 10. Con cada golpe retrocedes, y si llegas a cero te caes de la montaña.',
  });
  await P({ q: () => $('#w1'), t: 'Y este es tu rival', x: 'Para ganar tienes que tirarlo a él antes.' });
  await P({
    q: () => yo.mano.map((c) => els.get(c.u)),
    t: 'Tus cartas',
    x: 'Cada turno te tocan 5, pero <b>solo puedes usar 3</b>. Elige bien cuáles.',
    ancho: 520,
  });
  await usa('apuntes', 'La Sabiduría primero', `Hace que tu próximo hechizo quite <b>2 más</b>. ${toca_}.`);
  await esp(libre);
  await usa('arcano', 'Ahora, un hechizo', `Vexaris quita 1, pero con el libro quitará <b>más</b>: mira el número de la carta. ${toca_}.`);
  await esp(libre);
  await usa('fregar', 'Trabaja un poco', `Las cartas de Trabajo te dan <b>monedas</b> para la tienda. ${toca_}.`);
  await esp(() => G.guarda && libre());
  await P({
    q: () => el('guardia'),
    t: 'Guárdate una carta',
    x: `Ya has usado 3. De las que sobran, te puedes guardar una. Guárdate el <b>Escudo Espejo</b>: si te atacan, podrás usarlo.`,
    hasta: () => !G.guarda,
  });
  await esp(() => G.tienda && libre());
  const bu = () => {
    const c = G.claustro.find((c) => c?.id === 'tropiezos');
    return c && els.get(c.u);
  };
  await P({
    q: () => G.claustro.map((c) => c && els.get(c.u)),
    t: 'La tienda',
    x: `Al acabar, compras cartas con tus monedas. <b>Lo que compres te saldrá en tu próximo turno.</b>`,
  });
  await P({
    q: () => [bu(), [...document.querySelectorAll('#tienda .pre button')][G.claustro.findIndex((c) => c?.id === 'tropiezos')]],
    t: 'Compra una maldición',
    x: 'Compra <b>Tropiezo</b>. Te costará 2 monedas.',
    hasta: () => yo.prox.some((c) => c.id === 'tropiezos'),
  });
  await esp(libre);
  await P({ q: () => $('#endb'), t: 'Termina el turno', x: 'Las monedas que no gastes se guardan para después.', hasta: () => G.turno === 1 });
  /* turno del rival */ GUIA.sale();
  await esp(() => $('.defp'));
  await P({
    q: () => $('.defp .btn.pri'),
    t: '¡Te atacan!',
    x: 'Por eso te guardaste el escudo. Úsalo para parar el golpe.',
    hasta: () => !$('.defp'),
    pon: 'lado',
  });
  /* turno 2 */ await turno(2);
  await P({
    q: () => $('#a1'),
    t: 'Su mascota',
    x: 'El Maestro ha llamado a una Rata. Las mascotas se quedan y ayudan <b>cada turno</b>. El número verde es su vida.',
  });
  await usa('tropiezos', 'Tu compra ya está aquí', `Las maldiciones fastidian al rival en <b>su próximo turno</b>. Esta le quitará 2. ${toca_}.`);
  await esp(libre);
  await usa('estatua', 'Llama a tu mascota', `El Gólem se quedará contigo y te dará 1 de escudo cada turno. ${toca_}.`);
  await esp(libre);
  await P({ q: () => $('#a0'), t: 'Ya está contigo', x: 'Aquí ves tus mascotas. Caben tres a la vez.' });
  await usa('danza', 'Otro hechizo', `Ahora lanza <b>Spinae</b>. ${toca_}.`);
  await esp(() => G.elige);
  await P({
    q: () => $('#diana'),
    t: 'Elige a quién atacas',
    x: 'Como el rival tiene una mascota, puedes atacarla a ella o a él. Toca al <b>mago</b>.',
    hasta: () => !G.elige,
  });
  await esp(() => libre() || G.guarda);
  if (!G.guarda && yo.usos > 0)
    await P({
      q: () => (G.elige ? [$('#diana'), ...document.querySelectorAll('#a1 .med')] : yo.mano.map((c) => els.get(c.u))),
      t: '¡Una carta más!',
      x: `Spinae te hace robar otra carta y te deja usar una más. Usa la que quieras.`,
      hasta: () => G.guarda || G.tienda || G.turno === 1,
      ancho: 520,
    });
  await esp(() => G.turno === 1 || ((G.guarda || G.tienda) && libre()));
  if (G.guarda) await P({ q: () => yo.mano.map((c) => els.get(c.u)), t: 'Guárdate la que quieras', x: 'Ahora eliges tú.', hasta: () => !G.guarda });
  await esp(() => G.turno === 1 || (G.tienda && libre()));
  if (G.turno === 0)
    await P({
      q: () => [
        $('#endb'),
        ...[...els].filter(([, e]) => e.classList.contains('venta')).map((x) => x[1]),
        ...document.querySelectorAll('#tienda .pre button'),
      ],
      t: 'Tu turno de compras',
      x: 'Compra algo si te llega, o termina el turno.',
      hasta: () => G.turno === 1,
      ancho: 520,
    });
  /* turno 3 */ GUIA.sale();
  await turno(3);
  await P({
    q: () => $('#w0 .defi'),
    t: 'Tu definitivo está listo',
    x: 'Esta barra se llena con cada golpe, dado o recibido. Cuando está llena, puedes lanzar tu <b>hechizo más fuerte</b>. Una vez por duelo.',
  });
  await P({
    q: () => $('#defi'),
    t: '¡Lánzalo!',
    x: 'Después verás una figura que brilla: <b>repásala sin soltar</b>. Cuanto mejor la dibujes, mejor sale.',
    hasta: () => yo.usado,
  });
  GUIA.sale();
  await esp(() => libre() || G.fin);
  while (!G.fin) {
    /* por si queda en pie: un hechizo más */ await usa('sello', 'Remátalo', `Le queda muy poco. ${toca_}.`);
    await esp(() => G.elige || libre() || G.fin);
    if (G.elige) {
      await P({ q: () => $('#diana'), t: 'Al mago', x: 'Toca al mago.', hasta: () => !G.elige });
      await esp(() => libre() || G.fin);
    }
    if (!G.fin && !yo.mano.some((c) => c.id === 'sello')) {
      yo.mano.push(nueva('sello'));
      yo.usos = 3;
      G.j[1].perd = 0;
      pinta();
    }
  }
}
/* se acaba la lección */
async function finLec_() {
  GUIA.sale();
  const pri = !apr_();
  mem.set('apr', '1');
  if (pri) {
    BOL.m += 100;
    guardaBol();
    COL.sob++;
    guardaCol();
  }
  MUSICA.pon('victoria', () => MUSICA.pon('inicio'));
  await Pau(700);
  const o = capaOv(
    `<div class="falta_ avi_ lecf_"><h2>¡Ya sabes jugar!</h2>${pri ? `<div class="pretu_"><b>+100</b>${ic('luz')}</div><p>Y te llevas 1 sobre.</p>` : ''}<ul><li>${ic('varita')}<span>Tu varita se carga con cada hechizo y lanza su poder sola</span></li><li>${ic('frasco')}<span>Las pociones se compran en el Mercado: una por ronda</span></li><li>${ic('guardia')}<span>Las mascotas con Guardia protegen a las demás</span></li></ul><p>En el botón <b>?</b> tienes todas las reglas.</p><div class="fin"><button class="btn" data-ini>Inicio</button><button class="btn pri" data-du>¡A un duelo de verdad!</button></div></div>`,
  );
  S.perfecto?.();
  SONT.compra();
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    S.turno();
    'du' in b.dataset ? duelo() : titulo();
  };
  o.querySelector('[data-du]').focus({ preventScroll: true });
}
