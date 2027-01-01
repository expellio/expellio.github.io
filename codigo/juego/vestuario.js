/* ═════════════ VESTUARIO Y PASEO ═════════════
   Los dibujos se tiñen UNA vez en un lienzo y luego solo se mueven o se atenúan: así no se repinta nada en cada fotograma */
const mezH = (a, b, t) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
const IMGS = {},
  imagen = (n) =>
    (IMGS[n] ??= new Promise((r, e) => {
      const i = new Image();
      i.onload = () => r(i);
      i.onerror = () => {
        delete IMGS[n];
        e(Error('No carga ' + n));
      };
      i.src = window.FONDO[n];
    }));
const VW = 1080,
  VH = 951,
  L1 = [296, 174],
  L2 = [754, 340]; /* tamaño del vestuario y centro de cada farolillo */
/* lienzo de una zona [x,y,ancho,alto] que se dibuja siempre en medidas del vestuario entero */
function lienzo(z, q, k = '') {
  const c = document.createElement('canvas');
  c.width = Math.ceil(z[2] * q);
  c.height = Math.ceil(z[3] * q);
  c.className = k;
  c.style.cssText = `left:${z[0]}px;top:${z[1]}px;width:${z[2]}px;height:${z[3]}px`;
  const x = c.getContext('2d');
  x.setTransform(q, 0, 0, q, -z[0] * q, -z[1] * q);
  return [c, x];
}
const grad = (x, [X, Y], R, L, ex = 1, ey = 1) => {
  x.save();
  x.translate(X, Y);
  x.scale(ex, ey);
  const d = x.createRadialGradient(0, 0, 0, 0, 0, R);
  L.forEach(([u, c]) => d.addColorStop(u, c));
  x.fillStyle = d;
  x.fillRect(-3000, -3000, 6000, 6000);
  x.restore();
};
const recta = (x, L) => {
  const d = x.createLinearGradient(0, 0, 0, VH);
  L.forEach(([u, c]) => d.addColorStop(u, c));
  x.fillStyle = d;
  x.fillRect(0, 0, VW, VH);
};
const recorta = (x, im) => {
  x.globalCompositeOperation = 'destination-in';
  x.drawImage(im, 0, 0, VW, VH);
  x.globalCompositeOperation = 'source-over';
};
/* los bordes se pierden en la oscuridad */
const borde = (x) => {
  x.globalCompositeOperation = 'destination-in';
  grad(
    x,
    [VW * 0.5, VH * 0.47],
    1,
    [
      [0, '#000'],
      [0.6, '#000'],
      [1, '#0000'],
    ],
    VW * 0.56,
    VH * 0.62,
  );
  x.globalCompositeOperation = 'source-over';
};
const CALOR = [
  [0, '#ffcb80'],
  [0.18, '#ffb55cb8'],
  [0.42, '#ff9d3e66'],
  [0.7, '#ff8a2a24'],
  [1, '#ff8a2a00'],
];
/* el interior ya pintado se guarda: entrar en otra tienda no lo vuelve a pintar. Se pinta a trocitos, para no dar tirones */
let VEST_ = null;
const vest_ = (c) => {
  const k = c.join() + MOV.llena().toFixed(3);
  if (VEST_?.k !== k) {
    MOV.solo('vest');
    const e = (VEST_ = { k });
    e.p = pintaVest(c, () => VEST_ === e).then((L) => {
      MOV.olvida();
      return L;
    });
    e.p.catch(() => {
      if (VEST_ === e) VEST_ = null;
    });
  }
  return VEST_.p;
};
async function pintaVest(c, vivo) {
  const [re, iz, de, ci, cr] = await Promise.all(['resto', 'izq', 'der', 'cintas', 'cristal'].map((n) => imagen('vest_' + n))),
    para = async () => {
      await respira('tienda');
      if (!vivo()) throw 0;
    };
  await para();
  const q = MOV.calidad(1.5, 0.9),
    todo = [0, 0, VW, VH],
    tmp = lienzo(todo, q),
    T = (pinta, im) => {
      const x = tmp[1];
      x.clearRect(0, 0, VW, VH);
      pinta(x);
      recorta(x, im);
      return tmp[0];
    },
    pon = (x, cv, a) => {
      x.globalAlpha = a;
      x.drawImage(cv, 0, 0, VW, VH);
      x.globalAlpha = 1;
    };
  /* 1 · escaparate de noche, con el hierro de los farolillos y la sombra que recorta al mago */ const [A, a] = lienzo(todo, q);
  pon(
    a,
    T((x) => {
      recta(x, [
        [0, mezH('#14102a', c[2], 0.55)],
        [1, mezH('#0a0716', c[0], 0.45)],
      ]);
      grad(
        x,
        [VW * 0.495, VH * 0.4],
        1,
        [
          [0, mezH('#c9d4ff', c[3], 0.45)],
          [1, mezH('#c9d4ff', c[3], 0.45) + '00'],
        ],
        VW * 0.3,
        VH * 0.4,
      );
    }, re),
    0.34,
  );
  grad(
    a,
    [520, 455],
    1,
    [
      [0, '#000000d6'],
      [0.4, '#000000b4'],
      [0.72, '#00000054'],
      [1, '#0000'],
    ],
    310,
    500,
  );
  await para();
  pon(
    a,
    T((x) => {
      for (const [l, w, h] of [
        [L1, 88, 118],
        [L2, 74, 112],
      ])
        grad(
          x,
          [l[0], l[1] - 14],
          1,
          [
            [0, '#ffc070'],
            [0.62, '#ffb05c90'],
            [1, '#ffb05c00'],
          ],
          w,
          h,
        );
    }, re),
    0.6,
  );
  borde(a);
  await para();
  /* 2 · muebles y la luz que les llega */ const [B, b] = lienzo(todo, q);
  for (const im of [iz, de])
    pon(
      b,
      T(
        (x) =>
          recta(x, [
            [0, mezH('#2a2046', c[0], 0.55)],
            [0.85, mezH('#0c0818', c[0], 0.3)],
            [1, mezH('#0c0818', c[0], 0.3)],
          ]),
        im,
      ),
      0.42,
    );
  borde(b);
  const luz = (im, l, R, z, k) => {
    const [C, x] = lienzo(z, q, k);
    x.drawImage(
      T((y) => grad(y, l, R, CALOR), im),
      0,
      0,
      VW,
      VH,
    );
    borde(x);
    return C;
  };
  await para();
  const W1 = luz(iz, L1, 340, [0, 0, 300, 560], 'k1_ m_'),
    W2 = luz(de, L2, 330, [770, 20, 310, 680], 'k2_ m_');
  await para();
  /* 3 · cristales encendidos con su halo */ const far = (l, R, z, k, rx, ry) => {
      const [C, x] = lienzo(z, q, k);
      x.drawImage(
        T((y) => {
          y.fillStyle = '#ffb95a';
          y.fillRect(0, 0, VW, VH);
          grad(
            y,
            [l[0], l[1] + 6],
            1,
            [
              [0, '#fff6de'],
              [0.45, '#ffe2a4'],
              [1, '#ffb95a'],
            ],
            rx,
            ry,
          );
        }, cr),
        0,
        0,
        VW,
        VH,
      );
      x.globalCompositeOperation = 'destination-over';
      grad(x, l, R, [
        [0, '#ffc87a90'],
        [0.14, '#ffb05a50'],
        [0.34, '#ff973822'],
        [0.55, '#ff8a2a0e'],
        [1, '#ff8a2a00'],
      ]);
      return C;
    },
    F1 = far(L1, 200, [96, -26, 400, 400], 'k1_', 30, 36),
    F2 = far(L2, 170, [584, 170, 340, 340], 'k2_', 24, 30);
  await para();
  /* 4 · cuerda y cintas */ const cu = (z, k) => {
      const [C, x] = lienzo(z, q, k);
      x.globalAlpha = 0.62;
      x.drawImage(
        T(
          (y) =>
            recta(y, [
              [0, mezH('#1a1230', c[0], 0.4)],
              [1, mezH('#3a2c58', c[0], 0.62)],
            ]),
          ci,
        ),
        0,
        0,
        VW,
        VH,
      );
      return C;
    },
    Q1 = cu([380, 30, 70, 160], 'cu_'),
    Q2 = cu([630, 30, 100, 280], 'ci_');
  return [
    [A, F1, F2],
    [B, W1, W2],
    [Q1, Q2],
  ];
}
function vestuario() {
  const v = document.createElement('div');
  v.id = 'vest';
  v.setAttribute('aria-hidden', 'true');
  v.innerHTML = `<div class="pl_ p1"></div><div class="pl_ p2"></div><div class="pl_ p3"></div>${Array.from({ length: 9 }, (_, i) => `<s style="left:${(i * 61 + 17) % 94}%;top:${(i * 37 + 20) % 78}%;animation-duration:${9 + (i % 5) * 2.3}s;animation-delay:${-i * 1.7}s"></s>`).join('')}`;
  $('#tres').before(v);
  /* se mueve muy poquito con el ratón; si el ordenador va justo, nada */ if (!quieto && !NIV) {
    v.mueve = (e) => {
      const a = e.clientX / innerWidth - 0.5,
        b = e.clientY / innerHeight - 0.5;
      [2, 5, 9].forEach((k, i) => (v.children[i].style.transform = `translate3d(${(-a * k).toFixed(1)}px,${(-b * k * 0.45).toFixed(1)}px,0)`));
    };
    addEventListener('pointermove', v.mueve, { passive: true });
  }
  v.tinta = async (c) => {
    const yo = (v.n = (v.n || 0) + 1),
      L = await vest_(c).catch(() => null);
    if (!L || yo !== v.n || !v.isConnected) return;
    L.forEach((x, i) => v.children[i].replaceChildren(...x));
    requestAnimationFrame(() => v.classList.add('ve'));
    setTimeout(() => v.classList.add('ve'), 60);
  };
  return v;
}
/* el suelo del perfil: un trozo que encaja consigo mismo y se desliza sin fin bajo los pies */
const SUELO = { p: 708, h: 409, y: 733 };
async function suelo(c) {
  $('#suelo')?.remove();
  const d = document.createElement('div');
  d.id = 'suelo';
  d.setAttribute('aria-hidden', 'true');
  $('#tres').before(d);
  const im = await imagen('suelo').catch(() => null);
  if (!im || !d.isConnected) return;
  const n = Math.ceil(2700 / SUELO.p) + 1,
    q = Math.min(1.5, Math.max(0.7, escala * (devicePixelRatio || 1)), 8000 / (n * SUELO.p)),
    C = document.createElement('canvas');
  C.width = Math.round(n * SUELO.p * q);
  C.height = Math.round(SUELO.h * q);
  C.style.cssText = `width:${n * SUELO.p}px;height:${SUELO.h}px`;
  const x = C.getContext('2d');
  for (let i = 0; i < n; i++) x.drawImage(im, Math.round(i * SUELO.p * q), 0, Math.ceil(SUELO.p * q), C.height);
  /* oscuro y del color de la tinta: la hierba pilla algo de luz, lo de abajo se pierde */ x.globalCompositeOperation = 'multiply';
  const g = x.createLinearGradient(0, 0, 0, C.height);
  g.addColorStop(0, mezH('#3a3347', c[2], 0.13));
  g.addColorStop(0.14, mezH('#28232f', c[0], 0.1));
  g.addColorStop(0.42, mezH('#16131b', c[0], 0.06));
  g.addColorStop(1, '#040308');
  x.fillStyle = g;
  x.fillRect(0, 0, C.width, C.height);
  x.globalCompositeOperation = 'destination-in';
  const m = document.createElement('canvas');
  m.width = C.width;
  m.height = C.height;
  const y = m.getContext('2d');
  for (let i = 0; i < n; i++) y.drawImage(im, Math.round(i * SUELO.p * q), 0, Math.ceil(SUELO.p * q), C.height);
  x.drawImage(m, 0, 0);
  d.append(C);
}
/* probar la magia: dibuja una figura, se le enciende un símbolo en la varita y se apaga. No lanza nada a nadie */
const MUESTRAS = ['astro', 'caracol', 'ocho', 'triang', 'nudo', 'corona', 'flor', 'diana', 'lazo', 'ese'];
let ultM = '';
function pruebaMagia(M) {
  if (M.gesto === 'muestra' && M.cola.length) return;
  let f;
  do f = MUESTRAS[rnd(MUESTRAS.length)];
  while (f === ultM);
  ultM = f;
  GESTO.muestra = [
    ['flo', 0.18],
    ['flo', 0.95, 0, 0, f],
    ['orb', 0.34, 0, 'muestra'],
    ['orb', 1.35],
    ['guardia', 0.7],
  ];
  M.vel = 1;
  M.vel2 = 1;
  const a = S3.mags[M.i];
  a.velFx = 1;
  a.falla = null;
  a.blanco = null;
  M.haz('muestra');
  S.traza('muestra', 1.1);
  const id = juego;
  setTimeout(() => {
    if (id === juego && MUSICA.suena !== 'elige') VOZ.muestra();
  }, 1130);
}
VOZ.muestra = () => {
  campanas([659, 880, 1175, 1568, 1976], 0.06, { d: 1.1, v: 0.06 });
  soplo(1400, 6800, 0.5, { v: 0.07, q: 2, a: 0.25 });
  campanas([1568, 1175], 0.09, { en: 1.25, d: 0.5, v: 0.035 });
};
