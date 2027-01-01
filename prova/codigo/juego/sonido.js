/* ═════════════ SONIDO ═════════════ todo sintetizado: ruido filtrado, campanas y un poco de eco */
let AC = null,
  SAL = null,
  RUI = null,
  son = mem.get('son') !== '0';
let CALLA = false,
  RS = 1; /* RS = a qué ritmo va el hechizo, para que el sonido caiga con el golpe */
function audio() {
  if (!son || SIM || CALLA) return null;
  try {
    if (!AC) {
      /* un poco de colchón: si el ordenador se entretiene dibujando, el sonido no se corta (eran los chasquidos) */ AC = new AudioContext({
        latencyHint: 0.07,
      });
      const c = AC.createDynamicsCompressor(),
        g = AC.createGain(),
        w = AC.createGain(),
        v = AC.createConvolver(),
        n = (AC.sampleRate * 1.2) | 0,
        b = AC.createBuffer(2, n, AC.sampleRate);
      for (let k = 0; k < 2; k++) {
        const d = b.getChannelData(k);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2.5;
      }
      v.buffer = b;
      g.gain.value = 0.85;
      w.gain.value = 0.3;
      g.connect(c);
      g.connect(v).connect(w).connect(c);
      c.connect(AC.destination);
      SAL = g;
      RUI = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
      const r = RUI.getChannelData(0);
      for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1;
    }
    /* dormido: se despierta, pero sin acumular sonidos que luego saldrían todos de golpe */ if (AC.state !== 'running') {
      AC.resume()?.catch?.(() => {});
      const n = performance.now();
      AC.zz ??= n;
      if (n - AC.zz > 250 && !AC.startRendering) return null;
    } else AC.zz = undefined;
    return AC;
  } catch {
    return null;
  }
}
/* siempre se programa un instante por delante: si empezara en el pasado, entraría de golpe */ const AHORA = (c, en) =>
  c.currentTime + 0.02 + en / RS;
const env = (g, t, v, a, d) => {
  a = Math.max(0.003, a);
  g.gain.value = 0;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(Math.max(0.0002, v), t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
};
function tono(f, d = 0.2, { tipo = 'sine', v = 0.12, en = 0, f2, a = 0.008, vib } = {}) {
  const c = audio();
  if (!c) return;
  const o = c.createOscillator(),
    g = c.createGain(),
    t = AHORA(c, en);
  o.type = tipo;
  o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  if (vib) {
    const l = c.createOscillator(),
      q = c.createGain();
    l.frequency.value = vib[0];
    q.gain.value = vib[1];
    l.connect(q).connect(o.frequency);
    l.start(t);
    l.stop(t + d + 0.1);
  }
  env(g, t, v, a, d);
  o.connect(g).connect(SAL);
  o.start(t);
  o.stop(t + a + d + 0.05);
}
function soplo(f, f2, d = 0.3, { v = 0.25, en = 0, q = 1.2, a = 0.02, tipo = 'bandpass' } = {}) {
  const c = audio();
  if (!c) return;
  const s = c.createBufferSource(),
    b = c.createBiquadFilter(),
    g = c.createGain(),
    t = AHORA(c, en);
  s.buffer = RUI;
  s.loop = true;
  b.type = tipo;
  b.Q.value = q;
  b.frequency.setValueAtTime(f, t);
  b.frequency.exponentialRampToValueAtTime(f2, t + a + d);
  env(g, t, v, a, d);
  s.connect(b).connect(g).connect(SAL);
  s.start(t, Math.random());
  s.stop(t + a + d + 0.05);
}
const campanas = (L, p = 0.06, o = {}) =>
  L.forEach((f, i) => {
    tono(f, o.d || 0.5, { v: o.v || 0.07, en: (o.en || 0) + i * p, tipo: 'triangle' });
    tono(f * 2.01, (o.d || 0.5) * 0.6, { v: (o.v || 0.07) * 0.4, en: (o.en || 0) + i * p });
  });
const nota = (f, t = 0.18, tipo = 'sine', v = 0.12, d = 0, f2) => tono(f, t, { tipo, v, en: d, f2 });
const S = {
  carta: () => soplo(2600, 900, 0.07, { v: 0.12 }),
  luz: () => campanas([1180, 1570], 0.05, { d: 0.22, v: 0.06 }),
  mal: () => {
    tono(150, 0.12, { tipo: 'square', v: 0.045 });
    tono(120, 0.14, { tipo: 'square', v: 0.045, en: 0.07 });
  },
  /* la varita dibujando: un hilo de notas que sube, distinto para cada hechizo */
  traza: (id, d) => {
    const k = Object.keys(HECHIZOS).indexOf(id),
      E = [0, 3, 5, 7, 10, 12, 15, 17],
      b = 330 * 2 ** (((k * 5) % 12) / 12),
      n = Math.max(4, Math.round(d * 14));
    for (let i = 0; i < n; i++)
      tono(b * 2 ** (E[(i * (1 + (k % 3)) + k) % 8] / 12) * (1 + (i / n) * 0.5), 0.16, {
        v: 0.028 + (0.03 * i) / n,
        en: (i * d) / n,
        tipo: 'triangle',
      });
    soplo(900, 5200, d, { v: 0.05, q: 3, a: d * 0.8 });
  },
  imp: (n) => {
    tono(170, 0.22, { f2: 42, v: 0.3, tipo: 'triangle' });
    soplo(900, 160, 0.18 + n * 0.05, { v: 0.26 });
    if (n > 2) soplo(300, 60, 0.5, { v: 0.34, tipo: 'lowpass' });
  },
  vida: () => campanas([523, 659, 784], 0.08, { v: 0.06 }),
  sombra: () => {
    tono(180, 0.5, { tipo: 'sawtooth', v: 0.05, f2: 90 });
    tono(190, 0.5, { f2: 85 });
  },
  turno: () => campanas([392, 587], 0.1, { d: 0.4, v: 0.07 }),
  escudo: () => {
    tono(330, 0.7, { v: 0.11 });
    tono(495, 0.6, { v: 0.07, tipo: 'triangle' });
    soplo(500, 3200, 0.22, { v: 0.1, q: 2 });
  },
  bloqueo: () => {
    campanas([1180, 1570], 0.02, { d: 0.5, v: 0.11 });
    tono(220, 0.3, { f2: 140, v: 0.16, tipo: 'triangle' });
    soplo(4200, 1500, 0.12, { v: 0.16 });
  },
  /* el logo: aire que crece, un golpe grave y una cola suave. Sin notas, para no chocar con la música */
  sube: () => {
    soplo(180, 2600, 0.16, { v: 0.34, q: 0.7, a: 1.1 });
    soplo(3000, 8500, 0.12, { v: 0.1, q: 0.8, a: 1.15 });
    tono(38, 0.2, { f2: 60, v: 0.22, a: 1.05 });
  },
  logo: () => {
    tono(78, 2.4, { f2: 31, v: 0.62, a: 0.012 });
    tono(52, 3, { f2: 29, v: 0.34, a: 0.05 });
    soplo(420, 70, 1.5, { v: 0.5, q: 0.5, a: 0.01, tipo: 'lowpass' });
    soplo(5200, 1100, 2.6, { v: 0.13, q: 0.5, a: 0.12 });
    soplo(9000, 5200, 3.2, { v: 0.05, q: 0.9, a: 0.5 });
  },
  perfecto: () => {
    campanas([784, 1175, 1568, 2349], 0.035, { d: 0.8, v: 0.12 });
    soplo(700, 7200, 0.3, { v: 0.16, q: 2 });
    tono(110, 0.4, { f2: 330, v: 0.14, tipo: 'sawtooth' });
  },
  combo: () => campanas([523, 784, 1047, 1568], 0.045, { d: 0.6, v: 0.1 }),
  stun: () => {
    tono(900, 1.1, { f2: 90, v: 0.1 });
    soplo(1500, 120, 1.2, { v: 0.2, a: 0.1 });
    tono(70, 0.6, { f2: 30, v: 0.34, en: 1.15, tipo: 'triangle' });
    soplo(240, 60, 0.7, { v: 0.4, en: 1.15, tipo: 'lowpass' });
  },
  fin: () => campanas([523, 659, 784, 1047, 1319], 0.12, { d: 1.1, v: 0.11 }),
  sobre: () => {
    soplo(5200, 900, 0.5, { v: 0.22, q: 0.7 });
    campanas([523, 784, 1047, 1568], 0.07, { en: 0.25, d: 0.9, v: 0.08 });
  },
  rara: (r) =>
    ({
      c: () => tono(520, 0.2, { v: 0.08, tipo: 'triangle' }),
      r: () => campanas([659, 988], 0.06, { d: 0.6 }),
      e: () => campanas([587, 880, 1175, 1760], 0.06, { d: 0.9, v: 0.09 }),
      l: () => {
        campanas([523, 784, 1047, 1319, 1568, 2093], 0.07, { d: 1.4, v: 0.11 });
        soplo(400, 6000, 0.9, { v: 0.14, a: 0.5 });
      },
    })[r]?.(),
};
/* al soltarlo, cada hechizo suena a lo suyo */
const VOZ = {
  tajo: () => {
    soplo(1300, 7600, 0.13, { v: 0.34, q: 2.4 });
    tono(2100, 0.35, { f2: 1500, v: 0.06, tipo: 'triangle' });
  },
  reves: () =>
    [0, 0.1, 0.2].forEach((e, i) => {
      tono(700 * 1.33 ** i, 0.2, { f2: 1500 * 1.33 ** i, v: 0.1, en: e, tipo: 'triangle' });
      soplo(2200, 6200, 0.09, { v: 0.15, en: e });
    }),
  arrebata: () => {
    tono(1500, 0.34, { f2: 190, v: 0.13, tipo: 'sawtooth' });
    tono(2300, 0.22, { f2: 420, v: 0.08, tipo: 'square' });
    soplo(5200, 700, 0.26, { v: 0.26 });
  },
  llamarada: () => {
    soplo(260, 1500, 1.15, { v: 0.46, q: 0.7, a: 0.1 });
    soplo(120, 420, 1.1, { v: 0.4, tipo: 'lowpass', a: 0.08 });
    for (let i = 0; i < 16; i++) soplo(3200, 2200, 0.02, { v: 0.16 * Math.random(), en: 0.1 + Math.random() * 1.1, q: 5 });
  },
  cura: () => {
    campanas([392, 494, 587, 784, 988, 1175], 0.13, { d: 1.2, v: 0.075, en: 0.2 });
    tono(196, 1.7, { v: 0.09, a: 0.4 });
  },
  escarchas: () => {
    for (let i = 0; i < 13; i++) tono(1700 + Math.random() * 3000, 0.4, { v: 0.035, en: i * 0.032, tipo: 'triangle' });
    soplo(7600, 3000, 0.5, { v: 0.13, q: 3 });
    tono(95, 0.28, { f2: 50, v: 0.2, en: 0.28, tipo: 'triangle' });
  },
  vahido: () => {
    tono(620, 1.1, { f2: 230, v: 0.12, vib: [7, 90] });
    tono(930, 1.0, { f2: 330, v: 0.06, vib: [9, 130], tipo: 'triangle' });
  },
  alba: () => {
    campanas([523, 659, 784, 1047, 1319, 1568], 0.05, { d: 1.5, v: 0.085 });
    soplo(1800, 8200, 0.8, { v: 0.07, q: 2, a: 0.3 });
  },
  torbellino: () => {
    soplo(240, 1700, 0.65, { v: 0.42, q: 2.6, a: 0.25 });
    soplo(1700, 260, 0.8, { v: 0.36, q: 2.6, en: 0.5 });
    tono(85, 1.2, { f2: 150, v: 0.12, vib: [6, 20] });
  },
  fulgor: () => {
    soplo(7000, 900, 0.1, { v: 0.62, q: 0.5 });
    soplo(2200, 80, 1.4, { v: 0.6, tipo: 'lowpass', en: 0.05 });
    tono(62, 1.1, { f2: 32, v: 0.3, tipo: 'triangle', en: 0.04 });
  },
  marioneta: () => {
    for (const f of [220, 277.2, 329.6, 440]) tono(f, 1.6, { v: 0.055, a: 0.25, tipo: 'triangle', vib: [5, 4] });
    for (let i = 0; i < 5; i++) tono(300 - i * 14, 0.08, { v: 0.05, en: 0.35 + i * 0.22, tipo: 'square' });
  },
  zarzal: () => {
    tono(58, 1.25, { v: 0.17, tipo: 'sawtooth', vib: [29, 34] });
    tono(233, 1.2, { v: 0.06, tipo: 'sawtooth', vib: [37, 70] });
    for (let i = 0; i < 12; i++) soplo(2600, 5200, 0.03, { v: 0.28 * Math.random() + 0.05, en: i * 0.1, q: 2 });
  },
  ocaso: () => {
    tono(220, 1.5, { f2: 36, v: 0.32, tipo: 'sawtooth' });
    tono(311, 1.3, { f2: 52, v: 0.16, tipo: 'square' });
    soplo(6200, 140, 1.6, { v: 0.62, q: 0.5 });
    tono(1244, 0.9, { f2: 932, v: 0.08, vib: [11, 60] });
    tono(46, 1.8, { f2: 26, v: 0.42, tipo: 'triangle', en: 0.08 });
  },
};

/* ── sonidos de los 28 hechizos ── piezas sueltas y luego cada uno, con los tiempos de su dibujo */
const SO = {
  pum: (e, k = 1) => {
    tono(150, 0.35 + 0.2 * k, { f2: 34, v: Math.min(0.5, 0.22 + 0.12 * k), tipo: 'triangle', en: e });
    soplo(1400, 90, 0.35 + 0.35 * k, { v: Math.min(0.6, 0.24 + 0.16 * k), tipo: 'lowpass', en: e, a: 0.006 });
    soplo(5200, 1200, 0.12, { v: 0.12 + 0.08 * k, en: e, a: 0.004 });
  },
  trueno: (e, k = 1) => {
    soplo(7200, 1100, 0.09, { v: 0.34 + 0.16 * k, q: 0.5, en: e, a: 0.003 });
    soplo(2100, 70, 0.7 + 0.5 * k, { v: 0.32 + 0.16 * k, tipo: 'lowpass', en: e + 0.03 });
    tono(66, 0.6 + 0.4 * k, { f2: 30, v: 0.24, tipo: 'triangle', en: e + 0.03 });
  },
  chis: (e, d, n = 14) => {
    for (let i = 0; i < n; i++)
      soplo(2600 + Math.random() * 3600, 5200, 0.025, { v: 0.05 + 0.17 * Math.random(), en: e + Math.random() * d, q: 2, a: 0.002 });
  },
  rayo: (e, d, f = 220, v = 0.14) => {
    tono(f, d, { f2: f * 0.45, v, tipo: 'sawtooth', en: e, a: 0.01 });
    tono(f * 2.02, d * 0.8, { f2: f * 1.1, v: v * 0.5, tipo: 'square', en: e, a: 0.01 });
    soplo(5200, 700, d, { v: v * 1.7, q: 0.8, en: e, a: 0.01 });
  },
  carga: (e, d, f = 120) => {
    tono(f, 0.12, { f2: f * 3.6, v: 0.11, tipo: 'sawtooth', en: e, a: d });
    soplo(300, 5200, 0.08, { v: 0.15, q: 2.2, en: e, a: d });
  },
  cadena: (e, d, n = 11) => {
    for (let i = 0; i < n; i++) {
      const t = e + (d * i) / n + Math.random() * 0.02;
      tono(1500 + Math.random() * 1900, 0.05, { v: 0.035, tipo: 'square', en: t, a: 0.002 });
      soplo(4200, 2600, 0.03, { v: 0.1, en: t, q: 4, a: 0.002 });
    }
  },
  rompe: (e, n = 16) => {
    for (let i = 0; i < n; i++)
      tono(1900 + Math.random() * 3800, 0.12 + Math.random() * 0.3, { v: 0.035, en: e + Math.random() * 0.22, tipo: 'triangle', a: 0.002 });
    soplo(8200, 2600, 0.35, { v: 0.24, q: 1.4, en: e, a: 0.004 });
  },
  zas: (e, v = 0.3) => {
    soplo(1200, 7400, 0.12, { v, q: 2.2, en: e, a: 0.02 });
    tono(1900, 0.2, { f2: 900, v: 0.05, tipo: 'triangle', en: e });
  },
  fuego: (e, d) => {
    soplo(240, 1500, d, { v: 0.42, q: 0.7, a: 0.1, en: e });
    soplo(110, 420, d, { v: 0.36, tipo: 'lowpass', a: 0.08, en: e });
    SO.chis(e + 0.05, d * 0.9, 12);
  },
  aire: (e, d, v = 0.32) => {
    soplo(240, 1800, d * 0.5, { v, q: 2.4, a: d * 0.4, en: e });
  },
  runa: (e, k) => {
    const f = [392, 466, 523, 622, 698, 784, 932, 1047][k % 8];
    tono(f, 0.5, { v: 0.06, tipo: 'triangle', en: e });
    tono(f * 1.5, 0.35, { v: 0.03, en: e });
  },
};
Object.assign(VOZ, {
  arcano: () => {
    SO.rayo(0, 0.45, 420, 0.12);
    SO.pum(0.14, 0.4);
  },
  atadura: () => {
    SO.zas(0, 0.26);
    SO.aire(0.24, 0.5, 0.2);
    tono(300, 0.22, { f2: 900, v: 0.1, en: 0.66, tipo: 'sawtooth' });
    SO.rompe(0.98, 9);
    SO.pum(0.8, 0.3);
  },
  empuje: () => {
    soplo(300, 1800, 0.24, { v: 0.4, q: 0.8 });
    SO.pum(0.26, 1.1);
  },
  espectral: () => {
    SO.zas(0, 0.2);
    tono(110, 0.9, { v: 0.13, tipo: 'sawtooth', vib: [6, 16] });
    SO.aire(0.2, 0.7, 0.3);
    SO.zas(0.86, 0.34);
    SO.pum(0.9, 0.9);
  },
  sello: () => {
    for (let i = 0; i < 4; i++) SO.runa(0.24 + i * 0.1, i * 2);
    SO.carga(0.5, 0.44, 90);
    SO.fuego(0.96, 0.6);
    SO.pum(0.97, 1);
  },
  electro: () => {
    SO.trueno(0, 0.5);
    SO.chis(0.1, 0.65, 24);
    tono(120, 0.6, { v: 0.1, tipo: 'sawtooth', vib: [34, 60], en: 0.1 });
  },
  prision: () => {
    for (let i = 0; i < 12; i++) tono(1300 + i * 150, 0.35, { v: 0.035, en: 0.2 + i * 0.028, tipo: 'triangle' });
    SO.aire(0.58, 0.36, 0.22);
    SO.rompe(0.96, 26);
    SO.pum(0.96, 0.9);
  },
  grilletes: () => {
    SO.cadena(0, 0.3, 14);
    SO.pum(0.27, 0.4);
    SO.cadena(0.42, 0.4, 7);
    tono(140, 0.5, { f2: 320, v: 0.09, tipo: 'sawtooth', en: 0.42 });
    SO.rompe(0.95, 12);
    SO.pum(0.95, 0.7);
  },
  lazo: () => {
    SO.zas(0, 0.24);
    tono(420, 0.5, { f2: 1200, v: 0.08, en: 0.24, tipo: 'triangle', vib: [8, 40] });
    tono(1200, 0.25, { f2: 400, v: 0.09, en: 0.68, tipo: 'triangle' });
    campanas([1175, 1568, 2093], 0.05, { en: 0.9, d: 0.6, v: 0.05 });
  },
  danza: () => {
    for (let i = 0; i < 9; i++) SO.zas(0.06 + i * 0.09 - i * i * 0.002, 0.1 + 0.02 * i);
    SO.zas(0.86, 0.36);
    SO.pum(0.97, 1.1);
  },
  energia: () => {
    for (let i = 0; i < 6; i++) SO.runa(0.05 + i * 0.1, i);
    SO.carga(0.1, 0.66, 100);
    SO.rayo(0.8, 0.6, 260, 0.17);
    SO.pum(0.92, 1.1);
  },
  juicio: () => {
    soplo(120, 300, 0.6, { v: 0.3, tipo: 'lowpass', a: 0.3 });
    [0.58, 0.98, 1.38].forEach((e, i) => SO.trueno(e, i === 2 ? 1.5 : 0.8));
    SO.chis(1.4, 0.6, 14);
  },
  ruptura: () => {
    SO.zas(0, 0.42);
    SO.rayo(0.02, 0.3, 520, 0.1);
    SO.pum(0.32, 1.3);
    SO.rompe(0.36, 18);
  },
  trampa: () => {
    SO.cadena(0.04, 0.4, 20);
    SO.pum(0.4, 0.5);
    SO.cadena(0.6, 0.55, 9);
    tono(95, 0.7, { f2: 260, v: 0.1, tipo: 'sawtooth', en: 0.55 });
    SO.pum(1.26, 1.4);
    SO.rompe(1.27, 20);
  },
  perforante: () => {
    SO.carga(0, 0.6, 240);
    [0.1, 0.19, 0.27, 0.36, 0.44].forEach((e, i) => tono(700 + i * 180, 0.18, { v: 0.06, en: e, tipo: 'triangle' }));
    SO.rayo(0.64, 0.55, 880, 0.15);
    SO.pum(0.72, 1.1);
    campanas([1568, 2093, 2637, 3136], 0.03, { en: 0.74, d: 0.9, v: 0.06 });
  },
  cortes: () => {
    [0.12, 0.47, 0.84].forEach((e, i) => {
      SO.zas(e, 0.36);
      SO.pum(e + 0.21, i === 2 ? 1.2 : 0.5);
    });
  },
  espiral: () => {
    SO.aire(0, 1.5, 0.42);
    tono(80, 1.1, { f2: 340, v: 0.12, tipo: 'sawtooth', vib: [9, 24], en: 0.1 });
    soplo(500, 3200, 0.1, { v: 0.24, q: 2.4, a: 1.0, en: 0.2 });
    SO.pum(1.29, 1.2);
  },
  simbolos: () => {
    for (let i = 0; i < 8; i++) {
      SO.runa(0.2 + i * 0.065, i);
      SO.pum(0.94 + i * 0.058, 0.25);
    }
    SO.carga(0.6, 0.34, 110);
    SO.pum(1.41, 1.7);
    campanas([523, 622, 784], 0.02, { en: 1.42, d: 1.1, v: 0.06 });
  },
  ejecucion: () => {
    for (let i = 0; i < 13; i++) SO.rayo(0.02 + i * 0.078, 0.11, 500 + (i % 4) * 130, 0.07);
    SO.rayo(1.08, 0.6, 190, 0.18);
    SO.trueno(1.19, 1.3);
  },
  carmesi: () => {
    soplo(120, 340, 0.6, { v: 0.32, tipo: 'lowpass', a: 0.3 });
    for (let i = 0; i < 5; i++) {
      tono(90 + i * 14, 0.3, { v: 0.08, tipo: 'sawtooth', en: 0.06 + i * 0.09, vib: [21, 20] });
      SO.trueno(0.86 + i * 0.115, i === 4 ? 1.5 : 0.5);
    }
  },
  carcel: () => {
    for (let i = 0; i < 9; i++) tono(i % 2 ? 1350 : 1010, 0.05, { v: 0.07, tipo: 'square', en: 0.15 + i * (0.17 - 0.004 * i), a: 0.002 });
    tono(200, 1.1, { f2: 520, v: 0.08, en: 0.2, vib: [4, 14] });
    soplo(1800, 200, 0.14, { v: 0.3, en: 1.46 });
    SO.pum(1.61, 1.9);
    SO.rompe(1.63, 14);
  },
  fuegosol: () => {
    SO.fuego(0, 0.8);
    SO.carga(0, 0.74, 80);
    soplo(400, 2400, 0.2, { v: 0.36, en: 0.8, q: 0.8 });
    SO.pum(1.03, 1.9);
    SO.fuego(1.04, 1.1);
  },
  impacto: () => {
    SO.carga(0, 0.95, 60);
    SO.chis(0.2, 0.75, 12);
    SO.rayo(0.97, 0.85, 120, 0.26);
    SO.pum(1.06, 2);
    SO.trueno(1.08, 1);
  },
  aniquila: () => {
    SO.chis(0, 0.75, 22);
    SO.carga(0, 0.72, 90);
    SO.rayo(0.74, 1.35, 150, 0.2);
    tono(70, 1.25, { f2: 300, v: 0.18, tipo: 'sawtooth', en: 0.8, vib: [17, 20], a: 0.2 });
    SO.chis(0.9, 1.1, 20);
    SO.pum(2.0, 2.3);
    SO.trueno(2.02, 2);
    tono(44, 2, { f2: 24, v: 0.4, tipo: 'triangle', en: 2.02 });
  },
  serpentia: () => {
    SO.zas(0, 0.4);
    soplo(5200, 7600, 1.0, { v: 0.16, q: 4, en: 0.05, a: 0.2 });
    soplo(6800, 5200, 0.35, { v: 0.28, q: 5, en: 1.18 });
    SO.aire(0.4, 0.9, 0.26);
    tono(75, 0.6, { f2: 190, v: 0.13, tipo: 'sawtooth', en: 1.15 });
    SO.pum(1.62, 0.8);
    SO.pum(1.83, 2.3);
    SO.trueno(1.85, 1.4);
  },
  condena: () => {
    for (let i = 0; i < 5; i++) SO.runa(0.08 + i * 0.09, 7 - i);
    tono(55, 1.4, { v: 0.18, tipo: 'sawtooth', vib: [5, 6], a: 0.3 });
    SO.cadena(0.34, 0.45, 22);
    SO.carga(1.0, 0.52, 80);
    SO.rayo(1.54, 0.6, 130, 0.22);
    SO.pum(1.71, 2.3);
    SO.rompe(1.72, 18);
  },
  furia: () => {
    SO.chis(0, 1.05, 30);
    SO.carga(0, 1.05, 70);
    SO.trueno(0.35, 0.4);
    SO.trueno(0.72, 0.5);
    [1.1, 1.46, 1.88].forEach((e, i) => {
      SO.rayo(e, i === 2 ? 0.7 : 0.3, 150, 0.24);
      SO.trueno(e + 0.07, i === 2 ? 2.2 : 1.1);
    });
    SO.pum(1.96, 2.4);
    tono(40, 2.2, { f2: 22, v: 0.42, tipo: 'triangle', en: 1.98 });
  },
});
const suena = (h, v = 1) => {
  RS = v;
  try {
    (VOZ[h] || { luna: S.escudo }[h])?.();
  } finally {
    RS = 1;
  }
};
