/* ═════════════ MISIONES ═════════════ las lleva el caballero de la tablilla. Tres diarias, tres semanales y las especiales, que se hacen una vez.
   id: [qué hay que hacer, cuántas veces, monedas, experiencia, qué cuenta] */
const MDIA = {
  jugar: {
    due2: ['Juega 2 duelos', 2, 70, 20, 'due'],
    gan1: ['Gana un duelo', 1, 80, 25, 'gan'],
    hec12: ['Lanza 12 hechizos', 12, 70, 20, 'hec'],
    due3: ['Juega 3 duelos', 3, 100, 30, 'due'],
    hec20: ['Lanza 20 hechizos', 20, 100, 30, 'hec'],
    gan2: ['Gana 2 duelos', 2, 130, 40, 'gan'],
  },
  cartas: {
    poc2: ['Usa 2 cartas de poción', 2, 50, 15, 'poc'],
    esc3: ['Usa 3 cartas de escudo', 3, 50, 15, 'esc'],
    sab3: ['Usa 3 cartas de Sabiduría', 3, 50, 15, 'sab'],
    ali2: ['Llama a 2 aliados', 2, 50, 15, 'ali'],
    tra4: ['Haz 4 trabajos', 4, 60, 15, 'tra'],
    mal1: ['Echa una maldición con una carta', 1, 50, 15, 'mal'],
    esc6: ['Usa 6 cartas de escudo', 6, 80, 25, 'esc'],
    ali4: ['Llama a 4 aliados', 4, 80, 25, 'ali'],
    mal3: ['Echa 3 maldiciones con cartas', 3, 90, 25, 'mal'],
  },
  otras: {
    com1: ['Compra algo en el Mercado', 1, 90, 20, 'com'],
    poi1: ['Bébete una poción en un duelo', 1, 100, 25, 'poi'],
    don5: ['Usa el don de tu orden 5 veces', 5, 70, 20, 'don'],
    def1: ['Lanza tu definitivo', 1, 70, 20, 'def'],
    per1: ['Dibuja un hechizo perfecto', 1, 80, 25, 'per'],
    per3: ['Dibuja 3 hechizos perfectos', 3, 130, 40, 'per'],
    def2: ['Lanza tu definitivo 2 veces', 2, 100, 30, 'def'],
  },
};
const MSEM = {
  jugar: {
    gan6: ['Gana 6 duelos', 6, 300, 90, 'gan'],
    due10: ['Juega 10 duelos', 10, 260, 80, 'due'],
    seg3: ['Gana 3 duelos seguidos', 3, 350, 100, 'seg'],
    dif2: ['Gana 2 duelos en Difícil', 2, 350, 100, 'dif'],
    gan10: ['Gana 10 duelos', 10, 450, 140, 'gan'],
    pul1: ['Gana un pulso de varitas', 1, 250, 80, 'pul'],
  },
  cartas: {
    hec60: ['Lanza 60 hechizos', 60, 240, 70, 'hec'],
    ali10: ['Llama a 10 aliados', 10, 240, 70, 'ali'],
    esc15: ['Usa 15 cartas de escudo', 15, 240, 70, 'esc'],
    don25: ['Usa el don de tu orden 25 veces', 25, 240, 70, 'don'],
    mal8: ['Echa 8 maldiciones con cartas', 8, 260, 80, 'mal'],
    sab15: ['Usa 15 cartas de Sabiduría', 15, 240, 70, 'sab'],
    tra15: ['Haz 15 trabajos', 15, 240, 70, 'tra'],
  },
  otras: {
    gas400: ['Gasta 400 monedas en el Mercado', 400, 450, 100, 'gas'],
    poi4: ['Bébete 4 pociones en duelos', 4, 320, 80, 'poi'],
    def6: ['Lanza tu definitivo 6 veces', 6, 260, 70, 'def'],
    com4: ['Compra 4 cosas en el Mercado', 4, 350, 80, 'com'],
    per8: ['Dibuja 8 hechizos perfectos', 8, 320, 90, 'per'],
    red2: ['Juega 2 duelos con amigos', 2, 300, 90, 'red'],
  },
};
const cuanto_ = (p) => Object.keys(BOL.c).filter((k) => p.test(k)).length;
const MESP = {
  gan5: ['Gana 5 duelos', 5, 200, 60, () => EST.victorias],
  esco2: ['Compra tu segunda escoba', 2, 400, 80, () => cuanto_(/^escoba_/)],
  niv3: ['Llega al nivel 3', 3, 200, 0, () => nivelJ()],
  car5: ['Compra 5 cartas', 5, 350, 60, 'car'],
  rop3: ['Compra 3 prendas', 3, 400, 60, () => cuanto_(/^(sombrero|bufanda|broche|capa|torso|gafas)_/)],
  var2: ['Compra otra varita', 2, 450, 100, () => cuanto_(/^varita_/)],
  poi5: ['Bébete 5 pociones', 5, 400, 60, 'poi'],
  fam2: ['Ten dos compañeros', 2, 350, 80, () => cuanto_(/^fam_/)],
  dif3: ['Gana 3 duelos en Difícil', 3, 350, 120, 'dif'],
  gan25: ['Gana 25 duelos', 25, 700, 150, () => EST.victorias],
  car20: ['Compra 20 cartas', 20, 1200, 150, 'car'],
  niv8: ['Llega al nivel 8', 8, 700, 0, () => nivelJ()],
  fam3: ['Ten los tres compañeros', 3, 400, 120, () => cuanto_(/^fam_/)],
  esco5: ['Consigue todas las escobas', 5, 1200, 200, () => cuanto_(/^escoba_/)],
  per10: ['Dibuja 10 hechizos perfectos', 10, 300, 100, 'per'],
  pul3: ['Gana 3 pulsos de varitas', 3, 350, 120, 'pul'],
  def20: ['Lanza tu definitivo 20 veces', 20, 450, 150, 'def'],
  mal25: ['Echa 25 maldiciones', 25, 400, 120, 'mal'],
  hec200: ['Lanza 200 hechizos', 200, 500, 150, 'hec'],
  red1: ['Juega tu primer duelo con un amigo', 1, 250, 80, 'red'],
  red10: ['Juega 10 duelos con amigos', 10, 600, 180, 'red'],
  gan100: ['Gana 100 duelos', 100, 2000, 500, () => EST.victorias],
};
const ponD = (g) => Object.assign({}, ...Object.values(g)),
  LDIA = ponD(MDIA),
  LSEM = ponD(MSEM),
  IMIS = {
    don: () => escudo(ORD?.c || 'clar'),
    def: () => ic('doble'),
    due: () => ic('varita'),
    gan: () => ic('poder'),
    seg: () => ic('poder'),
    dif: () => ic('imp'),
    com: () => ic('luz'),
    gas: () => ic('luz'),
    poi: () => ic('frasco'),
    car: () => ic('roba'),
    per: () => ic('varita'),
    pul: () => ic('doble'),
    red: () => ic('pata'),
  },
  IESP = { esco: 'esquiva', niv: 'poder', rop: 'luz', var: 'varita', fam: 'pata', gan: 'poder' };
/* el día y la semana, con la hora del jugador */ const hoy_ = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
  lunes_ = () => {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return hoy_(d);
  };
/* salen de la fecha: las mismas en todos tus aparatos */ const sorteo_ = (g, txt) => {
  let h = 2166136261;
  for (const c of txt + (ORD?.n || '')) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return Object.values(g).map((o) => {
    h = Math.imul(h ^ (h >>> 13), 1540483477) >>> 0;
    const K = Object.keys(o);
    return [K[h % K.length], 0, 0];
  });
};
const saneaMis = (o) => {
  const lim = (L, T) =>
      (Array.isArray(L) ? L : [])
        .filter((m) => Array.isArray(m) && Object.hasOwn(T, m[0]))
        .slice(0, 3)
        .map(([k, n, c]) => [k, Math.max(0, Math.min(T[k][1], n | 0)), c ? 1 : 0]),
    t = {};
  for (const k in o?.t || {}) if (Number.isFinite(o.t[k])) t[k] = Math.max(0, o.t[k]);
  return {
    d: String(o?.d || ''),
    w: String(o?.w || ''),
    D: lim(o?.D, LDIA),
    W: lim(o?.W, LSEM),
    C: (Array.isArray(o?.C) ? o.C : []).filter((k) => Object.hasOwn(MESP, k)),
    t,
  };
};
let MIS = saneaMis(
  (() => {
    try {
      return JSON.parse(mem.get('mis') || '{}');
    } catch {
      return {};
    }
  })(),
);
const MISION = {
  guarda() {
    mem.set('mis', JSON.stringify(MIS));
  },
  /* cada día y cada lunes llegan nuevas */ alDia() {
    const d = hoy_(),
      w = lunes_();
    let t = false;
    if (MIS.d !== d || MIS.D.length < 3) {
      MIS.d = d;
      MIS.D = sorteo_(MDIA, d);
      t = true;
    }
    if (MIS.w !== w || MIS.W.length < 3) {
      MIS.w = w;
      MIS.W = sorteo_(MSEM, 's' + w);
      t = true;
    }
    if (t) this.guarda();
  },
  suma(que, n = 1) {
    this.alDia();
    MIS.t[que] = (MIS.t[que] || 0) + n;
    for (const [L, T] of [
      [MIS.D, LDIA],
      [MIS.W, LSEM],
    ])
      for (const m of L) if (T[m[0]][4] === que) m[1] = Math.min(T[m[0]][1], m[1] + n);
    this.guarda();
  },
  fin(gana, nivel) {
    this.suma('due');
    if (gana) {
      this.suma('gan');
      this.suma('seg');
      if (nivel === 2) this.suma('dif');
    } else {
      for (const [L, T] of [
        [MIS.D, LDIA],
        [MIS.W, LSEM],
      ])
        for (const m of L) if (T[m[0]][4] === 'seg' && m[1] < T[m[0]][1]) m[1] = 0;
      this.guarda();
    }
  },
  /* todo junto y masticado para enseñarlo */ lista(p) {
    this.alDia();
    if (p === 'E')
      return Object.entries(MESP)
        .map(([k, [t, n, mo, xp, q]]) => ({
          k,
          t,
          n,
          mo,
          xp,
          que: typeof q === 'string' ? q : k.replace(/\d+$/, ''),
          v: Math.min(n, typeof q === 'string' ? MIS.t[q] || 0 : q()),
          cob: MIS.C.includes(k),
        }))
        .sort((a, b) => a.cob - b.cob || (b.v >= b.n) - (a.v >= a.n));
    const T = p === 'D' ? LDIA : LSEM;
    return MIS[p].map(([k, v, c]) => {
      const [t, n, mo, xp, que] = T[k];
      return { k, t, n, mo, xp, que, v, cob: !!c };
    });
  },
  premios(p) {
    return (p ? [p] : ['D', 'W', 'E']).reduce((s, x) => s + this.lista(x).filter((m) => m.v >= m.n && !m.cob).length, 0);
  },
  cobra(p, k) {
    const m = this.lista(p).find((x) => x.k === k);
    if (!m || m.cob || m.v < m.n) return null;
    if (p === 'E') MIS.C.push(k);
    else MIS[p].find((x) => x[0] === k)[2] = 1;
    BOL.m += m.mo;
    guardaBol();
    this.guarda();
    m.sube = ganaXP(m.xp);
    return m;
  },
  /* todo lo que haya, de las tres pestañas (al subir de nivel puede salir alguna más) */ cobraTodo() {
    const r = { n: 0, mo: 0, sube: 0 };
    for (let v = 0; v < 5 && this.premios(); v++)
      for (const p of ['D', 'W', 'E'])
        for (const x of this.lista(p).filter((m) => m.v >= m.n && !m.cob)) {
          const m = this.cobra(p, x.k);
          if (m) {
            r.n++;
            r.mo += m.mo;
            r.sube = m.sube || r.sube;
          }
        }
    return r;
  },
};
let pesM_ = 'D';
function misiones(alCerrar) {
  MISION.alDia();
  const o = capaOv(
    `<div class="mis_" role="dialog" aria-label="Misiones"><div class="cabm_"></div><div class="pest_ pmi_" role="tablist"></div><div class="lis_"></div><div class="piem_"><small></small><button class="btn pri" data-todo></button><button class="btn" data-x>Cerrar</button></div></div>`,
  );
  o.classList.add('movis_');
  const q = (x) => o.querySelector(x),
    NP = { D: 'Diarias', W: 'Semanales', E: 'Especiales' };
  const fila = (m, i) => {
    const ya = m.v >= m.n && !m.cob;
    return `<div class="msi_ ${ya ? 'ya' : ''} ${m.cob ? 'cob_' : ''}" data-f="${m.k}" style="--i:${Math.min(i, 6)}"><i>${IMIS[m.que]?.() || ic(IESP[m.que] || TIPO[m.que]?.i || 'luz')}</i><div><b>${m.t}</b><span class="bar_m"><u style="width:${(m.v / m.n) * 100}%"></u></span><small>${m.v} de ${m.n}</small></div><p>${m.cob ? 'Hecha' : `+${m.mo}${ic('luz')}${m.xp ? `<em>+${m.xp} XP</em>` : ''}`}</p>${ya ? `<button class="btn pri" data-co="${m.k}">Recoger</button>` : ''}</div>`;
  };
  const pinta = () => {
    q('.cabm_').innerHTML = `<h2>Misiones</h2>${barraN()}<div class="bol_">${mon_(BOL.m)}</div>`;
    q('.pmi_').innerHTML = Object.entries(NP)
      .map(([k, t]) => {
        const n = MISION.premios(k);
        return `<button role="tab" aria-selected="${k === pesM_}" data-p="${k}">${t}${n ? `<small class="sob_">${n}</small>` : ''}</button>`;
      })
      .join('');
    const y = q('.lis_').scrollTop;
    q('.lis_').innerHTML = MISION.lista(pesM_).map(fila).join('');
    q('.lis_').scrollTop = y;
    const f = new Date();
    f.setHours(24, 0, 0, 0);
    const h = Math.ceil((f - Date.now()) / 36e5);
    q('.piem_ small').textContent =
      pesM_ === 'D'
        ? `Mañana habrá nuevas (en ${h} ${h === 1 ? 'hora' : 'horas'})`
        : pesM_ === 'W'
          ? 'El lunes habrá nuevas'
          : 'Se hacen una vez y dan más';
    const t = MISION.premios(),
      T = q('[data-todo]');
    T.classList.toggle('hid', t < 2);
    T.textContent = `Recoger las ${t} recompensas`;
  };
  const cierra = () => {
      S.carta();
      removeEventListener('keydown', tecla, true);
      o.remove();
      alCerrar?.();
    },
    tecla = (e) => {
      if (!o.isConnected) return removeEventListener('keydown', tecla, true);
      if (e.key === 'Escape' && !o.nextElementSibling?.classList.contains('ov')) {
        e.stopPropagation();
        cierra();
      }
    };
  addEventListener('keydown', tecla, true);
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) {
      if (e.target === o) cierra();
      return;
    }
    const d = b.dataset;
    if ('x' in d) return cierra();
    if (d.p) {
      pesM_ = d.p;
      S.carta();
      pinta();
      q('.lis_').scrollTop = 0;
      q(`[data-p=${pesM_}]`).focus({ preventScroll: true });
      return;
    }
    if ('todo' in d) {
      const de = BOL.m,
        r = MISION.cobraTodo();
      if (!r.n) return;
      b.disabled = true;
      S.luz();
      S.perfecto?.();
      campanas([784, 988, 1175, 1319, 1568, 1976], 0.06, { d: 1, v: 0.05 });
      const z = $('#stage').getBoundingClientRect(),
        c = q('.cabm_ .bol_').getBoundingClientRect();
      fx.burst((c.left + c.width / 2 - z.left) / escala, (c.top + c.height / 2 - z.top) / escala, ['#ffd9f4', '#c98bff', '#8fe2ff'], 110, 560);
      o.querySelectorAll('.msi_.ya').forEach((f) => f.classList.add('fuera_'));
      setTimeout(
        () => {
          if (!o.isConnected) return;
          b.disabled = false;
          pinta();
          const e = q('.cabm_ .bol_ b'),
            t0 = performance.now(),
            paso = () => {
              if (!e.isConnected) return;
              const u = Math.min(1, (performance.now() - t0) / 700);
              e.textContent = Math.round(de + (BOL.m - de) * (1 - (1 - u) ** 3));
              if (u < 1) setTimeout(paso, 30);
            };
          if (!quieto) paso();
          q('[data-x]').focus({ preventScroll: true });
          if (r.sube) avisoNivel(() => o.isConnected && pinta());
        },
        quieto ? 0 : 380,
      );
      return;
    }
    if (d.co) {
      const f = q(`[data-f="${d.co}"]`),
        r = f.getBoundingClientRect(),
        z = $('#stage').getBoundingClientRect(),
        m = MISION.cobra(pesM_, d.co);
      if (!m) return;
      b.disabled = true;
      S.luz();
      campanas([784, 988, 1319, 1568], 0.07, { d: 0.8, v: 0.05 });
      fx.burst((r.right - 90 * escala - z.left) / escala, (r.top + r.height / 2 - z.top) / escala, ['#ffd9f4', '#c98bff', '#8fe2ff'], 50, 420);
      f.classList.add('fuera_');
      setTimeout(
        () => {
          if (!o.isConnected) return;
          pinta();
          if (m.sube) avisoNivel(() => o.isConnected && pinta());
        },
        quieto ? 0 : 380,
      );
    }
  };
  if (!MISION.premios(pesM_))
    for (const k in NP)
      if (MISION.premios(k)) {
        pesM_ = k;
        break;
      }
  pinta();
  (q('[data-co]') || q('[data-x]')).focus({ preventScroll: true });
  S.turno();
  return o;
}
