/* ═════════════ COLECCIÓN Y SOBRES ═════════════ */
const ACAB = ['Tinta', 'Aurora', 'Estelar'],
  COLECC = Object.keys(D).filter((k) => D[k].coste && !D[k].arch),
  LIBRE = false,
  /* true = todas las cartas abiertas, sin sobres */ VCOL = 2 /* al subirlo, todos empiezan la colección de nuevo */,
  /* tu mazo: 3 hechizos de cada rareza y 3 aliados. LLEGAN = turno tuyo en que entran (los aliados, de uno en uno) */
  HUE = (k) => (D[k].ini ? null : D[k].k === 'hec' ? D[k].r : D[k].k === 'ali' ? 'a' : null),
  CUPO = { c: 3, r: 3, e: 3, l: 3, a: 3 },
  LLEGAN = { r: 2, e: 4, l: 5, a: [1, 3, 5] },
  MAZO0 = [
    {
      c: ['arcano', 'electro', 'empuje'],
      r: ['marioneta', 'lazo', 'danza'],
      e: ['juicio', 'cortes', 'espiral'],
      l: ['carcel', 'carmesi', 'fuegosol'],
      a: ['estatua', 'carnero', 'susurros'],
    },
    {
      c: ['sello', 'espectral', 'atadura'],
      r: ['danza', 'lazo', 'marioneta'],
      e: ['trampa', 'espiral', 'juicio'],
      l: ['impacto', 'carcel', 'carmesi'],
      a: ['carnero', 'susurros', 'estatua'],
    },
  ],
  PLU = { c: 'Comunes', r: 'Raros', e: 'Élite', l: 'Legendarios', a: 'Aliados' },
  KR = { c: '#b9c4e8', r: '#7fdcff', e: '#c49bff', l: '#ffb8ee' };
/* las cartas antiguas pasan a ser las nuevas, para que nadie pierda su colección */
const VIEJO = {
  tajo: 'arcano',
  reves: 'sello',
  arrebato: 'atadura',
  torbellino: 'espectral',
  chispa: 'electro',
  viento: 'empuje',
  fulgor: 'lazo',
  llamarada: 'danza',
  vahidos: 'marioneta',
  escarchas: 'prision',
  rafaga: 'energia',
  garra: 'grilletes',
  zarzas: 'cortes',
  cristales: 'juicio',
  azul: 'espiral',
  hilos: 'trampa',
  lanza: 'perforante',
  zarzales: 'ruptura',
  marioneta: 'carcel',
  tormenta: 'carmesi',
  cero: 'impacto',
  dragon: 'fuegosol',
  dorada: 'ejecucion',
  ocaso: 'simbolos',
};
function renombra(o) {
  return Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [VIEJO[k] || k, v]));
}
/* un mazo con sus huecos justos, aunque alguna carta no la tengas */ const mazoOk_ = (z) =>
    Object.fromEntries(
      Object.entries(CUPO).map(([r, q]) => {
        const L = [...new Set(Array.isArray(z?.[r]) ? z[r] : [])].filter((k) => COLECC.includes(k) && HUE(k) === r).slice(0, q);
        for (const k of [...MAZO0[0][r], ...COLECC]) if (L.length < q && HUE(k) === r && !L.includes(k)) L.push(k);
        return [r, L];
      }),
    ),
  /* con el que se juega de verdad: donde falta una carta entra otra que sí tienes */ llenaM_ = (z, c) =>
    Object.fromEntries(
      Object.entries(CUPO).map(([r, q]) => {
        const L = z[r].filter((k) => c[k]);
        for (const k of [...MAZO0[0][r], ...COLECC]) if (L.length < q && HUE(k) === r && c[k] && !L.includes(k)) L.push(k);
        return [r, L];
      }),
    );
const saneaCol = (c) => {
    c = { sob: 0, c: {}, ...c };
    delete c.sal;
    if (c.nom !== 2) {
      if (c.v === VCOL) {
        c.c = renombra(c.c);
        c.maz = (c.maz || []).map((m) => Object.fromEntries(Object.entries(m || {}).map(([r, L]) => [r, (L || []).map((k) => VIEJO[k] || k)])));
      }
      c.nom = 2;
    }
    if (c.v !== VCOL) {
      c.v = VCOL;
      c.c = {};
      c.sob = 0;
    }
    for (const k in c.c) if (!COLECC.includes(k)) delete c.c[k];
    for (const k of COLECC) if (LIBRE || (D[k].r === 'c' && !HUE(k)) || Object.values(MAZO0[0]).flat().includes(k)) c.c[k] ??= [1, 0, 0];
    c.maz = [0, 1].map((n) =>
      Object.fromEntries(
        Object.entries(CUPO).map(([r, q]) => {
          const ok = (k) => D[k] && HUE(k) === r && COLECC.includes(k) && c.c[k],
            L = [...new Set((c.maz?.[n]?.[r] || []).filter(ok))].slice(0, q);
          for (const k of [...MAZO0[n][r], ...COLECC]) if (L.length < q && ok(k) && !L.includes(k)) L.push(k);
          return [r, L];
        }),
      ),
    );
    c.mz = (Array.isArray(c.mz) ? c.mz : []).slice(0, 6).map((m) => ({ n: String(m?.n || 'Mi mazo').slice(0, 18), z: mazoOk_(m?.z) }));
    if (!c.mz.length) c.mz = [{ n: 'Mi mazo', z: JSON.parse(JSON.stringify(c.maz[0])) }];
    c.ac = Math.max(0, Math.min(c.mz.length - 1, c.ac | 0));
    c.maz[0] = llenaM_(c.mz[c.ac].z, c.c);
    return c;
  },
  COL = saneaCol(
    (() => {
      try {
        return JSON.parse(mem.get('col') || '{}') || {};
      } catch {
        return {};
      }
    })(),
  );
const guardaCol = () => {
    COL.maz[0] = llenaM_(COL.mz[COL.ac].z, COL.c);
    mem.set('col', JSON.stringify(COL));
  },
  tengo = (id) => !!COL.c[id],
  mejor = (id) => {
    const q = COL.c[id];
    return !q ? 0 : q[2] ? 2 : q[1] ? 1 : 0;
  };
/* el mazo del rival: al azar, con los mismos huecos que tú y sin cartas del otro bando */
const mazoIA = (casa) =>
  Object.fromEntries(
    Object.entries(CUPO).map(([r, q]) => [r, mezcla(COLECC.filter((k) => HUE(k) === r && (!D[k].b || D[k].b === casa))).slice(0, q)]),
  );
const brillo_ = (id, a = mejor(id)) => (D[id].coste ? `<div class="ac ac${a}"></div>` : '');
const cartaCol = (id, a) =>
  `<div class="card ${D[id].r === 'l' ? 'leg' : D[id].r === 'e' ? 'eli' : ''}" style="--c:${colorDe(id)}"><div class="in">${a == null ? cara(id, true) : cara(id, true).replace(/<div class="ac ac\d"><\/div>/, `<div class="ac ac${a}"></div>`)}</div></div>`;
const deQuien = 0;
const en_mazo = (k) =>
  !HUE(k) ? 'Sale en la tienda del duelo' : COL.maz[0][HUE(k)].includes(k) ? 'Está en tu mazo' : 'Para ponerla, toca antes un hueco de tu mazo';
const sortea = (P) => {
  let t = P.reduce((a, b) => a + b[1], 0) * Math.random();
  for (const [k, p] of P) {
    t -= p;
    if (t <= 0) return k;
  }
  return P[0][0];
};
/* 4 cartas; la última es rara o mejor, y mientras te falten hay más probabilidad de que sea nueva */
/* las repetidas se cambian solas por monedas al salir del sobre; las mascotas no salen en sobres: se compran en su tienda */
const REP = { c: 8, r: 15, e: 30, l: 60 },
  sobran_ = () => Object.entries(COL.c).reduce((s, [k, q]) => s + Math.max(0, q.reduce((a, b) => a + b, 0) - 1) * (REP[D[k].r] || 0), 0),
  vendeRep = () => {
    const n = sobran_();
    for (const k in COL.c) {
      const a = mejor(k);
      COL.c[k] = [0, 0, 0];
      COL.c[k][a] = 1;
    }
    BOL.m += n;
    guardaCol();
    guardaBol();
    return n;
  };
function tirada() {
  const L = [];
  for (let i = 0; i < 4; i++) {
    const r =
      i === 3
        ? sortea([
            ['r', 66],
            ['e', 26],
            ['l', 8],
          ])
        : sortea([
            ['c', 62],
            ['r', 28],
            ['e', 8],
            ['l', 2],
          ]);
    let q = COLECC.filter((k) => D[k].k !== 'ali' && D[k].r === r && !L.some((x) => x.id === k));
    const f = q.filter((k) => !tengo(k));
    if (f.length && Math.random() < (i === 3 ? 0.85 : 0.45)) q = f;
    const id = q[rnd(q.length)],
      a = tengo(id)
        ? sortea([
            [0, 60],
            [1, 31],
            [2, 9],
          ])
        : sortea([
            [0, 80],
            [1, 16],
            [2, 4],
          ]);
    L.push({ id, a, nueva: !COL.c[id]?.[a], pri: !tengo(id), mo: tengo(id) && a <= mejor(id) ? REP[D[id].r] : 0 });
  }
  return L;
}
function sobre(fin) {
  if (!COL.sob || $('#sobre')) return;
  COL.sob--;
  const L = tirada();
  for (const x of L) {
    if (x.mo) BOL.m += x.mo;
    else {
      COL.c[x.id] = [0, 0, 0];
      COL.c[x.id][x.a] = 1;
    }
  }
  guardaCol();
  guardaBol();
  const o = capaOv(
    `<h2>Toca el sobre</h2><button class="paq" aria-label="Abrir sobre"><i class="s1"></i><i class="s2"></i><svg viewBox="0 0 200 200"><path d="M100 18Q100 100 182 100Q100 100 100 182Q100 100 18 100Q100 100 100 18Z" fill="#fff"/><circle cx="100" cy="100" r="66" fill="none" stroke="#fff" stroke-width="3"/><circle cx="100" cy="100" r="76" fill="none" stroke="#fff" stroke-width="1.500" stroke-dasharray="3 8"/></svg></button><div class="cuatro"></div><div class="opts"></div>`,
  );
  o.id = 'sobre';
  const h = o.querySelector('h2');
  o.querySelector('.paq').onclick = function () {
    if (this.classList.contains('ab')) return;
    this.classList.add('ab');
    S.sobre();
    fx.burst(800, 430, ['#c98bff', '#66e0ff', '#fff'], 110, 820);
    setTimeout(() => {
      this.remove();
      h.textContent = 'Dales la vuelta';
      const c = o.querySelector('.cuatro');
      c.innerHTML = L.map(
        (x, i) =>
          `<button class="vol" data-i="${i}" style="--g:${KR[D[x.id].r]};--i:${i}" aria-label="Carta ${i + 1}"><div class="lado">${cartaCol(x.id, x.a)}</div><div class="rev"><div class="card dn"><div class="in">${dorso}</div></div></div><span></span></button>`,
      ).join('');
      const gira = (b) => {
        if (b.classList.contains('ya')) return;
        b.classList.add('ya');
        const x = L[b.dataset.i];
        S.carta();
        setTimeout(() => {
          S.rara(x.a === 2 || 'el'.includes(D[x.id].r) ? 'l' : D[x.id].r);
          const r = b.getBoundingClientRect(),
            q = $('#stage').getBoundingClientRect(),
            X = (r.left + r.width / 2 - q.left) / escala,
            Y = (r.top + r.height / 2 - q.top) / escala;
          fx.burst(X, Y, [KR[D[x.id].r], '#fff'], { c: 12, r: 40, e: 90, l: 150 }[D[x.id].r], { c: 200, r: 380, e: 620, l: 860 }[D[x.id].r]);
          b.querySelector(':scope>span').innerHTML = x.mo
            ? `<b class="rep_">Repetida: +${x.mo} ${ic('luz')}</b>`
            : (x.pri ? '<b>¡Nueva!</b> ' : '<b>¡Mejor acabado!</b> ') + RAR[D[x.id].r].n + (x.a ? ` · ${ACAB[x.a]}` : '');
          if (x.mo) {
            S.luz();
            b.classList.add('rept_');
          }
          if (c.querySelectorAll('.ya').length === L.length) {
            h.textContent = L.some((x) => x.pri) ? '¡Cartas nuevas!' : '¡A la colección!';
            const d = o.querySelector('.opts');
            d.innerHTML = `${COL.sob ? `<button class="btn pri">Otro sobre (${COL.sob})</button>` : ''}<button class="btn">Ver colección</button>`;
            const w = d.querySelectorAll('button');
            w[w.length - 1].onclick = () => {
              o.remove();
              fin?.();
            };
            if (w.length > 1)
              w[0].onclick = () => {
                o.remove();
                sobre(fin);
              };
          }
        }, 260);
      };
      c.querySelectorAll('.vol').forEach((b) => (b.onclick = () => gira(b)));
    }, 520);
  };
}
