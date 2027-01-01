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
const guardaCol = () => mem.set('col', JSON.stringify(COL)),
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
function coleccion(abrir) {
  limpia();
  MUSICA.pon('inicio');
  escenario(true);
  S3.magos.forEach((m) => (m.ver = false));
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'cole';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  let aviso = '',
    tipo = '',
    sel_ = null; /* sel_ = hueco elegido [rareza, número] */
  const COS = { ...KR, a: TIPO.ali.c },
    uno = { c: 'común', r: 'raro', e: 'élite', l: 'legendario', a: 'aliado' },
    cuando = {
      c: 'desde el principio',
      r: 'desde tu turno ' + LLEGAN.r,
      e: 'desde tu turno ' + LLEGAN.e,
      l: 'desde tu turno ' + LLEGAN.l,
      a: 'en tus turnos ' + LLEGAN.a.join(', ').replace(/, (\d+)$/, ' y $1'),
    };
  const pinta = () => {
    const Z = COL.maz[deQuien],
      en = (k) => !!HUE(k) && Z[HUE(k)].includes(k),
      L = COLECC.filter((k) => (sel_ ? HUE(k) === sel_[0] : !tipo || D[k].k === tipo)).sort(
        (a, b) => 'crel'.indexOf(D[a].r) - 'crel'.indexOf(D[b].r) || D[a].coste - D[b].coste,
      ),
      K = Object.entries(TIPO),
      y = s.querySelector('.todas')?.scrollTop || 0,
      tie = tipo && !['hec', 'ali'].includes(tipo);
    s.innerHTML = `<div class="cab"><button class="btn" data-v>Volver al menú</button>${PEST_('cole')}<h2>Tu mazo</h2><p>${aviso || (sel_ ? `Elige qué ${uno[sel_[0]]} pones en ese hueco` : tie ? 'Estas no se eligen: se compran en la tienda durante el duelo' : 'Toca un hueco y elige qué carta quieres ahí')}</p>${LIBRE ? '' : `<button class="btn pri" data-s ${COL.sob ? '' : 'disabled'}>${COL.sob ? `Abrir sobre (${COL.sob})` : 'Gana duelos para tener sobres'}</button>`}${sobran_() ? `<button class="btn ven_" data-ven>Vender repetidas: +${sobran_()} ${ic('luz')}</button>` : ''}</div>
    <div class="maz">${Object.keys(CUPO)
      .map(
        (r) =>
          `<section style="--g:${COS[r]}"><h3>${PLU[r]} <small>${r === 'a' ? '' : `quitan ${'crel'.indexOf(r) + 1} · `}${cuando[r]}</small></h3><div>${Z[r].map((k, i) => `<button class="hue" data-h="${r}${i}" aria-pressed="${!!sel_ && sel_[0] === r && sel_[1] === i}" style="--c:${colorDe(k)}" aria-label="${D[k].n}"><i>${dibujo(k)}</i><b>${D[k].n}</b></button>`).join('')}</div></section>`,
      )
      .join('')}</div>
    <div class="der"><div class="tipos">${sel_ ? `<button data-t="" aria-pressed="false">Ver todas</button>` : `<button data-t="" aria-pressed="${!tipo}">Todas</button>` + K.map(([k, t]) => `<button data-t="${k}" aria-pressed="${tipo === k}" style="--c:${t.c}">${ic(t.i)}${t.s}</button>`).join('')}</div><div class="todas">${L.map((k) => (tengo(k) ? `<button class="sc ${en(k) ? 'en' : ''}" data-k="${k}" aria-label="${D[k].n}">${cartaCol(k)}<span>${en(k) ? '<em class="a2">En tu mazo</em>' : HUE(k) ? '' : '<em>En la tienda</em>'}</span></button>` : `<div class="sc falta" style="--g:${KR[D[k].r]}">${cartaCol(k, 0)}<span><em>${RAR[D[k].r].n} · ${D[k].k === 'ali' ? 'en la tienda de mascotas' : 'en el Mercado o en sobres'}</em></span></div>`)).join('')}</div></div>`;
    s.querySelector('.todas').scrollTop = y;
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.pst) return vaPest(d.pst, 'cole');
    if ('v' in d) {
      S.carta();
      titulo();
      return;
    }
    if ('s' in d) return sobre(pinta);
    aviso = '';
    if ('ven' in d) {
      const n = vendeRep();
      SONT.compra();
      aviso = `Has vendido tus repetidas por ${n} monedas. Ahora tienes ${BOL.m}`;
      return pinta();
    }
    if ('t' in d) {
      tipo = d.t;
      sel_ = null;
      S.carta();
      return pinta();
    }
    if (d.h) {
      const r = d.h[0],
        i = +d.h[1];
      sel_ = sel_ && sel_[0] === r && sel_[1] === i ? null : [r, i];
      tipo = '';
      S.carta();
      pinta();
      s.querySelector('.todas').scrollTop = 0;
      return;
    }
    const k = d.k;
    if (k && MOV.on && !sel_) {
      MOV.lupa(k, null, en_mazo(k));
      return;
    }
    if (k) {
      const r = HUE(k),
        Q = r && COL.maz[deQuien][r];
      if (!r) {
        aviso = `${D[k].n} no se elige: la compras en la tienda durante el duelo`;
        S.mal();
      } else if (Q.includes(k)) {
        aviso = 'Esa ya está en tu mazo';
        S.mal();
      } else if (!sel_) {
        aviso = `Toca a la izquierda qué ${uno[r]} quitas para poner ${D[k].n}`;
        S.mal();
      } else {
        const i = sel_[1],
          v = Q[i];
        Q[i] = k;
        aviso = `${D[k].n} entra por ${D[v].n}`;
        sel_ = null;
        S.luz();
        guardaCol();
      }
    }
    pinta();
  };
  pinta();
  if (abrir && COL.sob && !LIBRE) sobre(pinta);
}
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
