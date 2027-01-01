/* ═════════════ LA CEREMONIA ═════════════ el libro hace cinco preguntas, recomienda una orden, tú eliges la que quieras y firmas. El juramento (ORD) se guarda para siempre */
const NORD = { clar: ['Orden', 'de la Luz'], oscu: ['Orden', 'Oscura'] },
  AURO = { clar: ['#c4f1ff', '#6fdcff', '#6f9dff', '#c39bff', '#5feccf'], oscu: ['#ecd0ff', '#b677ff', '#7a83ff', '#ff93dc', '#6a58ff'] };
const JURO = {
  clar: 'proteger a los míos, curar antes que herir y no dejar que la luz se apague.',
  oscu: 'no temer a la noche, golpear primero y no agachar la cabeza ante nadie.',
};
/* [pregunta, dos respuestas de la Luz, dos de la Oscura]: salen mezcladas */
const PREG = [
  [
    'Entras en una sala a oscuras. ¿Qué haces?',
    ['Enciendo mi varita', 'Pregunto si alguien necesita ayuda'],
    ['Me siento como en casa', 'Avanzo sin hacer ruido'],
  ],
  [
    'Un amigo pierde un duelo. ¿Qué haces?',
    ['Le ayudo a levantarse', 'Entreno con él hasta que le salga'],
    ['Reto a quien le ha ganado', 'Le enseño un truco que nadie espera'],
  ],
  [
    'Encuentras un libro con candado. ¿Qué haces?',
    ['Busco a su dueño', 'Lo guardo en un lugar seguro'],
    ['Lo abro, claro', 'Le susurro hasta que se abra solo'],
  ],
  [
    'Puedes pedir un solo poder. ¿Cuál eliges?',
    ['Curar cualquier herida', 'Un escudo que nadie rompa'],
    ['Un hechizo imposible de parar', 'Desaparecer cuando quiera'],
  ],
  [
    'Miras al cielo en plena noche. ¿Qué buscas?',
    ['La estrella que más brilla', 'El primer rayo de sol'],
    ['El hueco entre las estrellas', 'La luna, que lo ve todo'],
  ],
];
/* el dibujito de cada respuesta, en el mismo orden */ const DIBR = [
  [
    '<path d="M4 21 15 9"/><path d="M18 2l1.200 3.300L22.500 6.500 19.200 7.700 18 11l-1.200-3.300L13.500 6.500l3.300-1.200Z"/><path d="M8 5v3M6.500 6.500h3"/>',
    '<path d="M3 5.500h18v11H11l-5 4v-4H3Z"/><path d="M8 11h.010M12 11h.010M16 11h.010"/>',
    '<path d="M3 11.500 12 4l9 7.500M5.500 10v10h13V10"/><path d="M10 20v-5.500h4V20"/>',
    '<path d="M8 3.500c2.200 0 3 2 2.800 4.300-.2 2-1 3.200-2.800 3.200s-3-1.300-3.100-3.300C4.800 5.400 5.900 3.500 8 3.500ZM5.700 13.300h4.300c0 2-.7 3-2.100 3s-2.200-1-2.200-3Z"/><path d="M16 8.500c-2.200 0-3 2-2.800 4.300.2 2 1 3.200 2.800 3.200s3-1.300 3.100-3.300c.1-2.300-1-4.200-3.100-4.200ZM14 18.200h4.300c0 2-.8 3-2.200 3s-2.100-1-2.100-3Z"/>',
  ],
  [
    '<path d="M3 13.500l4.500-3 4 1.500h4c1.700 0 1.700 2.500 0 2.500H11"/><path d="M15.500 14l4-2.500c1.600-.8 2.700 1 1.400 2.100L15 19H8.500L3 17.500"/><path d="M12 8V2.500M9.500 5 12 2.500 14.500 5"/>',
    '<path d="M4 20 17 7M20 20 7 7"/><path d="M19.500 2.500l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8ZM4.500 2.500l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
    '<path d="M13.500 2 5 13.500h6L9.500 22 19 10h-6.500Z"/>',
    '<path d="M2.500 18.500c5 2.500 14 2.500 19 0"/><path d="M6.500 18.500 9.500 6l5-3.500-1 4 4 12"/><path d="M8 13.500c2.500 1.200 5.500 1.200 8.200 0"/>',
  ],
  [
    '<circle cx="10" cy="10" r="6.500"/><path d="M15 15l6.500 6.500"/>',
    '<path d="M3 11c0-4 2-6 4-6h10c2 0 4 2 4 6ZM3 11h18v9H3Z"/><path d="M12 10v4.500"/>',
    '<rect x="4.500" y="11" width="15" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.700-1.500M12 15v2.500"/>',
    '<path d="M4 9.500v5M8 6.500v11M12 3.500v17M16 7.500v9M20 10.500v3"/>',
  ],
  [
    '<path d="M12 20.500C5 15.500 2.500 12 2.500 8.500c0-3 2.200-5 4.700-5 2 0 3.700 1.100 4.800 3 1.100-1.900 2.800-3 4.800-3 2.500 0 4.700 2 4.700 5 0 3.500-2.500 7-9.500 12Z"/><path d="M12 8.500v6M9 11.500h6"/>',
    '<path d="M12 2.500l8.500 3v6.500c0 5-4 8-8.500 9.500C7.500 20 3.500 17 3.500 12V5.500Z"/><path d="M12 7v9.500"/>',
    '<circle cx="16.500" cy="7.500" r="4"/><path d="M13 10 3 20M12.200 6.500 5 11.500M17.500 11.800 11.500 20"/>',
    '<path d="M2 12c3-5 6.500-7 10-7s7 2 10 7c-3 5-6.500 7-10 7s-7-2-10-7Z"/><circle cx="12" cy="12" r="3"/><path d="M4 21 20 3"/>',
  ],
  [
    '<path d="M12 2l2.800 6.800 7.200.5-5.500 4.700 1.800 7.200L12 17.300 5.700 21.200 7.500 14 2 9.300l7.200-.5Z"/>',
    '<path d="M2 18h20M6 18a6 6 0 0 1 12 0M12 8V4M4.500 11.500 2.500 9.500M19.500 11.500l2-2"/>',
    '<circle cx="12" cy="12" r="6" stroke-dasharray="2.500 2.600"/><path d="M4 3v3M2.500 4.500h3M20 18v3M18.500 19.500h3M20 4h.010M4 20h.010"/>',
    '<path d="M19.500 14.500A8.500 8.500 0 1 1 10 3.500a7 7 0 0 0 9.500 11Z"/>',
  ],
];
/* pega un rectángulo de w×h sobre las cuatro esquinas de una página, para que lo escrito siga la perspectiva del papel */
function plano(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const a1 = x1 - x2,
    a2 = x3 - x2,
    a3 = x0 - x1 + x2 - x3,
    b1 = y1 - y2,
    b2 = y3 - y2,
    b3 = y0 - y1 + y2 - y3,
    D_ = a1 * b2 - a2 * b1,
    g = (a3 * b2 - a2 * b3) / D_,
    k = (a1 * b3 - a3 * b1) / D_,
    M = [(x1 - x0 + g * x1) / w, (x3 - x0 + k * x3) / h, x0, (y1 - y0 + g * y1) / w, (y3 - y0 + k * y3) / h, y0, g / w, k / h, 1],
    [a, b, c, d, e, f, p, q, r] = M;
  return {
    /* del papel a la pantalla */ pantalla(x, y) {
      const z = p * x + q * y + r;
      return [(a * x + b * y + c) / z, (d * x + e * y + f) / z];
    },
    css: `matrix3d(${[a, d, 0, p, b, e, 0, q, 0, 0, 1, 0, c, f, 0, 1].map((n) => +n.toFixed(7)).join()})`,
    /* de la pantalla al papel */ papel(x, y) {
      const A = e * r - f * q,
        B = c * q - b * r,
        C = b * f - c * e,
        E = f * p - d * r,
        F = a * r - c * p,
        H = c * d - a * f,
        I = d * q - e * p,
        J = b * p - a * q,
        K = a * e - b * d,
        z = I * x + J * y + K;
      return [(A * x + B * y + C) / z, (E * x + F * y + H) / z];
    },
  };
}
/* el símbolo de la orden, hecho de la misma aurora que los magos: tinta quemada en el papel, colores que se mueven por dentro y humo que se le escapa. nace: 0 no está, 1 entero. La tinta está tumbada en la hoja (plano H, centro x,y de la pantalla); el humo sube recto */
const TUMBA = 0.84;
function sello(o, tam, H_, [sx, sy]) {
  const q = Math.max(0.8, Math.min(1.35, escala * (devicePixelRatio || 1))),
    W = tam * 1.7,
    H = tam * 1.9,
    cx = W / 2,
    cy = H * 0.6,
    R = tam / 2,
    lona = (w, h) => {
      const c = document.createElement('canvas');
      c.width = Math.ceil(w);
      c.height = Math.ceil(h);
      return [c, c.getContext('2d')];
    },
    CO = AURO[o],
    az = (
      (n) => () =>
        (n = (n * 16807) % 2147483647) / 2147483647
    )(o === 'clar' ? 91 : 57);
  const [v, X] = lona(W * q, H * q);
  v.className = 'sel_';
  v.style.cssText = `width:${W}px;height:${H}px;left:0;top:0;transform-origin:0 0`;
  const [hx, hy] = H_.papel(sx, sy),
    pose = (H2, [a, b], k = 1) => {
      const [x, y] = H2.papel(a, b);
      return `${H2.css} translate(${x}px,${y}px) scale(${k},${k * TUMBA}) translate(${-cx}px,${-cy}px)`;
    };
  v.style.transform = pose(H_, [sx, sy]);
  /* la mancha de tinta */ const [B, b] = lona(W * q, H * q);
  b.scale(q, q);
  b.translate(cx, cy);
  const borde = (r, n) => {
    b.beginPath();
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * 6.2832,
        z = r * (1 + n * (Math.sin(a * 7 + 1) * 0.4 + Math.sin(a * 13 + 2) * 0.3 + Math.sin(a * 29) * 0.3));
      b[i ? 'lineTo' : 'moveTo'](Math.cos(a) * z, Math.sin(a) * z);
    }
    b.fill();
  };
  b.fillStyle = '#120a3030';
  borde(R * 1.22, 0.03);
  b.fillStyle = '#120a3060';
  borde(R * 1.155, 0.025);
  b.fillStyle = '#090519';
  borde(R * 1.09, 0.014);
  for (let i = 0; i < 26; i++) {
    /* sin gotas por abajo: ahí va el nombre */ let a = az() * 6.28;
    if (Math.sin(a) > 0.45) a = -a;
    const d = R * (1.13 + az() ** 2 * 0.34);
    b.beginPath();
    b.arc(Math.cos(a) * d, Math.sin(a) * d, 0.6 + az() ** 3 * 4.2, 0, 7);
    b.fill();
  }
  {
    const g = b.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, CO[2] + '40');
    g.addColorStop(1, CO[2] + '00');
    b.fillStyle = g;
    b.beginPath();
    b.arc(0, 0, R, 0, 7);
    b.fill();
  }
  /* el trazo, con mordiscos de pincel seco */ const n = Math.ceil(tam * q),
    [M, m] = lona(n, n);
  m.scale(n / 319.8, n / 319.8);
  m.fill(new Path2D(INSIG[o]));
  m.globalCompositeOperation = 'destination-out';
  m.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const a = az() * 6.28,
      d = 40 + az() * 118,
      x = 160 + Math.cos(a) * d,
      y = 160 + Math.sin(a) * d,
      l = 4 + az() * 20,
      g = a + 1.57 + (az() - 0.5) * 0.5;
    m.globalAlpha = 0.25 + az() * 0.6;
    m.lineWidth = 0.5 + az() * 1.3;
    m.beginPath();
    m.moveTo(x, y);
    m.lineTo(x + Math.cos(g) * l, y + Math.sin(g) * l);
    m.stroke();
  }
  const [C, c] = lona(n, n),
    [P, p] = lona(44, 44),
    e = 0.34,
    [U, u] = lona(W * e, H * e),
    /* el lienzo del humo está de pie, centrado en el sello */ HX = sx - cx,
    HY = sy - cy,
    bola = CO.slice(1).map((k) => {
      const [d, x] = lona(40, 40),
        g = x.createRadialGradient(20, 20, 0, 20, 20, 20);
      [
        [0, k + 'ff'],
        [0.4, k + '80'],
        [1, k + '00'],
      ].forEach((s) => g.addColorStop(...s));
      x.fillStyle = g;
      x.fillRect(0, 0, 40, 40);
      return d;
    }),
    HI = Array.from({ length: 15 }, (_, i) => {
      const a = -Math.PI * (0.02 + (0.96 * (i + 0.5)) / 15),
        z = i % 3 === 1 ? 0.55 : 1.02;
      const [X, Y] = H_.pantalla(hx + Math.cos(a) * R * z, hy + Math.sin(a) * R * z * TUMBA);
      return [(X - HX) * e, (Y - HY) * e];
    });
  U.className = 'sel_ hum_';
  U.style.cssText = `left:${HX}px;top:${HY}px;width:${W}px;height:${H}px`;
  let t = 20 + az() * 30;
  /* para irse: la tinta se deshace a manchas */ const go = (() => {
      const [d, x] = lona(64, 64),
        g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, '#000');
      g.addColorStop(0.55, '#000');
      g.addColorStop(1, '#0000');
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
      return d;
    })(),
    MAN = Array.from({ length: 46 }, () => {
      const a = az() * 6.28,
        d = Math.sqrt(az()) * R * 1.3;
      return [cx + Math.cos(a) * d, cy + Math.sin(a) * d, az() * 0.55, R * (0.28 + az() * 0.34)];
    });
  const S_ = {
    v,
    humo: U,
    cx,
    cy,
    pose,
    nace: 0,
    muere: 0,
    fuerza: 1,
    paso(dt) {
      t += Math.min(dt, 0.05);
      const N = S_.nace;
      X.setTransform(1, 0, 0, 1, 0, 0);
      X.clearRect(0, 0, v.width, v.height);
      if (N <= 0) return;
      const su = N * N * (3 - 2 * N);
      X.globalAlpha = Math.min(1, su * 1.3);
      {
        const k = 0.82 + 0.18 * su;
        X.setTransform(k, 0, 0, k, cx * q * (1 - k), cy * q * (1 - k));
        X.drawImage(B, 0, 0);
        X.setTransform(1, 0, 0, 1, 0, 0);
      }
      /* la aurora que corre por dentro */ c.globalCompositeOperation = 'source-over';
      const ga = t * 0.16,
        gx = Math.cos(ga) * n * 0.6,
        gy = Math.sin(ga) * n * 0.6,
        g = c.createLinearGradient(n / 2 - gx, n / 2 - gy, n / 2 + gx, n / 2 + gy);
      CO.forEach((k, i) => g.addColorStop(i / (CO.length - 1), k));
      c.fillStyle = g;
      c.fillRect(0, 0, n, n);
      for (let i = 0; i < 4; i++) {
        const r = n * (0.3 + 0.06 * Math.sin(t * 0.7 + i * 2));
        c.globalAlpha = 0.75;
        c.drawImage(
          bola[(i * 3 + 1) % 4],
          n / 2 + Math.sin(t * 0.43 + i * 1.9) * n * 0.34 - r,
          n / 2 + Math.cos(t * 0.37 + i * 2.6) * n * 0.34 - r,
          r * 2,
          r * 2,
        );
      }
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'destination-in';
      c.drawImage(M, 0, 0);
      if (N < 1) {
        const r = n * 0.78 * su,
          k = c.createRadialGradient(n / 2, n / 2, Math.max(0, r - n * 0.16), n / 2, n / 2, r + 1);
        k.addColorStop(0, '#000');
        k.addColorStop(1, '#0000');
        c.fillStyle = k;
        c.fillRect(0, 0, n, n);
      }
      const x0 = (cx - R) * q,
        y0 = (cy - R) * q;
      X.globalAlpha = 1;
      X.drawImage(C, x0, y0);
      /* halo: la misma luz, en pequeño y estirada */ p.clearRect(0, 0, 44, 44);
      p.drawImage(C, 7, 7, 30, 30);
      X.globalCompositeOperation = 'lighter';
      X.imageSmoothingQuality = 'high';
      X.globalAlpha = Math.min(1, 0.34 + 0.1 * Math.sin(t * 1.3)) * S_.fuerza;
      const z = (n / 30) * 44;
      X.drawImage(P, cx * q - z / 2, cy * q - z / 2, z, z);
      X.globalCompositeOperation = 'source-over';
      if (S_.muere > 0) {
        const k = S_.muere;
        X.globalCompositeOperation = 'destination-out';
        for (const [a, b_, t0, r0] of MAN) {
          const w = Math.max(0, Math.min(1, (k - t0) / 0.45)),
            r = r0 * w * q;
          if (w) X.drawImage(go, a * q - r, b_ * q - r, r * 2, r * 2);
        }
        if (k > 0.8) {
          X.globalAlpha = (k - 0.8) / 0.2;
          X.fillRect(0, 0, v.width, v.height);
          X.globalAlpha = 1;
        }
        X.globalCompositeOperation = 'source-over';
      }
      /* y el humo */ u.clearRect(0, 0, U.width, U.height);
      const vi = 3,
        K = 16;
      HI.forEach(([x1, y1], i) => {
        const fr = ((t * K) / vi + i * 0.31) % 1;
        for (let j = 0; j < K; j++) {
          const a = ((j + fr) / K) * vi,
            w = a / vi,
            h = t - a,
            f = Math.sin(h * 0.9 + i * 2.3) * 0.6 + Math.sin(h * 2.1 + i * 4.1) * 0.3 + 0.3;
          if (f <= 0.02) continue;
          const s = a * tam * 0.155 * e,
            r = (2.4 + s * 0.2) * (tam / 250);
          u.globalAlpha = Math.min(1, f) * 0.85 * Math.min(1, w * 7) * (1 - w) ** 1.4 * su * S_.fuerza * (1 - S_.muere ** 3);
          u.drawImage(
            bola[(i + Math.floor(h * 0.3)) % 4],
            x1 + Math.sin(s * 0.11 + i * 1.7 - t * 0.6) * (1 + s * 0.24) - r,
            y1 - s - r * 1.3,
            r * 2,
            r * 2.6,
          );
        }
      });
    },
  };
  return S_;
}
/* la firma: pluma de punta plana, más gruesa según hacia dónde va y cuánto corre. Cada trazo es [x,y,grosor×10, x,y,g, …] en medidas del papel */
const AF = 400,
  BF = 128;
function firma_(x, L, k, sombra) {
  x.strokeStyle = x.fillStyle = k;
  x.lineCap = x.lineJoin = 'round';
  x.shadowColor = sombra || '#0000';
  x.shadowBlur = sombra ? 14 : 0;
  for (const s of L) {
    if (s.length < 6) {
      x.beginPath();
      x.arc(s[0], s[1], 1.9, 0, 7);
      x.fill();
      continue;
    }
    let px = s[0],
      py = s[1];
    for (let i = 3; i < s.length; i += 3) {
      const fin = i + 3 >= s.length,
        mx = fin ? s[i] : (s[i] + s[i + 3]) / 2,
        my = fin ? s[i + 1] : (s[i + 1] + s[i + 4]) / 2;
      x.lineWidth = s[i + 2] / 10;
      x.beginPath();
      x.moveTo(px, py);
      x.quadraticCurveTo(s[i], s[i + 1], mx, my);
      x.stroke();
      px = mx;
      py = my;
    }
  }
  x.shadowBlur = 0;
}
const PLUMA = `<svg class="plu_" viewBox="0 0 120 150" aria-hidden="true"><defs><linearGradient id="plg" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#b9a4ff"/><stop offset=".5" stop-color="#8fe2ff"/><stop offset="1" stop-color="#ffc6f2"/></linearGradient></defs><path d="M22 118C20 84 44 34 110 6C113 40 96 62 84 72L90 74C80 88 66 94 54 97L58 101C46 110 34 112 27 112Z" fill="url(#plg)" stroke="#120a30" stroke-width="3" stroke-linejoin="round"/><path d="M4 146L24 113C40 78 66 46 102 16" fill="none" stroke="#120a30" stroke-width="3.5" stroke-linecap="round"/><path d="M48 78L44 58M62 62L60 42M44 92L66 88M58 74L82 66" stroke="#120a30" stroke-width="2" stroke-linecap="round" opacity=".6"/></svg>`;
/* L = el libro abierto */
function ceremonia(L) {
  const id = juego,
    vivo = () => id === juego && L.isConnected,
    va = (f, ms) =>
      setTimeout(
        () => {
          if (vivo()) f();
        },
        quieto ? Math.min(ms, 80) : ms,
      ),
    C = document.createElement('div');
  C.className = 'cer_';
  C.innerHTML = `<div class="hoja_ iz_"></div><div class="hoja_ de_"></div><div class="vuela_"><div class="pag_"></div></div><div class="flot_" aria-live="polite"></div><div class="tira_" aria-live="polite"><svg viewBox="0 0 860 76" preserveAspectRatio="none" aria-hidden="true"><path d="M14 20 52 9 47 15 150 6 148 9 330 3 560 5 700 2 760 7 845 5 812 13 856 20 826 27 850 38 822 43 842 55 790 60 798 66 690 69 540 72 360 70 190 74 196 70 88 70 20 64 44 56 4 47 36 40 10 31Z" fill="#0b0620"/></svg><b></b></div><div class="acc_ ac1_"></div><div class="acc_ ac2_"></div>`;
  L.append(C);
  const q = (x) => C.querySelector(x),
    I = q('.iz_'),
    R = q('.de_'),
    T = q('.flot_'),
    A1 = q('.ac1_'),
    A2 = q('.ac2_'),
    H1 = plano(400, 470, PAG.izq),
    H2 = plano(400, 470, PAG.der);
  I.style.transform = H1.css;
  R.style.transform = H2.css;
  q('.pag_').style.clipPath = `polygon(${PAG.der.map((p) => p.map((n) => n + 'px').join(' ')).join()})`;
  const sellos = [],
    ponSello = (o, x, y, tam) => {
      const s = sello(o, tam, x < 800 ? H1 : H2, [x, y]);
      C.append(s.v, s.humo);
      sellos.push(s);
      if (quieto) {
        s.nace = 1;
        s.paso(0.01);
      }
      return s;
    },
    nace = (s, ms, o) => {
      if (quieto) return;
      s.ini = 0;
      s.dur = ms / 1000;
    };
  const titulo_ = (t, k = '') => {
    const viejo = T.firstElementChild;
    if (viejo) {
      viejo.classList.add('sale');
      setTimeout(() => viejo.remove(), 320);
    }
    if (!t) return;
    const d = document.createElement('div');
    d.className = 'tt_ ' + k;
    const h = t.map(limpio).join('<br>');
    d.innerHTML = `<h3>${h}</h3><div aria-hidden="true">${h}</div>`;
    T.append(d);
  };
  const vacia = () => {
      C.classList.add('borra');
      return new Promise((r) =>
        va(() => {
          I.innerHTML = R.innerHTML = '';
          C.classList.remove('borra');
          r();
        }, 260),
      );
    },
    pasaHoja = () => {
      const p = q('.pag_');
      S.carta();
      soplo(900, 2600, 0.34, { v: 0.1, q: 0.8, a: 0.1 });
      if (!quieto)
        p.animate(
          [
            { transform: 'rotateY(0deg)', opacity: 0 },
            { transform: 'rotateY(-12deg)', opacity: 1, offset: 0.1 },
            { transform: 'rotateY(-90deg)', opacity: 1, offset: 0.5 },
            { transform: 'rotateY(-168deg)', opacity: 1, offset: 0.9 },
            { transform: 'rotateY(-180deg)', opacity: 0 },
          ],
          { duration: 620, easing: 'cubic-bezier(.45,.05,.45,1)' },
        );
    };
  const chispas = (x, y, o, n = 34) => fx.burst(x, y, o ? AURO[o] : ['#9fe6ff', '#c9a8ff', '#ffc6f2'], n, 260);
  /* ── 1 · la invitación ── */ const invita = () => {
    titulo_(['Únete a', 'una orden'], 'gr');
    A2.className = 'acc_ ac2_ medio';
    va(() => {
      A2.innerHTML = '<button class="btn pri gr_b" data-em>Empezar la ceremonia</button>';
      A2.firstChild.onclick = () => {
        A2.innerHTML = '';
        S.luz();
        MUSICA.pon('prueba');
        MUSICA.prepara('elige');
        pregunta(0);
      };
    }, 500);
  };
  /* ── 2 · las preguntas ── */ let luz_ = 0;
  const pregunta = async (n) => {
    await vacia();
    pasaHoja();
    const [t, a, b] = PREG[n];
    T.classList.add('tenue');
    const ti = q('.tira_');
    ti.classList.remove('ve');
    va(() => {
      ti.querySelector('b').textContent = t;
      ti.classList.add('ve');
    }, 200);
    await new Promise((r) => va(r, 430));
    let hecho = false;
    const L_ = mezcla([...a.map((x, i) => [x, 1, DIBR[n][i]]), ...b.map((x, i) => [x, 0, DIBR[n][i + 2]])]);
    [I, R].forEach((h, k) => {
      h.innerHTML = `<div class="resp_">${L_.slice(k * 2, k * 2 + 2)
        .map(
          ([x, , d], i) =>
            `<button data-r="${k * 2 + i}" style="--i:${k * 2 + i}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><b>${x}</b></button>`,
        )
        .join('')}</div>`;
    });
    A2.className = 'acc_ ac2_ centro';
    A2.innerHTML = `<p>Elige tu respuesta</p><div class="pts_" aria-label="Pregunta ${n + 1} de ${PREG.length}">${PREG.map((_, i) => `<i class="${i < n ? 'ya' : i === n ? 'on' : ''}"></i>`).join('')}</div>`;
    C.querySelectorAll('[data-r]').forEach(
      (b_) =>
        (b_.onclick = () => {
          if (hecho) return;
          hecho = true;
          luz_ += L_[b_.dataset.r][1];
          b_.classList.add('dicha');
          C.classList.add('hecho');
          const z = b_.getBoundingClientRect(),
            y = L.getBoundingClientRect();
          chispas((z.left + z.width / 2 - y.left) / escala, (z.top + z.height / 2 - y.top) / escala);
          campanas([659 + n * 70, 988 + n * 90], 0.09, { d: 0.9, v: 0.035 });
          va(() => {
            C.classList.remove('hecho');
            n + 1 < PREG.length ? pregunta(n + 1) : recomienda(luz_ * 2 > PREG.length ? 'clar' : 'oscu');
          }, 430);
        }),
    );
  };
  /* ── 3 · el libro recomienda, tú eliges ── */ const SIT = { clar: [574, 396], oscu: [1030, 396] };
  const recomienda = async (o) => {
    q('.tira_').classList.remove('ve');
    T.classList.remove('tenue');
    await vacia();
    pasaHoja();
    titulo_(null);
    A2.innerHTML = '';
    soplo(200, 1400, 1.5, { v: 0.1, q: 0.8, a: 0.8 });
    await new Promise((r) => va(r, 1150));
    const S1 = {};
    S1[o] = ponSello(o, ...SIT[o], MOV.on ? 188 : 224);
    MUSICA.pon('elige', () => MUSICA.pon('inicio'));
    if (!MUSICA.on) campanas([523, 659, 784, 1047], 0.13, { d: 1.5, v: 0.05 });
    nace(S1[o], 1500);
    chispas(...SIT[o], o, 70);
    titulo_(['El libro te recomienda', 'la ' + NORD[o].join(' ')], 'md');
    await new Promise((r) => va(r, 1700));
    const w = otro(o);
    S1[w] = ponSello(w, ...SIT[w], MOV.on ? 188 : 224);
    S1[w].fuerza = 0.5;
    nace(S1[w], 1100);
    for (const [h, k] of [
      [I, 'clar'],
      [R, 'oscu'],
    ])
      h.innerHTML = `<button class="ofr_ ${k === o ? 'rec_' : ''}" data-o="${k}" aria-label="Elegir la ${NORD[k].join(' ')}"><b>${NORD[k].join(' ')}</b><small>${DON[k].t}</small><u>Elegir</u></button>`;
    A2.className = 'acc_ ac2_ centro';
    A2.innerHTML = '<p>La última palabra es tuya</p>';
    C.querySelectorAll('[data-o]').forEach((b) => {
      const k = b.dataset.o,
        mira = (v) => {
          S1[k].fuerza = v ? 1.35 : k === o ? 1 : 0.5;
        };
      b.onpointerenter = () => mira(1);
      b.onpointerleave = () => mira(0);
      b.onclick = async () => {
        if (b.disabled) return;
        C.querySelectorAll('[data-o]').forEach((x) => (x.disabled = true));
        S.luz();
        A2.innerHTML = '';
        const no = S1[otro(k)],
          si = S1[k];
        soplo(1400, 300, 1, { v: 0.1, q: 0.9, a: 0.3 });
        desvanece(no, 850);
        desvanece(si, 1150);
        titulo_(null);
        await vacia();
        await new Promise((r) => va(r, 1000));
        /* y de la tinta vuelve solo la elegida */ const n = ponSello(k, ...CEN, 246);
        nace(n, 1300);
        chispas(...CEN, k, 60);
        campanas([392, 523, 784], 0.12, { d: 1.4, v: 0.045 });
        await new Promise((r) => va(r, 650));
        firma(k, n);
      };
    });
  };
  const quita = (s) => {
      s.v.remove();
      s.humo.remove();
      const i = sellos.indexOf(s);
      if (i >= 0) sellos.splice(i, 1);
    },
    CEN = [566, 392],
    desvanece = (s, ms) => {
      if (quieto) return quita(s);
      s.fin = ms / 1000;
      s.fuerza = 1.7;
      va(() => quita(s), ms + 120);
    };
  const nombre = (k, entra) => {
      I.innerHTML = `<div class="nom_ ${entra ? 'entra' : ''}"><b>${NORD[k].join(' ')}</b><small>${DON[k].t}</small></div>`;
    },
    hoja = (k, nom, entra) => {
      R.innerHTML = `<div class="jur_ ${entra ? 'entra' : ''}"><h4>Juramento</h4><div class="yo_">Yo, ${nom == null ? '<input maxlength="12" autocomplete="off" spellcheck="false" placeholder="tu nombre" aria-label="Tu nombre de mago">' : `<b>${limpio(nom)}</b>`},</div><p>juro ${JURO[k]}</p><div class="fir_"><canvas class="ti_"></canvas><canvas class="lz_"></canvas><span></span><small></small></div></div>`;
      const z = 2;
      return ['.ti_', '.lz_'].map((c) => {
        const e = q(c);
        e.width = AF * z;
        e.height = BF * z;
        const x = e.getContext('2d');
        x.scale(z, z);
        return x;
      });
    };
  const hojaNom = (n) => {
    q('.yo_').innerHTML = `Yo, <b>${limpio(n)}</b>,`;
  };
  /* ── 4 · la firma ── */ const firma = (k, s) => {
    s.fuerza = 1;
    titulo_(['Firma tu', 'juramento'], 'gr');
    nombre(k, true);
    const [x] = hoja(k, null, true),
      IN = q('.yo_ input'),
      Z = q('.fir_'),
      av = Z.querySelector('small'),
      TR = [];
    av.textContent = 'Firma aquí con el ratón';
    /* aquí es donde dices cómo te llamas */ if (!/^Jugador \d$/.test(sel.p[0].nom)) IN.value = sel.p[0].nom;
    IN.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') IN.blur();
    };
    IN.oninput = () => IN.classList.remove('no_');
    va(() => {
      if (!IN.value && !MOV.tac) IN.focus({ preventScroll: true });
    }, 900);
    let largo = 0,
      act = null,
      ult = null,
      so = 0;
    C.insertAdjacentHTML('beforeend', PLUMA);
    const pl = q('.plu_');
    pl.style.opacity = 0;
    A1.innerHTML = '<button class="btn" data-ot>Elegir la otra orden</button>';
    A2.className = 'acc_ ac2_';
    A2.innerHTML =
      '<button class="btn" data-bo disabled>Borrar</button><button class="btn pri" data-ok disabled>OK</button><p>Es para siempre: luego no podrás cambiar de orden</p>';
    const bo = q('[data-bo]'),
      ok = q('[data-ok]'),
      pinta = () => {
        x.clearRect(0, 0, AF, BF);
        firma_(x, TR, '#170d3c');
      };
    const pos = (e) => {
        const y = L.getBoundingClientRect(),
          X = (e.clientX - y.left) / escala,
          Y = (e.clientY - y.top) / escala;
        pl.style.translate = `${X - 4}px ${Y - 146}px`;
        const [a, b] = H2.papel(X, Y);
        return [a, b - Z.offsetTop];
      },
      c_ = (v, a, b) => Math.max(a, Math.min(b, v));
    const mueve = (e) => {
      if (!act) return;
      for (const g of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
        const [a, b] = pos(g),
          X = c_(a, 2, AF - 2),
          Y = c_(b, 2, BF - 2),
          dx = X - ult[0],
          dy = Y - ult[1],
          d = Math.hypot(dx, dy);
        if (d < 2.4 || TR.reduce((n, t) => n + t.length, 0) > 2400) continue;
        const dt = Math.max(1, g.timeStamp - ult[3]),
          w = c_((1.5 + 4.4 * Math.abs(Math.sin(Math.atan2(dy, dx) + 0.7))) * (1 - 0.42 * Math.min(1, d / dt / 1.5)), 1.1, 5.6),
          W_ = ult[2] * 0.6 + w * 0.4;
        act.push(Math.round(X), Math.round(Y), Math.round(W_ * 10));
        largo += d;
        ult = [X, Y, W_, g.timeStamp];
      }
      pinta();
      if (performance.now() - so > 70) {
        so = performance.now();
        soplo(2600 + Math.random() * 900, 2200, 0.07, { v: 0.022, q: 2.4 });
      }
      bo.disabled = false;
      ok.disabled = largo < 60;
    };
    if (MOV.tac) av.textContent = 'Toca aquí para firmar';
    Z.onpointerdown = (e) => {
      e.preventDefault();
      if (act) return;
      if (MOV.tac) {
        IN.blur();
        firmaGrande(TR, k, (T) => {
          TR.length = 0;
          TR.push(...T);
          largo = T.reduce((n, t) => n + t.length, 0) * 3;
          pinta();
          bo.disabled = !T.length;
          ok.disabled = largo < 60;
          av.textContent = T.length ? '' : 'Toca aquí para firmar';
          Z.classList.toggle('fa_', !!T.length);
        });
        return;
      }
      try {
        Z.setPointerCapture(e.pointerId);
      } catch {}
      const [a, b] = pos(e);
      act = [Math.round(a), Math.round(b), 20];
      TR.push(act);
      ult = [a, b, 2, e.timeStamp];
      av.textContent = '';
      Z.classList.add('fa_');
      pinta();
    };
    Z.onpointermove = mueve;
    Z.onpointerup = Z.onpointercancel = () => {
      act = null;
    };
    Z.onpointerenter = (e) => {
      pos(e);
      pl.style.opacity = e.pointerType === 'touch' ? 0 : 1;
    };
    Z.onpointerleave = () => {
      if (!act) pl.style.opacity = 0;
    };
    bo.onclick = () => {
      S.carta();
      TR.length = 0;
      largo = 0;
      act = null;
      pinta();
      bo.disabled = ok.disabled = true;
      av.textContent = MOV.tac ? 'Toca aquí para firmar' : 'Firma aquí con el ratón';
      Z.classList.remove('fa_');
    };
    q('[data-ot]').onclick = async () => {
      S.carta();
      pl.remove();
      A1.innerHTML = A2.innerHTML = '';
      desvanece(s, 800);
      await vacia();
      await new Promise((r) => va(r, 600));
      const o = otro(k),
        n = ponSello(o, ...CEN, 246);
      nace(n, 1100);
      chispas(...CEN, o, 46);
      campanas([523, 784], 0.1, { d: 1.1, v: 0.04 });
      firma(o, n);
    };
    ok.onclick = () => {
      if (ok.disabled) return;
      const nom = IN.value.trim();
      if (!nom) {
        S.mal();
        IN.classList.remove('no_');
        IN.offsetWidth;
        IN.classList.add('no_');
        IN.focus({ preventScroll: true });
        return;
      }
      S.turno();
      pl.style.opacity = 0;
      const o = capaOv(
        `<div class="falta_ avi_ seg_" style="--k:${claro(k)}"><i>${escudo(k)}</i><h2>¿Seguro?</h2><p>¿Quieres llamarte <b>${limpio(nom)}</b> y ser de la <b>${NORD[k].join(' ')}</b>?</p><small>Tu orden es para siempre</small><div class="fin"><button class="btn" data-n>Cambiar algo</button><button class="btn pri" data-s>OK</button></div></div>`,
      );
      o.querySelector('[data-n]').onclick = () => {
        S.carta();
        o.remove();
      };
      const si_ = o.querySelector('[data-s]');
      si_.focus({ preventScroll: true });
      si_.onclick = () => {
        o.remove();
        sel.p[0].nom = nom;
        hojaNom(nom);
        /* queda jurado */ ORD = saneaOrd({ c: k, n: nom, f: TR, d: new Date().toISOString().slice(0, 10) });
        sel.p[0].casa = k;
        mem.set('orden', JSON.stringify(ORD));
        mem.set('mago2.0', JSON.stringify(sel.p[0]));
        pl.remove();
        A1.innerHTML = A2.innerHTML = '';
        Z.onpointerdown = null;
        jurado(true, s);
      };
    };
  };
  /* ── 5 · jurado: así queda el libro para siempre ── */ const jurado = (ahora, s) => {
    const k = ORD.c;
    if (!ahora) {
      nombre(k);
      hoja(k, ORD.n);
      s = ponSello(k, ...CEN, 246);
      s.nace = 1;
      s.paso(0.03);
    }
    const F_ = ORD.f,
      x = q('.ti_').getContext('2d'),
      y = q('.lz_').getContext('2d');
    x.clearRect(0, 0, AF, BF);
    firma_(x, F_, '#170d3c');
    firma_(y, F_, AURO[k][1], AURO[k][2]);
    const Z = q('.fir_');
    Z.classList.add('fa_', 'hecha_');
    {
      const d = new Date(ORD.d + 'T12:00');
      Z.querySelector('small').textContent = isNaN(d) ? '' : d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    if (!ahora) return;
    Z.classList.add('arde_');
    s.fuerza = 1.6;
    va(() => (s.fuerza = 1), 1600);
    titulo_(['Ya eres de la', NORD[k].join(' ')], 'gr');
    chispas(1010, 560, k, 60);
    va(() => chispas(...CEN, k, 90), 220);
    S.perfecto?.();
    campanas(k === 'clar' ? [523, 659, 784, 1047, 1319] : [220, 330, 440, 523, 659], 0.11, { d: 1.9, v: 0.055 });
    tono(k === 'clar' ? 131 : 65, 2.2, { v: 0.09 });
    va(() => {
      A2.className = 'acc_ ac2_ centro';
      const falta = !equipo();
      A2.innerHTML = `<button class="btn pri" data-ya>${falta ? 'Continuar' : 'Volver al menú'}</button>`;
      A2.firstChild.onclick = () => {
        S.turno();
        falta ? aComprar() : titulo();
      };
    }, 1500);
  };
  if (conOrden()) jurado(false);
  return {
    paso(dt) {
      for (const s of sellos) {
        if (s.dur) {
          s.ini += dt;
          s.nace = Math.min(1, s.ini / s.dur);
          if (s.nace >= 1) s.dur = 0;
        }
        if (s.fin) s.muere = Math.min(1, s.muere + dt / s.fin);
        s.paso(dt);
      }
    },
    empieza() {
      if (!conOrden()) invita();
    },
    cierra() {
      C.style.pointerEvents = 'none';
      if (MUSICA.pon) MUSICA.pon('inicio');
    },
  };
}

/* ── recién jurado: qué hay que comprar y dónde. De aquí se va derecho al Mercado ── */
const LISTA_ = () => [
  ['Varita', 'Varitas', conVarita(), 0],
  ['Escoba', 'Escobas', conEscoba(), ESC1],
  ['Mazo', 'Cartas', conMazo(), P_MAZO],
  ['Compañero', 'Cartas', conMasc(), P_FAM],
];
function aComprar() {
  const t = sel.p[0].mago.tinta,
    DIB = [
      `<img alt="" src="${mini('varita_3', t)}">`,
      `<img alt="" src="${mini('escoba_1', t)}">`,
      '<i class="mazi_"></i>',
      `<img alt="" class="red_" src="${FOTO.ret_gato || FOTO.gato}">`,
    ];
  const o = capaOv(
      `<div class="falta_ avi_ com_"><h2>Ahora, al Mercado Mágico</h2><p>Para tu primer duelo te hacen falta cuatro cosas:</p><div class="cuatro_">${LISTA_()
        .map(
          ([n, d, ya, p], i) =>
            `<div class="${ya ? 'ya_' : ''}"><span>${DIB[i]}</span><b>${n}</b><small>Tienda de ${d}</small><em>${ya ? 'Hecho' : p ? mon_(p) : 'Gratis'}</em></div>`,
        )
        .join('')}</div><p>Tienes ${BOL.m} monedas: te llega para todo.</p><button class="btn pri" data-mer>Ir al Mercado Mágico</button></div>`,
    ),
    b = o.querySelector('[data-mer]');
  b.onclick = () => {
    b.disabled = true;
    S.turno();
    aOscuras(() => mercado());
  };
  b.focus({ preventScroll: true });
}
/* se hace de noche, se cambia de sitio y vuelve la luz */
function aOscuras(ir) {
  if (quieto) return ir();
  const n = document.createElement('div');
  n.className = 'vela_';
  $('#stage').append(n);
  soplo(300, 1200, 1.1, { v: 0.11, q: 0.8, a: 0.5 });
  n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: 'ease-in', fill: 'forwards' }).finished.then(
    () => {
      ir();
      setTimeout(
        () =>
          n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-out', fill: 'forwards' }).finished.then(
            () => n.remove(),
            () => n.remove(),
          ),
        350,
      );
    },
    () => n.remove(),
  );
}
