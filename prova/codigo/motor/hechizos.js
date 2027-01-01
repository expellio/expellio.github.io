/* ═════════════ HECHIZOS DE LAS CARTAS ═════════════
   n nombre provisional · c colores del hechizo; m cuántos de los 5 pone él (el resto son los degradados del mago) · l luz · r si sale el rival · d duración */
const HECHIZOS = {
  amanecer: { n: 'Amanecer', c: ['#ff9a1e', '#fff3c4', '#ffb84a', '#ffe28a', '#fffdf0'], l: ['#ffc23a', '#fffbe0'], r: 1, d: 3.1, m: 5 },
  eclipse: { n: 'Eclipse Total', c: ['#5a0fc0', '#ff5fd8', '#7a2bff', '#c07bff', '#f6e0ff'], l: ['#b04bff', '#ffe0fb'], r: 1, d: 3.1, m: 5 },
  arrebata: { n: 'Arrebato', c: ['#c01f3c', '#ffb07a', '#ff4d5e', '#ffc2a0', '#fff0e6'], l: ['#ff2f4a', '#ffd9cc'], r: 1, d: 2.5 },
  egida: { n: 'Égida', c: ['#3f6fd8', '#c9d8ff', '#7fb4ff', '#bff0ff', '#f4fbff'], l: ['#8fc4ff', '#ffffff'], r: 1, d: 3.0 },
  vahido: { n: 'Vahído', c: ['#7a35d8', '#ff8fe0', '#b06bff', '#ffb3ec', '#fbeaff'], l: ['#ff62d0', '#ffe0f8'], r: 1, d: 3.0 },
  llamarada: { n: 'Llamarada', c: ['#c81e08', '#ffb02e', '#ff4e10', '#ff8a1c', '#ffd27a'], l: ['#ff7a14', '#ffe39a'], r: 1, d: 2.7, m: 5 },
  marioneta: { n: 'Títere', c: ['#a87a10', '#fff0a8', '#e0b030', '#ffe07a', '#fffbe0'], l: ['#ffcf3a', '#fff6cc'], r: 1, d: 3.0, m: 3 },
  zarzal: { n: 'Zarzal', c: ['#7a0d2a', '#ff5a6a', '#b8143c', '#ff8a8a', '#ffe4e4'], l: ['#ff1038', '#ffc4c4'], r: 1, d: 2.5, m: 3 },
  ocaso: { n: 'Ocaso', c: ['#0a7a35', '#c8ff9a', '#18b850', '#7dffa0', '#f0ffe8'], l: ['#2cff5e', '#dcffd8'], r: 1, d: 3.2, m: 4 },
  tajo: { n: 'Tajo', r: 1, d: 1.7 },
  reves: { n: 'Revés', r: 1, d: 1.8 },
  alba: { n: 'Alba', r: 0, d: 3.2 },
  cura: { n: 'Remiendo', c: ['#17b8a0', '#ffd2ec', '#58f0c8', '#c9fff0', '#f6fffb'], l: ['#46ffd2', '#eafff8'], r: 0, d: 4.5 },
  escarchas: { n: 'Escarcha', c: ['#2a7fd0', '#e6fbff', '#6fc8ff', '#c4f2ff', '#ffffff'], l: ['#6fd4ff', '#ffffff'], r: 1, d: 2.6, m: 3 },
  fulgor: { n: 'Fulgor', c: ['#4a3df0', '#fff6b0', '#8f8bff', '#d8e4ff', '#ffffff'], l: ['#b9a8ff', '#fffbe0'], r: 1, d: 1.9, m: 2 },
  torbellino: { n: 'Torbellino', c: ['#1f9c8f', '#d6fff2', '#58d8c8', '#b8f4ff', '#f4fffd'], l: ['#7dffe6', '#f2fffc'], r: 1, d: 2.2, m: 2 },
  escudo: { h: 1, c: ['#3f6fd8', '#c9d8ff', '#7fb4ff', '#bff0ff', '#f4fbff'], l: ['#8fc4ff', '#ffffff'], d: 9 },
  rebote: { h: 1, l: ['#bfe0ff', '#ffffff'], d: 1.3 },
  fallo: { h: 1, d: 1.2 },
  choque: { h: 1, d: 99 },
};
for (const k in HECHIZOS) DUR[k] = HECHIZOS[k].d;
/* segundos desde que empieza el gesto hasta que sale el hechizo (SALE) y hasta que llega al rival (LLEGA) */
const IMPACTO = {
    amanecer: 0.8,
    eclipse: 0.85,
    arrebata: 0.17,
    egida: 1.2,
    vahido: 0.72,
    llamarada: 0.42,
    marioneta: 0.55,
    zarzal: 0.12,
    ocaso: 0.14,
    tajo: 0.36,
    reves: 0.5,
    alba: 0.3,
    cura: 2.2,
    escarchas: 0.36,
    fulgor: 0.14,
    torbellino: 0.5,
  },
  SALE = {},
  LLEGA = {};
for (const k in HECHIZOS) {
  if (!GESTO[k]) continue;
  let s = 0;
  for (const c of GESTO[k]) {
    if (c[3]) break;
    s += c[1];
  }
  SALE[k] = s;
  LLEGA[k] = (s + IMPACTO[k]) * 1000;
}
const bez = (a, b, c, t) => [0, 1].map((i) => (1 - t) * (1 - t) * a[i] + 2 * (1 - t) * t * b[i] + t * t * c[i]);
Object.assign(Magia.prototype, {
  una(f, k, si, fn) {
    if (si && !f[k]) {
      f[k] = 1;
      fn();
    }
  },
  /* si el rival tiene el escudo puesto, el hechizo se estrella en el borde */
  en(f, k) {
    const p = this.pa(f.riv, f.riv.hu[k]);
    return [p.x - (f.falla === 'para' || (f.riv.esc && f.riv.para) ? 600 * this.O(f.riv).s : 0), p.y];
  },
  /* sigue al rival mientras retrocede; solo se suelta si se despeña */
  viva(f, k) {
    if (!f.X || !f.riv.cae) f.X = this.en(f, k);
    return f.X;
  },
  tip(f) {
    const p = this.pu(f.mago.i);
    return [p.x, p.y];
  },
  /* golpe: púas, aros, estrella y gotas */
  estallido(X, Y, i, k = 1, se = 30, a = 3.3, ab = 6.283) {
    if (i <= 0) return;
    const z = this.sin_ || '',
      h = sal(i / 0.24),
      dd = c01((i - 0.5) / 0.8),
      L = (1 + 0.1 * i) * k;
    if (!z.includes('p'))
      for (let q = 0; q < 15; q++) {
        const g = (q / 15) * 6.283 + az(q + se) * 0.35,
          l = 60 + 130 * az(q + se + 20);
        this.pua(X + Math.cos(g) * 8, Y + Math.sin(g) * 8, g, l * h * L, l * 0.12 * k, (az(q + 9) - 0.5) * 1.1, {
          l: 0.4 + 0.4 * az(q + 3),
          se: q + se,
          di: dd,
          nu: q % 4 === 0 ? 1 : 0,
          he: q % 4 === 0 ? 0.3 : 0,
        });
      }
    const r = (34 + 170 * sal(i / 0.6)) * k;
    if (!z.includes('r')) {
      this.aro(X, Y, r, r, 0.6 + i, 5.4 + i, (q) => 12 * k * Math.sin(Math.PI * q) * (1 - c01(i / 0.9)) + 0.2, { l: 0.7, se: 5, di: c01(i / 0.95) });
      this.aro(X, Y, r * 0.7, r * 0.7, 3.6 - i, 8.2 - i, (q) => 6 * Math.sin(Math.PI * q) * (1 - c01(i / 0.8)) + 0.2, {
        l: 0.5,
        se: 6,
        di: c01(i / 0.9),
      });
    }
    if (!z.includes('e')) this.estrella(X, Y, 140 * k * sal(i / 0.1) * (1 - c01((i - 0.35) / 0.55)), 0.1, { l: 1.3, se: 8, nu: 1, he: 0.9 });
    else this.estrella(X, Y, 70 * k * sal(i / 0.07) * (1 - c01((i - 0.08) / 0.2)), 0.785, { l: 1.4, se: 8, nu: 1, he: 1 });
    this.gotas(X, Y, Math.round(34 * k), i, 700 * k, { a, ab, g: 210, se });
  },
  /* estela que deja la punta de la varita */
  rastro(f, w, fin, o = {}) {
    const p = this.tip(f),
      R = (f.ra ??= []);
    if (f.t < fin && (!R.length || Math.hypot(p[0] - R[R.length - 1][0], p[1] - R[R.length - 1][1]) > 5)) R.push([...p]);
    if (R.length < 4) return;
    const P = [];
    for (let i = 0; i < R.length - 1; i++)
      for (let k = 0; k < 4; k++) {
        const a = R[Math.max(0, i - 1)],
          b = R[i],
          c = R[i + 1],
          d = R[Math.min(R.length - 1, i + 2)],
          t = k / 4;
        P.push(
          [0, 1].map(
            (j) =>
              0.5 *
              (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t),
          ),
        );
      }
    const di = c01((f.t - fin * 0.7) / 0.6);
    this.cinta(P, (u) => w * Math.sin(Math.PI * u ** 1.5) ** 0.8 + 0.3, { l: 0.62, se: 2, di, ...o });
    this.cinta(P, (u) => w * 0.22 * u + 0.3, { l: 1.4, se: 3, nu: 1, he: 0.8 * (1 - di), di });
  },
  pinta_arrebata(f) {
    const t = f.t;
    this.una(f, 'g', t > 0.17, () => {
      f.riv.sufre('golpeado');
      f.riv.suelta = 0;
      this.golpe = 8;
    });
    const B = this.viva(f, 'pec');
    f.fin = [B[0] - 14, B[1]];
    this.pinta_lanza(f);
    /* rúbrica alrededor de la varita que sale volando */ if (t > 0.2 && t < 1.5 && f.riv.suelta != null && f.riv.vaC) {
      const c = this.pa(f.riv, f.riv.vaC),
        d = c01((t - 0.9) / 0.5),
        r = 50;
      for (let k = 0; k < 2; k++)
        this.aro(
          c.x,
          c.y,
          r + k * 13,
          r + k * 13,
          t * 13 + k * 2,
          t * 13 + 2.6 + k * 2,
          (u) => 4.5 * Math.sin(Math.PI * u) + 0.2,
          { l: 0.9, se: k + 4, nu: 1 - k, he: (1 - k) * 0.6, di: d },
          30,
        );
    }
  },
  pinta_egida(f) {
    const t = f.t,
      m = f.mago,
      s = this.O(m).s;
    this.una(f, 'a', t > 0.45, () => f.riv.sufre('ataca'));
    this.pinta_luna(f);
    const i = t - 1.06,
      x = this.O(m).x + (95 + 560) * s,
      y = this.O(m).y - 690 * s;
    if (i > 0 && i < 1.1) {
      const p = this.pu(f.riv.i);
      if (i < 0.45) f.b = [p.x, p.y];
      const b = f.b,
        g = sal(i / 0.14),
        c = sal((i - 0.42) / 0.35),
        di = c01((i - 0.5) / 0.45);
      if (c < 0.98) {
        const P = [];
        for (let k = 0; k <= 34; k++) {
          const u = mez(c, g, k / 34);
          P.push([mez(b[0], x + 26, u), mez(b[1], y, u) + Math.sin(u * 17 - t * 26) * 13 * Math.sin(Math.PI * u)]);
        }
        this.cinta(P, (u) => 11 * Math.sin(Math.PI * c01(u * 0.96 + 0.03)) ** 0.5 + 0.3, { l: 0.35, se: 44, di });
        this.cinta(P, (u) => 3.6 * Math.sin(Math.PI * c01(u * 0.96 + 0.03)) ** 0.5, { l: 1.4, se: 45, nu: 1, he: 0.8, di });
      }
    }
    this.una(f, 'h', i > 0.13, () => (this.golpe = 7));
    if (i > 0.13) {
      const q = i - 0.13;
      this.estallido(x + 20, y, q, 0.72, 61, 0, 2.6);
      for (let k = 0; k < 3; k++) {
        const T = q - k * 0.09;
        if (T > 0)
          this.aro(
            x - (14 * s) / 0.4,
            y,
            (16 + 120 * sal(T / 0.6)) * 0.3,
            16 + 120 * sal(T / 0.6),
            -1.9,
            1.9,
            (u) => 6 * Math.sin(Math.PI * u) * (1 - c01(T / 0.7)) + 0.2,
            { l: 1, se: k, nu: 1, he: 0.5, di: c01(T / 0.75) },
            30,
          );
      }
    }
  },
  pinta_vahido(f) {
    const t = f.t,
      A = this.tip(f),
      H = this.en(f, 'cab');
    this.una(f, 'g', t > 0.72, () => f.riv.sufre('mareado')); /* aros hipnóticos que viajan */
    for (let k = 0; k < 17; k++) {
      const T = (t - k * 0.062) / 0.74;
      if (T <= 0 || T >= 1) continue;
      f.av[k] ??= [...A];
      const p = bez(f.av[k], [(f.av[k][0] + H[0]) / 2, Math.min(f.av[k][1], H[1]) - 60], H, T),
        r = (13 + 84 * T) * (1 + 0.14 * Math.sin(t * 20 + k));
      this.aro(
        p[0],
        p[1] + Math.sin(T * 9 + k) * 12,
        r * 0.5,
        r,
        k + t * 7,
        k + t * 7 + 5.5,
        (u) => (3 + 8 * Math.sin(Math.PI * u)) * (0.5 + T * 0.7),
        { l: k % 2 ? 0.8 : 0.4, se: k + 1, nu: k % 3 === 0 ? 1 : 0, he: k % 3 === 0 ? 0.4 : 0, di: c01((T - 0.82) / 0.18) },
        40,
        0.25 * Math.sin(k),
      );
    }
    const v = sal((t - 0.72) / 0.4),
      di = c01((t - 2.25) / 0.6);
    if (t > 0.72 && di < 1) {
      const x = H[0],
        y = H[1] - 22;
      /* espiral sobre la cabeza */ for (let b = 0; b < 2; b++) {
        const P = [];
        for (let i = 0; i <= 60; i++) {
          const u = i / 60,
            q = u * 9.4 + b * 3.1416 - t * 6,
            r = (5 + 122 * u) * v;
          P.push([x + Math.cos(q) * r, y - 104 + Math.sin(q) * r * 0.36]);
        }
        this.cinta(P, (u) => (b ? 6 : 13) * Math.sin(Math.PI * u) ** 0.5 + 0.2, { l: b ? 1 : 0.55, se: b + 20, nu: b, he: b * 0.4, di, uo: t * 200 });
      }
      /* estrellas, lunas y dos pájaros mareados dando vueltas */ const O = [];
      for (let k = 0; k < 9; k++) {
        const q = (k / 9) * 6.283 + t * 3.4,
          z = Math.sin(q);
        O.push([z, k, x + Math.cos(q) * 158 * v, y + z * 42 + Math.sin(t * 5 + k * 2) * 7, (0.72 + 0.28 * z) * v]);
      }
      O.sort((a, b) => a[0] - b[0]).forEach(([z, k, X, Y, e]) => {
        if (k % 3 === 1) {
          const P = [];
          for (let i = 0; i <= 16; i++) {
            const a = 0.7 + (i / 16) * 4.9;
            P.push([X + Math.cos(a) * 21 * e, Y + Math.sin(a) * 21 * e]);
          }
          this.cinta(P, (u) => 10 * e * Math.sin(Math.PI * u) ** 1.2 + 0.2, { l: 0.95, se: k, di });
        } else
          this.estrella(X, Y, (40 + 8 * Math.sin(t * 9 + k)) * e, Math.sin(t * 4 + k) * 0.4, { l: 1.2, se: k, nu: k % 2, he: (k % 2) * 0.6, di });
      });
    }
    this.estrella(A[0], A[1], 52 * sal(t / 0.1) * (1 - c01((t - 0.9) / 0.4)), t * 4, { l: 1.3, se: 3, nu: 1, he: 0.8 });
    this.luz(f.mago, t < 0.7 ? A[0] : H[0], t < 0.7 ? A[1] : H[1], 7 * (1 - di));
  },
  llama(x, y, a, L, w, se, t, di) {
    const P = [[x, y]],
      n = 11;
    let q = a;
    for (let i = 0; i < n; i++) {
      const u = i / n;
      q += (-1.5708 - q) * 0.13 + Math.sin(u * 6 - t * 15 + se * 2.1) * 0.16;
      const p = P[i];
      P.push([p[0] + (Math.cos(q) * L) / n, p[1] + (Math.sin(q) * L) / n]);
    }
    const wf = (u) => w * 1.75 * Math.sin(Math.PI * u ** 0.5) ** 0.85 * (1 - u * 0.45) + 0.2;
    this.cinta(P, wf, { se, di, lf: (u) => 1.05 - 1.05 * u });
    this.cinta(P.slice(1, 8), (u) => w * 0.62 * Math.sin(Math.PI * u ** 0.5) * (1 - u * 0.5) + 0.2, { l: 1.5, se: se + 0.5, nu: 1, he: 0.12, di });
  },
  pinta_llamarada(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.en(f, 'pec'),
      Y0 = this.O(f.riv).y;
    this.una(f, 'g', t > 0.42, () => f.riv.sufre('quemado'));
    const E = Math.max(1, Math.min(1.45, Math.sqrt((C[0] - A[0]) / 620))),
      N = Math.round(62 * E * E);
    for (let k = N - 1; k >= 0; k--) {
      const T = (t - (k * 1.3) / N) / 0.6;
      if (T <= 0) continue;
      f.av[k] ??= [...A];
      if (T >= 1) continue;
      const a = f.av[k],
        s = az(k) - 0.5,
        D = C[0] - a[0] - 10,
        d = D * (1 - (1 - T) ** 1.7),
        x = a[0] + d,
        y = mez(a[1], C[1], T) + s * 170 * T ** 1.3 - 46 * T * T;
      this.llama(
        x,
        y,
        s * 0.9 * T,
        E * (58 + 100 * T) * (0.7 + 0.6 * az(k + 7)),
        E * (12 + 21 * T) * (0.7 + 0.5 * az(k + 5)),
        k + 1,
        t,
        c01((T - 0.62) / 0.38),
      );
    }
    /* el fuego prende al rival desde el suelo */ const b = sal((t - 0.45) / 0.5),
      di = c01((t - 1.75) / 0.7);
    if (b > 0 && di < 1) {
      const R = this.pa(f.riv, [f.riv.p.c[0] + 555, 1246]);
      for (let k = 0; k < 17; k++) {
        const u = (k / 16) * 2 - 1,
          h = (150 + 190 * (1 - u * u)) * (0.55 + 0.6 * az(k + 3)) * (0.82 + 0.18 * Math.sin(t * 11 + k * 2.3)) * b;
        this.llama(R.x + u * 112 + az(k) * 16, Y0 + 10 - (k % 3) * 46 * b, -1.5708 + u * 0.32, h, h * 0.135, k + 70, t + k, di);
      }
      for (let k = 0; k < 26; k++) {
        const T = (t * 0.9 + az(k)) % 1;
        this.cinta(
          [0, 1, 2].map((i) => [R.x + (az(k + 4) - 0.5) * 230 + Math.sin(T * 7 + k) * 18, Y0 - 20 - T * 470 - i * 5]),
          (u) => (u === 0.5 ? 2.6 * (1 - T) * b + 0.2 : 0.2),
          { l: 1, se: k, nu: 1, he: 0.8, di },
        );
      }
    }
    this.luz(f.mago, t < 0.5 ? A[0] + 90 : C[0], C[1], 11 * (1 - di));
  },
  pinta_marioneta(f) {
    const t = f.t,
      A = this.tip(f),
      H = this.en(f, 'cab'),
      g = sal((t - 0.05) / 0.5),
      v = sal((t - 0.38) / 0.4),
      di = c01((t - 2.2) / 0.65),
      bx = mez(H[0], (f.bx ??= H[0]), 0.6),
      by = Math.max(96, H[1] - 205 - 24 * Math.sin(t * 5)),
      til = 0.16 * Math.sin(t * 4.4);
    /* si llevaba un escudo que se rompe, primero se rompe y luego cuelga */ this.una(f, 'g', t > 0.55 && !f.falla && !f.riv.esc, () =>
      f.riv.sufre('titere'),
    );
    const K = f.falla ? this.en(f, 'pec') : [bx, by];
    if (f.falla) this.pop(K[0], K[1], t - 0.5, 1.1, 3);
    /* hilos trenzados de la varita a la cruceta */ for (let k = 0; k < 4; k++) {
      const P = [];
      for (let i = 0; i <= 44; i++) {
        const u = (i / 44) * g,
          p = bez(A, [(A[0] + bx) / 2, Math.min(A[1], by) - 130], K, u);
        p[1] += Math.sin(u * 15 + k * 1.57 - t * 7) * 13 * Math.sin(Math.PI * u);
        P.push(p);
      }
      this.cinta(P, (u) => (k === 3 ? 2.6 : [5, 3.6, 2][k]) * Math.sin(Math.PI * c01(u * 0.94 + 0.05)) ** 0.4, {
        l: [0.4, 0.7, 1, 1.4][k],
        se: k + 1,
        di,
        nu: k === 3 ? 1 : 0,
        he: k === 3 ? 0.6 : 0,
        uo: -t * 260,
      });
    }
    if (v > 0 && !f.falla) {
      const ex = (a, L) => [bx + Math.cos(a) * L * v, by + Math.sin(a) * L * v],
        a1 = ex(til + 3.1416, 122),
        a2 = ex(til, 122),
        b1 = ex(til - 2.55, 74),
        b2 = ex(til + 0.59, 74);
      const hilo = (p, k) => {
        const q = this.en(f, k),
          h = sal((t - 0.45) / 0.3),
          P = [];
        for (let i = 0; i <= 14; i++) {
          const u = (i / 14) * h;
          P.push([mez(p[0], q[0], u) + Math.sin(u * 9 + t * 24) * 1.8 * Math.sin(Math.PI * u), mez(p[1], q[1], u)]);
        }
        this.cinta(P, () => 1.35, { l: 1.4, se: k.length, nu: 1, he: 0.35, di });
        if (h > 0.95) this.estrella(q[0], q[1], 17 + 3 * Math.sin(t * 8), 0, { l: 1.3, se: 4, nu: 1, he: 0.7, di });
      };
      hilo(a1, 'muD');
      hilo(a2, 'muI');
      hilo(b1, 'cue');
      hilo(b1, 'roD');
      hilo(b2, 'roI');
      /* cruceta de marionetista */ for (const [p, q, w, s] of [
        [b1, b2, 8, 6],
        [a1, a2, 11, 7],
      ])
        this.cinta(
          [0, 0.25, 0.5, 0.75, 1].map((u) => [mez(p[0], q[0], u), mez(p[1], q[1], u)]),
          (u) => w * (0.72 + 0.5 * Math.abs(u * 2 - 1) ** 2) * v,
          { l: 0.62, se: s, di },
        );
      this.estrella(bx, by, 44 * v, t * 0.7, { l: 1.2, se: 9, nu: 1, he: 0.7, di });
      /* corona */ for (let k = 0; k < 5; k++) {
        const u = (k / 4) * 2 - 1;
        this.pua(H[0] + u * 30, H[1] - 58 + Math.abs(u) * 3, -1.5708 + u * 0.35, (k % 2 ? 26 : 40) * v, 6.5, 0, {
          l: 0.8,
          se: k + 30,
          di,
          nu: k % 2 ? 0 : 1,
          he: k % 2 ? 0 : 0.4,
        });
      }
    }
    this.luz(f.mago, H[0], H[1] - 60, 6 * v * (1 - di));
  },
  rayo(a, b, se, am, w, o, n = 15) {
    const P = [],
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      h = Math.hypot(dx, dy) || 1;
    for (let i = 0; i <= n; i++) {
      const u = i / n,
        j = i && i < n ? (az(i * 3.1 + se) - 0.5) * 2 * am * Math.sin(Math.PI * u) ** 0.5 : 0;
      P.push([a[0] + dx * u - (dy / h) * j, a[1] + dy * u + (dx / h) * j]);
    }
    this.cinta(P, (u) => w * (1 - 0.45 * u) * (0.7 + 0.3 * Math.sin(u * 31 + se)), { se, ...o });
    return P;
  },
  pinta_zarzal(f) {
    const t = f.t;
    if (t < 1.5) f.o = this.tip(f);
    const A = f.o,
      C = this.en(f, 'pec'),
      g = sal(t / 0.12),
      di = c01((t - 1.45) / 0.5),
      B = [mez(A[0], C[0], g), mez(A[1], C[1], g)],
      z = Math.floor(t * 17);
    this.una(f, 'g', t > 0.12, () => {
      f.riv.sufre('tortura');
      this.golpe = 6;
    });
    if (t > 0.1 && t < 1.4) this.golpe = Math.max(this.golpe, 2.2);
    if (di < 1) {
      this.rayo(A, B, z + 40, 34, 13, { l: 0.1, di });
      for (let k = 0; k < 3; k++) {
        const P = this.rayo(A, B, z * 1.7 + k * 13, 26 + k * 16, [7, 4.5, 3][k], { l: [0.45, 0.7, 1][k], di });
        for (let j = 2; j < 14; j += 3) {
          const p = P[j],
            a = Math.atan2(P[j + 1][1] - p[1], P[j + 1][0] - p[0]) + (j % 2 ? 1 : -1) * (0.6 + az(z + j) * 0.6);
          this.pua(p[0], p[1], a, 20 + 58 * az(z + j * k + 3), 4.5, (az(j + z) - 0.5) * 2, { l: 0.6, se: j, di });
        }
      }
      this.rayo(A, B, z * 2.3, 13, 4, { l: 1.4, nu: 1, he: 0.9, di }, 20);
    }
    /* cepo de espinas que aprieta a latidos */ const v = sal((t - 0.14) / 0.3),
      e = c01((t - 1.6) / 0.6);
    if (v > 0 && e < 1) {
      const pu = Math.abs(Math.sin(t * 7.5)) ** 3,
        k1 = this.en(f, 'roD'),
        k2 = this.en(f, 'roI'),
        pie = (k1[0] + k2[0]) / 2,
        cab = this.en(f, 'cab'),
        cx = (C[0] + pie) / 2,
        cy = C[1] + 72,
        eje = (y) => {
          const u = c01((cy + 236 - y) / 430);
          return u < 0.5 ? mez(pie, C[0] + 14, u * 2) : mez(C[0] + 14, cab[0], u * 2 - 1);
        };
      /* zarza que se enrosca de los pies al cuello */ const n = 132,
        G = [];
      for (let i = 0; i <= n; i++) {
        const u = i / n,
          q = u * 23.5 + t * 1.1,
          r = (146 - 34 * pu + 60 * e) * (1 - 0.34 * Math.abs(u * 2 - 1) ** 2.2) * (1 + 0.05 * Math.sin(u * 40));
        G.push([eje(cy + 236 - u * 430) + Math.cos(q) * r, cy + 236 - u * 430 + Math.sin(q) * (25 - 6 * pu), Math.sin(q), q]);
      }
      const ver = Math.floor(n * v);
      for (const fr of [0, 1]) {
        let R = [];
        const suelta = () => {
          if (R.length > 2) {
            const a = R[0][4] / n,
              b = R[R.length - 1][4] / n;
            this.cinta(
              R,
              (u) => {
                const w = mez(a, b, u);
                return (fr ? 21 : 15) * (1 - w * 0.42) * Math.min(1, (1 - w / v) * 9 + 0.08) * (0.35 + 0.65 * Math.sin(Math.PI * c01(u)) ** 0.45);
              },
              { l: fr ? 0.55 : 0.22, se: fr + 60, di: Math.max(e, fr ? 0 : 0.12), uo: a * 2600 },
            );
            if (fr) this.cinta(R, (u) => (1.5 + pu) * Math.sin(Math.PI * c01(u)) ** 0.6, { l: 1.4, se: 61, nu: 1, he: 0.55 + 0.45 * pu, di: e });
          }
          R = [];
        };
        for (let i = 0; i <= ver; i++) {
          const p = G[i];
          if ((p[2] >= -0.12 ? 1 : 0) === fr || (!fr && p[2] < 0.02)) {
            R.push([p[0], p[1], 0, 0, i]);
            if (fr && i % 3 === 1 && i < ver - 2) {
              const o = G[i + 1],
                a = Math.atan2(o[1] - p[1], o[0] - p[0]) + (i % 2 ? 1.25 : -1.25),
                l = (46 + 24 * az(i)) * (1 - (i / n) * 0.4) * sal((v * n - i) / 12);
              this.pua(p[0], p[1], a, l, l * 0.17, (i % 2 ? -1 : 1) * 0.8, { l: i % 2 ? 0.7 : 0.4, se: i, di: e });
            }
          } else suelta();
        }
        suelta();
      }
      for (let k = 0; k < 4; k++) {
        const q = az(z + k * 5) * 6.283;
        this.rayo(
          [cx + Math.cos(q) * 30, cy - 60 + Math.sin(q) * 40],
          [cx + Math.cos(q) * 125, cy + Math.sin(q) * 200],
          z + k * 7,
          24,
          3.4,
          { l: 1.3, nu: 1, he: 0.7, di: e },
          8,
        );
      }
    }
    this.estrella(A[0], A[1], (60 + 14 * Math.sin(t * 50)) * g * (1 - di), t * 3, { l: 1.3, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, C[0], C[1], 9 * (1 - di) * (0.7 + 0.3 * Math.sin(t * 40)));
  },
  /* definitivo de la Luz: nace un sol a la espalda y se vuelca entero sobre el rival */
  pinta_amanecer(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      O = this.O(f.mago),
      k = O.s / 0.305,
      S = [O.x - 10, O.y - 265 * k],
      di = c01((t - 2.0) / 0.8),
      n = sal(t / 0.55),
      lat = 1 + 0.04 * Math.sin(t * 9);
    this.una(f, 'g', t > 0.8, () => {
      f.riv.sufre('golpeado');
      f.riv.fl = 1.5;
      this.golpe = 20;
    });
    const R = 205 * n * lat * (1 + 0.25 * c01((t - 0.7) / 0.5));
    for (let q = 0; q < 34; q++) {
      const a = (q / 34) * 6.283 + t * 0.35,
        L = (q % 2 ? 95 : 190) * (0.8 + 0.35 * Math.sin(t * 3 + q * 2.1)) * n;
      this.pua(S[0] + Math.cos(a) * R, S[1] + Math.sin(a) * R, a, L, L * 0.075 + 3, q % 2 ? 0.25 : -0.2, {
        lf: (u) => 1.1 - 1.1 * u,
        se: q,
        di,
        nu: q % 3 ? 0 : 1,
        he: q % 3 ? 0 : 0.6,
      });
    }
    for (let q = 0; q < 3; q++)
      this.aro(
        S[0],
        S[1],
        R * (1 - 0.13 * q),
        R * (1 - 0.13 * q),
        t * (q % 2 ? -0.9 : 0.7) + q,
        t * (q % 2 ? -0.9 : 0.7) + q + [6.283, 5.2, 4.4][q],
        (u) => [8, 5, 3][q] * (q ? Math.sin(Math.PI * u) ** 0.4 : 1),
        { l: [0.9, 1.1, 1.4][q], se: q + 40, di, nu: 1, he: 0.4 + 0.2 * q },
        110,
      );
    this.estrella(S[0], S[1], 330 * n * (1 - c01((t - 1.2) / 0.8)), t * 0.4, { l: 1.4, se: 44, nu: 1, he: 1, di });
    const g = sal((t - 0.62) / 0.2),
      c = sal((t - 1.75) / 0.5) * 0.98;
    if (g > c + 0.02) {
      for (const [P0, an] of [
        [A, 1],
        [S, 1.5],
      ]) {
        const L = (am, f1) => {
            const P = [];
            for (let i = 0; i <= 46; i++) {
              const u = mez(c, g, i / 46),
                w = Math.sin(Math.PI * c01(u));
              P.push([mez(P0[0], C[0], u), mez(P0[1], C[1], u) + Math.sin(u * f1 - t * 26) * am * w]);
            }
            return P;
          },
          en = (u) => Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.35;
        this.cinta(L(6, 9), (u) => 46 * an * en(u) * (0.85 + 0.15 * Math.sin(u * 24 - t * 40)), { l: 0.45, se: 50 + an, di, uo: -t * 1500 });
        this.cinta(L(4, 13), (u) => 24 * an * en(u), { l: 1, se: 52 + an, nu: 1, he: 0.6, di, uo: -t * 1900 });
        this.cinta(L(3, 20), (u) => 10 * an * en(u), { l: 1.4, se: 54 + an, nu: 1, he: 1, di });
        for (let q = 0; q < 2; q++) this.cinta(L(58 * (q ? -1 : 1), 12), (u) => 8 * en(u), { l: 0.8, se: 56 + q, di, uo: -t * 900 });
      }
    }
    const i = t - 0.8;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.9, 150);
      this.estrella(C[0], C[1], 460 * sal(i / 0.1) * (1 - c01((i - 0.35) / 0.9)), 0, { l: 1.4, se: 9, nu: 1, he: 1 });
      const Y0 = this.O(f.riv).y;
      for (let q = 0; q < 11; q++) {
        const u = (q / 10) * 2 - 1,
          h = (420 + 330 * (1 - u * u)) * sal((i - Math.abs(u) * 0.12) / 0.22);
        if (h > 4)
          this.pua(C[0] + u * 185, Y0 + 10, -1.5708 + u * 0.1, h, 17 - 6 * Math.abs(u), 0, {
            lf: (v) => 1.2 - 1.15 * v,
            se: q + 70,
            nu: q % 2,
            he: (q % 2) * 0.7,
            di: c01((i - 0.8) / 0.8),
          });
      }
      for (let q = 0; q < 3; q++) {
        const T = i - q * 0.13;
        if (T > 0)
          this.aro(
            C[0],
            Y0 + 4,
            90 + 330 * sal(T / 0.8),
            (90 + 330 * sal(T / 0.8)) * 0.17,
            0,
            6.283,
            () => 7 * (1 - c01(T / 1.1)) + 0.3,
            { l: 1, se: q + 80, di: c01(T / 1.2) },
            90,
          );
      }
      this.gotas(C[0], C[1], 40, i, 980, { a: 0, ab: 6.28, g: 200, se: 6 });
    }
    this.luz(f.mago, t < 0.8 ? S[0] : C[0], t < 0.8 ? S[1] : C[1], 20 * (1 - di));
  },
  /* definitivo de la Oscuridad: un sol negro se abre en el cielo y cae sobre el rival */
  pinta_eclipse(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      M = [mez(A[0], C[0], 0.55), Math.max(150, Math.min(A[1], C[1]) - 250)],
      di = c01((t - 2.0) / 0.8),
      n = sal((t - 0.12) / 0.5),
      R = 128 * n * (1 + 0.03 * Math.sin(t * 13)),
      z = Math.floor(t * 18);
    this.una(f, 'g', t > 0.85, () => {
      f.riv.sufre(f.riv.andar && !f.riv.letal ? 'tortura' : 'muerte');
      f.riv.fl = 1.3;
      this.golpe = 20;
    });
    if (t < 0.75) {
      const g = sal(t / 0.18),
        P = [];
      for (let i = 0; i <= 34; i++) {
        const u = (i / 34) * g;
        P.push([mez(A[0], M[0], u) + Math.sin(u * 14 - t * 24) * 16 * Math.sin(Math.PI * u), mez(A[1], M[1], u)]);
      }
      this.cinta(P, (u) => 15 * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.4, { l: 0.7, se: 3, uo: -t * 1200, di: c01((t - 0.55) / 0.2) });
      this.cinta(P, (u) => 5 * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.4, { l: 1.4, se: 4, nu: 1, he: 0.9, di: c01((t - 0.55) / 0.2) });
    }
    for (let q = 0; q < 6; q++)
      this.aro(M[0], M[1], (R * (q + 0.5)) / 6, (R * (q + 0.5)) / 6, 0, 6.283, () => R / 9, { l: 0.02, se: q + 20, di }, 60);
    this.aro(M[0], M[1], R, R, t, t + 6.283, (u) => 9 + 4 * Math.sin(u * 40 + t * 9), { l: 1.2, se: 30, nu: 1, he: 0.8, di }, 120);
    for (let q = 0; q < 40; q++) {
      const a = (q / 40) * 6.283 - t * 0.3,
        L = (q % 2 ? 70 : 165) * (0.7 + 0.5 * az(q + (z % 3))) * n;
      this.pua(M[0] + Math.cos(a) * R, M[1] + Math.sin(a) * R, a, L, L * 0.07 + 3, 0.5, {
        lf: (u) => 1.05 - 1.05 * u,
        se: q,
        di,
        nu: q % 3 ? 0 : 1,
        he: q % 3 ? 0 : 0.5,
      });
    }
    const g = sal((t - 0.7) / 0.17),
      c = sal((t - 1.75) / 0.5) * 0.98;
    if (g > c + 0.02) {
      for (let q = 0; q < 7; q++) {
        const P = [],
          o = (q - 3) * 34;
        for (let i = 0; i <= 44; i++) {
          const u = mez(c, g, i / 44),
            w = Math.sin(Math.PI * c01(u));
          P.push([mez(M[0] + o * 0.8, C[0] + o * 0.25, u) + Math.sin(u * 9 + q * 1.7 - t * 15) * 38 * w, mez(M[1] + R * 0.7, C[1], u)]);
        }
        this.cinta(P, (u) => (q === 3 ? 40 : 13) * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.4, {
          l: q === 3 ? 0.1 : q % 2 ? 0.85 : 0.3,
          se: q + 60,
          di,
          uo: -t * 1400,
          nu: q % 2,
          he: (q % 2) * 0.4,
        });
      }
      const P = [];
      for (let i = 0; i <= 40; i++) {
        const u = mez(c, g, i / 40);
        P.push([mez(M[0], C[0], u) + (az(i + z * 3) - 0.5) * 22 * Math.sin(Math.PI * u), mez(M[1] + R * 0.6, C[1], u)]);
      }
      this.cinta(P, (u) => 13 * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.4, { l: 1.4, se: 70, nu: 1, he: 1, di });
    }
    const i = t - 0.85;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.8, 170);
      this.estrella(C[0], C[1], 420 * sal(i / 0.1) * (1 - c01((i - 0.3) / 0.9)), 0.4, { l: 1.4, se: 9, nu: 1, he: 1 });
      const Y0 = this.O(f.riv).y;
      for (let q = 0; q < 17; q++) {
        const u = (q / 16) * 2 - 1,
          h = (200 + 300 * (1 - u * u) * (0.6 + 0.6 * az(q))) * sal((i - Math.abs(u) * 0.14) / 0.18);
        if (h > 4)
          this.pua(C[0] + u * 230, Y0 + 14, -1.5708 + u * 0.55, h, h * 0.085 + 4, (az(q + 5) - 0.5) * 0.7, {
            l: q % 2 ? 0.08 : 0.75,
            se: q + 90,
            nu: q % 4 === 0 ? 1 : 0,
            he: q % 4 === 0 ? 0.6 : 0,
            di: c01((i - 0.9) / 0.8),
          });
      }
      for (let q = 0; q < 4; q++) {
        const a = az(z + q) * 6.283;
        this.rayo(
          [C[0], C[1]],
          [C[0] + Math.cos(a) * 330, C[1] + Math.sin(a) * 240],
          z + q * 7,
          40,
          6,
          { l: 1.3, nu: 1, he: 0.8, di: c01(i / 1.1) },
          12,
        );
      }
    }
    this.luz(f.mago, t < 0.85 ? M[0] : C[0], t < 0.85 ? M[1] : C[1], 18 * (1 - di));
  },
  pinta_ocaso(f) {
    const t = f.t;
    if (t < 0.95) f.o = this.tip(f);
    const A = f.o;
    const C = this.viva(f, 'pec'),
      g = sal(t / 0.15),
      c = sal((t - 0.75) / 0.4) * 0.97,
      di = c01((t - 0.85) / 0.5),
      z = Math.floor(t * 22);
    this.una(f, 'g', t > 0.14, () => {
      f.riv.sufre(f.riv.andar && !f.riv.letal ? 'tortura' : 'muerte');
      f.riv.fl = 1.3;
      this.golpe = 15;
    });
    this.una(f, 'd', t > 0.42, () => {
      if (!f.riv.andar || f.riv.letal) f.riv.disO = 1;
    });
    if (g > c + 0.02 && di < 1) {
      const P = [],
        Q = [];
      for (let i = 0; i <= 52; i++) {
        const u = mez(c, g, i / 52),
          w = Math.sin(Math.PI * c01(u * 0.98 + 0.01));
        P.push([mez(A[0], C[0], u), mez(A[1], C[1], u) + Math.sin(u * 12 - t * 22) * 9 * w]);
        Q.push([mez(A[0], C[0], u), mez(A[1], C[1], u) + (az(i + z * 3) - 0.5) * 20 * w]);
      }
      const en = (u) => Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.4;
      this.cinta(P, (u) => 47 * en(u) * (0.8 + 0.2 * Math.sin(u * 22 - t * 30)), { l: 0.14, se: 1, di, uo: -t * 1100 });
      this.cinta(P, (u) => 27 * en(u) * (0.85 + 0.15 * Math.sin(u * 30 - t * 44)), { l: 0.62, se: 2, di, uo: -t * 1500 });
      this.cinta(Q, (u) => 12 * en(u), { l: 1.4, se: 3, nu: 1, he: 1, di });
      for (let k = 0; k < 9; k++) {
        const i = 4 + k * 5,
          p = P[i],
          s = k % 2 ? 1 : -1;
        this.pua(p[0], p[1] + s * 22, (s > 0 ? 0.75 : -0.75) + (az(z + k) - 0.5) * 0.5, 46 + 85 * az(z * 2 + k), 8, s * -0.8, {
          l: 0.55,
          se: k + z,
          di,
        });
      }
      for (let k = 0; k < 5; k++) {
        const u = (t * 2.2 + k * 0.21) % 1.02;
        if (u > c && u < g * 0.97)
          this.aro(
            mez(A[0], C[0], u),
            mez(A[1], C[1], u),
            24,
            76 + 14 * Math.sin(t * 20 + k),
            -2.4,
            2.4,
            (q) => 8 * Math.sin(Math.PI * q) + 0.2,
            { l: 0.7, se: k + 12, di },
            28,
          );
      }
    }
    this.estrella(A[0], A[1], (125 + 20 * Math.sin(t * 40)) * g * (1 - c01((t - 0.6) / 0.4)), t * 2, { l: 1.4, se: 5, nu: 1, he: 1 });
    const i = t - 0.13;
    this.estallido(C[0], C[1], i, 1.5, 130);
    if (i > 0) this.estrella(C[0], C[1], 340 * sal(i / 0.09) * (1 - c01((i - 0.25) / 0.7)), 0.0, { l: 1.4, se: 9, nu: 1, he: 1 });
    /* el rival se deshace en jirones de tinta que suben y se enroscan */ if (!f.riv.andar || f.riv.letal)
      for (let k = 0; k < 20; k++) {
        const T = t - 0.46 - k * 0.035;
        if (T <= 0) continue;
        const g = sal(T / 0.7),
          x = C[0] + (az(k) - 0.5) * 150,
          y = C[1] + (az(k + 5) - 0.32) * 330 - 150 * T - 120 * T * T,
          l = (70 + 150 * az(k + 9)) * g,
          n = 14,
          P = [[x + Math.sin(T * 3 + k) * 20, y]];
        let q = -1.5708 + (az(k + 3) - 0.5) * 0.8;
        for (let i = 0; i < n; i++) {
          q += Math.sin(i * 0.55 - T * 6 + k * 2) * 0.3 + (k % 2 ? 0.05 : -0.05) * i * 0.4;
          const p = P[i];
          P.push([p[0] + (Math.cos(q) * l) / n, p[1] + (Math.sin(q) * l) / n]);
        }
        this.cinta(P, (u) => (5 + 9 * az(k + 7)) * Math.sin(Math.PI * u) ** 0.7 + 0.2, {
          l: 0.25 + 0.5 * az(k + 2),
          se: k + 1,
          di: c01((T - 0.75 - az(k) * 0.4) / 0.8),
          nu: k % 6 === 5 ? 1 : 0,
          he: k % 6 === 5 ? 0.4 : 0,
        });
      }
    this.gotas(C[0], C[1] + 20, 30, t - 0.5, 300, { a: -1.57, ab: 3, g: -90, se: 15 });
    this.luz(f.mago, t < 0.12 ? A[0] : C[0], C[1], 15 * (1 - c01((t - 0.3) / 0.9)));
  },
  hoja(x, y, r, til, w, o) {
    const P = [];
    for (let i = 0; i <= 40; i++) {
      const a = -1.3 + (2.6 * i) / 40,
        X = Math.cos(a) * r * 0.62 - r * 0.5,
        Y = Math.sin(a) * r;
      P.push([x + X * Math.cos(til) - Y * Math.sin(til), y + X * Math.sin(til) + Y * Math.cos(til)]);
    }
    this.cinta(
      P,
      (u) => {
        const v = u * 2 - 1;
        return w * (1 - v * v) ** 1.25 + 0.3;
      },
      o,
    );
  },
  pinta_tajo(f) {
    const t = f.t,
      C = this.en(f, 'pec');
    this.rastro(f, 20, 0.17);
    f.o0 ??= this.tip(f);
    if (t < 0.13) f.sal = this.tip(f);
    const T = (t - 0.1) / 0.26,
      B = f.sal;
    this.una(f, 'g', T > 1, () => {
      f.riv.sufre('golpeado');
      this.golpe = 7;
    });
    if (T > 0 && T < 1.12) {
      const X = (u) => [mez(B[0] - 50, C[0], c01(u)), mez(Math.min(B[1], C[1] + 40) - 60, C[1], c01(u))],
        r = (u) => 90 + 95 * c01(u);
      for (let k = 4; k > 0; k--) {
        const u = T - k * 0.1;
        if (u > 0) {
          const p = X(u);
          this.hoja(p[0], p[1], r(u) * (1 - 0.03 * k), 0.3, 13 - k * 2, { l: 0.35, se: k + 4, di: 0.12 + k * 0.15 });
        }
      }
      const p = X(T),
        d = c01((T - 1) / 0.12);
      this.hoja(p[0], p[1], r(T), 0.3, 34, { lf: (u) => 0.5 + 0.3 * Math.sin(u * 7), se: 1, di: d });
      this.hoja(p[0] + 7, p[1], r(T) * 0.96, 0.3, 5, { l: 1.4, se: 2, nu: 1, he: 0.8, di: d });
      this.gotas(p[0] - 20, p[1], 8, 0.12 + T * 0.1, 240, { a: 3.14, ab: 1.6, g: 80, se: Math.floor(t * 20) });
    }
    const i = t - 0.36;
    if (i > 0) {
      const [x, y] = this.viva(f, 'pec'),
        L = 250 * sal(i / 0.1),
        e = c01((i - 0.18) / 0.5),
        a = 1.15;
      this.cinta(
        [-1, -0.5, 0, 0.5, 1].map((u) => [x + Math.cos(a) * L * u, y + Math.sin(a) * L * u]),
        (u) => 17 * (1 - Math.abs(u * 2 - 1)) ** 1.2 + 0.3,
        { l: 1.4, se: 6, nu: 1, he: 1 - e, di: e },
      );
      this.estallido(x, y, i, 0.8, 90, 0.4, 3.4);
    }
    this.luz(f.mago, C[0], C[1], i > 0 ? 7 * (1 - c01(i / 0.7)) : 2);
  },
  pinta_reves(f) {
    const t = f.t,
      C = this.en(f, 'pec');
    this.rastro(f, 24, 0.19, { l: 0.5 });
    if (t < 0.2) f.sal = this.tip(f);
    const B = f.sal;
    for (let k = 0; k < 3; k++) {
      const T = (t - 0.14 - k * 0.11) / 0.36,
        D = [C[0] + [0, 14, -10][k], C[1] + [-62, 16, 96][k]],
        K = [(B[0] + D[0]) / 2, Math.min(B[1], D[1]) - [210, 70, -120][k]];
      if (T <= 0) continue;
      if (T < 1) {
        const P = [];
        for (let i = 0; i <= 22; i++) P.push(bez(B, K, D, Math.max(0, T - 0.42 * (1 - i / 22))));
        this.cinta(P, (u) => 10 * u ** 1.4 + 0.2, { l: 0.4, se: k + 1 });
        this.cinta(P, (u) => 3 * u ** 2 + 0.2, { l: 1.4, se: k + 5, nu: 1, he: 0.8 });
        const p = bez(B, K, D, T);
        this.estrella(p[0], p[1], 46, t * 16, { l: 0.8, se: k + 7 });
        this.estrella(p[0], p[1], 24, t * 16 + 0.785, { l: 1.4, se: k + 8, nu: 1, he: 0.8 });
      } else {
        this.una(f, 'g' + k, true, () => {
          if (!k) f.riv.sufre('golpeado');
          this.golpe = 5;
          f['x' + k] = D;
        });
        this.estallido(...f['x' + k], (T - 1) * 0.36, 0.52, k * 20 + 7);
      }
    }
    this.luz(f.mago, C[0], C[1], t > 0.5 ? 6 * (1 - c01((t - 0.6) / 0.7)) : 2);
  },
  pinta_cura(f) {
    const t = f.t,
      m = f.mago,
      L = (k) => {
        const p = this.pa(m, m.hu[k]);
        return [p.x, p.y];
      },
      C = L('pec'),
      A = this.tip(f),
      pie = this.pa(m, [540, 1246]),
      Y0 = this.O(m).y,
      k0 = c01((t - 1.72) / 0.48),
      k1 = k0 * k0 * (3 - 2 * k0),
      fin = c01((t - 3.6) / 0.85),
      s = this.O(m).s / 0.39;
    if (!m.andar) m.disO = 0.43 * (1 - sal((t - 1.95) / 0.9));
    this.una(f, 'z', t > 2.18, () => {
      this.golpe = 3;
      m.fl = 0.55;
      m.vi = [-8, -58];
      m.agita = 1.4;
      m.brillo = 3;
    });
    /* 1 · la varita dibuja y la figura se queda brillando; luego se recoge en el pecho */ const R = (f.ra ??= []);
    if (t > 0.4 && t < 1.7 && (!R.length || Math.hypot(A[0] - R[R.length - 1][0], A[1] - R[R.length - 1][1]) > 7)) R.push([...A]);
    if (R.length > 3 && k1 < 1) {
      const P = [],
        n = R.length;
      for (let i = 0; i < n - 1; i++)
        for (let j = 0; j < 4; j++) {
          const a = R[Math.max(0, i - 1)],
            b = R[i],
            c = R[i + 1],
            d = R[Math.min(n - 1, i + 2)],
            h = j / 4,
            p = [0, 1].map(
              (q) =>
                0.5 *
                (2 * b[q] + (c[q] - a[q]) * h + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * h * h + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * h * h * h),
            ),
            u = (i + h) / n,
            z = c01(k1 * 1.7 - u * 0.7),
            g = z * 2.6,
            dx = p[0] - C[0],
            dy = p[1] - C[1];
          P.push([C[0] + (dx * Math.cos(g) - dy * Math.sin(g)) * (1 - z), C[1] + (dx * Math.sin(g) + dy * Math.cos(g)) * (1 - z)]);
        }
      const w = 1 - 0.6 * k1;
      this.cinta(P, (u) => (9 + 5 * Math.sin(u * 34 - t * 5)) * Math.min(1, u * 9) * Math.min(1, (1 - u) * 14 + 0.15) * w, {
        l: 0.55,
        se: 2,
        uo: -t * 60,
      });
      this.cinta(P, (u) => 2.8 * Math.min(1, u * 9) * w + 0.2, { l: 1.4, se: 3, nu: 1, he: 0.75 });
      for (let i = 3; i < P.length; i += 17) {
        const p = P[i];
        this.estrella(p[0], p[1] + Math.sin(t * 4 + i) * 5, (13 + 8 * Math.sin(t * 6 + i)) * w, t + i, {
          l: 1.3,
          se: i,
          nu: i % 2,
          he: (i % 2) * 0.7,
        });
      }
    }
    this.estrella(A[0], A[1], 46 * sal(t / 0.25) * (1 - c01((t - 1.9) / 0.4)), t * 3, { l: 1.3, se: 4, nu: 1, he: 0.9 });
    /* 2 · del suelo suben dos cintas de hojas que lo envuelven */ const v = sal((t - 1.75) / 1.0),
      ba = c01((t - 2.75) / 0.9);
    if (t > 1.75 && ba < 1)
      for (let b = 0; b < 2; b++) {
        const n = 110,
          H = 790 * s;
        let W = [];
        const pon = () => {
          if (W.length > 2) {
            const a = W[0][2],
              z = W[W.length - 1][2];
            this.cinta(W, (u) => (b ? 7 : 13) * s * Math.sin(Math.PI * c01(u)) ** 0.5 * Math.min(1, Math.max(0, (v - mez(a, z, u)) * 14 + 0.1)), {
              l: b ? 0.9 : 0.5,
              se: b + 20,
              nu: b,
              he: b * 0.45,
              di: ba,
              uo: a * 1800,
            });
            for (let i = 4; i < W.length - 1; i += 9) {
              const p = W[i];
              this.estrella(p[0], p[1], (11 + 7 * Math.sin(t * 8 + i)) * s * c01((v - p[2]) * 12), t * 2 + i, {
                l: 1.3,
                se: i,
                nu: 1,
                he: 0.6,
                di: ba,
              });
            }
          }
          W = [];
        };
        for (let i = 0; i <= n * v; i++) {
          const u = i / n,
            q = u * 15 + b * 3.1416 + t * 2.1,
            r = (150 - 46 * Math.abs(u * 2 - 1) ** 2) * s;
          if (Math.sin(q) > -0.08) W.push([mez(pie.x, C[0], c01(u * 1.7)) + Math.cos(q) * r, Y0 - 10 - u * H + Math.sin(q) * 24 * s, u]);
          else pon();
        }
        pon();
      }
    /* 3 · florece el pecho */ const fl = reb((t - 2.18) / 0.5),
      fd = c01((t - 3.0) / 0.75);
    if (t > 2.18 && fd < 1) {
      const r = 66 * s * (1 + 0.5 * fd);
      for (let k = 0; k < 14; k++) {
        const q = (k / 14) * 6.283 + t * 0.25,
          l = (k % 2 ? 70 : 150) * s * sal((t - 2.18) / 0.45);
        this.pua(C[0] + Math.cos(q) * r * 0.7, C[1] + Math.sin(q) * r * 0.7, q, l, l * 0.045 + 1.5, k % 2 ? 0.3 : -0.2, {
          lf: (u) => 0.95 - 0.85 * u,
          se: k,
          di: fd,
          nu: k % 4 === 0 ? 1 : 0,
          he: k % 4 === 0 ? 0.35 : 0,
        });
      }
      /* sello de luz en el pecho */ this.estrella(C[0], C[1], 92 * s * fl, t * 0.6, { l: 1.4, se: 40, nu: 1, he: 1, di: fd });
      this.estrella(C[0], C[1], 56 * s * fl, t * 0.6 + 0.785, { l: 1.3, se: 41, nu: 1, he: 0.8, di: fd });
      for (let k = 0; k < 2; k++)
        this.aro(
          C[0],
          C[1],
          (74 + 22 * k) * s * fl,
          (74 + 22 * k) * s * fl,
          (k ? -1 : 1) * t * 1.6,
          (k ? -1 : 1) * t * 1.6 + 5.3,
          (u) => (k ? 1.5 : 4) * Math.sin(Math.PI * u) ** 0.4 + 0.2,
          { l: 0.8, se: k + 42, di: fd },
          50,
        );
      for (let k = 0; k < 2; k++) {
        const T = t - 2.18 - k * 0.12,
          r2 = (60 + 330 * sal(T / 0.8)) * s;
        if (T > 0)
          this.aro(
            C[0],
            C[1],
            r2,
            r2,
            k * 2 + t,
            k * 2 + t + 5.4,
            (u) => 9 * Math.sin(Math.PI * u) * (1 - c01(T / 0.95)) + 0.2,
            { l: 0.8, se: k + 5, nu: k, he: k * 0.5, di: c01(T / 1.0) },
            80,
          );
      }
    }
    /* columna de luz que sube del suelo */ for (let k = 0; k < 17; k++) {
      const T = t - 2.05 - Math.abs(k - 8) * 0.028;
      if (T <= 0) continue;
      const u = (k - 8) / 8,
        h = (120 + 380 * (1 - u * u) * (0.6 + 0.5 * az(k))) * s * sal(T / 0.5) * (1 - 0.35 * c01((T - 0.7) / 0.9));
      this.pua(
        pie.x + u * 205 * s,
        Y0 + 6 + Math.sqrt(1 - u * u * 0.98) * 14 * s,
        -1.5708 + u * 0.1,
        h,
        (4 + 5 * az(k + 4)) * s,
        (az(k + 6) - 0.5) * 0.3,
        { lf: (q) => 0.95 - 1.05 * q, se: k + 70, di: Math.max(fin, c01((T - 1.0) / 0.9)), nu: k % 4 === 0 ? 1 : 0, he: k % 4 === 0 ? 0.35 : 0 },
      );
    }
    for (let k = 0; k < 2; k++) {
      const T = t - 2.05 - k * 0.13,
        r = (70 + 190 * sal(T / 0.7)) * s;
      if (T > 0)
        this.aro(
          pie.x,
          Y0 + 4,
          r,
          r * 0.17,
          k + t * 0.6,
          k + t * 0.6 + 6.0,
          (u) => 5 * Math.sin(Math.PI * u) ** 0.5 + 0.2,
          { l: 0.7, se: k + 90, nu: k, he: k * 0.5, di: c01((T - 0.8) / 0.9) },
          70,
        );
    }
    /* motas que ascienden */ for (let k = 0; k < 34; k++) {
      const T = t - 2.15 - az(k) * 1.1;
      if (T <= 0 || T > 1.7) continue;
      const x = pie.x + (az(k + 9) - 0.5) * 330 * s + Math.sin(T * 2.4 + k) * 20,
        y = Y0 - 20 - T * (190 + 190 * az(k + 2)) * s,
        w = k % 5 === 0;
      if (w) this.estrella(x, y, (12 + 9 * az(k + 3)) * s * Math.sin((Math.PI * T) / 1.7), T * 3, { l: 1.3, se: k, nu: 1, he: 0.7, di: fin });
      else
        this.cinta(
          [0, 1, 2].map((i) => [x, y + i * 7 * s]),
          (u) => (u === 0.5 ? 2.7 * s * Math.sin((Math.PI * T) / 1.7) + 0.2 : 0.2),
          { l: 1, se: k, di: fin },
        );
    }
    t < 1.8 ? this.luz(m, A[0], A[1], 5) : this.luz(m, C[0], C[1], (5 + 9 * c01((t - 2.1) / 0.15)) * (1 - c01((t - 2.5) / 1.4)));
  },
  pinta_escudo(f) {
    const m = f.mago;
    if (!m.esc && f.fin == null) f.fin = f.t;
    const t = f.fin == null ? 0.34 + f.t * 1.9 : 2.15 + (f.t - f.fin) * 1.6;
    if (t > 2.95) {
      f.corta = 1;
      return;
    }
    this.pinta_luna({ mago: m, t: f.fin == null ? Math.min(t, 1.6 + f.t * 0.3) : t });
  },
  pinta_rebote(f) {
    const t = f.t,
      s = this.O(f.mago).s,
      m = this.O(f.mago);
    f.A ??= [m.x + 655 * s, m.y - 690 * s];
    const A = f.A;
    if (t < 0.18) f.X = this.en(f, 'pec');
    const C = f.X,
      g = sal(t / 0.15),
      c = sal((t - 0.24) / 0.3) * 0.98,
      di = c01((t - 0.4) / 0.5);
    if (g > c + 0.02 && di < 1) {
      for (let k = 0; k < 4; k++) {
        const P = [];
        for (let i = 0; i <= 44; i++) {
          const u = mez(c, g, i / 44);
          P.push([mez(A[0], C[0], u), mez(A[1], C[1], u) + Math.sin(u * 14 + k * 1.57 - t * 24) * (k === 3 ? 2 : 22) * Math.sin(Math.PI * u)]);
        }
        this.cinta(P, (u) => [13, 8, 6, 6][k] * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.45 + 0.2, {
          l: [0.35, 0.7, 0.55, 1.4][k],
          se: k + 1,
          di,
          nu: k === 3 ? 1 : 0,
          he: k === 3 ? 1 : 0,
        });
      }
    }
    this.estallido(A[0], A[1], t, 0.8, 20, 0, 3);
    this.estallido(C[0], C[1], t - 0.14, 0.95, 70);
    this.luz(f.mago, C[0], C[1], 9 * (1 - c01(t / 0.8)));
  },
  pinta_fallo(f) {
    const t = f.t,
      A = this.tip(f);
    if (t < 0.1) f.A = A;
    this.estallido(f.A[0], f.A[1], t + 0.03, 0.9, 50);
    for (let k = 0; k < 5; k++)
      this.aro(
        f.A[0] + Math.sin(t * 9 + k) * 20,
        f.A[1] - t * 90 - k * 12,
        30 + 60 * t + k * 9,
        14 + 24 * t,
        k * 2 + t * 5,
        k * 2 + t * 5 + 4.6,
        (u) => 5 * Math.sin(Math.PI * u) * (1 - c01(t / 0.9)) + 0.2,
        { l: 0.5, se: k, di: c01((t - 0.3) / 0.6) },
        30,
      );
    this.luz(f.mago, f.A[0], f.A[1], 7 * (1 - c01(t / 0.6)));
  },
  /* choque de varitas: cada uno pinta su mitad hasta el punto de encuentro */
  pinta_choque(f) {
    const t = f.t,
      A = this.tip(f),
      R = this.pu(f.riv.i),
      u0 = 0.5 + 0.4 * (this.flip ? -1 : 1) * (f.q?.x || 0),
      M = [mez(A[0], R.x, u0), mez(A[1], R.y, u0)],
      g = sal(t / 0.12),
      D = M[0] - A[0],
      vi = Math.sin(t * 61) * 4;
    const pt = (u, a) => [A[0] + D * u, mez(A[1], M[1], u) + a + vi * u];
    for (const z of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        let run = [];
        const fin = () => {
          if (run.length > 2)
            this.cinta(run, () => [13, 9, 7, 11][k] * (0.7 + 0.3 * Math.sin(t * 40 + k)), {
              l: z > 0 ? 0.75 : 0.28,
              se: k + 1,
              uo: -t * 1200,
              nu: k === 2 ? 1 : 0,
              he: k === 2 ? 0.4 : 0,
            });
          run = [];
        };
        for (let i = 0; i <= 54; i++) {
          const u = (i / 54) * g,
            q = u * (4 + Math.abs(D) / 70) + k * 1.57 - t * 19;
          if ((Math.cos(q) >= 0 ? 1 : -1) === z) run.push(pt(u, Math.sin(q) * (12 + 34 * Math.sin(Math.PI * u) ** 0.7)));
          else fin();
        }
        fin();
      }
      if (z < 0)
        this.cinta(
          Array.from({ length: 40 }, (_, i) => pt((i / 39) * g, Math.sin(i * 1.3 - t * 70) * 3)),
          () => 7 + 2.5 * Math.sin(t * 50),
          { l: 1.4, se: 9, nu: 1, he: 1 },
        );
    }
    for (let k = 0; k < 9; k++) {
      const a = (k / 9 - 0.5) * 3.4 + Math.PI + Math.sin(t * 7 + k) * 0.2,
        l = (60 + 120 * az(k + Math.floor(t * 14))) * g;
      this.pua(M[0], M[1], a, l, l * 0.12, (az(k) - 0.5) * 1.4, { l: 0.6, se: k + 20, nu: k % 3 === 0 ? 1 : 0, he: k % 3 === 0 ? 0.4 : 0 });
    }
    this.estrella(M[0], M[1], (150 + 40 * Math.sin(t * 33)) * g, t * 3, { l: 1.4, se: 6, nu: 1, he: 1 });
    for (let k = 0; k < 2; k++) {
      const T = (t * 1.6 + k * 0.5) % 1;
      this.aro(
        M[0],
        M[1],
        30 + 150 * T,
        30 + 150 * T,
        1.2,
        5.1,
        (u) => 9 * (1 - T) * Math.sin(Math.PI * u) + 0.2,
        { l: 0.8, se: k + 30, di: T * T },
        40,
      );
    }
    this.estrella(A[0], A[1], 90 + 14 * Math.sin(t * 44), -t * 4, { l: 1.4, se: 7, nu: 1, he: 0.9 });
    this.gotas(M[0], M[1], 14, ((t * 2.2) % 1) * 0.5, 620, { a: Math.PI, ab: 3, g: 260, se: Math.floor(t * 2.2) });
    this.golpe = Math.max(this.golpe || 0, 2.6);
    this.luz(f.mago, M[0], M[1], 12);
  },
  pinta_escarchas(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.en(f, 'pec'),
      Y0 = this.O(f.riv).y;
    this.una(f, 'g', t > 0.36, () => {
      f.riv.sufre('congelado');
      this.golpe = 5;
    });
    for (let k = 0; k < 20; k++) {
      const T = (t - k * 0.022) / 0.34;
      if (T <= 0 || T >= 1) continue;
      f.av[k] ??= [...A];
      const a = f.av[k],
        e = T * T * 0.5 + T * 0.5,
        x = mez(a[0], C[0], e),
        y = mez(a[1], C[1], e) + (az(k) - 0.5) * 190 * Math.sin(Math.PI * T * 0.7),
        q = Math.atan2(C[1] - y, C[0] - x),
        l = 52 + 70 * az(k + 4);
      this.cinta(
        [
          [x - Math.cos(q) * l, y - Math.sin(q) * l],
          [x - Math.cos(q) * l * 0.35, y - Math.sin(q) * l * 0.35],
          [x, y],
          [x + Math.cos(q) * l * 0.42, y + Math.sin(q) * l * 0.42],
        ],
        (u) => (u === 1 ? 0 : [0.3, 7, 8.5][Math.round(u * 3)] || 0),
        { l: k % 2 ? 1.05 : 0.55, se: k, nu: k % 4 === 0 ? 1 : 0, he: k % 4 === 0 ? 0.5 : 0 },
      );
    }
    const di = c01((t - 1.7) / 0.75),
      p = this.pa(f.riv, [f.riv.p.c[0] + 555, 1246]);
    if (t > 0.32 && di < 1 && !(f.riv.esc && f.riv.para))
      for (let k = 0; k < 19; k++) {
        const u = (k / 18) * 2 - 1,
          g = sal((t - 0.32 - Math.abs(u) * 0.09) / 0.16),
          h = (110 + 250 * (1 - u * u) * (0.45 + 0.6 * az(k + 3))) * g,
          a = -1.5708 + u * 0.55 + (az(k) - 0.5) * 0.25,
          x = p.x + u * 125;
        this.cinta(
          [
            [x, Y0 + 8],
            [x + Math.cos(a) * h * 0.72, Y0 + 8 + Math.sin(a) * h * 0.72],
            [x + Math.cos(a) * h, Y0 + 8 + Math.sin(a) * h],
          ],
          (v) => (v === 1 ? 0 : v === 0.5 ? h * 0.062 + 4 : h * 0.075 + 6),
          { l: k % 2 ? 0.95 : 0.3, se: k + 30, di, nu: k % 5 === 0 ? 1 : 0, he: k % 5 === 0 ? 0.25 : 0 },
        );
      }
    this.estallido(C[0], C[1], t - 0.36, 0.7, 44);
    for (let k = 0; k < 16; k++) {
      const T = t - 0.4 - az(k) * 0.6;
      if (T > 0 && !(f.riv.esc && f.riv.para))
        this.estrella(p.x + (az(k + 7) - 0.5) * 290, Y0 - 60 - az(k + 2) * 360 + T * 40, 15 + 9 * Math.sin(t * 9 + k), k, {
          l: 1.3,
          se: k,
          di: Math.max(di, c01((T - 0.7) / 0.6)),
        });
    }
    this.estrella(A[0], A[1], 70 * (1 - c01((t - 0.4) / 0.3)), t * 3, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, C[0], C[1], 7 * (1 - di));
  },
  pinta_fulgor(f) {
    const t = f.t,
      A = this.tip(f);
    const C = this.viva(f, 'pec'),
      Y0 = this.O(f.riv).y,
      z = Math.floor(t * 20),
      di = c01((t - 0.62) / 0.45),
      top = -30;
    this.una(f, 'g', t > 0.13, () => {
      f.riv.sufre('golpeado');
      f.riv.fl = 1.2;
      this.golpe = 11;
    });
    if (t < 0.34)
      for (let k = 0; k < 2; k++)
        this.rayo(A, [A[0] + 90 + k * 40, top], z + k * 9, 34, [8, 3][k], { l: k ? 1.4 : 0.5, nu: k, he: k * 0.9, di: c01((t - 0.14) / 0.2) }, 12);
    if (t > 0.08 && di < 1) {
      const pies = f.riv.esc && f.riv.para ? C[1] : Y0 - 10;
      for (let k = 0; k < 4; k++) {
        const x0 = C[0] + (k - 1.5) * 95 + (az(z + k) - 0.5) * 70,
          on = k < 2 || az(z * 3 + k) > 0.4;
        if (!on) continue;
        const P = this.rayo(
          [x0, top],
          [C[0] + (az(z + k * 2) - 0.5) * 50, k % 2 ? C[1] : pies],
          z * 1.3 + k * 11,
          46,
          [20, 13, 9, 7][k] * (1 - di * 0.5),
          { l: [0.3, 0.6, 0.8, 0.5][k], di },
          16,
        );
        this.rayo([x0, top], [C[0], k % 2 ? C[1] : pies], z * 1.3 + k * 11, 46, [6, 4, 3, 2][k], { l: 1.4, nu: 1, he: 1, di }, 16);
        for (let j = 3; j < 15; j += 3) {
          const p = P[j],
            s = j % 2 ? 1 : -1;
          this.pua(p[0], p[1], 1.5708 - s * 0.9, 40 + 80 * az(z + j + k), 6, s * 0.7, { l: 0.7, se: j, di });
        }
      }
      for (let k = 0; k < 11; k++)
        this.pua(C[0] + (k - 5) * 18, pies, -1.5708 + (k - 5) * 0.24, (50 + 110 * az(z + k)) * (1 - di), 9, 0, {
          l: 0.7,
          se: k + 50,
          nu: k % 3 === 0 ? 1 : 0,
          he: k % 3 === 0 ? 0.4 : 0,
          di,
        });
      this.aro(
        C[0],
        pies + 8,
        60 + 230 * sal((t - 0.1) / 0.4),
        (60 + 230 * sal((t - 0.1) / 0.4)) * 0.16,
        0,
        6.283,
        () => 5 * (1 - di) + 0.2,
        { l: 0.9, se: 5, di },
        50,
      );
    }
    this.estallido(C[0], C[1], t - 0.12, 1.05, 80);
    this.luz(f.mago, C[0], C[1] - 60, 17 * (1 - c01(t / 0.9)));
  },
  pinta_torbellino(f) {
    const t = f.t,
      A = this.tip(f),
      R = this.pa(f.riv, [f.riv.p.c[0] + 555, 1246]),
      Y0 = this.O(f.riv).y + 6,
      x0 = (f.x0 ??= A[0] + 50),
      xf = f.riv.esc && f.riv.para ? this.en(f, 'pec')[0] : R.x,
      X = mez(x0, xf, sal(t / 0.55) ** 0.8),
      di = c01((t - 1.45) / 0.6),
      H = 560 * sal(t / 0.35);
    this.una(f, 'g', t > 0.48, () => {
      f.riv.sufre('mareado');
      this.golpe = 6;
    });
    const y0 = mez(this.O(f.mago).y, Y0, c01(t / 0.5));
    for (const z of [-1, 1])
      for (let k = 0; k < 15; k++) {
        const u = k / 14,
          r = (24 + 150 * u ** 1.25) * (1 + 0.1 * Math.sin(t * 11 + k)),
          x = X + Math.sin(t * 6 + u * 4) * 26 * u,
          q = t * (17 - 6 * u) + k * 0.9,
          a = z > 0 ? 0 : Math.PI;
        this.aro(
          x,
          y0 - u * H,
          r,
          r * 0.2,
          a + 0.05,
          a + 3.09,
          (v) => (5 + 9 * u) * Math.sin(Math.PI * v) ** 0.6 * (0.6 + 0.4 * Math.sin(v * 6 + q)) + 0.2,
          {
            l: (z > 0 ? 0.62 : 0.16) + 0.25 * Math.sin(q),
            se: k + 3,
            uo: -t * (900 - 300 * u) - k * 200,
            di,
            nu: k % 5 === 4 ? 1 : 0,
            he: k % 5 === 4 ? 0.35 : 0,
          },
          24,
        );
      }
    for (let k = 0; k < 26; k++) {
      const T = (t * 1.5 + az(k)) % 1,
        q = T * 17 + k * 2,
        r = (30 + 175 * T) * 1.1,
        x = X + Math.cos(q) * r,
        y = y0 - T * H,
        l = 9 + 16 * az(k + 3);
      this.cinta(
        [
          [x - l, y + 3],
          [x, y],
          [x + l, y - 3],
        ],
        (v) => (v === 0.5 ? l * 0.26 : 0.2),
        { l: 0.7 + 0.3 * Math.sin(q), se: k + 60, di },
      );
    }
    this.estrella(A[0], A[1], 60 * (1 - c01((t - 0.5) / 0.3)), t * 5, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, X, y0 - H * 0.5, 6 * (1 - di));
  },
  pinta_alba(f) {
    const t = f.t,
      [x, y] = this.tip(f),
      v = sal(t / 0.55) * (1 + 0.04 * Math.sin(t * 4)),
      di = c01((t - 2.45) / 0.65),
      e = v * (1 - di);
    for (let k = 0; k < 20; k++) {
      const q = (k / 20) * 6.283 + t * 0.22,
        L = (k % 2 ? 70 : 128) * (0.85 + 0.25 * Math.sin(t * 2.3 + k * 1.9)) * v;
      this.pua(x + Math.cos(q) * 40 * v, y + Math.sin(q) * 40 * v, q, L, L * 0.055 + 2, k % 2 ? 0.3 : -0.18, {
        lf: (u) => 0.95 - 0.9 * u,
        se: k,
        di,
        nu: k % 4 === 0 ? 1 : 0,
        he: k % 4 === 0 ? 0.35 : 0,
      });
    }
    this.aro(x, y, 60 * v, 60 * v, -t, -t + 5.2, (u) => 4 * Math.sin(Math.PI * u) + 0.3, { l: 0.9, se: 2, di });
    this.aro(x, y, 162 * v, 162 * v, t * 0.3, t * 0.3 + 6.283, () => 1.3, { l: 1, se: 3, di }, 110);
    for (let k = 0; k < 12; k++) {
      const q = (k / 12) * 6.283 + t * 0.3;
      this.estrella(x + Math.cos(q) * 162 * v, y + Math.sin(q) * 162 * v, (k % 3 ? 9 : 19) * v, 0, { l: 1.2, se: k, nu: 1, he: 0.5, di });
    }
    this.estrella(x, y, 118 * e, t * 0.5, { l: 1.4, se: 5, nu: 1, he: 1 });
    this.estrella(x, y, 66 * e, t * 0.5 + 0.785, { l: 1.4, se: 6, nu: 1, he: 1 });
    /* cometas que giran alrededor */ for (let k = 0; k < 7; k++) {
      const T = t - 0.3 - k * 0.07;
      if (T <= 0) continue;
      const r = mez(420, 92 + 36 * (k % 4), sal(T / 0.9)),
        w = (k % 2 ? 2.6 : -2.1) * (1 + 0.15 * k),
        til = 0.5 * k,
        P = [];
      for (let i = 0; i <= 16; i++) {
        const q = k * 1.9 + w * (T - 0.2 * (1 - i / 16)),
          X = Math.cos(q) * r,
          Y = Math.sin(q) * r * 0.46;
        P.push([x + X * Math.cos(til) - Y * Math.sin(til), y + X * Math.sin(til) + Y * Math.cos(til)]);
      }
      const o = { se: k + 40, di: Math.max(di, 1 - sal(T / 0.3)) };
      this.cinta(P, (u) => 4.2 * u ** 1.5 + 0.2, { l: 0.8, ...o });
      this.estrella(P[16][0], P[16][1], 17 + 5 * Math.sin(t * 9 + k), t * 5 + k, { l: 1.4, nu: 1, he: 0.7, ...o });
    }
    this.luz(f.mago, x, y, 13 * e);
  },
});
