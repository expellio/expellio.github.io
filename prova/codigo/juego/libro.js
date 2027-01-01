/* ═════════════ EL LIBRO DEL ATRIL ═════════════ el atril visto de cerca: se llega desde la gran sala y se vuelve a ella.
   Preparado para el test: PAG.izq es donde irá el símbolo de la orden (Oscura o de la Luz) y PAG.der donde se firmará. Son las cuatro esquinas de cada página en la pantalla de 1600×900 */
const LZ_ = {
    fondo: [19, 6, 2675, 1509],
    madera: [206, 252, 2347, 1171],
    hojas: [410, 356, 1901, 921],
    papel: [517, 312, 1696, 912],
    tinta: [568, 124, 281, 270],
    oro: [19, 386, 2680, 1144],
    cera: [209, 188, 2301, 230],
    cinta: [1965, 1262, 69, 130],
  },
  PAG = {
    izq: [
      [388, 210],
      [784, 215],
      [792, 668],
      [306, 680],
    ],
    der: [
      [816, 215],
      [1216, 206],
      [1306, 676],
      [808, 668],
    ],
  };
let LIBRO_ = null;
const libro_ = (c) => {
  const k = c.join() + MOV.calidad().toFixed(2);
  if (LIBRO_?.k !== k) {
    MOV.solo('libro');
    const e = (LIBRO_ = { k });
    e.p = pintaLibro(c).then((L) => (Array.isArray(L) ? ajusta_(L, 'libro') : L));
    e.p.catch(() => {
      if (LIBRO_ === e) LIBRO_ = null;
    });
  }
  return LIBRO_.p;
};
async function pintaLibro(c) {
  const N = Object.keys(LZ_),
    I = Object.fromEntries(await Promise.all(N.map(async (n) => [n, await imagen('lib_' + n)]))),
    F = CALLE.f,
    W = 2720,
    H = 1530,
    K = W / 1800,
    q = MOV.calidad() * F;
  const lona = (k = '', e = 1) => {
      const d = document.createElement('canvas');
      d.width = Math.ceil(W * q * e);
      d.height = Math.ceil(H * q * e);
      d.className = k;
      d.style.cssText = `left:0;top:0;width:${W * F}px;height:${H * F}px`;
      const x = d.getContext('2d');
      x.setTransform(q * e, 0, 0, q * e, 0, 0);
      return [d, x];
    },
    [TC, tx] = lona();
  /* los puntos van en medidas de 1800 de ancho, que es como los medí */ const P = (L) => L.map(([x, y]) => [x * K, y * K]),
    esp = (L) => L.map(([x, y]) => [1800 - x, y]),
    poli = (x, L) => {
      x.beginPath();
      P(L).forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p));
      x.closePath();
    },
    vert = (x, L, y0, y1) => {
      const d = x.createLinearGradient(0, y0 * K, 0, y1 * K);
      L.forEach(([u, k]) => d.addColorStop(u, k));
      return d;
    },
    zona = (x, L, k) => {
      poli(x, L);
      x.fillStyle = k;
      x.fill();
    },
    luz = (x, X, Y, L, rx, ry) => grad(x, [X * K, Y * K], 1, L, rx * K, (ry || rx) * K);
  /* cada pieza se tiñe por separado: el color no se sale nunca de su trazo */ const T = (pinta, ...n) => {
      tx.globalCompositeOperation = 'source-over';
      tx.globalAlpha = 1;
      tx.clearRect(0, 0, W, H);
      pinta(tx);
      tx.globalCompositeOperation = 'destination-in';
      if (n.length === 1) tx.drawImage(I[n[0]], ...LZ_[n[0]]);
      else {
        const [M, m] = lona();
        n.forEach((k) => m.drawImage(I[k], ...LZ_[k]));
        tx.drawImage(M, 0, 0, W, H);
      }
      tx.globalCompositeOperation = 'source-over';
      return TC;
    },
    pon = (x, cv, a = 1) => {
      x.globalAlpha = a;
      x.drawImage(cv, 0, 0, W, H);
      x.globalAlpha = 1;
    },
    todo = (x, k) => {
      x.fillStyle = k;
      x.fillRect(0, 0, W, H);
    };
  const FRIO = mezH('#8fb8ff', c[3], 0.22),
    lados = (f) => [(L) => L, esp].forEach(f);
  const M_ = (k, n = 0, a = 0.2) => mezH(k, c[n], a);
  /* 1 · la misma sala que se ve de lejos: violeta y azul, con la luna en las ventanas */ const [N0, n0] = lona('cn_');
  luz(
    n0,
    900,
    300,
    [
      [0, M_('#3a4fb0', 2, 0.25) + 'c8'],
      [0.45, M_('#35298a') + '80'],
      [1, '#0a082000'],
    ],
    980,
    560,
  );
  const [B, b] = lona('cb_');
  pon(
    b,
    T((x) => {
      todo(
        x,
        vert(
          x,
          [
            [0, M_('#5448ac', 2)],
            [0.5, M_('#564aa8')],
            [1, M_('#2c2464')],
          ],
          0,
          1012,
        ),
      );
      luz(
        x,
        900,
        80,
        [
          [0, M_('#8ea6ff', 3) + 'b0'],
          [1, '#8ea6ff00'],
        ],
        620,
        300,
      );
      lados((f) => {
        const X = f([[135, 470]])[0][0];
        luz(
          x,
          X,
          470,
          [
            [0, FRIO + '80'],
            [1, FRIO + '00'],
          ],
          190,
          260,
        );
        zona(
          x,
          f([
            [98, 340],
            [172, 340],
            [172, 622],
            [98, 622],
          ]),
          vert(
            x,
            [
              [0, '#dcc4ff'],
              [0.3, M_('#a99bff', 3)],
              [1, '#a5dcff'],
            ],
            340,
            620,
          ),
        );
      });
    }, 'fondo'),
    0.62,
  );
  lados((f) => {
    const X = f([[135, 470]])[0][0];
    luz(
      b,
      X,
      470,
      [
        [0, FRIO + '3c'],
        [1, FRIO + '00'],
      ],
      130,
      210,
    );
  });
  await respira('libro');
  /* la aurora flota en la nave, detrás del atril: dos cortinas que se mueven a distinto ritmo */ const aurora = (k, n, d) => {
    const [C, x] = lona(k, 0.07),
      CO = ['#5fe8d2', '#6fb8ff', '#a07cff', '#e07cff', '#7ff0e0', '#8a6cf0'];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        X = 150 + 1500 * u,
        h = 230 + 120 * Math.sin(i * 2.1 + d),
        y = 330 + 50 * Math.sin(u * 7 + d * 2),
        q = CO[(i * 5 + d) % 6];
      /* cada pliegue: brillo abajo que se deshace hacia arriba */ luz(
        x,
        X,
        y - h * 0.35,
        [
          [0, q + '66'],
          [0.4, q + '38'],
          [1, q + '00'],
        ],
        (1500 / n) * 1.1,
        h,
      );
      luz(
        x,
        X,
        y - 10,
        [
          [0, q + '70'],
          [1, q + '00'],
        ],
        (1500 / n) * 0.9,
        70,
      );
    }
    return C;
  };
  /* 2 · el atril: madera de noche, bronce de luna y papel que brilla un poco por sí mismo */ const [A, a] = lona('lib_at'),
    CUERPO_ = [
      [352, 168],
      [1446, 168],
      [1524, 420],
      [1642, 850],
      [1664, 880],
      [1654, 940],
      [144, 940],
      [136, 852],
      [178, 846],
      [262, 480],
    ];
  luz(
    a,
    900,
    600,
    [
      [0, '#04030bb8'],
      [0.75, '#04030b70'],
      [1, '#04030b00'],
    ],
    900,
    500,
  );
  zona(a, CUERPO_, '#07051a');
  pon(
    a,
    T((x) => {
      todo(
        x,
        vert(
          x,
          [
            [0, M_('#6a5cc4')],
            [0.45, M_('#4a3f96', 2)],
            [0.86, M_('#2f2668')],
            [0.9, M_('#6456b8')],
            [1, M_('#1d1748')],
          ],
          168,
          940,
        ),
      );
      luz(
        x,
        900,
        170,
        [
          [0, '#9fd0ffa0'],
          [1, '#9fd0ff00'],
        ],
        520,
        100,
      );
    }, 'madera'),
    0.9,
  );
  pon(
    a,
    T(
      (x) =>
        todo(
          x,
          vert(
            x,
            [
              [0, '#a49ae0'],
              [0.5, '#8a80cc'],
              [1, '#5f569e'],
            ],
            240,
            842,
          ),
        ),
      'hojas',
    ),
    0.9,
  );
  pon(
    a,
    T((x) => {
      const d = x.createLinearGradient(344 * K, 0, 1462 * K, 0);
      [
        [0, '#93c9ea'],
        [0.13, '#b4d6f6'],
        [0.34, '#dcd8fa'],
        [0.45, '#aaa0e0'],
        [0.495, '#5d52a4'],
        [0.505, '#5d52a4'],
        [0.55, '#aaa0e0'],
        [0.66, '#e6d4fa'],
        [0.88, '#d3bdf4'],
        [1, '#b79ce8'],
      ].forEach((p) => d.addColorStop(...p));
      todo(x, d);
      todo(
        x,
        vert(
          x,
          [
            [0, '#3a2f8a78'],
            [0.2, '#3a2f8a00'],
            [0.74, '#3a2f8a00'],
            [1, '#2c236e80'],
          ],
          204,
          812,
        ),
      );
      for (let i = 0; i < 20; i++) {
        const X = 370 + ((i * 613) % 1060),
          Y = 250 + ((i * 197) % 500),
          r = 90 + ((i * 53) % 130);
        luz(
          x,
          X,
          Y,
          [
            [0, ['#7fe6e01c', '#c58bff1e', '#7fb0ff1c'][i % 3]],
            [1, '#7fb0ff00'],
          ],
          r,
          r * 0.7,
        );
      }
      x.lineWidth = 1.2;
      for (let i = 0; i < 130; i++) {
        const X = (360 + ((i * 389.7) % 1080)) * K,
          Y = (225 + ((i * 151.3) % 560)) * K,
          g = (i * 2.4) % 6.28;
        x.strokeStyle = i % 2 ? '#4a3f9a1c' : '#ffffff26';
        x.beginPath();
        x.moveTo(X, Y);
        x.quadraticCurveTo(X + Math.cos(g) * 12, Y + Math.sin(g) * 8, X + Math.cos(g + 0.7) * 26, Y + Math.sin(g + 0.7) * 16);
        x.stroke();
      }
    }, 'papel'),
    0.8,
  );
  pon(
    a,
    T((x) => {
      todo(
        x,
        vert(
          x,
          [
            [0, '#c8f2ff'],
            [0.45, '#7fb4f4'],
            [0.8, '#7a62dc'],
            [1, '#4a3f96'],
          ],
          80,
          264,
        ),
      );
      luz(
        x,
        470,
        205,
        [
          [0, '#d58bffc0'],
          [1, '#a06bff00'],
        ],
        56,
        34,
      );
    }, 'tinta'),
    0.95,
  );
  luz(
    a,
    470,
    190,
    [
      [0, '#8fb8ff40'],
      [1, '#8fb8ff00'],
    ],
    130,
  );
  pon(
    a,
    T((x) => {
      todo(
        x,
        vert(
          x,
          [
            [0, '#f6dca0'],
            [0.2, '#d9b382'],
            [0.44, '#93799f'],
            [0.73, '#e6c590'],
            [0.86, '#b08fa6'],
            [1, '#5f4f94'],
          ],
          256,
          1012,
        ),
      );
    }, 'oro'),
    0.92,
  );
  pon(
    a,
    T(
      (x) =>
        todo(
          x,
          vert(
            x,
            [
              [0, '#fff3dc'],
              [0.28, '#ecd8ea'],
              [1, '#9d8cd4'],
            ],
            124,
            278,
          ),
        ),
      'cera',
    ),
    0.95,
  );
  pon(
    a,
    T(
      (x) =>
        todo(
          x,
          vert(
            x,
            [
              [0, '#d47cff'],
              [1, '#6a34b0'],
            ],
            830,
            925,
          ),
        ),
      'cinta',
    ),
    0.95,
  );
  await respira('libro');
  /* 3 · las velas solo calientan lo que tienen al lado */ const vela = (k, X) => {
    const [C, x] = lona(k);
    pon(
      x,
      T(
        (y) => {
          luz(
            y,
            X,
            135,
            [
              [0, '#ffd9a0c8'],
              [0.3, '#ffac6e5c'],
              [0.65, '#e07cff1c'],
              [1, '#e07cff00'],
            ],
            330,
            330,
          );
        },
        ...N,
      ),
      0.55,
    );
    luz(
      x,
      X,
      88,
      [
        [0, '#ffe0ac78'],
        [0.35, '#ffa86a2c'],
        [1, '#c98bff00'],
      ],
      190,
    );
    return C;
  };
  /* 4 · el resplandor que sube del libro */ const [R, r] = lona('lib_re', 0.06);
  luz(
    r,
    900,
    420,
    [
      [0, '#dccfff4c'],
      [0.5, '#9fb8ff22'],
      [1, '#8fc4ff00'],
    ],
    700,
    520,
  );
  const [V, v] = lona('co_', 0.25);
  luz(
    v,
    900,
    480,
    [
      [0, '#02010800'],
      [0.66, '#02010800'],
      [1, '#02010870'],
    ],
    1150,
    760,
  );
  return [N0, B, aurora('au1_', 13, 0), aurora('au2_', 9, 3), A, vela('cf_ f1', 182), vela('cf_ f2', 1622), R, V];
}
/* humo de aurora, como el que sueltan los magos: sale de los cantos del atril, del tintero y de las velas, sube despacio, se retuerce y se deshace. Cada hilo se calcula entero en cada fotograma, así nunca se ensucia */
function humoLibro(c) {
  const W = 480,
    H = 270,
    k = W / 1800,
    v = document.createElement('canvas');
  v.width = W;
  v.height = H;
  v.className = 'humo_';
  const X = v.getContext('2d'),
    CO = ['#5fe8d2', '#6fb8ff', '#a07cff', '#e08cff', mezH('#8fd0ff', c[3], 0.3)].map((q) => {
      const d = document.createElement('canvas');
      d.width = d.height = 48;
      const x = d.getContext('2d'),
        g = x.createRadialGradient(24, 24, 0, 24, 24, 24);
      [
        [0, q + 'ff'],
        [0.35, q + '8c'],
        [0.7, q + '2a'],
        [1, q + '00'],
      ].forEach((p) => g.addColorStop(...p));
      x.fillStyle = g;
      x.fillRect(0, 0, 48, 48);
      return d;
    });
  const P = [],
    pon = (x, y, f, r = 1, vi = 3.4) => P.push([x * k, y * k, f, r, vi]);
  for (let i = 0; i < 13; i++) pon(376 + i * 87, 178, 1);
  for (let i = 0; i < 4; i++) {
    pon(330 - i * 42, 250 + i * 150, 0.8);
    pon(1470 + i * 42, 250 + i * 150, 0.8);
  }
  pon(470, 96, 1.3, 0.7);
  pon(900, 225, 1.1);
  pon(600, 232, 0.5, 1.2, 4);
  pon(1200, 232, 0.5, 1.2, 4);
  for (const [x, y] of [
    [222, 822],
    [1578, 822],
    [440, 905],
    [1360, 905],
  ])
    pon(x, y, 0.7, 0.8, 2.6);
  let t = 20 + Math.random() * 60;
  /* nunca por debajo de lo que dura un hilo de humo */ const N = 20;
  return {
    v,
    paso(dt) {
      t += Math.min(dt, 0.05);
      X.globalCompositeOperation = 'source-over';
      X.clearRect(0, 0, W, H);
      X.globalCompositeOperation = 'lighter';
      for (let i = 0; i < P.length; i++) {
        const [x0, y0, f, r, vi] = P[i],
          fr = ((t * N) / vi) % 1;
        for (let j = 0; j < N; j++) {
          const a = ((j + fr) / N) * vi,
            n = t - a,
            u = a / vi;
          /* lo que salía en aquel momento */ const q = Math.sin(n * 0.8 + i * 2.3) * 0.55 + Math.sin(n * 1.9 + i * 4.1) * 0.3 + 0.22;
          if (q <= 0.02) continue;
          const su = a * 24 * (1 + 0.15 * Math.sin(i * 3.1)),
            y = y0 - su,
            x =
              x0 +
              Math.sin(su * 0.085 + i * 1.7 - t * 0.55) * (1.5 + su * 0.2) +
              Math.sin(su * 0.19 - t * 0.9 + i) * (su * 0.055) +
              Math.sin(n * 0.4 + i) * 5 * u,
            R = (4.6 + su * 0.12) * r;
          X.globalAlpha = Math.min(1, q) * f * 0.64 * Math.min(1, u * 9) * (1 - u) ** 1.5;
          X.drawImage(CO[(i * 3 + Math.floor(n * 0.16 + i * 0.37)) % 5], x - R, y - R * 1.25, R * 2, R * 2.5);
        }
      }
      X.globalAlpha = 1;
    },
  };
}
/* abre el libro encima de la sala: s = la pantalla del castillo, M = la sala, alCerrar = volver */
function abreLibro(s, M, alCerrar) {
  const id = juego,
    F = CALLE.f,
    K = (F * 2720) / 1800,
    L = document.createElement('div');
  L.className = 'libro_';
  const fl = (x, y, r, i) =>
    `<b class="lla_ gr_ ${i % 2 ? 'inv' : ''}" style="left:${(x * K).toFixed(1)}px;top:${(y * K).toFixed(1)}px;--r:${r}px;--d:${-((i * 0.41) % 1.3).toFixed(2)}s;--v:${(0.7 + ((i * 0.17) % 0.4)).toFixed(2)}s"><i></i></b>`;
  L.innerHTML = `<div class="esc_" style="left:${CALLE.x}px;top:${CALLE.y}px"></div><div class="fue_" style="left:${CALLE.x}px;top:${CALLE.y}px">${fl(179, 138, 46, 0) + fl(1622, 140, 46, 1)}</div>${Array.from({ length: 26 }, (_, i) => `<s style="left:${22 + ((i * 37 + 9) % 57)}%;top:${30 + ((i * 23) % 50)}%;animation-duration:${12 + (i % 5) * 2.7}s;animation-delay:${-i * 1.9}s"></s>`).join('')}<button class="btn vol_" data-cierra>Volver a la sala</button>`;
  const velo = document.createElement('div');
  velo.className = 'velo_';
  s.append(velo, L);
  /* los botones, abajo: arriba están las llamas */ $('#tools').classList.remove('arr');
  const an = (e, k, ms, o) => e.animate(k, { duration: quieto ? 1 : ms, fill: 'both', ...o });
  let listo = false,
    ya = false,
    O = null;
  const fin = () => {
    if (ya || id !== juego) return;
    ya = listo = true;
    M.style.visibility = 'hidden';
    L.classList.add('ya');
    O?.empieza();
  };
  libro_(TINTAS[sel.p[0].mago.tinta].c)
    .then((C) => {
      if (id !== juego) return;
      C.forEach((e) => e.getAnimations().forEach((a) => a instanceof CSSAnimation || a.cancel()));
      L.querySelector('.esc_').replaceChildren(...C);
      if (!quieto) {
        const h = humoLibro(TINTAS[sel.p[0].mago.tinta].c);
        L.querySelector('.esc_').append(h.v);
        h.paso(0.02);
        O = ceremonia(L);
        ANTES_ = (dt) => {
          h.paso(dt);
          O.paso(dt);
        };
      } else O = ceremonia(L);
      soplo(900, 300, 0.5, { v: 0.07, q: 0.9, a: 0.2 });
      an(velo, [{ opacity: 0 }, { opacity: 0.9, offset: 0.55 }, { opacity: 1 }], 760, { easing: 'ease-in-out' });
      an(
        L,
        [
          { transform: 'scale(.40)', opacity: 0 },
          { opacity: 0, offset: 0.1 },
          { opacity: 1, offset: 0.5 },
          { transform: 'none', opacity: 1 },
        ],
        1300,
        { easing: 'cubic-bezier(.16,.7,.25,1)' },
      ).onfinish = () => fin();
      /* por si el navegador no avisa del final */ setTimeout(() => fin(), quieto ? 80 : 1900);
    })
    .catch((e) => {
      console.error(e);
      velo.remove();
      L.remove();
      alCerrar();
    });
  L.querySelector('[data-cierra]').onclick = () => {
    if (!listo) return;
    listo = false;
    O?.cierra();
    $('#tools').classList.add('arr');
    S.carta();
    M.style.visibility = '';
    L.classList.remove('ya');
    soplo(300, 900, 0.5, { v: 0.07, q: 0.9, a: 0.2 });
    an(velo, [{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], 900, { easing: 'ease-in-out' }).onfinish = () => velo.remove();
    an(
      L,
      [
        { transform: 'none', opacity: 1 },
        { opacity: 1, offset: 0.2 },
        { opacity: 0, offset: 0.8 },
        { transform: 'scale(.46)', opacity: 0 },
      ],
      820,
      { easing: 'cubic-bezier(.5,0,.7,.4)' },
    ).onfinish = () => {
      if (id === juego) {
        ANTES_ = null;
        L.remove();
      }
    };
    setTimeout(
      () => {
        if (id === juego) alCerrar();
      },
      quieto ? 0 : 380,
    );
  };
}
