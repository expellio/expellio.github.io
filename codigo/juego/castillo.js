/* ═════════════ EL CASTILLO ═════════════ la gran sala. Se pinta una vez como la calle del mercado; luego solo laten las luces, el fuego y los rayos de luna */
const CZ_ = {
  cas_sala: [39, 5, 2629, 1501],
  cas_rosa: [1251, 380, 214, 315],
  cas_vizq: [151, 525, 365, 411],
  cas_vder: [2202, 519, 362, 430],
  cas_atril: [1280, 733, 158, 239],
  est_i: [254, 391, 643, 1179],
  est_ip: [426, 759, 298, 414],
  est_d: [1808, 315, 650, 1253],
  est_dp: [1975, 740, 363, 355],
};
/* fuegos: [x, y de la base de la llama, tamaño] en medidas del dibujo (2720×1530). El lado derecho es casi un espejo del izquierdo */
const BRASAS = [
    [481, 944, 60],
    [758, 902, 38],
    [901, 892, 28],
    [2239, 942, 60],
    [1963, 902, 38],
    [1821, 890, 28],
  ],
  VELAS = [
    [933, 908, 15],
    [972, 911, 13],
    [1005, 896, 12],
    [1025, 888, 11],
    [1051, 948, 11],
    [1075, 980, 10],
    [1787, 914, 15],
    [1747, 911, 13],
    [1713, 896, 12],
    [1695, 884, 11],
    [1673, 963, 11],
    [1647, 964, 10],
  ],
  VATRIL = [
    [1288, 743, 11],
    [1303, 734, 11],
    [1416, 734, 11],
    [1432, 744, 11],
  ];
let CASA_ = null;
const casa_ = (c) => {
  const k = c.join() + MOV.calidad().toFixed(2);
  if (CASA_?.k !== k) {
    MOV.solo('casa');
    const e = (CASA_ = { k });
    e.p = pintaSala(c)
      .then((L) => ajusta_(L, 'castillo'))
      .then((L) => {
        e.foto = foto_(
          'castillo',
          L.filter((x) => !x.classList.contains('es_')),
        );
        MOV.olvida();
        return L;
      });
    e.p.catch(() => {
      if (CASA_ === e) CASA_ = null;
    });
  }
  return CASA_.p;
};
async function pintaSala(c) {
  const N = Object.keys(CZ_),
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
    [TC, tx] = zona(todo),
    pieza = (x, n) => x.drawImage(I[n], ...CZ_[n]);
  /* tiñe: se pinta lo que sea y se queda solo dentro del dibujo */ const T = (pinta, ...n) => {
    tx.globalCompositeOperation = 'source-over';
    tx.globalAlpha = 1;
    tx.clearRect(0, 0, W, H);
    pinta(tx);
    tx.globalCompositeOperation = 'destination-in';
    if (n.length === 1) pieza(tx, n[0]);
    else {
      const [M, m] = zona(todo);
      n.forEach((k) => pieza(m, k));
      tx.drawImage(M, 0, 0, W, H);
    }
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
    },
    poli = (x, P) => {
      x.beginPath();
      P.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p));
      x.closePath();
    },
    esp = (P) => P.map(([x, y]) => [W - x, y]);
  /* formas blandas: se pintan en pequeño y al estirarlas no tienen borde */ const blando = (x, pinta, a, e = 0.035) => {
    const [S, s] = zona(todo, '', e);
    pinta(s);
    x.globalAlpha = a;
    x.imageSmoothingQuality = 'high';
    x.drawImage(S, 0, 0, W, H);
    x.globalAlpha = 1;
  };
  const orilla = (x) => {
    x.globalCompositeOperation = 'destination-in';
    const d = x.createLinearGradient(0, 0, W, 0);
    [
      [0, '#0000'],
      [0.07, '#000'],
      [0.93, '#000'],
      [1, '#0000'],
    ].forEach((p) => d.addColorStop(...p));
    x.fillStyle = d;
    x.fillRect(0, 0, W, H);
    const e = x.createLinearGradient(0, 0, 0, H);
    [
      [0, '#0006'],
      [0.12, '#000'],
      [0.84, '#000'],
      [1, '#0000'],
    ].forEach((p) => e.addColorStop(...p));
    x.fillStyle = e;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over';
  };
  const FRIO = mezH('#8fb8ff', c[3], 0.22),
    MALVA = mezH('#8a6cf0', c[0], 0.25);
  /* 1 · bruma de la nave: la piedra se recorta sobre ella */ const [N0, n0] = zona(todo, 'cn_');
  n0.fillStyle = '#04030b';
  n0.fillRect(0, 0, W, H);
  grad(
    n0,
    [1360, 620],
    1,
    [
      [0, mezH('#2c3f8c', c[2], 0.25) + 'c0'],
      [0.35, mezH('#2b2470', c[0], 0.25) + '80'],
      [1, '#0a082000'],
    ],
    1050,
    720,
  );
  grad(
    n0,
    [1360, 250],
    1,
    [
      [0, MALVA + '30'],
      [1, MALVA + '00'],
    ],
    900,
    300,
  );
  /* 2 · la piedra: fría arriba y al fondo, más cálida en el suelo */ const [B, b] = zona(todo, 'cb_');
  pon(
    b,
    T((x) => {
      llano(x, [
        [0, mezH('#4a4392', c[2], 0.25)],
        [0.38, mezH('#4b4390', c[0], 0.22)],
        [0.68, mezH('#4d4384', c[2], 0.18)],
        [1, mezH('#221b46', c[0], 0.2)],
      ]);
      grad(
        x,
        [1360, 640],
        1,
        [
          [0, mezH('#8ea6ff', c[3], 0.2) + 'a0'],
          [1, '#8ea6ff00'],
        ],
        760,
        560,
      );
    }, 'cas_sala'),
    0.44,
  );
  await respira('castillo');
  /* alfombra y estandartes: las dos casas, una a cada lado */ const ALF = [
      [1228, 1062],
      [1492, 1062],
      [1742, 1500],
      [978, 1500],
    ],
    E1 = [
      [1106, 604],
      [1176, 604],
      [1176, 792],
      [1144, 822],
      [1106, 782],
    ],
    E2 = [
      [393, 543],
      [463, 558],
      [463, 857],
      [427, 795],
      [393, 857],
    ],
    E3 = [
      [695, 632],
      [735, 643],
      [735, 846],
      [714, 808],
      [697, 848],
    ],
    [CL, OS] = [CASAS.clar.c, CASAS.oscu.c];
  pon(
    b,
    T((x) => {
      x.save();
      poli(x, ALF);
      x.clip();
      llano(
        x,
        [
          [0, '#5c1c48'],
          [0.5, '#651d49'],
          [1, '#260d26'],
        ],
        1050,
        1500,
      );
      x.restore();
      for (const [P, k] of [
        [E1, CL],
        [E2, CL],
        [E3, CL],
        [esp(E1), OS],
        [esp(E2), OS],
        [esp(E3), OS],
      ]) {
        x.save();
        poli(x, P);
        x.clip();
        llano(
          x,
          [
            [0, mezH(k, '#120a2c', 0.45)],
            [1, mezH(k, '#120a2c', 0.12)],
          ],
          540,
          860,
        );
        x.restore();
      }
    }, 'cas_sala'),
    0.8,
  );
  /* luz de luna que entra por los lados y dibuja las ventanas en el suelo */ pon(
    b,
    T((x) => {
      x.globalCompositeOperation = 'lighter';
      blando(
        x,
        (s) => {
          s.fillStyle = FRIO;
          for (const f of [(P) => P, esp])
            for (const P of [
              [
                [520, 1160],
                [640, 1130],
                [860, 1240],
                [720, 1290],
              ],
              [
                [660, 1120],
                [770, 1095],
                [1010, 1195],
                [880, 1235],
              ],
              [
                [640, 1060],
                [700, 1045],
                [840, 1095],
                [770, 1118],
              ],
            ]) {
              poli(s, f(P));
              s.fill();
            }
        },
        0.2,
        0.045,
      );
      grad(
        x,
        [1360, 1120],
        1,
        [
          [0, mezH(FRIO, '#e7b8ff', 0.35) + 'a0'],
          [0.5, FRIO + '30'],
          [1, FRIO + '00'],
        ],
        330,
        250,
      );
      for (const X of [232, 2488])
        grad(
          x,
          [X, 760],
          1,
          [
            [0, FRIO + '70'],
            [1, FRIO + '00'],
          ],
          230,
          330,
        );
      grad(
        x,
        [1360, 540],
        1,
        [
          [0, FRIO + '90'],
          [1, FRIO + '00'],
        ],
        300,
        360,
      );
    }, 'cas_sala'),
    0.62,
  );
  orilla(b);
  await respira('castillo');
  /* 3 · la luz del fuego en la piedra, en tres grupos que parpadean por separado */ const fuego = (L, k, R) => {
    const [C, x] = zona(todo, k);
    pon(
      x,
      T((y) => {
        y.globalCompositeOperation = 'lighter';
        for (const [X, Y, r] of L) {
          const z = (r / 60) * R;
          grad(
            y,
            [X, Y - 20],
            1,
            [
              [0, '#ffd08ad8'],
              [0.22, '#ff9c4690'],
              [0.55, '#ff7a2a34'],
              [1, '#ff6a1a00'],
            ],
            z,
            z * 1.05,
          );
          grad(
            y,
            [X, Y + z * 0.45],
            1,
            [
              [0, '#ffb05a80'],
              [1, '#ff7a2a00'],
            ],
            z * 1.1,
            z * 0.36,
          );
        }
      }, 'cas_sala'),
      0.62,
    );
    /* y un poco de aire encendido */ for (const [X, Y, r] of L)
      grad(x, [X, Y - r * 0.4], r * 4.2, [
        [0, '#ffbe6e66'],
        [0.3, '#ff96402a'],
        [1, '#ff7a2a00'],
      ]);
    orilla(x);
    return C;
  };
  const F1 = fuego([BRASAS[0], BRASAS[4], BRASAS[2]], 'cf_ f1', 430),
    F2 = fuego([BRASAS[3], BRASAS[1], BRASAS[5]], 'cf_ f2', 430),
    F3 = fuego(
      [
        [965, 905, 34],
        [1062, 962, 22],
        [1755, 908, 34],
        [1660, 962, 22],
      ],
      'cf_ f3',
      420,
    );
  await respira('castillo');
  /* 4 · vidrieras: colores de aurora, con su halo */ const [V, v] = zona(todo, 'cv_');
  const vid = T(
    (x) => {
      const d = x.createLinearGradient(1251, 0, 1465, 0);
      [
        [0, '#5fd8ff'],
        [0.2, '#7d8cff'],
        [0.38, '#c98bff'],
        [0.5, '#ffd9f4'],
        [0.62, '#ff9be0'],
        [0.8, '#8f8cff'],
        [1, '#5fe6e0'],
      ].forEach((p) => d.addColorStop(...p));
      x.fillStyle = d;
      x.fillRect(1240, 370, 240, 340);
      grad(
        x,
        [1360, 420],
        1,
        [
          [0, '#fffaf0'],
          [0.5, '#ffe6b8'],
          [1, '#ffd9f400'],
        ],
        46,
        46,
      );
      const e = x.createLinearGradient(0, 380, 0, 700);
      e.addColorStop(0.3, '#fff0');
      e.addColorStop(1, '#ffffff66');
      x.fillStyle = e;
      x.fillRect(1240, 370, 240, 340);
      for (const X of [120, 2180]) {
        const g = x.createLinearGradient(0, 520, 0, 945);
        [
          [0, '#d9c2ff'],
          [0.25, mezH(FRIO, '#b48bff', 0.45)],
          [0.6, FRIO],
          [1, mezH(FRIO, '#dff6ff', 0.5)],
        ].forEach((p) => g.addColorStop(...p));
        x.fillStyle = g;
        x.fillRect(X, 510, 420, 450);
      }
    },
    'cas_rosa',
    'cas_vizq',
    'cas_vder',
  );
  blando(v, (s) => s.drawImage(vid, 0, 0, W, H), 0.75, 0.03);
  blando(v, (s) => s.drawImage(vid, 0, 0, W, H), 0.55, 0.1);
  pon(v, vid, 0.95);
  await respira('castillo');
  /* 5 · rayos de luna: del rosetón hacia la alfombra y de cada ventana hacia dentro */ const rayo = (k, L) => {
    const [C, x] = zona(todo, k, 0.12);
    for (const [P, k1, a, y0, y1] of L) {
      const d = x.createLinearGradient(0, y0, 0, y1);
      d.addColorStop(0, k1 + a);
      d.addColorStop(
        0.55,
        k1 +
          Math.round(parseInt(a, 16) * 0.4)
            .toString(16)
            .padStart(2, '0'),
      );
      d.addColorStop(1, k1 + '00');
      x.fillStyle = d;
      poli(x, P);
      x.fill();
    }
    return C;
  };
  const cen = ['#7fd8ff', '#a79bff', '#ffc4ec', '#c69bff', '#7fe6e0'].map((k, i) => [
      [
        [1262 + i * 40, 470],
        [1294 + i * 40, 470],
        [1010 + i * 178, 1330],
        [850 + i * 170, 1330],
      ],
      k,
      '42',
      470,
      1330,
    ]),
    R1 = rayo('cr_ r1', cen),
    lado = [
      [
        [165, 600],
        [250, 560],
        [1010, 1330],
        [560, 1390],
      ],
      FRIO,
      '50',
      560,
      1370,
    ],
    lad2 = [
      [
        [470, 640],
        [516, 620],
        [1090, 1200],
        [860, 1240],
      ],
      FRIO,
      '40',
      620,
      1230,
    ],
    R2 = rayo('cr_ r2', [lado, lad2]),
    R3 = rayo('cr_ r3', [
      [esp(lado[0]), ...lado.slice(1)],
      [esp(lad2[0]), ...lad2.slice(1)],
    ]);
  /* 6 · el atril: bronce y oro, el libro con luz propia. Dos versiones: como está y al mirarlo */ const za = [1060, 560, 600, 560],
    atril = (k, on) => {
      const [C, x] = zona(za, k);
      if (on)
        grad(
          x,
          [1360, 776],
          1,
          [
            [0, '#f0e6ffa0'],
            [0.25, '#c9b4ff5c'],
            [0.6, '#8fc4ff26'],
            [1, '#8fc4ff00'],
          ],
          270,
          210,
        );
      else
        grad(
          x,
          [1360, 780],
          1,
          [
            [0, '#d9ccff48'],
            [1, '#a07cff00'],
          ],
          150,
          120,
        );
      const t = T((y) => {
        llano(
          y,
          [
            [0, on ? '#fff4d6' : '#f3d9a4'],
            [0.32, on ? '#ffe0a0' : '#d9a860'],
            [1, on ? '#d99a58' : '#8a5a3e'],
          ],
          730,
          975,
        );
        grad(
          y,
          [1360, 778],
          1,
          [
            [0, on ? '#ffffff' : '#ece2ff'],
            [0.7, on ? '#e9e0ff' : '#cdbcf6c8'],
            [1, '#cdbcf600'],
          ],
          70,
          40,
        );
      }, 'cas_atril');
      if (on) blando(x, (s) => s.drawImage(t, 0, 0, W, H), 0.8, 0.1);
      pon(x, t, on ? 1 : 0.92);
      return C;
    };
  /* detrás del atril la piedra queda oscura, para que se lea */ const [S0, s0] = zona([1180, 640, 360, 360], 'cs_');
  grad(
    s0,
    [1360, 850],
    1,
    [
      [0, '#05030ed0'],
      [0.5, '#05030e90'],
      [1, '#05030e00'],
    ],
    120,
    150,
  );
  await respira('castillo');
  /* 7 · los dos caballeros de piedra, en primer plano: fríos arriba, con el fuego de los braseros en el borde. Dos versiones: como están y al mirarlos */
  const talla = (pinta, n) => {
    tx.globalCompositeOperation = 'source-over';
    tx.globalAlpha = 1;
    tx.clearRect(0, 0, W, H);
    pinta(tx);
    tx.globalCompositeOperation = 'multiply';
    pieza(tx, n);
    tx.globalCompositeOperation = 'destination-in';
    pieza(tx, n);
    tx.globalCompositeOperation = 'source-over';
    return TC;
  };
  const estatua = (n, p, k, on) => {
    const d = n === 'est_d',
      e = CZ_[n],
      cx = e[0] + e[2] / 2,
      D = d ? -1 : 1,
      z = [e[0] - 190, e[1] - 90, e[2] + 380, H - e[1] + 90],
      [C, x] = zona(z, 'es_ ' + k);
    if (!on)
      grad(
        x,
        [cx, 980],
        1,
        [
          [0, '#04030bc8'],
          [0.55, '#04030b86'],
          [1, '#04030b00'],
        ],
        470,
        640,
      );
    else
      grad(
        x,
        [cx, 900],
        1,
        [
          [0, MALVA + '5a'],
          [0.6, FRIO + '1c'],
          [1, FRIO + '00'],
        ],
        500,
        640,
      );
    pon(
      x,
      talla((y) => {
        llano(
          y,
          on
            ? [
                [0, '#8b9be2'],
                [0.4, '#6d64bf'],
                [0.75, '#433887'],
                [1, '#1c1446'],
              ]
            : [
                [0, mezH('#5f6db6', c[3], 0.15)],
                [0.38, mezH('#474290', c[2], 0.15)],
                [0.72, mezH('#29215c', c[0], 0.15)],
                [1, '#0e0926'],
              ],
          e[1],
          H,
        );
        y.globalCompositeOperation = 'lighter';
        /* la vidriera, por dentro; la luna, por fuera; el fuego, por abajo */ grad(
          y,
          [cx + D * 330, 620],
          1,
          [
            [0, '#7fc8ff' + (on ? '6a' : '4a')],
            [1, '#7fc8ff00'],
          ],
          260,
          420,
        );
        grad(
          y,
          [cx - D * 330, 560],
          1,
          [
            [0, '#b48bff' + (on ? '58' : '38')],
            [1, '#b48bff00'],
          ],
          240,
          380,
        );
        for (const s of [-1, 1])
          grad(
            y,
            [cx + s * 330, 960],
            1,
            [
              [0, '#ff9a5a' + (on ? '66' : '50')],
              [1, '#ff7a2a00'],
            ],
            210,
            260,
          );
        y.globalCompositeOperation = 'source-over';
      }, n),
      on ? 1 : 0.97,
    );
    /* lo que llevan en las manos */ const q = CZ_[p],
      mx = q[0] + q[2] / 2,
      my = q[1] + q[3] / 2;
    grad(
      x,
      [mx, my],
      1,
      d
        ? [
            [0, on ? '#f0e4ffc8' : '#cbb6ff8c'],
            [0.4, on ? '#b99cff60' : '#a888ff38'],
            [1, '#a07cff00'],
          ]
        : [
            [0, on ? '#cbb6ff90' : '#b29cf070'],
            [0.45, '#9a80e82c'],
            [1, '#a07cff00'],
          ],
      on ? 360 : 310,
      on ? 360 : 310,
    );
    pon(
      x,
      T((y) => {
        llano(
          y,
          d
            ? on
              ? [
                  [0, '#ffffff'],
                  [1, '#dcc8ff'],
                ]
              : [
                  [0, '#fbf6ff'],
                  [1, '#cbb8fb'],
                ]
            : on
              ? [
                  [0, '#efe6ff'],
                  [1, '#b9a8ee'],
                ]
              : [
                  [0, '#d9cdf8'],
                  [1, '#9d8cda'],
                ],
          q[1],
          q[1] + q[3],
        );
      }, p),
      1,
    );
    x.strokeStyle = x.fillStyle = '#1c1148';
    x.lineCap = x.lineJoin = 'round';
    if (d) {
      /* la lista de tareas, torcida como la tablilla */ const A = [2176, 878],
        B = [2314, 870],
        C_ = [2100, 1077];
      /* se dibuja sobre un papel recto de 100×140 y se inclina con las esquinas de su marco */ x.save();
      x.transform((B[0] - A[0]) / 100, (B[1] - A[1]) / 100, (C_[0] - A[0]) / 140, (C_[1] - A[1]) / 140, ...A);
      [
        [82, 1],
        [70, 1],
        [46, 0],
        [40, 0],
        [44, 0],
      ].forEach(([u, ok], i) => {
        const y = 17 + i * 25;
        x.lineWidth = 3;
        x.strokeRect(9, y - 7, 14, 14);
        if (ok) {
          x.lineWidth = 4;
          x.beginPath();
          x.moveTo(11, y - 1);
          x.lineTo(16, y + 5);
          x.lineTo(27, y - 10);
          x.stroke();
        }
        x.lineWidth = 4;
        x.beginPath();
        x.moveTo(33, y);
        x.lineTo(u, y);
        x.stroke();
      });
      x.restore();
    } else {
      /* el pergamino: un título y unas líneas */ const P = CZ_.est_ip,
        x0 = P[0] + 46,
        x1 = P[0] + P[2] - 46,
        cx_ = (x0 + x1) / 2;
      x.globalAlpha = 0.9;
      x.save();
      x.translate(cx_, 848);
      x.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 - Math.PI / 2,
          r = i % 2 ? 7 : 23;
        x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
      }
      x.closePath();
      x.fill();
      x.restore();
      x.lineWidth = 7;
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(cx_ + s * 38, 848);
        x.lineTo(cx_ + s * 88, 848);
        x.stroke();
      }
      x.lineWidth = 5;
      [
        [62, 62],
        [40, 40],
        [36, 36],
        [40, 40],
        [66, 30],
      ].forEach(([a, b], i) => {
        const y = 895 + i * 27;
        x.beginPath();
        x.moveTo(cx_ - a - 20, y);
        x.lineTo(cx_ + b + 20, y);
        x.stroke();
      });
      x.globalAlpha = 1;
    }
    /* las piernas se pierden en lo oscuro: así no se ve dónde acaba el dibujo */ x.globalCompositeOperation = 'source-atop';
    {
      const g = x.createLinearGradient(0, 1330, 0, 1525);
      g.addColorStop(0, '#02010800');
      g.addColorStop(1, '#020108');
      x.fillStyle = g;
      x.fillRect(z[0], 1330, z[2], 220);
    }
    x.globalCompositeOperation = 'source-over';
    return C;
  };
  const E1_ = estatua('est_i', 'est_ip', 'ei0_', 0),
    E2_ = estatua('est_i', 'est_ip', 'ei1_', 1);
  await respira('castillo');
  return [
    N0,
    B,
    F1,
    F2,
    F3,
    V,
    R1,
    R2,
    R3,
    S0,
    atril('ca1_', 0),
    atril('ca2_', 1),
    E1_,
    E2_,
    estatua('est_d', 'est_dp', 'ed0_', 0),
    estatua('est_d', 'est_dp', 'ed1_', 1),
  ];
}
/* volando = la cámara entra por el portón: la sala aparece detrás de la puerta sin cortar lo que hay */
function castillo(volando) {
  if (volando !== true) {
    limpia();
    MUSICA.pon('inicio');
    escenario(false);
    S3.magos.forEach((m) => (m.ver = false));
  }
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'castillo';
  if (volando === true) {
    s.classList.add('vuelo_');
    s.style.willChange = 'scale,opacity';
  }
  const F = CALLE.f,
    L = (X, Y, r, k, i) =>
      `<b class="${k}" style="left:${(X * F).toFixed(1)}px;top:${(Y * F).toFixed(1)}px;--r:${(r * F).toFixed(1)}px;--d:${-((i * 0.37) % 1.3).toFixed(2)}s;--v:${(0.62 + ((i * 0.13) % 0.4)).toFixed(2)}s"><i></i></b>`;
  s.innerHTML = `<div class="mundo_"><div class="esc_" style="left:${CALLE.x}px;top:${CALLE.y}px"></div><div class="fue_" style="left:${CALLE.x}px;top:${CALLE.y}px">${BRASAS.map(([x, y, r], i) => L(x - r * 0.3, y + 2, r * 0.78, 'lla_ gr_', i * 3) + L(x + r * 0.3, y + 2, r * 0.7, 'lla_ gr_ inv', i * 3 + 1) + L(x, y + 3, r * 1.12, 'lla_ gr_', i * 3 + 2)).join('')}${[...VELAS, ...VATRIL].map(([x, y, r], i) => L(x, y, r, 'lla_ ve_la', i + 20)).join('')}</div><div class="esta_" style="left:${CALLE.x}px;top:${CALLE.y}px"></div>${Array.from({ length: 26 }, (_, i) => `<s style="left:${18 + ((i * 41 + 7) % 66)}%;top:${30 + ((i * 29) % 58)}%;animation-duration:${11 + (i % 6) * 2.6}s;animation-delay:${-i * 1.7}s"></s>`).join('')}</div><div class="nie_"></div><button class="atr_" aria-label="Acercarse al libro"></button><button class="cab_ cz_" data-e="i" aria-label="Novedades"></button><button class="cab_ cd_" data-e="d" aria-label="Misiones"></button><div class="ent_" aria-hidden="true">Acercarse</div><div class="ent_ enc_" data-t="i" aria-hidden="true">${etapa() < 3 ? CANDADO + 'Cerrado por ahora' : 'Novedades'}</div><div class="ent_ enc_" data-t="d" aria-hidden="true">${etapa() < 3 ? CANDADO + 'Cerrado por ahora' : 'Misiones'}</div><i class="pun_ pci_" aria-hidden="true"></i><i class="pun_ pcd_" aria-hidden="true"></i><div class="luzl_" aria-hidden="true"></div><button class="btn vol_" data-v>Volver al menú</button><h2 class="tmer">El Castillo</h2>${conOrden() ? '' : '<p class="guia_">Acércate al libro para unirte a una orden</p>'}`;
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const M = s.querySelector('.mundo_'),
    A = s.querySelector('.atr_'),
    R = s.querySelector('.ent_'),
    X = CALLE.x + 1360 * F,
    Y = CALLE.y + 776 * F;
  let yendo = false;
  R.style.left = X + 'px';
  R.style.top = CALLE.y + 985 * F + 'px';
  const mira = (v) => {
    if (yendo || s.classList.contains('mira') === v) return;
    s.classList.toggle('mira', v);
    R.classList.toggle('ve', v);
    if (v) {
      tono(880, 0.6, { v: 0.02, tipo: 'triangle' });
      tono(1320, 0.7, { v: 0.012, tipo: 'triangle', en: 0.05 });
    }
  };
  A.onpointerenter = () => mira(true);
  A.onpointerleave = () => {
    if (!A.matches(':focus-visible')) mira(false);
  };
  A.onfocus = () => {
    if (A.matches(':focus-visible')) mira(true);
  };
  A.onblur = () => mira(false);
  /* te acercas al libro: la sala crece y, a medio camino, el atril de cerca toma el relevo */
  A.onclick = () => {
    if (yendo) return;
    yendo = true;
    const id = juego;
    R.classList.remove('ve');
    s.classList.add('mira', 'cerca');
    M.style.transformOrigin = `${X}px ${Y}px`;
    soplo(300, 1500, 1.3, { v: 0.09, q: 1, a: 0.6 });
    campanas([784, 988, 1175, 1568], 0.16, { en: 0.5, d: 1.6, v: 0.035 });
    const an = quieto
      ? null
      : M.animate(
          [
            { transform: 'none', easing: 'cubic-bezier(.55,0,.75,.6)' },
            { transform: 'scale(3)', offset: 0.6, easing: 'cubic-bezier(.3,.3,.5,1)' },
            { transform: 'scale(6.5)' },
          ],
          { duration: 2000, fill: 'both' },
        );
    setTimeout(
      () => {
        if (id !== juego) return;
        abreLibro(s, M, () => {
          if (conOrden()) s.querySelector('.guia_')?.remove();
          s.classList.remove('cerca');
          if (an) {
            an.updatePlaybackRate(-1.7);
            an.play();
            an.onfinish = () => an.cancel();
          }
          setTimeout(
            () => {
              if (id === juego) {
                yendo = false;
                if (!A.matches(':hover')) s.classList.remove('mira');
                else R.classList.add('ve');
              }
            },
            quieto ? 0 : 1150,
          );
        });
      },
      quieto ? 60 : 1080,
    );
  };
  /* los caballeros */ const premio_ = () => {
    s.classList.toggle('hay_', etapa() === 3 && MISION.premios() > 0);
    s.classList.toggle('hayn_', etapa() === 3 && notasNuevas());
  };
  premio_();
  s.querySelectorAll('.cab_').forEach((b) => {
    const k = b.dataset.e,
      t = s.querySelector(`[data-t="${k}"]`),
      f = CZ_['est_' + k];
    t.style.left = CALLE.x + (f[0] + f[2] / 2) * F + 'px';
    t.style.top = CALLE.y + 1290 * F + 'px';
    const v = (on) => {
      if (yendo && on) return;
      if (s.classList.contains('m' + k + '_') === on) return;
      s.classList.toggle('m' + k + '_', on);
      t.classList.toggle('ve', on);
      if (on) tono(k === 'd' ? 660 : 330, 0.5, { v: 0.018, tipo: 'triangle' });
    };
    b.onpointerenter = () => v(true);
    b.onpointerleave = () => v(false);
    b.onfocus = () => {
      if (b.matches(':focus-visible')) v(true);
    };
    b.onblur = () => v(false);
    b.onclick = () => {
      if (yendo || $('.ov')) return;
      if (etapa() < 3) {
        S.mal();
        t.classList.remove('no_');
        t.offsetWidth;
        t.classList.add('no_');
        return;
      }
      const cl = k === 'i' ? 'ennot_' : 'enmis_';
      s.classList.add(cl);
      t.classList.remove('ve');
      (k === 'i' ? notas : misiones)(() => {
        s.classList.remove(cl);
        premio_();
        v(b.matches(':hover'));
      });
    };
  });
  s.querySelector('[data-v]').onclick = () => {
    S.carta();
    titulo();
  };
  casa_(TINTAS[sel.p[0].mago.tinta].c)
    .then((L) => {
      if (!s.isConnected) return;
      const es = L.filter((e) => e.classList.contains('es_'));
      s.querySelector('.mundo_>.esc_').replaceChildren(...L.filter((e) => !es.includes(e)));
      s.querySelector('.esta_').replaceChildren(...es);
      if (s.classList.contains('vuelo_')) ponFoto_(s, CASA_?.foto);
      requestAnimationFrame(() => s.classList.add('ve'));
      setTimeout(() => s.classList.add('ve'), 60);
      /* el libro se va pintando mientras miras */ setTimeout(() => {
        if (s.isConnected) libro_(TINTAS[sel.p[0].mago.tinta].c).catch(() => {});
      }, 900);
    })
    .catch((e) => console.error(e));
  return s;
}
