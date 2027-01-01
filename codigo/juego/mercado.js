/* ═════════════ MERCADO MÁGICO ═════════════ la calle de las tiendas. Igual que el vestuario: cada pieza se pinta UNA vez en su lienzo y luego solo se enciende, se apaga o se mueve */
const MZ_ = {
  merc_cartel_cartas: [1771, 566, 89, 141],
  merc_cartel_escobas: [2161, 338, 191, 127],
  merc_cartel_pociones: [1334, 643, 93, 84],
  merc_cartel_ropa: [485, 399, 138, 217],
  merc_cartel_varitas: [1156, 669, 94, 63],
  merc_escaparate_cartas: [1722, 225, 353, 893],
  merc_escaparate_escobas: [2151, 88, 569, 1119],
  merc_escaparate_pociones: [1329, 547, 226, 507],
  merc_escaparate_ropa: [74, 166, 646, 1054],
  merc_escaparate_varitas: [770, 422, 370, 698],
  merc_luz_1: [802, 560, 61, 66],
  merc_luz_2: [1188, 469, 40, 44],
  merc_luz_3: [1236, 770, 37, 38],
  merc_luz_4: [2600, 752, 48, 48],
  merc_calle: [95, 0, 2625, 1512],
  merc_puerta_cartas: [1887, 888, 65, 278],
  merc_puerta_escobas: [2381, 845, 145, 422],
  merc_puerta_pociones: [1525, 898, 92, 225],
  merc_puerta_ropa: [362, 875, 96, 228],
  merc_puerta_varitas: [937, 908, 64, 270],
};
const CALLE = { w: 1640, x: -20, y: -14, f: 1640 / 2720 }; /* el dibujo mide 2720×1530 */
/* zona = esquinas de cada tienda en el dibujo · p = puerta · luz = de qué color es su magia */
const TIENDAS = [
  {
    k: 'ropa',
    n: 'Ropa',
    t: 'Sombreros, capas y túnicas',
    luz: '#ffb27a',
    p: [412, 1000],
    zona: [
      [84, 100],
      [758, 180],
      [716, 1378],
      [102, 1456],
    ],
    abre: () => tienda('ropa'),
  },
  {
    k: 'varitas',
    n: 'Varitas',
    t: 'Pruébalas antes de comprar',
    luz: '#b9a4ff',
    p: [968, 1040],
    zona: [
      [758, 180],
      [1169, 103],
      [1128, 1353],
      [716, 1378],
    ],
    abre: () => tienda('varitas'),
  },
  {
    k: 'pociones',
    n: 'Pociones',
    t: 'Ven a mirar',
    luz: '#7dffb8',
    p: [1571, 1010],
    zona: [
      [1256, 107],
      [1662, 171],
      [1643, 1384],
      [1220, 1300],
    ],
    abre: () => pocimas(),
  },
  {
    k: 'cartas',
    n: 'Cartas & Mascotas',
    t: 'Mazos, cartas y mascotas',
    luz: '#ff9be0',
    p: [1920, 1030],
    zona: [
      [1662, 171],
      [2098, 92],
      [2058, 1405],
      [1643, 1384],
    ],
    abre: () => naipes(),
  },
  {
    k: 'escobas',
    n: 'Escobas',
    t: 'Pruébalas antes de comprar',
    luz: '#8fd0ff',
    p: [2453, 1060],
    zona: [
      [2098, 92],
      [2680, 30],
      [2684, 1343],
      [2058, 1405],
    ],
    abre: () => tienda('escobas'),
  },
];
/* rótulos: la tabla de cada fachada tal como está dibujada, para que la letra huya con ella · [x izq, arriba, abajo, x der, arriba, abajo, clara, aire entre letras] */
const ROTULO = {
  ropa: [385, 654, 716, 578, 693, 744, 1],
  varitas: [934, 741, 785, 1074, 768, 807, 0, 0.1],
  pociones: [1376, 752, 798, 1504, 734, 784, 0, 0.02],
  cartas: [1690, 762, 812, 2052, 694, 760, 0, 0.02],
  escobas: [2292, 678, 740, 2506, 626, 703, 1],
};
/* puertas: esquinas (arriba izq, arriba der, abajo der, abajo izq) y a qué lado tienen las bisagras */
const PUERTA = {
  ropa: [
    [
      [360, 866],
      [466, 874],
      [466, 1248],
      [360, 1266],
    ],
    0,
  ],
  varitas: [
    [
      [937, 905],
      [1001, 911],
      [1001, 1168],
      [937, 1181],
    ],
    0,
  ],
  pociones: [
    [
      [1532, 902],
      [1612, 896],
      [1612, 1128],
      [1532, 1118],
    ],
    1,
  ],
  cartas: [
    [
      [1890, 896],
      [1949, 889],
      [1949, 1171],
      [1890, 1165],
    ],
    1,
  ],
  escobas: [
    [
      [2390, 864],
      [2524, 850],
      [2524, 1266],
      [2390, 1240],
    ],
    1,
  ],
};
/* escribe en la tabla: se dibuja recto y se deforma columna a columna, con lo lejano más estrecho y más bajo */
function rotula(x, t, col, luz, q) {
  const [xa, ta, ba, xb, tb, bb] = ROTULO[t.k],
    c = document.createElement('canvas'),
    K = 132,
    fu = `700 ${K}px 'Grenze Gotisch'`;
  let y = c.getContext('2d');
  y.font = fu;
  const L = [...t.n],
    aire = (ROTULO[t.k][7] || 0) * K;
  let w = L.reduce((a, l) => a + y.measureText(l).width + aire, -aire);
  c.width = Math.ceil(w + 16);
  c.height = Math.ceil(K * 1.12);
  y = c.getContext('2d');
  y.font = fu;
  y.textBaseline = 'alphabetic';
  y.fillStyle = col;
  w = 8;
  for (const l of L) {
    y.fillText(l, w, K * 0.86);
    w += y.measureText(l).width + aire;
  }
  const hm = (ba - ta + bb - tb) / 2,
    real = Math.min(0.94, ((c.width / c.height) * hm * 0.86) / (xb - xa)),
    u0 = (1 - real) / 2,
    N = Math.ceil((xb - xa) * q * 1.5),
    ha = ba - ta,
    hb = bb - tb,
    U = (k) => (k * hb) / ((1 - k) * ha + k * hb),
    P = document.createElement('canvas');
  P.width = x.canvas.width;
  P.height = x.canvas.height;
  const z = P.getContext('2d');
  z.setTransform(x.getTransform());
  z.imageSmoothingQuality = 'high';
  for (let i = 0; i < N; i++) {
    const k = i / N,
      k2 = (i + 1) / N,
      a = (U(k) - u0) / real,
      b = (U(k2) - u0) / real;
    if (b <= 0 || a >= 1) continue;
    const s0 = Math.max(0, a) * c.width,
      s1 = Math.min(1, b) * c.width,
      X = xa + (xb - xa) * k,
      T = ta + (tb - ta) * k,
      B = ba + (bb - ba) * k;
    z.drawImage(c, s0, 0, Math.max(0.5, s1 - s0), c.height, X, T, ((xb - xa) / N) * 1.35, B - T);
  }
  x.save();
  x.setTransform(1, 0, 0, 1, 0, 0);
  if (luz) {
    x.shadowColor = luz;
    x.shadowBlur = (9 * q) / 0.6;
  }
  x.drawImage(P, 0, 0);
  if (luz) {
    x.shadowBlur = (22 * q) / 0.6;
    x.globalAlpha = 0.6;
    x.drawImage(P, 0, 0);
  }
  x.restore();
}
/* recorta cada capa a lo que tiene dibujado: una luz de una esquina no necesita un lienzo de toda la pantalla (menos memoria y mucho menos que pintar) */
const ajusta_ = async (L, q) => {
    const r = [];
    let t = performance.now();
    for (const e of L) {
      r.push(ajusta1_(e));
      if (performance.now() - t > 7) {
        await new Promise((f) => setTimeout(f, 0));
        if (VIA_ && VIA_ !== q && VIA_ !== 'carga') await respira(q);
        t = performance.now();
      }
    }
    return r;
  },
  ajusta1_ = (e) => {
    if (!(e instanceof HTMLCanvasElement) || e.style.transformOrigin || e.width < 40) return e;
    const w = 160,
      h = Math.max(8, Math.round((160 * e.height) / e.width)),
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.imageSmoothingQuality = 'high';
    x.drawImage(e, 0, 0, w, h);
    const D_ = x.getImageData(0, 0, w, h).data;
    let x0 = w,
      x1 = -1,
      y0 = h,
      y1 = -1;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++)
        if (D_[(j * w + i) * 4 + 3]) {
          if (i < x0) x0 = i;
          if (i > x1) x1 = i;
          if (j < y0) y0 = j;
          if (j > y1) y1 = j;
        }
    if (x1 < 0) return e;
    x0 = Math.max(0, x0 - 2);
    y0 = Math.max(0, y0 - 2);
    x1 = Math.min(w, x1 + 3);
    y1 = Math.min(h, y1 + 3);
    if ((x1 - x0) * (y1 - y0) > w * h * 0.86) return e;
    const X = Math.floor((x0 / w) * e.width),
      Y = Math.floor((y0 / h) * e.height),
      W = Math.ceil((x1 / w) * e.width) - X,
      H = Math.ceil((y1 / h) * e.height) - Y,
      n = document.createElement('canvas');
    n.width = W;
    n.height = H;
    n.getContext('2d').drawImage(e, -X, -Y);
    n.className = e.className;
    n.style.cssText = e.style.cssText;
    const p = (k) => parseFloat(e.style[k]) || 0,
      kx = p('width') / e.width,
      ky = p('height') / e.height;
    n.style.left = p('left') + X * kx + 'px';
    n.style.top = p('top') + Y * ky + 'px';
    n.style.width = W * kx + 'px';
    n.style.height = H * ky + 'px';
    /* gira y crece desde el mismo punto de antes */ n.style.transformOrigin = `${p('width') / 2 - X * kx}px ${p('height') / 2 - Y * ky}px`;
    e.width = e.height = 1;
    return n;
  };
/* la calle ya pintada se guarda: volver a ella es inmediato */ let CALLE_ = null;
const calle = (c) => {
    const k = c.join() + MOV.calidad().toFixed(2);
    if (CALLE_?.k !== k) {
      MOV.solo('calle');
      const e = (CALLE_ = { k });
      e.p = dibujaCalle(c)
        .then((L) => ajusta_(L, 'mercado'))
        .then((L) => {
          e.foto = foto_('mercado', L);
          MOV.olvida();
          return L;
        });
      e.p.catch(() => {
        if (CALLE_ === e) CALLE_ = null;
      });
    }
    return CALLE_.p;
  },
  respira = (q) =>
    new Promise((r) => {
      const f = () => (VIA_ && VIA_ !== q ? setTimeout(f, 120) : r());
      /* en la carga va seguido: no hay nada que frenar */ if (VIA_ === 'carga') {
        setTimeout(r, 0);
        return;
      }
      setTimeout(f, 24);
    });
/* VIA_ = a dónde se está viajando: mientras tanto no se pinta nada más, para que la cámara no dé tirones */ let VIA_ = '';
/* para viajar, las capas de la escena se juntan en una sola imagen (tal como están al empezar sus animaciones); al llegar se cambia por las de verdad y no se nota */
function foto_(id, L) {
  const s = document.createElement('div');
  s.id = id;
  s.className = 'scr ve vuelo_';
  s.style.visibility = 'hidden';
  s.innerHTML = '<div class="mundo_"><div class="esc_"></div></div>';
  const E = s.querySelector('.esc_');
  E.append(...L);
  $('#stage').append(s);
  const q = MOV.calidad(),
    F = document.createElement('canvas'),
    x = F.getContext('2d');
  F.width = Math.ceil(1640 * q);
  F.height = Math.ceil(923 * q);
  F.className = 'foto_';
  for (const e of L) {
    if (!(e instanceof HTMLCanvasElement)) continue;
    const c = getComputedStyle(e),
      o = +c.opacity;
    if (o < 0.004) continue;
    const n = (k) => parseFloat(e.style[k]) || 0,
      t = new DOMMatrix(c.transform === 'none' ? '' : c.transform),
      [ox, oy] = c.transformOrigin.split(' ').map(parseFloat);
    x.setTransform(q, 0, 0, q, 0, 0);
    x.translate(n('left') + ox, n('top') + oy);
    x.transform(t.a, t.b, t.c, t.d, t.e, t.f);
    x.globalAlpha = o;
    x.drawImage(e, -ox, -oy, n('width'), n('height'));
  }
  s.remove();
  return F;
}
/* la pone delante de las capas y las deja dormidas; despierta = las capas vuelven, y la foto se va cuando ya están listas */
function ponFoto_(s, F) {
  if (!F) return;
  const E = s.querySelector('.mundo_>.esc_');
  F.style.left = E.style.left;
  F.style.top = E.style.top;
  E.classList.add('duerme_');
  E.after(F);
  s.despierta = () => {
    E.classList.remove('duerme_');
    s.despierta = null;
    setTimeout(() => F.remove(), 170);
  };
}
async function pintaCalle(v, c) {
  const L = await calle(c);
  if (!v.isConnected) return;
  v.querySelector('.esc_').replaceChildren(...L);
  /* la calle se reutiliza: se deja como nueva, a la vista y con las puertas cerradas (ya colocada, que suelta no suelta sus movimientos) */ for (const e of L) {
    e.style.display = '';
    e.getAnimations().forEach((a) => a instanceof CSSAnimation || a.cancel());
    e.classList.remove('z_on', 'z_ab');
  }
  if (v.classList.contains('vuelo_')) ponFoto_(v, CALLE_?.foto);
  requestAnimationFrame(() => v.classList.add('ve'));
  setTimeout(() => v.classList.add('ve'), 60);
}
async function dibujaCalle(c) {
  const N = [
      'merc_calle',
      ...TIENDAS.flatMap((t) => ['merc_escaparate_' + t.k, 'merc_puerta_' + t.k, 'merc_cartel_' + t.k]),
      ...[1, 2, 3, 4].map((i) => 'merc_luz_' + i),
    ],
    I = Object.fromEntries(await Promise.all(N.map(async (n) => [n, await imagen(n)])));
  await document.fonts?.load?.("700 40px 'Grenze Gotisch'");
  const F = CALLE.f,
    W = 2720,
    H = 1530,
    q = MOV.calidad() * F;
  const zona = (z, k = '', e = 1) => {
      const d = document.createElement('canvas');
      d.width = Math.ceil(z[2] * q * e);
      d.height = Math.ceil(z[3] * q * e);
      d.className = k;
      d.style.cssText = `left:${z[0] * F}px;top:${z[1] * F}px;width:${z[2] * F}px;height:${z[3] * F}px`;
      const x = d.getContext('2d');
      x.setTransform(q * e, 0, 0, q * e, -z[0] * q * e, -z[1] * q * e);
      return [d, x];
    },
    todo = [0, 0, W, H];
  const [TC, tx] = zona(todo),
    pieza = (x, n) => x.drawImage(I[n], ...MZ_[n]);
  /* tiñe una pieza: se pinta lo que sea y se queda solo dentro del dibujo */ const T = (pinta, n) => {
    tx.globalCompositeOperation = 'source-over';
    tx.globalAlpha = 1;
    tx.clearRect(0, 0, W, H);
    pinta(tx);
    tx.globalCompositeOperation = 'destination-in';
    pieza(tx, n);
    tx.globalCompositeOperation = 'source-over';
    return TC;
  };
  const pon = (x, cv, a = 1) => {
      x.globalAlpha = a;
      x.drawImage(cv, 0, 0, W, H);
      x.globalAlpha = 1;
    },
    llano = (x, L, y0 = 0, y1 = H) => {
      const d = x.createLinearGradient(0, y0, 0, y1);
      L.forEach(([u, k]) => d.addColorStop(u, k));
      x.fillStyle = d;
      x.fillRect(0, 0, W, H);
    };
  const poli = (x, P) => {
    x.beginPath();
    P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p));
    x.closePath();
  };
  /* emborrona encogiendo y estirando: vale en todos los navegadores */ const halo = (x, cv, z, n, a) => {
    let s = cv,
      sw = z[2] * q,
      sh = z[3] * q,
      sx = z[0] * q,
      sy = z[1] * q;
    for (let k = Math.max(2, n / 4); ; k = Math.min(n, k * 2)) {
      const m = document.createElement('canvas');
      m.width = Math.max(4, Math.round(z[2] / k));
      m.height = Math.max(4, Math.round(z[3] / k));
      const y = m.getContext('2d');
      y.imageSmoothingQuality = 'high';
      y.drawImage(s, sx, sy, sw, sh, 0, 0, m.width, m.height);
      s = m;
      sx = sy = 0;
      sw = m.width;
      sh = m.height;
      if (k >= n) break;
    }
    x.globalAlpha = a;
    x.imageSmoothingQuality = 'high';
    x.drawImage(s, ...z);
    x.globalAlpha = 1;
  };
  /* bordes que se pierden */ const orilla = (x) => {
    x.globalCompositeOperation = 'destination-in';
    const d = x.createLinearGradient(0, 0, W, 0);
    d.addColorStop(0, '#0000');
    d.addColorStop(0.055, '#000');
    d.addColorStop(0.945, '#000');
    d.addColorStop(1, '#0000');
    x.fillStyle = d;
    x.fillRect(0, 0, W, H);
    const e = x.createLinearGradient(0, 0, 0, H);
    e.addColorStop(0, '#000');
    e.addColorStop(0.86, '#000');
    e.addColorStop(1, '#0000');
    x.fillStyle = e;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over';
  };
  /* 1 · el cielo: aurora entre los tejados */ const CIELO = [
    [640, 0],
    [640, 60],
    [770, 215],
    [806, 215],
    [806, 116],
    [862, 116],
    [868, 180],
    [1010, 150],
    [1050, 146],
    [1096, 260],
    [1128, 400],
    [1180, 560],
    [1192, 590],
    [1232, 590],
    [1240, 540],
    [1300, 350],
    [1400, 152],
    [1500, 200],
    [1622, 250],
    [1626, 166],
    [1716, 170],
    [1720, 260],
    [1790, 240],
    [1856, 118],
    [1960, 140],
    [2070, 100],
    [2130, 40],
    [2140, 0],
  ];
  const [A, a0] = zona(todo, 'cl_'),
    [AP, a] = zona(todo, '', 0.07);
  {
    const au = (x0, al, k1, k2, o) => {
      for (let i = 0; i < 46; i++) {
        const u = i / 45,
          X = 640 + 1500 * u + Math.sin(u * 9 + x0) * 60,
          Y = 330 + Math.sin(u * 6 + x0 * 1.7) * 90 - 120 * u * (1 - u) * 2,
          h = al * (0.55 + 0.45 * Math.sin(i * 2.3 + x0 * 3) ** 2),
          d = a.createLinearGradient(0, Y - h, 0, Y + 40);
        d.addColorStop(0, k1 + '00');
        d.addColorStop(0.55, k1 + o);
        d.addColorStop(0.88, k2 + o);
        d.addColorStop(1, k2 + '00');
        a.fillStyle = d;
        a.fillRect(X - 34, Y - h, 68, h + 40);
      }
    };
    a.globalCompositeOperation = 'lighter';
    au(0, 330, '#8a5cff', '#59d8ff', '30');
    au(2.4, 260, '#d06bff', '#6a8bff', '26');
    a.globalCompositeOperation = 'source-over';
    /* en pequeño y estirada: sin rayas */ a0.imageSmoothingQuality = 'high';
    a0.drawImage(AP, 0, 0, W, H);
  }
  /* 2 · la calle a oscuras, con el cielo recortado */ const [B, b] = zona(todo, 'ba_');
  b.fillStyle = '#05040c';
  b.fillRect(0, 0, W, H);
  {
    const [M, m] = zona(todo, '', 0.25);
    m.fillStyle = '#000';
    poli(m, CIELO);
    m.fill();
    b.globalCompositeOperation = 'destination-out';
    b.imageSmoothingQuality = 'high';
    b.drawImage(M, 0, 0, W, H);
    b.globalCompositeOperation = 'source-over';
  }
  pon(
    b,
    T((x) => {
      llano(x, [
        [0, mezH('#5b4f9a', c[2], 0.28)],
        [0.42, mezH('#3f3676', c[0], 0.24)],
        [0.7, mezH('#4a4486', c[2], 0.22)],
        [1, mezH('#1d1840', c[0], 0.22)],
      ]);
    }, 'merc_calle'),
    0.4,
  );
  /* la luz de los escaparates llega a la fachada y al suelo mojado */ const pega = (x, t, R, al) => {
    const [X, Y] = t.p;
    grad(
      x,
      [X, Y + 30],
      R,
      [
        [0, t.luz + al],
        [
          0.35,
          t.luz +
            Math.round(parseInt(al, 16) * 0.45)
              .toString(16)
              .padStart(2, '0'),
        ],
        [1, t.luz + '00'],
      ],
      1,
      1.15,
    );
  };
  pon(
    b,
    T((x) => {
      x.globalCompositeOperation = 'lighter';
      for (const t of TIENDAS) {
        pega(x, { ...t, luz: mezH('#ffa04a', t.luz, 0.45) }, 520, '8c');
      }
      for (const [X, Y] of [
        [832, 590],
        [1208, 490],
        [1254, 790],
      ])
        grad(x, [X, Y], 260, [
          [0, '#ffb665b0'],
          [0.4, '#ff9a4040'],
          [1, '#ff9a4000'],
        ]);
    }, 'merc_calle'),
    0.62,
  );
  {
    /* reflejos alargados en los adoquines */ pon(
      b,
      T((x) => {
        x.globalCompositeOperation = 'lighter';
        for (const [X, Y, w, l, k] of [
          [1130, 1240, 70, 300, '#ffb066'],
          [1441, 1250, 80, 330, TIENDAS[2].luz],
          [1884, 1330, 90, 300, TIENDAS[3].luz],
          [760, 1330, 90, 280, TIENDAS[1].luz],
          [1290, 1180, 60, 300, '#bfa8ff'],
        ])
          grad(
            x,
            [X, Y],
            1,
            [
              [0, k + '70'],
              [0.5, k + '28'],
              [1, k + '00'],
            ],
            w,
            l,
          );
      }, 'merc_calle'),
      0.55,
    );
  }
  orilla(b);
  await respira('mercado');
  const V = document.createElement('i');
  V.className = 've_';
  const capas = [A, B, V];
  /* 3 · cada tienda: fachada encendida (solo al pasar), escaparate, puerta, rótulo y cartel */
  for (const t of TIENDAS) {
    await respira('mercado');
    const xs = t.zona.map((p) => p[0]),
      x0 = Math.max(0, Math.min(...xs) - 150),
      x1 = Math.min(W, Math.max(...xs) + 150),
      z = [x0, 0, x1 - x0, H],
      cal = mezH('#ffb95a', t.luz, t.k === 'escobas' ? 0.08 : t.k === 'pociones' ? 0.55 : 0.36);
    const [Fa, fa] = zona(z, 'fa_ z_' + t.k);
    pon(
      fa,
      T((x) => {
        llano(x, [
          [0, mezH('#8a7ac8', t.luz, 0.35)],
          [0.5, mezH('#c9b8ff', t.luz, 0.62)],
          [1, mezH('#7a6ab8', t.luz, 0.5)],
        ]);
        x.globalCompositeOperation = 'lighter';
        pega(x, t, 640, 'b0');
      }, 'merc_calle'),
      0.8,
    );
    {
      /* un resplandor que se pierde alrededor, sin recortar la casa */ fa.globalCompositeOperation = 'destination-in';
      const an = x1 - x0 - 300;
      grad(
        fa,
        [(x0 + x1) / 2, 830],
        1,
        [
          [0, '#000'],
          [0.45, '#000000a8'],
          [0.75, '#00000038'],
          [1, '#0000'],
        ],
        an * 0.78,
        640,
      );
      fa.globalCompositeOperation = 'source-over';
    }
    orilla(fa);
    const cristal = (x, vivo) => {
      llano(
        x,
        [
          [0, mezH(cal, '#fff3da', 0.35)],
          [0.55, cal],
          [1, mezH(cal, '#c2521a', 0.3)],
        ],
        MZ_['merc_escaparate_' + t.k][1],
        MZ_['merc_escaparate_' + t.k][1] + MZ_['merc_escaparate_' + t.k][3],
      );
      x.globalCompositeOperation = 'lighter';
      pega(x, { ...t, luz: '#fff0c8' }, vivo ? 420 : 300, vivo ? '90' : '48');
    };
    await respira('mercado');
    const [E, e] = zona(z, 'es_ z_' + t.k);
    {
      T((x) => cristal(x), 'merc_escaparate_' + t.k);
      halo(e, TC, z, 90, 0.55);
      halo(e, TC, z, 26, 0.42);
      pon(e, TC, 0.88);
      const pu = T(
        (x) =>
          llano(
            x,
            [
              [0, mezH(cal, '#7f6bd8', 0.55)],
              [1, mezH('#2c2152', t.luz, 0.25)],
            ],
            850,
            1250,
          ),
        'merc_puerta_' + t.k,
      );
      pon(e, pu, 0.55);
    }
    orilla(e);
    await respira('mercado');
    const [Vi, vi] = zona(z, 'vi_ z_' + t.k);
    {
      T((x) => cristal(x, 1), 'merc_escaparate_' + t.k);
      vi.globalCompositeOperation = 'lighter';
      halo(vi, TC, z, 120, 0.75);
      halo(vi, TC, z, 34, 0.55);
      pon(vi, TC, 0.8);
      T((x) => {
        x.fillStyle = mezH(t.luz, '#ffffff', 0.55);
        x.fillRect(0, 0, W, H);
      }, 'merc_puerta_' + t.k);
      halo(vi, TC, z, 30, 0.8);
      pon(vi, TC, 0.95);
    }
    orilla(vi);
    await respira('mercado');
    /* cartel colgante con su dibujo */ const mc = MZ_['merc_cartel_' + t.k],
      zc = [mc[0] - 70, mc[1] - 70, mc[2] + 140, mc[3] + 140],
      [Ca, ca] = zona(zc, 'ca_ z_' + t.k);
    T((x) => {
      x.fillStyle = mezH('#d9ccff', t.luz, 0.42);
      x.fillRect(0, 0, W, H);
      grad(x, [mc[0] + mc[2] * 0.35, mc[1] + mc[3] * 0.25], mc[2] * 0.9, [
        [0, '#ffffff60'],
        [1, '#ffffff00'],
      ]);
    }, 'merc_cartel_' + t.k);
    pon(ca, TC, 0.3);
    /* nombre en la fachada */ const R = ROTULO[t.k],
      [Ro, ro] = zona([R[0] - 60, Math.min(R[1], R[4]) - 60, R[3] - R[0] + 120, Math.max(R[2], R[5]) - Math.min(R[1], R[4]) + 120], 'ro_ z_' + t.k);
    rotula(ro, t, mezH('#ffffff', t.luz, 0.34), t.luz, q);
    /* la puerta es una pieza aparte: detrás hay un hueco con la luz de dentro, y ella gira sobre sus bisagras */
    const [Q, bis] = PUERTA[t.k],
      px0 = Math.min(...Q.map((p) => p[0])) - 2,
      px1 = Math.max(...Q.map((p) => p[0])) + 2,
      py0 = Math.min(...Q.map((p) => p[1])) - 2,
      py1 = Math.max(...Q.map((p) => p[1])) + 2,
      zp = [px0, py0, px1 - px0, py1 - py0];
    const [Hu, hu] = zona(zp, 'hu_ z_' + t.k);
    hu.save();
    poli(hu, Q);
    hu.clip();
    /* dentro no hay un color plano: penumbra cálida, un farol arriba y el suelo oscuro */ llano(
      hu,
      [
        [0, mezH(cal, '#1a0c14', 0.52)],
        [0.38, mezH(cal, '#1a0c14', 0.3)],
        [0.78, mezH(cal, '#140a16', 0.66)],
        [1, '#0c0714'],
      ],
      py0,
      py1,
    );
    grad(
      hu,
      [bis ? px0 + (px1 - px0) * 0.18 : px1 - (px1 - px0) * 0.18, py0 + (py1 - py0) * 0.36],
      1,
      [
        [0, '#fff1c9e0'],
        [0.35, '#ffd38a80'],
        [1, '#ffb45a00'],
      ],
      (px1 - px0) * 0.5,
      (py1 - py0) * 0.34,
    );
    hu.restore();
    await respira('mercado');
    const [Pu, pu] = zona(zp, 'pu_ z_' + t.k);
    pu.save();
    poli(pu, Q);
    pu.clip();
    pu.fillStyle = '#0b0818';
    pu.fillRect(0, 0, W, H);
    T(
      (x) =>
        llano(
          x,
          [
            [0, mezH('#5b4f9a', t.luz, 0.25)],
            [1, mezH('#3a3170', t.luz, 0.18)],
          ],
          py0,
          py1,
        ),
      'merc_calle',
    );
    pon(pu, TC, 0.8);
    pon(
      pu,
      T(
        (x) =>
          llano(
            x,
            [
              [0, mezH(cal, '#7f6bd8', 0.5)],
              [1, mezH('#3a2c62', t.luz, 0.25)],
            ],
            py0,
            py1,
          ),
        'merc_puerta_' + t.k,
      ),
      0.62,
    );
    pu.restore();
    Pu.style.transformOrigin = `${bis ? 100 : 0}% 42%`;
    Pu.style.setProperty('--g', bis ? -1 : 1);
    await respira('mercado');
    /* luz que sale a la calle al abrirse */ const [Sa, sa] = zona([px0 - 420, py0 - 160, px1 - px0 + 840, py1 - py0 + 520], 'sa_ z_' + t.k);
    pon(
      sa,
      T((x) => {
        const X = (px0 + px1) / 2;
        grad(
          x,
          [X, py1 + 40],
          1,
          [
            [0, '#fff0c8f0'],
            [0.3, cal + 'a0'],
            [1, cal + '00'],
          ],
          330,
          190,
        );
        grad(
          x,
          [X, py0 + 150],
          1,
          [
            [0, cal + '70'],
            [1, cal + '00'],
          ],
          230,
          330,
        );
      }, 'merc_calle'),
      0.85,
    );
    grad(
      sa,
      [(px0 + px1) / 2, (py0 + py1) / 2],
      1,
      [
        [0, '#ffd99a58'],
        [0.4, cal + '26'],
        [1, cal + '00'],
      ],
      250,
      330,
    );
    capas.push(Fa, E, Vi, Ca, Ro, Hu, Pu, Sa);
  }
  /* 4 · farolas */ for (let i = 1; i < 5; i++) {
    const m = MZ_['merc_luz_' + i],
      cx = m[0] + m[2] / 2,
      cy = m[1] + m[3] / 2,
      R = i === 1 ? 250 : 170,
      [L, l] = zona([cx - R, cy - R, R * 2, R * 2], 'lu_ l' + i);
    T((x) => {
      x.fillStyle = '#ffcf86';
      x.fillRect(0, 0, W, H);
      grad(x, [cx, cy], m[2] * 0.8, [
        [0, '#fffaf0'],
        [1, '#ffcf8600'],
      ]);
    }, 'merc_luz_' + i);
    grad(l, [cx, cy], R, [
      [0, '#ffca80a8'],
      [0.12, '#ffb05a60'],
      [0.34, '#ff973826'],
      [1, '#ff8a2a00'],
    ]);
    pon(l, TC);
    capas.push(L);
  }
  return capas;
}
/* para acercarse, toda la calle se junta en una sola imagen (menos la puerta, que se está abriendo): así la tarjeta gráfica mueve una capa y no cuarenta */
function unaSola_(s, k) {
  try {
    const E = s.querySelector('.esc_'),
      L = [...E.querySelectorAll('canvas')].filter((c) => c.width && !(c.classList.contains('z_' + k) && /\b(hu_|pu_|sa_)\b/.test(c.className)));
    if (!L.length) return;
    const q = Math.min(2, Math.max(...L.map((c) => c.width / c.offsetWidth || 0))),
      B = document.createElement('canvas');
    B.width = Math.round(1640 * q);
    B.height = Math.round(923 * q);
    const x = B.getContext('2d');
    x.fillStyle = '#020108';
    x.fillRect(0, 0, B.width, B.height);
    for (const c of L) {
      const z = getComputedStyle(c);
      x.globalAlpha = +z.opacity;
      if (x.globalAlpha < 0.004) continue;
      x.save();
      x.scale(q, q);
      const w = c.offsetWidth,
        h = c.offsetHeight;
      x.translate(c.offsetLeft + w / 2, c.offsetTop + h / 2);
      if (z.transform !== 'none') {
        const m = new DOMMatrix(z.transform);
        x.transform(m.a, m.b, m.c, m.d, m.e, m.f);
      }
      x.drawImage(c, -w / 2, -h / 2, w, h);
      x.restore();
    }
    B.style.cssText = 'left:0;top:0;width:1640px;height:923px';
    B.className = 'todo_';
    E.prepend(B);
    L.forEach((c) => (c.style.display = 'none'));
    s.querySelectorAll('.mundo_ s').forEach((e) => e.remove());
  } catch (e) {
    console.warn(e);
  }
}
/* volando = la cámara viene desde el menú: la calle aparece al fondo sin cortar lo que hay */
function mercado(volando) {
  if (!volando) {
    limpia();
    MUSICA.pon('mercado');
    escenario(false);
    S3.magos.forEach((m) => (m.ver = false));
  }
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'mercado';
  if (volando) {
    s.classList.add('vuelo_');
    s.style.willChange = 'scale,opacity';
  }
  const F = CALLE.f,
    pt = ([x, y]) => `${(CALLE.x + x * F).toFixed(1)}px ${(CALLE.y + y * F).toFixed(1)}px`;
  s.innerHTML = `<div class="mundo_"><div class="esc_" style="left:${CALLE.x}px;top:${CALLE.y}px"></div>${Array.from({ length: 12 }, (_, i) => `<s style="left:${8 + ((i * 37 + 11) % 84)}%;top:${38 + ((i * 23) % 50)}%;animation-duration:${10 + (i % 5) * 2.4}s;animation-delay:${-i * 1.9}s"></s>`).join('')}</div><div class="nie_"></div>${TIENDAS.map((t, i) => `<button class="tnd" data-i="${i}" aria-label="${t.n}. ${t.t}" style="clip-path:polygon(${t.zona.map(pt).join(',')})"></button>`).join('')}${TIENDAS.filter(
    (t) => NUEVO.de(t.k === 'cartas' ? 'puerta' : t.k).length,
  )
    .map((t) => {
      const Q = PUERTA[t.k][0];
      return `<i class="pun_ pup_" role="img" aria-label="Hay algo nuevo en ${t.n}" style="left:${400 + CALLE.x + ((Q[0][0] + Q[1][0]) / 2) * F - 11}px;top:${CALLE.y + Math.min(Q[0][1], Q[1][1]) * F - 34}px"></i>`;
    })
    .join(
      '',
    )}<div class="ent_" aria-hidden="true"></div><button class="btn vol_" data-v>Volver al menú</button><h2 class="tmer">Mercado Mágico</h2><div class="bol_" aria-label="Tus monedas">${mon_(BOL.m)}</div>${
    etapa() === 3
      ? ''
      : equipo()
        ? '<p class="guia_">Ya lo tienes todo. Vuelve al menú y entra en tu Perfil: hay un premio</p>'
        : `<ul class="guia_ lico_" aria-label="Lo que tienes que comprar">${LISTA_()
            .map(
              ([n, d, ya]) =>
                `<li class="${ya ? 'ya_' : ''}"><i></i><b>${n}</b><small>${ya ? (/a$/.test(n) ? 'La tienes' : 'Lo tienes') : 'en ' + d}</small></li>`,
            )
            .join('')}</ul>`
  }`;
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const M = s.querySelector('.mundo_'),
    R = s.querySelector('.ent_');
  let on = -1,
    yendo = false;
  const pu = (i) => s.querySelector('.pu_.z_' + TIENDAS[i].k);
  /* al pasar por encima solo se encienden un poco más sus escaparates; ni cámara ni marcos */
  const mira = (i) => {
    if (yendo || on === i) return;
    on = i;
    s.querySelectorAll('.z_on').forEach((e) => e.classList.remove('z_on'));
    s.classList.toggle('mira', i >= 0);
    R.classList.remove('ve');
    if (i < 0) return;
    const t = TIENDAS[i],
      Q = PUERTA[t.k][0];
    s.querySelectorAll('.z_' + t.k).forEach((e) => e.classList.add('z_on'));
    s.style.setProperty('--l', t.luz);
    R.style.left = CALLE.x + ((Q[0][0] + Q[1][0]) / 2) * F + 'px';
    R.style.top = CALLE.y + Math.max(Q[2][1], Q[3][1]) * F + 14 + 'px';
    R.textContent = cartel_(t);
    R.classList.toggle('no', !abierta(t));
    R.offsetWidth;
    R.classList.add('ve');
    tono(740 + i * 70, 0.5, { v: 0.022, tipo: 'triangle' });
  };
  /* mientras aprendes solo abre lo que te hace falta para jugar */ const abierta = (t) =>
      !!t.abre &&
      (etapa() === 3 ||
        (t.k === 'varitas' && !conVarita()) ||
        (t.k === 'escobas' && !conEscoba()) ||
        (t.k === 'cartas' && !(conMazo() && conMasc()))),
    cartel_ = (t) =>
      abierta(t)
        ? 'Entrar'
        : !t.abre
          ? 'Abre muy pronto'
          : t.k === 'varitas' && conVarita()
            ? 'Ya tienes tu varita'
            : t.k === 'escobas' && conEscoba()
              ? 'Ya tienes tu escoba'
              : t.k === 'cartas' && conMazo()
                ? 'Ya tienes tu mazo'
                : 'Cerrada por ahora';
  const gira = (e, L, o) =>
    e.animate(
      L.map(([a, f]) => ({ transform: `perspective(520px) rotateY(calc(var(--g)*${a}deg))`, ...(f == null ? {} : { offset: f }) })),
      { fill: 'both', ...o },
    );
  const entra = (i) => {
    const t = TIENDAS[i],
      p = pu(i);
    if (yendo) return;
    if (!abierta(t)) {
      /* cerrada: el pomo no cede */ SONP.cerrada();
      if (p && !quieto) gira(p, [[0], [5, 0.18], [0, 0.36], [4, 0.55], [0, 0.74], [0]], { duration: 520, easing: 'ease-out' });
      R.classList.remove('no_');
      R.offsetWidth;
      R.classList.add('no_');
      return;
    }
    yendo = true;
    R.classList.remove('ve');
    s.classList.add('abre_');
    s.querySelectorAll('.z_' + t.k).forEach((e) => e.classList.add('z_ab'));
    SONP.abre();
    if (p)
      /* solo se entorna: por la rendija sale la luz */ gira(
        p,
        [
          [0, 0],
          [5, 0.2],
          [33, 1],
        ],
        { duration: quieto ? 1 : 950, easing: 'cubic-bezier(.45,.05,.3,1)' },
      );
    /* y se entra andando: la cámara va hacia la puerta con el vaivén de los pasos */ const id = juego,
      Q = PUERTA[t.k][0],
      X = CALLE.x + ((Q[0][0] + Q[1][0]) / 2) * F,
      Y = CALLE.y + ((Q[0][1] + Q[2][1]) / 2) * F;
    M.style.transformOrigin = `${X}px ${Y}px`;
    setTimeout(
      () => {
        if (id !== juego) return;
        SONP.pasos();
        if (!quieto) unaSola_(s, t.k);
        if (!quieto)
          M.animate(
            [
              { transform: 'scale(1)' },
              { transform: 'scale(1.10) translateY(4px)' },
              { transform: 'scale(1.28) translateY(-1px)' },
              { transform: 'scale(1.56) translateY(5px)' },
              { transform: 'scale(2) translateY(0)' },
            ],
            { duration: 1250, fill: 'both', easing: 'cubic-bezier(.4,0,.7,1)' },
          );
        s.classList.add('dentro');
      },
      quieto ? 0 : 620,
    );
    setTimeout(
      () => {
        if (id === juego) t.abre();
      },
      quieto ? 200 : 1800,
    );
  };
  s.querySelectorAll('.tnd').forEach((b) => {
    const i = +b.dataset.i;
    b.onpointerenter = (e) => {
      if (e.pointerType !== 'touch') mira(i);
    };
    b.onpointerleave = (e) => {
      if (e.pointerType !== 'touch' && !b.matches(':focus-visible')) mira(-1);
    };
    b.onfocus = () => {
      if (b.matches(':focus-visible')) mira(i);
    };
    b.onblur = () => mira(-1);
    b.onpointerdown = (e) => (dedo = e.pointerType === 'touch');
    /* con el dedo: el primer toque la ilumina, el segundo entra */ b.onclick = () => {
      mira(i);
      entra(i);
    };
  });
  s.querySelector('[data-v]').onclick = () => {
    S.carta();
    titulo();
  };
  pintaCalle(s, TINTAS[sel.p[0].mago.tinta].c).catch((e) => console.error(e));
  return s;
}
/* puerta de madera: pestillo, bisagra que chirría y campanilla; y pasos sobre la tarima */
const SONP = {
  abre: () => {
    tono(1900, 0.03, { tipo: 'square', v: 0.05, a: 0.002 });
    soplo(2600, 900, 0.05, { v: 0.22, q: 2 });
    tono(150, 0.09, { f2: 80, v: 0.2, tipo: 'triangle', en: 0.02 });
    for (let i = 0; i < 9; i++)
      tono(330 + i * 34 + Math.random() * 60, 0.075, {
        f2: 380 + i * 40,
        v: 0.02 + 0.01 * Math.sin(i),
        tipo: 'sawtooth',
        en: 0.16 + i * 0.068,
        vib: [31, 26],
      });
    soplo(700, 1500, 0.5, { v: 0.05, q: 5, en: 0.18, a: 0.1 });
    campanas([2093, 2637, 3136], 0.075, { en: 0.42, d: 1.1, v: 0.04 });
  },
  cerrada: () => {
    for (const e of [0, 0.15]) {
      tono(170, 0.07, { f2: 90, v: 0.17, tipo: 'triangle', en: e });
      soplo(1900, 700, 0.04, { v: 0.16, q: 2, en: e });
      tono(1500, 0.025, { tipo: 'square', v: 0.03, en: e, a: 0.002 });
    }
  },
  pasos: () => {
    for (let i = 0; i < 4; i++) {
      const e = 0.04 + i * 0.29,
        k = 1 - i * 0.13;
      tono(i % 2 ? 104 : 92, 0.11, { f2: 48, v: 0.3 * k, tipo: 'triangle', en: e, a: 0.004 });
      soplo(i % 2 ? 620 : 520, 170, 0.09, { v: 0.26 * k, tipo: 'lowpass', en: e, a: 0.004 });
      soplo(2300, 1200, 0.03, { v: 0.05 * k, en: e + 0.012, q: 1.5 });
      tono(i % 2 ? 104 : 92, 0.06, { f2: 60, v: 0.12 * k, tipo: 'triangle', en: e + 0.075 });
    }
  },
};
