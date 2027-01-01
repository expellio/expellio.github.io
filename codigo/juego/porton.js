/* ═════════════ EL PORTÓN DEL CASTILLO ═════════════ muro con farolillos y dos hojas de puerta sueltas. Lo usa el viaje del menú a la sala: el hueco es de verdad, detrás se ve la sala */
const PZ_ = { por_muro: [45, 13, 2669, 1508], por_faroles: [161, 494, 2398, 166], por_izq: [1080, 358, 278, 858], por_der: [1361, 358, 285, 858] },
  FAROLES = [
    [211, 572, 62],
    [721, 615, 50],
    [1999, 615, 50],
    [2506, 572, 62],
  ];
/* contorno de la puerta: por ahí se ve el interior */ const HUECO_ = (x) => {
  x.beginPath();
  x.moveTo(1092, 1222);
  x.lineTo(1092, 700);
  x.bezierCurveTo(1098, 560, 1180, 440, 1361, 366);
  x.bezierCurveTo(1540, 440, 1626, 560, 1634, 700);
  x.lineTo(1634, 1222);
  x.closePath();
};
let PORTON_ = null;
const porton_ = (c) => {
  const k = c.join() + MOV.calidad().toFixed(2);
  if (PORTON_?.k !== k) {
    MOV.solo('porton');
    const e = (PORTON_ = { k });
    e.p = pintaPorton(c);
    e.p.catch(() => {
      if (PORTON_ === e) PORTON_ = null;
    });
  }
  return PORTON_.p;
};
async function pintaPorton(c) {
  const N = Object.keys(PZ_),
    I = Object.fromEntries(await Promise.all(N.map(async (n) => [n, await imagen(n)]))),
    F = CALLE.f,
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
    todo = [0, 0, W, H],
    [TC, tx] = zona(todo);
  const T = (pinta, n) => {
      tx.globalCompositeOperation = 'source-over';
      tx.globalAlpha = 1;
      tx.clearRect(0, 0, W, H);
      pinta(tx);
      tx.globalCompositeOperation = 'destination-in';
      tx.drawImage(I[n], ...PZ_[n]);
      tx.globalCompositeOperation = 'source-over';
      return TC;
    },
    pon = (x, cv, a = 1) => {
      x.globalAlpha = a;
      x.drawImage(cv, 0, 0, W, H);
      x.globalAlpha = 1;
    },
    llano = (x, L, y0, y1) => {
      const d = x.createLinearGradient(0, y0, 0, y1);
      L.forEach(([u, k]) => d.addColorStop(u, k));
      x.fillStyle = d;
      x.fillRect(0, 0, W, H);
    };
  const M_ = (k, n = 0, a = 0.22) => mezH(k, c[n], a),
    FRIO = mezH('#8fb8ff', c[3], 0.22);
  /* 1 · el muro: negro de noche con los cantos deshechos, piedra violeta y luna desde arriba */ const [B, b] = zona(todo, 'pm_');
  b.fillStyle = '#04030b';
  b.fillRect(0, 0, W, H);
  grad(
    b,
    [1360, 520],
    1,
    [
      [0, M_('#2f2a78', 2) + 'c0'],
      [1, '#0a082000'],
    ],
    1000,
    700,
  );
  pon(
    b,
    T((x) => {
      llano(
        x,
        [
          [0, M_('#6a62c4', 2)],
          [0.45, M_('#5a4fae')],
          [0.8, M_('#4b4492', 2)],
          [1, M_('#241c4c')],
        ],
        0,
        H,
      );
      grad(
        x,
        [1360, 60],
        1,
        [
          [0, FRIO + 'c0'],
          [1, FRIO + '00'],
        ],
        760,
        420,
      );
      /* la aurora resbala por el arco */ for (const [X, k] of [
        [960, '#5fe8d2'],
        [1180, '#7fb0ff'],
        [1540, '#b07cff'],
        [1760, '#e07cff'],
      ])
        grad(
          x,
          [X, 330],
          1,
          [
            [0, k + '58'],
            [1, k + '00'],
          ],
          190,
          430,
        );
      grad(
        x,
        [1360, 1330],
        1,
        [
          [0, M_('#8a7cf0') + '90'],
          [1, '#8a7cf000'],
        ],
        620,
        190,
      );
    }, 'por_muro'),
    0.56,
  );
  await respira('castillo');
  const borde = (x) => {
      x.globalCompositeOperation = 'destination-in';
      const d = x.createLinearGradient(0, 0, W, 0);
      [
        [0, '#0000'],
        [0.1, '#000'],
        [0.9, '#000'],
        [1, '#0000'],
      ].forEach((p) => d.addColorStop(...p));
      x.fillStyle = d;
      x.fillRect(0, 0, W, H);
      const e = x.createLinearGradient(0, 0, 0, H);
      [
        [0, '#0000'],
        [0.16, '#000'],
        [0.84, '#000'],
        [1, '#0000'],
      ].forEach((p) => e.addColorStop(...p));
      x.fillStyle = e;
      x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'source-over';
    },
    agujero = (x) => {
      x.globalCompositeOperation = 'destination-out';
      HUECO_(x);
      x.fillStyle = '#000';
      x.fill();
      x.globalCompositeOperation = 'source-over';
    };
  borde(b);
  agujero(b);
  /* 2 · los farolillos y el charco de luz que dejan en la piedra */ const [L, l] = zona(todo);
  pon(
    l,
    T((x) => {
      for (const [X, Y, r] of FAROLES) {
        grad(
          x,
          [X, Y],
          1,
          [
            [0, '#ffd08ae0'],
            [0.25, '#ffa04e80'],
            [0.6, '#ff7a3a28'],
            [1, '#ff6a1a00'],
          ],
          r * 6.4,
          r * 7,
        );
        grad(
          x,
          [X, 1180],
          1,
          [
            [0, '#ffb06a48'],
            [1, '#ff7a2a00'],
          ],
          r * 6,
          r * 2,
        );
      }
    }, 'por_muro'),
    0.62,
  );
  for (const [X, Y, r] of FAROLES)
    grad(
      l,
      [X, Y],
      1,
      [
        [0, '#ffd79a80'],
        [0.3, '#ffa04e30'],
        [1, '#ff7a2a00'],
      ],
      r * 3.6,
      r * 3.6,
    );
  pon(
    l,
    T((x) => {
      for (const [X, Y, r] of FAROLES)
        grad(
          x,
          [X, Y + 10],
          1,
          [
            [0, '#fffbe8'],
            [0.5, '#ffe0a0'],
            [1, '#ffb050'],
          ],
          r * 1.1,
          r * 1.5,
        );
    }, 'por_faroles'),
    1,
  );
  borde(l);
  agujero(l);
  /* muro y luz van en la misma imagen */ b.globalCompositeOperation = 'source-over';
  b.globalAlpha = 0.93;
  b.drawImage(L, 0, 0, W, H);
  b.globalAlpha = 1;
  await respira('castillo');
  /* 3 · las dos hojas: madera de noche, como el atril, con un reflejo de aurora */ const hoja = (n, k) => {
    const z = PZ_[n].map((v, i) => v + [-4, -4, 8, 8][i]),
      [C, x] = zona(z, k);
    x.save();
    HUECO_(x);
    x.clip();
    x.fillStyle = '#07051a';
    x.fillRect(...z);
    x.restore();
    x.globalAlpha = 0.86;
    x.drawImage(
      T((y) => {
        llano(
          y,
          [
            [0, M_('#8478e0', 2)],
            [0.4, M_('#6256b8')],
            [1, M_('#332a74')],
          ],
          358,
          1216,
        );
        grad(
          y,
          [1361, 640],
          1,
          [
            [0, '#8fd8ff70'],
            [0.5, '#b08cff38'],
            [1, '#b08cff00'],
          ],
          250,
          420,
        );
      }, n),
      0,
      0,
      W,
      H,
    );
    x.globalAlpha = 1;
    return C;
  };
  /* 4 · la luz de dentro sobre el umbral, para cuando se abre */ const [U, u] = zona(todo, 'pu_', 0.25);
  pon(
    u,
    T((x) => {
      grad(
        x,
        [1361, 900],
        1,
        [
          [0, '#ffe0b8d0'],
          [0.4, '#c9a0ff78'],
          [1, '#8a6cf000'],
        ],
        430,
        560,
      );
    }, 'por_muro'),
    0.9,
  );
  u.save();
  u.beginPath();
  [
    [1092, 1216],
    [1634, 1216],
    [2080, 1530],
    [640, 1530],
  ].forEach((p, i) => u[i ? 'lineTo' : 'moveTo'](...p));
  u.closePath();
  u.clip();
  const s = u.createLinearGradient(0, 1216, 0, 1530);
  s.addColorStop(0, '#ffe3c470');
  s.addColorStop(1, '#b08cff00');
  u.fillStyle = s;
  u.fillRect(0, 1200, W, 340);
  u.restore();
  agujero(u);
  L.width = L.height = 1;
  return { muro: B, umbral: U, izq: hoja('por_izq', 'ph_ hi_'), der: hoja('por_der', 'ph_ hd_') };
}
