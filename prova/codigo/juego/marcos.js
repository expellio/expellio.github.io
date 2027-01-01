/* ═════════════ TRAZOS DE LUZ ═════════════ los hilos que rodean cartas, botones y paneles: pinceladas que se afinan en las puntas, como las del logo */
(() => {
  const f = (n) => n.toFixed(1);
  /* curva por puntos → pincelada con grosor: fina, gorda, fina */
  const pin = (P, w, g = 0.5) => {
    const n = 26 * (P.length - 1),
      Q = [],
      at = (i) => P[Math.max(0, Math.min(P.length - 1, i))];
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * (P.length - 1),
        k = Math.min(P.length - 2, u | 0),
        t = u - k,
        [a, b, c, d] = [at(k - 1), at(k), at(k + 1), at(k + 2)],
        s = (j) =>
          0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      Q.push([s(0), s(1)]);
    }
    const A = [],
      B = [];
    Q.forEach((q, i) => {
      const p = Q[Math.max(0, i - 1)],
        r = Q[Math.min(n, i + 1)],
        dx = r[0] - p[0],
        dy = r[1] - p[1],
        l = Math.hypot(dx, dy) || 1,
        u = i / n,
        e = w * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(u, Math.log(0.5) / Math.log(g))), 0.85);
      A.push(f(q[0] - (dy / l) * e) + ' ' + f(q[1] + (dx / l) * e));
      B.unshift(f(q[0] + (dy / l) * e) + ' ' + f(q[1] - (dx / l) * e));
    });
    return 'M' + A.concat(B).join('L') + 'Z';
  };
  const esp = (P, X) => P.map(([x, y]) => [2 * X - x, y]),
    est = (x, y, r, k = 0.13) =>
      `M${x} ${y - r}Q${x + r * k} ${y - r * k} ${x + r} ${y}Q${x + r * k} ${y + r * k} ${x} ${y + r}Q${x - r * k} ${y + r * k} ${x - r} ${y}Q${x - r * k} ${y - r * k} ${x} ${y - r}Z`;
  const uri = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  /* hilo de una carta: 240×320, la carta ocupa 20…220 × 20…300 */
  const carta = (l, r) => {
    const L = r === 'l',
      g = L
        ? `<stop stop-color="#fff"/><stop offset=".22" stop-color="#ffb3f0"/><stop offset=".48" stop-color="#b79bff"/><stop offset=".74" stop-color="#7fe0ff"/><stop offset="1" stop-color="#eafff6"/>`
        : `<stop stop-color="#fff"/><stop offset=".3" stop-color="${l}"/><stop offset=".52" stop-color="${l}" stop-opacity="${r === 'c' ? 0.28 : 0.5}"/><stop offset=".74" stop-color="${l}"/><stop offset="1" stop-color="#fff"/>`;
    const lado = [
        [21, 70],
        [19.5, 34],
        [24, 24],
        [36, 19.5],
        [84, 20],
      ],
      bajo = [
        [219, 250],
        [220.5, 286],
        [216, 296],
        [204, 300.5],
        [156, 300],
      ];
    let d = [];
    d.push(pin(lado, r === 'c' ? 2.6 : 3.6), pin(bajo, r === 'c' ? 2.6 : 3.6));
    if (r !== 'c') {
      const c = [
        [120, 304],
        [98, 309],
        [76, 301],
        [60, 303],
        [52, 309],
        [57, 313],
      ];
      d.push(pin(c, 3.4, 0.3), pin(esp(c, 120), 3.4, 0.3), est(120, 304, r === 'r' ? 6 : 8));
    }
    if (r === 'e' || L) {
      const a = [
        [30, 16],
        [17, 13],
        [11, 24],
        [15, 36],
        [21, 33],
      ];
      d.push(pin(a, 3.2), pin(esp(a, 120), 3.2));
    }
    if (L) {
      const t = [
          [120, 15],
          [100, 9],
          [80, 18],
          [62, 15],
          [56, 8],
          [62, 5],
        ],
        b = [
          [17, 288],
          [9, 276],
          [14, 262],
          [8, 250],
        ];
      d.push(
        pin(t, 3.6, 0.3),
        pin(esp(t, 120), 3.6, 0.3),
        pin(b, 2.6),
        pin(esp(b, 120), 2.6),
        est(120, 14, 9),
        est(10, 196, 3.5),
        est(231, 120, 4),
        est(228, 206, 2.5),
        est(12, 96, 2.5),
      );
    }
    return uri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">${g}</linearGradient><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${L ? 4.5 : 3}"/></filter></defs><g fill="none" stroke="url(#g)"><rect x="20" y="20" width="200" height="280" rx="15" stroke-width="${L ? 5 : 3.5}" opacity="${L ? 0.85 : r === 'c' ? 0.4 : 0.6}" filter="url(#b)"/><rect x="20.500" y="20.500" width="199" height="279" rx="14.500" stroke-width="1.1" opacity=".85"/></g><path d="${d.join('')}" fill="url(#g)" filter="url(#b)" opacity=".8"/><path d="${d.join('')}" fill="url(#g)"/></svg>`,
    );
  };
  /* rúbrica: dos pinceladas en espejo con una estrella en medio */
  const rubrica = (a = '#c9a8ff', b = '#8fdcff') => {
    const p = [
        [300, 20],
        [252, 13],
        [190, 27],
        [120, 17],
        [52, 22],
        [4, 18],
      ],
      q = [
        [286, 24],
        [262, 32],
        [236, 30],
        [226, 22],
        [234, 18],
      ];
    const d = [pin(p, 4.2, 0.34), pin(esp(p, 300), 4.2, 0.34), pin(q, 2.4), pin(esp(q, 300), 2.4), est(300, 20, 13)].join('');
    return uri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 40"><defs><linearGradient id="g"><stop stop-color="${a}"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="${b}"/></linearGradient><filter id="b" x="-5%" y="-60%" width="110%" height="220%"><feGaussianBlur stdDeviation="3.500"/></filter></defs><path d="${d}" fill="url(#g)" filter="url(#b)" opacity=".9"/><path d="${d}" fill="url(#g)"/></svg>`,
    );
  };
  /* hilo suelto, para arriba y abajo de los botones */
  const hilo = (a, b) =>
    uri(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 6" preserveAspectRatio="none"><defs><linearGradient id="g"><stop stop-color="${a}" stop-opacity="0"/><stop offset=".2" stop-color="${a}"/><stop offset=".5" stop-color="#fff"/><stop offset=".8" stop-color="${b}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></linearGradient></defs><path d="${pin(
        [
          [2, 3],
          [80, 2.6],
          [150, 3],
          [220, 3.4],
          [298, 3],
        ],
        2.6,
      )}" fill="url(#g)"/></svg>`,
    );
  const LUZ = { hec: '#ff9aa8', sab: '#8cc8ff', tra: '#ffc9a3', ali: '#c3a6ff', poc: '#86ffc4', esc: '#cfe2ff', mal: '#ff96e2' };
  const s = document.createElement('style');
  s.textContent =
    ':root{--rub:' +
    rubrica() +
    ';--hilo:' +
    hilo('#c3a0ff', '#8fdcff') +
    '}' +
    Object.entries(LUZ)
      .map(([k, l]) => `.t-${k}{--l:${l}}` + ['c', 'r', 'e', 'l'].map((r) => `.hl.t-${k}.r-${r}{background-image:${carta(l, r)}}`).join(''))
      .join('');
  document.head.append(s);
})();

/* el vuelo de la estrella, calcado de un dibujo a mano: se enrosca, sube, da la vuelta por la izquierda y cruza hacia la cámara hasta pasarla de largo */
const VUELO = (() => {
  const P = [
      [1040, 378],
      [1010, 365],
      [985, 390],
      [992, 428],
      [1030, 448],
      [1088, 446],
      [1130, 412],
      [1140, 360],
      [1098, 306],
      [1040, 284],
      [990, 279],
      [948, 297],
      [908, 338],
      [876, 388],
      [838, 444],
      [800, 505],
      [760, 560],
      [718, 616],
      [676, 658],
      [610, 700],
      [540, 728],
      [470, 740],
      [400, 729],
      [345, 703],
      [318, 660],
      [312, 600],
      [338, 541],
      [384, 494],
      [438, 465],
      [512, 457],
      [592, 465],
      [680, 497],
      [775, 543],
      [880, 600],
      [958, 652],
      [1040, 697],
      [1120, 748],
      [1230, 790],
      [1350, 822],
      [1480, 842],
      [1610, 836],
      [1740, 794],
      [1836, 734],
      [1930, 620],
      [2005, 508],
      [2085, 400],
      [2190, 300],
      [2340, 190],
      [2540, 80],
    ].map(([x, y]) => [x * 0.743, y * 0.743]),
    n = P.length;
  let Q = [];
  const at = (i) => P[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++)
    for (let k = 0; k < 8; k++) {
      const t = k / 8,
        [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)],
        f = (j) =>
          0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      Q.push([f(0), f(1)]);
    }
  Q.push(P[n - 1]);
  /* el dibujo a mano tiene temblores: se reparte en pasos iguales y se redondea varias veces hasta que las curvas son limpias */
  const igual = (A, m) => {
    const l = [0];
    for (let i = 1; i < A.length; i++) l.push(l[i - 1] + Math.hypot(A[i][0] - A[i - 1][0], A[i][1] - A[i - 1][1]));
    const R = [];
    let i = 1;
    for (let k = 0; k <= m; k++) {
      const t = (l.at(-1) * k) / m;
      while (i < l.length - 1 && l[i] < t) i++;
      const f = (t - l[i - 1]) / (l[i] - l[i - 1] || 1);
      R.push([A[i - 1][0] + (A[i][0] - A[i - 1][0]) * f, A[i - 1][1] + (A[i][1] - A[i - 1][1]) * f]);
    }
    return R;
  };
  Q = igual(Q, 560);
  for (let v = 0; v < 5; v++) {
    const B = 9;
    Q = Q.map((q, i) => {
      const b = Math.min(B, i, Q.length - 1 - i);
      let X = 0,
        Y = 0,
        W = 0;
      for (let k = -b; k <= b; k++) {
        const w = 1 + Math.cos((Math.PI * k) / (b + 1)),
          c = Q[i + k];
        X += c[0] * w;
        Y += c[1] * w;
        W += w;
      }
      return [X / W, Y / W];
    });
  }
  Q = igual(Q, 560);
  const L = [0];
  for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
  const T = L.at(-1),
    O = [800 - Q[0][0], 350 - Q[0][1]];
  /* u = parte del camino, de 0 a 1 → sitio y tamaño (cuanto más cerca de la cámara, más grande) */
  return (u) => {
    u = Math.max(0, Math.min(1, u));
    let i = 1;
    while (i < L.length - 1 && L[i] < u * T) i++;
    const k = (u * T - L[i - 1]) / (L[i] - L[i - 1] || 1),
      o = Math.max(0, 1 - u / 0.3),
      e = o * o * (3 - 2 * o),
      z = u < 0.38 ? 1 - 0.38 * Math.sin((Math.PI * 0.5 * u) / 0.38) : 0.62 * Math.exp(((u - 0.38) / 0.62) * 2.5);
    return { x: Q[i - 1][0] + (Q[i][0] - Q[i - 1][0]) * k + O[0] * e, y: Q[i - 1][1] + (Q[i][1] - Q[i - 1][1]) * k + O[1] * e, z };
  };
})();
/* ═════════════ LA LUZ DE LA ENTRADA ═════════════ una estrella sola en la noche: al tocarla, la cámara se aleja y empieza todo */
function luzEntrada(b) {
  const c = b.querySelector('canvas'),
    x = c.getContext('2d'),
    W0 = 920,
    H0 = 660,
    C = [460, 330];
  c.width = W0;
  c.height = H0;
  let h = 0,
    sig = true,
    vu = 0;
  const mota = [...Array(46)].map((_, i) => ({
    f: Math.random(),
    v: 0.07 + Math.random() * 0.09,
    a: Math.random() * 6.3,
    d: 120 + Math.random() * 190,
    t: 0.6 + Math.random() * 1.3,
    g: (i % 2 ? 1 : -1) * (0.25 + Math.random() * 0.3),
  }));
  /* cada resplandor se pinta una vez y luego solo se coloca */ const SEL = {},
    sello = (col) =>
      (SEL[col] ??= (() => {
        const k = document.createElement('canvas'),
          y = k.getContext('2d');
        k.width = k.height = 256;
        const g = y.createRadialGradient(128, 128, 0, 128, 128, 128);
        g.addColorStop(0, col);
        g.addColorStop(1, '#0000');
        y.fillStyle = g;
        y.fillRect(0, 0, 256, 256);
        return k;
      })());
  const gl = (X, Y, r, col, a) => {
    x.globalAlpha = a;
    x.drawImage(sello(col), X - r, Y - r, r * 2, r * 2);
  };
  const pinta = (t, dt) => {
    const on = b.matches(':hover,:focus-visible');
    h += ((on ? 1 : 0) - h) * (1 - Math.exp(-dt * 5));
    x.clearRect(0, 0, W0, H0);
    x.globalCompositeOperation = 'lighter';
    const lat = 0.5 + 0.5 * Math.sin(t * 1.3);
    /* velos muy finos que cruzan la luz y se pierden a los lados */ for (let j = 0; j < 4; j++) {
      let q = null;
      for (let i = 0; i <= 44; i++) {
        const u = (i / 44) * 2 - 1,
          k = 1 - u * u,
          p = [C[0] + u * (300 + 40 * j), C[1] + Math.sin(u * 3.2 + t * (0.42 + j * 0.09) + j * 1.9) * (10 + 7 * j) * Math.abs(u) ** 0.6];
        if (q) {
          x.globalAlpha = Math.max(0, 1 - vu * 4) * k * k * (0.1 + 0.34 * (0.5 + 0.5 * Math.sin(u * 5 - t * 1.1 + j * 2)) ** 3) * (1 + h * 0.6);
          x.strokeStyle = j % 2 ? '#8fe6ff' : '#c9a5ff';
          x.lineWidth = 0.5 + 1.5 * k;
          x.beginPath();
          x.moveTo(...q);
          x.lineTo(...p);
          x.stroke();
        }
        q = p;
      }
    }
    /* motas que caen hacia ella en espiral */ for (const m of mota) {
      m.f += dt * m.v * (1 + h * 1.2);
      if (m.f > 1) {
        m.f = 0;
        m.a = Math.random() * 6.3;
      }
      const r = m.d * (1 - m.f) ** 1.4 + 10,
        a = m.a + m.g * m.f * 7;
      gl(C[0] + Math.cos(a) * r, C[1] + Math.sin(a) * r * 0.62, 3.2 * m.t, m.g > 0 ? '#d9f3ff' : '#efdcff', Math.sin(m.f * Math.PI) * 0.85);
    }
    gl(...C, 190 + 22 * lat + 34 * h, '#7a4dff', 0.24 + 0.05 * lat + 0.12 * h);
    gl(C[0] + 12 * Math.cos(t * 0.5), C[1] + 9 * Math.sin(t * 0.7), 92 + 10 * lat, '#5fc6ff', 0.28 + 0.1 * h);
    gl(...C, 46 + 5 * lat + 8 * h, '#e9d4ff', 0.7);
    gl(...C, 17, '#fff', 1);
    x.save();
    x.translate(...C);
    const R = 58 + 8 * lat + 18 * h;
    x.globalAlpha = 0.95;
    for (const [an, r, w] of [
      [0, R, 2.8],
      [Math.PI / 2, R * 1.3, 2.8],
      [Math.PI / 4 + Math.sin(t * 0.3) * 0.12, R * 0.42, 1.9],
      [-Math.PI / 4 + Math.sin(t * 0.3) * 0.12, R * 0.42, 1.9],
    ]) {
      x.save();
      x.rotate(an);
      const g = x.createLinearGradient(-r, 0, r, 0);
      g.addColorStop(0, '#b388ff00');
      g.addColorStop(0.5, '#fff');
      g.addColorStop(1, '#7fe0ff00');
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(-r, 0);
      x.quadraticCurveTo(0, -w * 0.35, 0, -w);
      x.quadraticCurveTo(0, -w * 0.35, r, 0);
      x.quadraticCurveTo(0, w * 0.35, 0, w);
      x.quadraticCurveTo(0, w * 0.35, -r, 0);
      x.fill();
      x.restore();
    }
    for (let k = 0; k < 3; k++) {
      x.save();
      x.rotate(t * (k % 2 ? -0.22 : 0.18) + k * 2);
      x.scale(1, 0.86 - k * 0.07);
      for (let i = 0; i < 30; i++) {
        const a = (i / 30) * 4.4;
        x.globalAlpha = Math.sin((i / 30) * Math.PI) * (0.38 + 0.3 * h) * (1 - k * 0.22);
        x.strokeStyle = k % 2 ? '#8fe6ff' : '#d0adff';
        x.lineWidth = 0.5 + 1.3 * Math.sin((i / 30) * Math.PI);
        x.beginPath();
        x.arc(0, 0, 74 + k * 13 + 4 * Math.sin(t * 0.8 + k), a, a + 0.16);
        x.stroke();
      }
      x.restore();
    }
    x.restore();
    x.globalCompositeOperation = 'source-over';
  };
  /* el vuelo: la estrella es la misma, solo se mueve su lienzo; detrás va dejando una estela y polvo de luz */
  b.vuela = (ms = 1750) => {
    const e = document.createElement('canvas'),
      g = e.getContext('2d');
    e.className = 'estela';
    e.width = 1800;
    e.height = 675;
    b.append(e);
    const R = [],
      D = [];
    let an = null,
      t0 = 0;
    const COL = ['#c9a5ff', '#8fe6ff', '#f6c6ff', '#e9dcff'];
    const paso = (t, dt) => {
      const q = Math.min(1, t / ms),
        u = 0.1 * q + 0.9 * q ** 1.75,
        p = VUELO(u);
      vu = u;
      const v = an ? Math.hypot(p.x - an.x, p.y - an.y) : 0;
      c.style.transform = `translate(${p.x - 800}px,${p.y - 350}px) rotate(${Math.sin(u * 9) * 16}deg) scale(${p.z})`;
      c.style.opacity = u > 0.93 ? Math.max(0, 1 - (u - 0.93) / 0.07) : 1;
      if (an)
        for (let i = 0, n = Math.min(9, (1 + v / 9) | 0); i < n; i++) {
          const k = Math.random(),
            a = Math.random() * 6.3,
            s = (6 + Math.random() * 26) * p.z;
          const c0 = VUELO((R.at(-1)?.u ?? u) + (u - (R.at(-1)?.u ?? u)) * k);
          D.push({
            x: c0.x,
            y: c0.y,
            vx: Math.cos(a) * s - (p.x - an.x) * 1.5,
            vy: Math.sin(a) * s + 14 * p.z,
            r: (1 + Math.random() * 2.2) * Math.sqrt(p.z),
            l: 0,
            m: 0.5 + Math.random() * 0.8,
            c: COL[(Math.random() * 4) | 0],
          });
        }
      R.push({ u, t });
      an = p;
      while (R.length > 1 && t - R[0].t > 640) R.shift();
      g.setTransform(0.75, 0, 0, 0.75, 300, 0);
      g.clearRect(-400, 0, 2400, 900);
      g.globalCompositeOperation = 'lighter';
      g.lineCap = g.lineJoin = 'round';
      /* la estela sale del recorrido, no de los fotogramas: siempre es una curva entera. Se pinta en pasadas cada vez más cortas, así se afina y se apaga sin escalones */
      {
        const u0 = R[0].u,
          N = Math.min(150, Math.max(2, Math.ceil((u - u0) * 420))),
          pts = Array.from({ length: N + 1 }, (_, i) => VUELO(u0 + ((u - u0) * i) / N)),
          K = 20,
          vi = 1 - Math.max(0, (t - ms) / 640);
        if (u > u0)
          for (const [w, al, col] of [
            [20, 0.1, '#7a4dff'],
            [8, 0.22, '#8fc8ff'],
            [2.6, 0.95, '#f3e8ff'],
          ]) {
            g.strokeStyle = col;
            for (let k = 0; k < K; k++) {
              const a = Math.floor((k / K) * N),
                z = pts[a].z;
              if (N - a < 1) continue;
              g.globalAlpha = (((al * vi) / K) * 2.2 * (k + 1)) / K;
              g.lineWidth = w * Math.pow(z, 0.8) * (0.15 + (0.85 * (k + 1)) / K);
              g.beginPath();
              g.moveTo(pts[a].x, pts[a].y);
              for (let q = a + 1; q <= N; q++) g.lineTo(pts[q].x, pts[q].y);
              g.stroke();
            }
          }
      }
      for (let i = D.length; i--;) {
        const d = D[i];
        d.l += dt;
        if (d.l > d.m) {
          D.splice(i, 1);
          continue;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.97;
        d.vy *= 0.97;
        const f = 1 - d.l / d.m;
        g.globalAlpha = f * (0.6 + 0.4 * Math.sin(d.l * 30 + i));
        g.fillStyle = d.c;
        g.beginPath();
        g.arc(d.x, d.y, d.r * (0.5 + 0.5 * f), 0, 7);
        g.fill();
      }
    };
    b.paso_ = paso;
    const f = (n) => {
      if (!b.isConnected) {
        return;
      }
      t0 ||= n;
      const t = n - t0;
      paso(t, Math.min(0.05, (n - (f.l || n)) / 1000));
      f.l = n;
      if (t < ms + 900) requestAnimationFrame(f);
      else e.remove();
    };
    requestAnimationFrame(f);
  };
  let l = performance.now();
  pinta(2, 0.016);
  b.pinta = pinta;
  const f = (n) => {
    if (!sig || !b.isConnected) return;
    requestAnimationFrame(f);
    const dt = Math.max(0, Math.min(0.05, (n - l) / 1000));
    l = n;
    pinta(n / 1000, dt);
  };
  if (!quieto) requestAnimationFrame(f);
  return () => setTimeout(() => (sig = false), 1900);
}
