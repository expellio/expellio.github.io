/* ═════════════ TIENDAS POR DENTRO ═════════════ ropa y escobas. Se ve al mago con lo que tocas puesto; nada es tuyo hasta que lo compras */
/* [pieza, nombre, precio]. Lo que no sale aquí (cara, túnica sencilla, pose, voz, tinta…) es de todos desde el principio */
const VENTA = {
  ropa: [
    {
      k: 'sombrero',
      t: 'Sombreros',
      L: [
        ['sombrero_1', 'Luna Colgante', 180],
        ['sombrero_2', 'Gran Hebilla', 150],
        ['sombrero_3', 'Viento Viejo', 120],
        ['sombrero_4', 'Calabaza', 90],
        ['sombrero_5', 'Bandana', 60],
        ['sombrero_6', 'Dos Puntas', 160],
      ],
    },
    {
      k: 'acc',
      t: 'Cuello y hombro',
      L: [
        ['bufanda_1', 'Bufanda Tormenta', 140],
        ['bufanda_2', 'Bufanda Cometa', 120],
        ['bufanda_3', 'Pañuelo Estrella', 90],
        ['bufanda_4', 'Pañuelo Anillo', 90],
        ['bufanda_5', 'Cinta Ligera', 50],
        ['broche_1', 'Broche Aguja', 130],
        ['broche_2', 'Broche Brújula', 160],
        ['broche_3', 'Broche Creciente', 140],
        ['capa_1', 'Capa de Jirones', 260],
      ],
    },
    { k: 'torso', t: 'Túnicas', L: [['torso_2', 'Túnica Cruzada', 200]] },
    { k: 'gafas', t: 'Gafas', L: [['gafas_1', 'Gafas Redondas', 70]] },
  ],
  escobas: [
    {
      k: 'escoba',
      t: 'Escobas',
      L: [
        ['escoba_1', 'Caracola', 250],
        ['escoba_5', 'Horquilla', 300],
        ['escoba_2', 'Cornamenta', 400],
        ['escoba_4', 'Enredadera', 500],
        ['escoba_3', 'Media Luna', 650],
      ],
    },
  ],
  varitas: [
    {
      k: 'varita',
      t: 'Varitas',
      L: [9, 0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ['varita_' + (i + 1), VARITAS[i].n, [300, 350, 400, 450, 520, 600, 700, 800, 1000, 0][i]]),
    },
  ],
};
/* pociones: se compran (4 de cada como mucho) y en el duelo se bebe una por ronda. [archivo, nombre, color, precio, nivel, qué hace] */
const POCIONES = [
    ['pocion_1', 'Rayo de Miel', '#ffc53d', 40, 1, 'Recuperas 3 de vida'],
    ['pocion_2', 'Plata Líquida', '#cdd3e6', 40, 1, 'Ganas 4 de escudo'],
    ['pocion_3', 'Sol Embotellado', '#ffab2e', 50, 2, 'Tu próximo hechizo quita 3 más'],
    ['pocion_8', 'Niebla Clara', '#dfe4f2', 45, 2, 'Te quita todas las maldiciones'],
    ['pocion_4', 'Medianoche', '#9a4dff', 55, 3, 'Echas una maldición al rival'],
    ['pocion_10', 'Marea Alta', '#4df0d4', 60, 3, 'Ganas 5 monedas para la tienda del duelo'],
    ['pocion_5', 'Cielo de Verano', '#4db4ff', 75, 4, 'Esquivas el próximo hechizo'],
    ['pocion_9', 'Pétalo de Rosa', '#ff9db4', 75, 4, 'Robas 3 cartas más para elegir'],
    ['pocion_6', 'Savia del Bosque', '#46d873', 85, 5, 'Recuperas 6 de vida'],
    ['pocion_7', 'Aliento de Brasa', '#ff5a2a', 90, 5, 'Quita 3 de vida al rival'],
  ],
  TOPEP = 4,
  tienePo = (id) => BOL.p[id] || 0;
const NVENTA = Object.fromEntries(
  Object.values(VENTA)
    .flat()
    .flatMap((g) => g.L.map(([id, n, p]) => [id, { n, p }])),
);
const mon_ = (n) => `${ic('luz')}<b>${n}</b>`,
  CANDADO =
    '<svg class="cand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.500v2.500"/></svg>';
/* poner o quitar una pieza en un traje */
const llevas = (m, id) => {
  const [k, i] = id.split('_');
  return k === 'torso' || k === 'varita' ? m[k] === i - 1 : (m[k] || 0) === +i;
};
function ponte(m, id, si = true) {
  const [k, i] = id.split('_');
  if (k === 'torso' || k === 'varita') m[k] = si ? i - 1 : 0;
  else {
    /* la bufanda y la capa pueden ir juntas; el broche va solo */ if (k === 'broche') m.bufanda = m.capa = 0;
    else if (k === 'bufanda' || k === 'capa') m.broche = 0;
    m[k] = si ? +i : 0;
  }
}
/* sonidos */
const SONT = {
  compra: () => {
    [0, 0.07, 0.13, 0.2].forEach((e, i) => tono(1650 + i * 210 + Math.random() * 60, 0.16, { v: 0.05, tipo: 'triangle', en: e }));
    campanas([784, 988, 1319, 1568], 0.07, { en: 0.24, d: 1, v: 0.055 });
  },
  caja: () => {
    soplo(900, 300, 0.5, { v: 0.1, q: 1, a: 0.2 });
    tono(120, 0.13, { f2: 62, v: 0.26, tipo: 'triangle', en: 0.68 });
    soplo(900, 240, 0.09, { v: 0.22, tipo: 'lowpass', en: 0.68 });
    tono(210, 0.06, { f2: 140, v: 0.08, tipo: 'triangle', en: 0.86 });
  },
  dentro: () => {
    for (let i = 0; i < 5; i++) {
      tono(300 + (i % 2) * 70, 0.04, { f2: 190, v: 0.09, tipo: 'triangle', en: i * 0.075 });
      soplo(1900, 900, 0.03, { v: 0.07, q: 2, en: i * 0.075 });
    }
  },
  tapa: () => {
    soplo(500, 1700, 0.32, { v: 0.12, q: 2.5, a: 0.05 });
    tono(240, 0.08, { f2: 330, v: 0.06, tipo: 'triangle' });
    tono(150, 0.09, { f2: 80, v: 0.12, tipo: 'triangle', en: 0.8 });
  },
  gana: () => campanas([1319, 1568, 2093], 0.06, { d: 0.7, v: 0.045 }),
  vuelo: {
    llega: () => {
      soplo(300, 2100, 0.62, { v: 0.16, q: 1.2, a: 0.3 });
      soplo(1800, 500, 0.4, { v: 0.07, q: 2, en: 0.45 });
    },
    salta: () => {
      soplo(500, 1500, 0.2, { v: 0.12, q: 1.4 });
      tono(150, 0.1, { f2: 85, v: 0.13, tipo: 'triangle' });
    },
    sienta: () => {
      tono(190, 0.12, { f2: 105, v: 0.16, tipo: 'triangle' });
      tono(420, 0.07, { f2: 330, v: 0.03, tipo: 'sawtooth', vib: [27, 22] });
      campanas([1047, 1319, 1760], 0.06, { en: 0.05, d: 0.9, v: 0.035 });
    },
    cambia: () => {
      soplo(700, 2600, 0.42, { v: 0.15, q: 1.3, a: 0.06 });
      soplo(300, 1900, 0.45, { v: 0.1, q: 1.2, en: 0.1, a: 0.25 });
    },
    suelo: () => {
      tono(110, 0.13, { f2: 55, v: 0.22, tipo: 'triangle' });
      soplo(700, 200, 0.14, { v: 0.14, tipo: 'lowpass' });
    },
  },
};
/* por nivel y, dentro de cada nivel, por precio */ const orden_ = (L) => [...L].sort((a, b) => pideN(a[0]) - pideN(b[0]) || a[2] - b[2]);
function tienda(cual) {
  if (cual === 'varitas' && !conVarita()) return eleccion();
  limpia();
  NUEVO.entra(cual);
  const vest = vestuario();
  MUSICA.pon('mercado');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr tie';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[0],
    yo = p.mago,
    M = S3.magos[0],
    V = VENTA[cual],
    es = cual === 'escobas',
    va = cual === 'varitas',
    una = es || va;
  let pes = V[0].k,
    toca = null,
    pr = { ...yo };
  const TI = TINTAS[yo.tinta].c;
  TI.forEach((c, i) => s.style.setProperty('--c' + i, c));
  vest.tinta(TI).catch(() => {});
  S3.pon(1, { x: 2600, ver: false });
  M.dis = 1;
  M.viste(pr);
  {
    const x = es ? 440 : 480;
    S3.base = { x: x - 370, y: 688, w: 740, h: 149 };
    S3.pon(0, { x, y: 746, s: 1.46 });
  }
  S3.salta(0);
  M.avisa = (q) => {
    if (s.isConnected) SONT.vuelo[q]?.();
  };
  const guarda = () => mem.set('mago2.0', JSON.stringify(p));
  s.innerHTML = `<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">${es ? 'Escobas' : va ? 'Varitas' : 'Ropa'}</h2><div class="bol_" role="status" aria-label="Tus monedas">${mon_(BOL.m)}</div><div id="panel">${V.length > 1 ? '<div class="pest_ tpe_" role="tablist"></div>' : ''}<div id="ops"></div><div class="caja_" aria-live="polite"></div></div>`;
  const q = (x) => s.querySelector(x);
  const pinta = () => {
    if (V.length > 1)
      q('.tpe_').innerHTML = V.map(
        (g) => `<button role="tab" aria-selected="${g.k === pes}" data-p="${g.k}">${g.t}${g.L.some((x) => NUEVO.es(x[0])) ? NUEVO.p : ''}</button>`,
      ).join('');
    const g = V.find((x) => x.k === pes);
    q('#ops').innerHTML = `<div class="art_ ${es ? 'esc4' : va ? 'var9' : ''}">${orden_(g.L)
      .map(([id, n, pre]) => {
        const mio = tengoO(id),
          cie = es && etapa() < 3 && id !== 'escoba_1',
          pu = mio && (es ? yo.escoba === +id.split('_')[1] : llevas(yo, id));
        return `<button class="op ar_ ${mio ? 'mia' : ''} ${cie ? 'cie_' : ''}" data-id="${id}" aria-pressed="${toca === id}" ${cie ? 'disabled' : ''}><img alt="" src="${mini(id, yo.tinta)}">${NUEVO.es(id)}<b>${n}</b>${va ? ((v) => `<small><em>${CADA(v)}</em> ${v.t}</small>`)(VARITAS[id.split('_')[1] - 1]) : ''}<span class="pre ${!mio && BOL.m < pre && !cie ? 'no' : ''}">${cie ? CANDADO + 'Más adelante' : !mio && !abierto_(id) ? CANDADO + 'Nivel ' + pideN(id) : mio ? (pu ? (una ? 'La tuya' : 'Puesto') : una ? 'La tienes' : 'Lo tienes') : mon_(pre)}</span></button>`;
      })
      .join('')}</div>`;
    caja();
  };
  const caja = () => {
    const c = q('.caja_');
    if (!toca) {
      c.innerHTML = `<p>${es ? 'Toca una escoba para probarla' : va ? 'Toca una varita para probarla' : 'Toca algo para probártelo'}</p>`;
      return;
    }
    const { n, p: pre } = NVENTA[toca],
      mio = tengoO(toca),
      pu = mio && (es ? yo.escoba === +toca.split('_')[1] : llevas(yo, toca)),
      f = pre - BOL.m,
      nvl = !mio && !abierto_(toca),
      res = !es && !conEscoba() && BOL.m - pre < ESC1;
    c.innerHTML = `<h3>${n}</h3>${mio ? `<button class="btn ${pu ? '' : 'pri'}" data-u ${pu && una ? 'disabled' : ''}>${pu ? (es ? 'Es tu escoba' : va ? 'Es tu varita' : 'Quitar') : es ? 'Elegir esta escoba' : va ? 'Elegir esta varita' : 'Ponértelo'}</button>` : nvl ? `<div class="falta">Se abre en el nivel ${pideN(toca)}</div>` : f > 0 ? `<div class="falta">Te faltan ${mon_(f)}</div>` : res ? `<div class="falta">Guarda ${mon_(ESC1)} para tu escoba</div>` : `<button class="btn pri" data-c>Comprar ${mon_(pre)}</button>`}`;
  };
  /* se va probando sobre lo que ya llevas */ const prueba = (id) => {
    toca = id;
    if (es) {
      M.monta(+id.split('_')[1]);
    } else {
      pr = { ...yo };
      ponte(pr, id);
      M.viste(pr);
      M.agita = 1.6;
      if (va) {
        M.brillo = 4;
        pruebaMagia(M);
      }
    }
  };
  const cuenta_ = (de) => {
    const e = q('.bol_ b'),
      a = BOL.m,
      t0 = performance.now(),
      id = juego;
    q('.bol_').animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 380 });
    const paso = () => {
      if (id !== juego) return;
      const u = Math.min(1, (performance.now() - t0) / 600);
      e.textContent = Math.round(de + (a - de) * (1 - (1 - u) ** 3));
      if (u < 1) setTimeout(paso, 30);
    };
    paso();
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      M.avisa = null;
      mercado();
      return;
    }
    if ('j' in d) {
      S.turno();
      M.avisa = null;
      sigue_().f();
      return;
    }
    if ('w' in d) {
      S.turno();
      M.avisa = null;
      mercado();
      return;
    }
    if (d.p) {
      pes = d.p;
      toca = null;
      pr = { ...yo };
      M.viste(pr);
      S.carta();
      pinta();
      q(`[data-p=${pes}]`)?.focus({ preventScroll: true });
      return;
    }
    if (d.id) {
      if (toca !== d.id || (es && !M.vu)) prueba(d.id);
      S.carta();
    } else if ('c' in d) {
      const { p: pre } = NVENTA[toca],
        de = BOL.m,
        sinE = !conEscoba();
      if (tengoO(toca) || de < pre || !abierto_(toca) || (!es && !conEscoba() && de - pre < ESC1)) return;
      BOL.m -= pre;
      BOL.c[toca] = 1;
      compro(pre);
      es ? (yo.escoba = +toca.split('_')[1]) : ponte(yo, toca);
      guardaBol();
      guarda();
      SONT.compra();
      M.fl = 0.6;
      M.brillo = 4;
      M.agita = 2;
      cuenta_(de);
      if (es && sinE) {
        pinta();
        if (etapa() < 3) {
          const g = sigue_();
          q('.caja_').innerHTML = `<h3>${g.h}</h3><button class="btn pri" data-j>${g.b}</button>`;
        }
        q('.caja_ button').focus({ preventScroll: true });
        return;
      }
    } else if ('u' in d) {
      if (es) yo.escoba = +toca.split('_')[1];
      else {
        const pu = llevas(yo, toca);
        ponte(yo, toca, !pu);
        pr = { ...yo };
        M.viste(pr);
        M.agita = 1.6;
        if (pu) toca = null;
      }
      guarda();
      S.turno();
    }
    const f = d.id ? `[data-id=${d.id}]` : null;
    pinta();
    (f ? q(f) : q('.caja_ button:not(:disabled)'))?.focus({ preventScroll: true });
  };
  pinta();
}
/* pociones: la que tocas flota sobre la piedra */
function pocimas() {
  limpia();
  NUEVO.entra('pociones');
  const vest = vestuario();
  MUSICA.pon('mercado');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr tie poc';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const M = S3.magos[0],
    TI = TINTAS[sel.p[0].mago.tinta].c;
  let toca = 0;
  TI.forEach((c, i) => s.style.setProperty('--c' + i, c));
  vest.tinta(TI).catch(() => {});
  /* el mago no sale: solo su piedra */ S3.pon(1, { x: 2600, ver: false });
  M.viste(sel.p[0].mago);
  M.dis = M.disO = 1;
  S3.base = { x: 110, y: 688, w: 740, h: 149 };
  S3.pon(0, { x: 480, y: 746, s: 1.46 });
  S3.salta(0);
  s.innerHTML = `<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">Pociones</h2><div class="bol_" role="status" aria-label="Tus monedas">${mon_(BOL.m)}</div><div class="fras_" aria-hidden="true"><i></i><img alt=""><u></u></div><div id="panel"><p class="lemp_">Llévate alguna a los duelos. Puedes beber una por ronda</p><div id="ops"></div><div class="caja_" aria-live="polite"></div></div>`;
  const q = (x) => s.querySelector(x),
    F = q('.fras_'),
    I = F.querySelector('img');
  const pinta = () => {
    q('#ops').innerHTML = `<div class="art_ poc5">${POCIONES.map((P, i) => [...P, i])
      .sort((a, b) => a[4] - b[4] || a[3] - b[3])
      .map(([f, n, c, p, nv, , i]) => {
        const k = tienePo(f),
          ab = nivelJ() >= nv;
        return `<button class="op ar_ ${ab ? '' : 'cie_'}" data-i="${i}" aria-pressed="${i === toca}" style="--p:${c}"><img alt="" src="${window.FONDO[f]}">${NUEVO.es(f)}<b>${n}</b><span class="pre ${ab && k < TOPEP && BOL.m < p ? 'no' : ''}">${!ab && !k ? CANDADO + 'Nivel ' + nv : k >= TOPEP ? 'Tienes 4' : mon_(p)}</span>${k ? `<em class="cuan_">${k}</em>` : ''}</button>`;
      })
      .join('')}</div>`;
    const [f, n, c, p, nv, t] = POCIONES[toca],
      k = tienePo(f);
    q('.caja_').innerHTML =
      `<h3>${n}<small>${t}</small></h3>${nivelJ() < nv ? `<div class="falta">Se abre en el nivel ${nv}</div>` : k >= TOPEP ? '<div class="falta">No te caben más: máximo 4</div>' : BOL.m < p ? `<div class="falta">Te faltan ${mon_(p - BOL.m)}</div>` : `<button class="btn pri" data-c>Comprar ${mon_(p)}</button>`}`;
    q('.bol_').innerHTML = mon_(BOL.m);
  };
  const mira = (i, anima) => {
    toca = i;
    const [f, , c] = POCIONES[i];
    F.style.setProperty('--p', c);
    I.src = window.FONDO[f];
    pinta();
    if (anima && !quieto)
      I.animate(
        [
          { opacity: 0, transform: 'translateY(34px) scale(.9) rotate(-5deg)' },
          { opacity: 1, transform: 'translateY(-8px) scale(1.02) rotate(2deg)', offset: 0.6 },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1)' },
      );
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      mercado();
      return;
    }
    if (d.i) {
      SONT.frasco(+d.i);
      mira(+d.i, 1);
      q(`[data-i="${toca}"]`)?.focus({ preventScroll: true });
    } else if ('c' in d) {
      const [f, , c, p, nv] = POCIONES[toca];
      if (BOL.m < p || tienePo(f) >= TOPEP || nivelJ() < nv) return;
      BOL.m -= p;
      BOL.p[f] = tienePo(f) + 1;
      guardaBol();
      compro(p);
      SONT.compra();
      SONT.frasco(toca);
      fx.burst(480, 440, [c, '#fff'], 60, 440);
      pinta();
      q('.caja_ button')?.focus({ preventScroll: true });
    }
  };
  mira(0);
}
/* tintineo de cristal y un par de burbujas */
SONT.frasco = (i) => {
  tono(2100 + i * 70, 0.22, { v: 0.05, tipo: 'triangle' });
  tono(3150 + i * 90, 0.3, { v: 0.022, en: 0.02 });
  [0, 0.08, 0.15].forEach((e, k) => tono(330 + k * 90 + i * 12, 0.07, { f2: 620 + k * 120, v: 0.05, en: 0.1 + e }));
};

/* la caja de la varita: caja y tapa por separado, teñidas con la tinta del mago */
async function cajaVarita(t) {
  const C = TINTAS[t].c,
    pinta = (im, L) => {
      const c = document.createElement('canvas');
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      const x = c.getContext('2d');
      x.drawImage(im, 0, 0);
      const g = x.createLinearGradient(0, 0, c.width, c.height * 2);
      L.forEach(([u, k]) => g.addColorStop(u, k));
      x.globalCompositeOperation = 'multiply';
      x.fillStyle = g;
      x.fillRect(0, 0, c.width, c.height);
      x.globalCompositeOperation = 'destination-in';
      x.drawImage(im, 0, 0);
      return c;
    },
    [b, a] = await Promise.all([imagen('caja_base'), imagen('caja_tapa')]);
  const e = document.createElement('div');
  e.className = 'estu_';
  e.setAttribute('aria-hidden', 'true');
  const B = pinta(b, [
      [0, mezH('#8f78d8', C[0], 0.35)],
      [0.5, mezH('#b7a4f0', C[4], 0.3)],
      [1, mezH('#7fa6e8', C[3], 0.35)],
    ]),
    A = pinta(a, [
      [0, mezH('#7d62c8', C[0], 0.4)],
      [0.45, mezH('#ab95ee', C[4], 0.28)],
      [1, mezH('#6f9be0', C[3], 0.4)],
    ]);
  B.className = 'bas_';
  A.className = 'tap_';
  const luz = document.createElement('i'),
    haz = document.createElement('u'),
    w = document.createElement('img');
  w.alt = '';
  w.src = mini('varita_10', t);
  e.append(haz, B, luz, w, A);
  return e;
}
/* ── la varita te elige ── cuatro preguntas; con cada respuesta se apagan varitas del círculo. Contestes lo que contestes queda la misma */
const TEST = [
  ['Es de noche y algo cruje en el bosque. ¿Qué haces?', ['Voy a mirar qué es', 'Me quedo muy quieto', 'Crujo yo más fuerte']],
  ['¿Qué llevas siempre en el bolsillo?', ['Una piedra que brilla', 'Migas de galleta', 'Un secreto']],
  ['Un dragón te pregunta la hora. ¿Qué le dices?', ['La hora, claro', 'Que se quede a merendar', 'Nada. Ya estoy corriendo']],
  ['Cierra los ojos un momento. ¿Qué ves?', ['Una luz muy pequeña', 'Un cielo lleno de estrellas', 'Nada, y me gusta']],
];
function eleccion() {
  limpia();
  const vest = vestuario();
  MUSICA.pon('prueba');
  MUSICA.prepara('elige');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr tie elec';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[0],
    yo = p.mago,
    M = S3.magos[0],
    id = juego,
    TI = TINTAS[yo.tinta].c;
  let n = 0,
    ocupado = false;
  TI.forEach((c, i) => s.style.setProperty('--c' + i, c));
  vest.tinta(TI).catch(() => {});
  S3.pon(1, { x: 2600, ver: false });
  M.dis = 1;
  M.viste(yo);
  S3.base = { x: 110, y: 688, w: 740, h: 149 };
  S3.pon(0, { x: 480, y: 746, s: 1.46 });
  S3.salta(0);
  s.innerHTML = `<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">Varitas</h2><div id="panel"><p class="lema_">La varita elige al mago</p><div class="corro_"><i></i><div class="rueda_">${Array.from({ length: 10 }, (_, i) => `<span style="--a:${i * 36 - 90}deg;--d:${-i * 0.7}s"><img data-w="${i + 1}" alt="" src="${mini('varita_' + (i + 1), yo.tinta)}"></span>`).join('')}</div></div><div class="preg_" aria-live="polite"></div></div>`;
  const q = (x) => s.querySelector(x),
    P = q('.preg_'),
    va = (f, ms) =>
      setTimeout(
        () => {
          if (id === juego) f();
        },
        quieto ? Math.min(ms, 60) : ms,
      );
  const caja = cajaVarita(yo.tinta);
  caja.catch(() => {});
  const orden = mezcla([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    cae = [2, 2, 2, 3];
  const pregunta = () => {
    const [t, R] = TEST[n];
    P.innerHTML = `<h3>${t}</h3>${R.map((r, i) => `<button class="op rsp_" style="--i:${i}" data-r="${i}">${r}</button>`).join('')}<div class="pts_" aria-label="Pregunta ${n + 1} de 4">${TEST.map((_, i) => `<i class="${i < n ? 'ya' : i === n ? 'on' : ''}"></i>`).join('')}</div>`;
    P.classList.remove('sale');
    ocupado = false;
  };
  const responde = () => {
    ocupado = true;
    S.carta();
    P.classList.add('sale');
    M.agita = 1.2;
    const fuera = orden.splice(0, cae[n]);
    fuera.forEach((w, k) =>
      va(
        () => {
          q(`[data-w="${w}"]`).classList.add('fuera');
          tono(980 - k * 130 - n * 60, 0.34, { f2: 420 - k * 50, v: 0.05, tipo: 'triangle' });
          soplo(1800, 500, 0.22, { v: 0.05, q: 2 });
        },
        180 + k * 190,
      ),
    );
    s.style.setProperty('--luz', (n + 1) / 4);
    n++;
    va(n < 4 ? pregunta : elige, n < 4 ? 760 : 1050);
  };
  /* la que te ha elegido viene en su caja: baja del estante, se abre sola, la varita sube y vuela a tu mano */
  const an = (e, L, ms, o = {}) => e.animate(L, { duration: quieto ? 1 : ms, fill: 'both', easing: 'ease-out', ...o });
  const elige = async () => {
    P.innerHTML = '';
    const E = await caja.catch(() => null);
    if (id !== juego) return;
    s.classList.add('sola');
    const X = 1240,
      Y = 400,
      tapa = E?.querySelector('.tap_'),
      el = E?.querySelector('img') || document.createElement('img');
    if (E) {
      s.append(E);
      SONT.caja();
      an(
        E,
        [
          { transform: 'translate(520px,-330px) rotate(13deg) scale(.7)', opacity: 0, easing: 'cubic-bezier(.3,.1,.6,1)' },
          { transform: 'translate(230px,-190px) rotate(8deg) scale(.86)', opacity: 1, offset: 0.35, easing: 'cubic-bezier(.4,0,.9,.6)' },
          { transform: 'translate(0,0) rotate(0deg)', offset: 0.74 },
          { transform: 'translate(0,-13px) rotate(-1deg)', offset: 0.86 },
          { transform: 'none', opacity: 1 },
        ],
        950,
      );
      /* algo se mueve dentro */ va(() => {
        SONT.dentro();
        an(
          E,
          [0, -3, 3, -4, 3, -2, 0].map((k, i) => ({ transform: `translate(${k}px,${i % 2 ? -3 : 0}px) rotate(${k * 0.22}deg)` })),
          420,
        );
        an(
          tapa,
          [
            { transform: 'none' },
            { transform: 'translateY(-5px) rotate(.5deg)' },
            { transform: 'none' },
            { transform: 'translateY(-7px) rotate(-.6deg)' },
            { transform: 'none' },
          ],
          420,
        );
        E.classList.add('late');
      }, 1220);
    }
    const T0 = E ? 1900 : 0;
    va(() => {
      /* la fanfarria llega a lo más alto justo cuando la varita cae en la mano */ MUSICA.pon('elige', () => MUSICA.pon('mercado'));
      if (!MUSICA.on) campanas([523, 659, 784, 1047], 0.13, { d: 1.5, v: 0.05 });
      if (!E) return;
      E.classList.add('abre');
      SONT.tapa();
      /* la tapa se levanta y se queda apoyada detrás */ an(
        tapa,
        [
          { transform: 'none' },
          { transform: 'translate(4px,-26px) rotate(-1.5deg)', offset: 0.22 },
          { transform: 'translate(10px,-128px) rotate(-7deg)', offset: 0.58, easing: 'cubic-bezier(.5,0,.8,.6)' },
          { transform: 'translate(10px,-41px) rotate(-3.2deg)', offset: 0.92 },
          { transform: 'translate(10px,-44px) rotate(-3deg)' },
        ],
        900,
        { easing: 'cubic-bezier(.3,.6,.4,1)' },
      );
      va(() => E.classList.add('tras'), 500);
    }, T0);
    const e2 = s.appendChild(document.createElement('div'));
    e2.className = 'elg_';
    e2.style.left = X + 'px';
    e2.style.top = Y - 3 + 'px';
    e2.style.opacity = 0;
    const vi = document.createElement('img');
    vi.alt = '';
    vi.src = mini('varita_10', yo.tinta);
    e2.append(vi);
    const a = M.hu ? S3.pantalla(M, M.hu.muD) : { x: 680, y: 380 };
    va(() => {
      el.style.opacity = 0;
      e2.style.opacity = 1;
      soplo(300, 2400, 1, { v: 0.08, q: 1.2, a: 0.5 });
      an(
        e2,
        [
          { transform: 'translate(-50%,-50%) scale(.9)' },
          { transform: 'translate(-50%,-50%) translateY(-26px) scale(.93) rotate(-1deg)', offset: 0.3 },
          { transform: 'translate(-50%,-50%) translateY(-170px) scale(1.06) rotate(-11deg)' },
        ],
        1050,
        { easing: 'cubic-bezier(.4,0,.3,1)' },
      );
    }, T0 + 560);
    va(() => {
      soplo(700, 3200, 0.5, { v: 0.13, q: 1.3, a: 0.2 });
      an(
        e2,
        [
          { transform: 'translate(-50%,-50%) translateY(-170px) scale(1.06) rotate(-11deg)' },
          {
            transform: `translate(-50%,-50%) translate(${(a.x - X) * 0.45 + 30}px,${(a.y - Y) * 0.5 - 210}px) scale(.66) rotate(-200deg)`,
            offset: 0.5,
          },
          { transform: `translate(-50%,-50%) translate(${a.x - X + 62}px,${a.y - Y - 22}px) scale(.34) rotate(-380deg)` },
        ],
        760,
        { easing: 'cubic-bezier(.5,.05,.5,1)' },
      );
    }, T0 + 1750);
    va(() => {
      e2.remove();
      BOL.c.varita_10 = 1;
      yo.varita = 9;
      delete yo.sinv;
      guardaBol();
      mem.set('mago2.0', JSON.stringify(p));
      M.viste(yo);
      M.fl = 0.9;
      M.brillo = 7;
      M.agita = 2.6;
      if (!MUSICA.on) SONT.compra();
      pruebaMagia(M);
      const v = VARITAS[9];
      s.classList.add('mia_');
      P.classList.remove('sale');
      P.innerHTML = `<h3 class="gran_">${v.n} te ha elegido</h3><p><em>${CADA(v)}</em> ${v.t}</p><div class="fin">${etapa() < 3 ? '' : '<button class="btn" data-t>Ver más varitas</button>'}<button class="btn pri" data-j>${sigue_().b}</button></div>`;
    }, T0 + 2500);
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      mercado();
    } else if ('r' in d) {
      if (!ocupado) responde();
    } else if ('t' in d) {
      S.turno();
      tienda('varitas');
    } else if ('e' in d) {
      S.turno();
      mercado();
    } else if ('j' in d) {
      S.turno();
      sigue_().f();
    }
  };
  pregunta();
}
