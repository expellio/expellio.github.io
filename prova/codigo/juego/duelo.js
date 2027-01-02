const escudo = (o) => {
  const d = CASAS[o];
  return `<svg class="esc" viewBox="-22 -22 363.800 363.800" aria-hidden="true"><circle cx="160" cy="160" r="176" fill="${d.o}"/><path d="${INSIG[o]}" fill="${claro(o)}"/></svg>`;
};
const dorso = `<div class="bk"><i></i></div>`;
const colorDe = (id) => TIPO[D[id].k].c;
const FIGX = {
  espectral: 'tajada',
  luna: 'aro',
  capa: 'cristal',
  muralla: 'cristal',
  espejo_: 'subida',
  velo: 'remolino',
  sombra_: 'zeta',
  halo: 'corazon',
  campana: 'corona',
};
const figura = (h) => FIGX[h] || GESTO[h]?.find((c) => c[4])?.[4];
const FOTO = window.FOTOS || {};
function precarga() {
  return Object.values(FOTO).map((u) => {
    const i = new Image();
    i.src = u;
    (precarga.v ??= []).push(i);
    return i.decode().catch(() => {});
  });
}
/* retrato redondo de los aliados: dónde está la cara, en % de la ilustración */
const CARA = {
  gato: [60, 24],
  lechuza: [46, 24],
  rata: [65, 38],
  carnero: [54, 36],
  cuervo: [45, 22],
  estatua: [50, 34],
  susurros: [30, 24],
  fenix: [56, 40],
  lago: [53, 32],
};
function retrato(id) {
  if (FOTO['ret_' + id]) return `<u class="ret cara_" style="background-image:url(${FOTO['ret_' + id]})"></u>`;
  const [x, y] = CARA[id] || [50, 40],
    W = 3.3,
    H = (W * 9) / 16,
    p = (f, L) => Math.max(0, Math.min(100, (((f / 100) * L - 0.5) / (L - 1)) * 100)).toFixed(1);
  return `<u class="ret" style="background-image:url(${FOTO[id]});background-size:${W * 100}% auto;background-position:${p(x, W)}% ${p(y, H)}%"></u>`;
}
const dibujo = (id) => `<img class="foto" src="${FOTO[id]}" alt="" draggable="false">`;
function cara(id) {
  const d = D[id],
    t = TIPO[d.k];
  const r = d.coste ? d.r || 'c' : 'c',
    fo = window.REFLEJO?.[id];
  return `<div class="fr${FOTO[id] ? ' ft' : ''} t-${d.k}"${fo ? ` style="--rf:url(${fo})"` : ''}><div class="art">${dibujo(id)}</div><i class="tpi">${ic(t.i)}</i><div class="nm ${d.n.length > 16 ? 'lg' : ''}">${d.n}</div><div class="mt">${t.n}${d.coste ? ` · <b style="color:${KR[d.r]}">${RAR[d.r].n}</b>` : ''}</div><div class="fxs">${texto(id)}</div>${d.coste && !HUE(id) ? `<div class="cost">${d.coste}${ic('luz')}</div>` : ''}${d.k === 'ali' ? `<div class="cost pvs" title="Vida del aliado">${d.pv}${ic('vida')}</div>` : ''}${brillo_(id)}</div><i class="hl t-${d.k} r-${r}"></i>`;
}
const estatica = (id, tag = 'div', x = '') =>
  `<${tag} class="sc" ${x}><div class="card ${D[id].r === 'l' ? 'leg' : D[id].r === 'e' ? 'eli' : ''}" style="--c:${colorDe(id)}"><div class="in">${cara(id)}</div></div></${tag}>`;

/* ═════════════ EFECTOS: brillos, estelas y hechizos ═════════════ */
const SPR = {};
function brillo(c) {
  if (SPR[c]) return SPR[c];
  const k = document.createElement('canvas');
  k.width = k.height = 96;
  const x = k.getContext('2d');
  x.fillStyle = c;
  x.fillRect(0, 0, 1, 1);
  const [r, g, b] = x.getImageData(0, 0, 1, 1).data;
  x.clearRect(0, 0, 1, 1);
  const q = x.createRadialGradient(48, 48, 0, 48, 48, 48);
  q.addColorStop(0, 'rgba(255,255,255,1)');
  q.addColorStop(0.1, `rgba(${((r + 510) / 3) | 0},${((g + 510) / 3) | 0},${((b + 510) / 3) | 0},.95)`);
  q.addColorStop(0.26, `rgba(${r},${g},${b},.60)`);
  q.addColorStop(0.55, `rgba(${r},${g},${b},.16)`);
  q.addColorStop(1, `rgba(${r},${g},${b},0)`);
  x.fillStyle = q;
  x.fillRect(0, 0, 96, 96);
  return (SPR[c] = k);
}
const lerp = (a, b, t) => a + (b - a) * t;
/* lo que haya que mover justo antes de pintar cada fotograma */ let ANTES_ = null;
const fx = {
  p: [],
  c: null,
  on: false,
  sello(x, y, r, c, a = 1) {
    const k = this.c;
    k.globalAlpha = Math.max(0, Math.min(1, a));
    k.drawImage(brillo(c), x - r, y - r, r * 2, r * 2);
  },
  go() {
    if (this.on || SIM) return;
    this.on = true;
    let l = performance.now();
    const f = (n) => {
      const dt = Math.min(0.05, (n - l) / 1000);
      l = n;
      const x = this.c;
      x.globalCompositeOperation = 'source-over';
      x.clearRect(0, 0, 1600, 900);
      x.globalCompositeOperation = 'lighter';
      this.p = this.p.filter((q) => (q.t += dt) < q.v);
      for (const q of [...this.p]) {
        const u = q.t / q.v;
        if (u < 0) continue;
        if (q.fn) {
          x.save();
          q.fn(q, x, u, dt);
          x.restore();
          continue;
        }
        const ro = q.ro ?? 2;
        q.vx *= 1 - dt * ro;
        q.vy = q.vy * (1 - dt * ro) + (q.g || 0) * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        const k = 1 - u,
          r = q.r * (q.cre ? 1 + u * q.cre : k);
        if (q.ch) {
          x.globalAlpha = k;
          x.strokeStyle = q.c;
          x.lineWidth = Math.max(0.6, q.r * 0.55 * k);
          x.lineCap = 'round';
          x.beginPath();
          x.moveTo(q.x, q.y);
          x.lineTo(q.x - q.vx * 0.045, q.y - q.vy * 0.045);
          x.stroke();
        }
        this.sello(q.x, q.y, r * 3.4, q.c, k * (q.al || 1));
      }
      x.globalAlpha = 1;
      if (this.p.length) requestAnimationFrame(f);
      else {
        this.on = false;
        x.clearRect(0, 0, 1600, 900);
      }
    };
    requestAnimationFrame(f);
  },
  add(q) {
    if (SIM) return;
    q.t ??= 0;
    if (this.p.length < 1400) this.p.push(q);
    this.go();
  },
  burst(x, y, c, n = 26, v = 300, g = 0) {
    if (SIM) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283,
        s = v * (0.2 + Math.random());
      this.add({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: 1.5 + Math.random() * 3.5,
        c: Array.isArray(c) ? c[rnd(c.length)] : c,
        v: 0.4 + Math.random() * 0.7,
        g,
        ch: i % 2,
      });
    }
  },
  anillo(x, y, c, R = 120, ap = 1) {
    this.add({
      v: 0.6,
      fn: (q, k, u) => {
        const e = 1 - (1 - u) ** 3;
        for (const [w, a] of [
          [16, 0.18],
          [7, 0.4],
          [2.2, 1],
        ]) {
          k.globalAlpha = (1 - u) * a;
          k.strokeStyle = c;
          k.lineWidth = w * (1 - u * 0.6);
          k.beginPath();
          k.ellipse(x, y, R * e, R * e * ap, 0, 0, 7);
          k.stroke();
        }
      },
    });
  },
  async rayo(a, b, c, dur = 300, h = -70) {
    if (SIM) return;
    estela((u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) + Math.sin(u * Math.PI) * h }), dur, c, 12);
    await W(dur);
  },
};
/* una cabeza de luz que deja una estela que se deshace */
function estela(ruta, ms, c, r = 14, o = {}) {
  const h = [];
  const T = ms / 1000;
  fx.add({
    v: T + 0.35,
    fn: (q, x, _, dt) => {
      const u = Math.min(1, q.t / T),
        n = o.n || 4;
      for (let i = 1; i <= n; i++) {
        const w = Math.max(0, (q.t - dt + (dt * i) / n) / T);
        if (w <= 1) {
          const p = ruta(w);
          h.push({ x: p.x, y: p.y, t: q.t });
        }
      }
      while (h.length && q.t - h[0].t > (o.cola || 0.28)) h.shift();
      h.forEach((p, i) => {
        const k = 1 - (q.t - p.t) / (o.cola || 0.28);
        fx.sello(p.x, p.y, r * (0.5 + 1.5 * k) * (o.gr || 1), c[i % 2], k * k * 0.55);
      });
      if (u < 1) {
        const p = ruta(u);
        fx.sello(p.x, p.y, r * 4.6, c[0], 0.55);
        fx.sello(p.x, p.y, r * 2.3, c[1] || '#fff', 1);
        o.luz !== 0 && luz(p.x, p.y, c[0], 9);
        o.cada?.(p, u, dt);
      } else luz(0, 0, c[0], 0);
    },
  });
}
let _l = 0;
function luz(x, y, c, i) {
  if (!S3) return;
  const L = S3.hechizo;
  L.color.set(c[0] === '#' ? c.slice(0, 7) : '#ffffff');
  L.x = x;
  L.y = y;
  L.intensity = i * 0.55;
  clearTimeout(_l);
  _l = setTimeout(() => {
    L.intensity = 0;
  }, 160);
}

const Pau = (ms) => W(ms * 0.85); /* pausas cortas entre jugadas */
/* qué hechizo de tinta se ve con cada carta, y cuánto tarda en llegar al rival (ms) */
/* hechizos nacidos de otro: mismos trazos de tinta con otros colores y otra figura de varita */
function deriva(id, base, n, c, l, fig) {
  HECHIZOS[id] = { ...(HECHIZOS[base] || { r: 1, d: DUR[base] }), n, c, l, m: 5 };
  GESTO[id] = GESTO[base].map((x) => {
    x = [...x];
    if (x[3] === base) x[3] = id;
    if (x[4] && fig) x[4] = fig;
    return x;
  });
  Magia.prototype['pinta_' + id] = Magia.prototype['pinta_' + base];
  SALE[id] = SALE[base];
  IMPACTO[id] = IMPACTO[base];
  DUR[id] = DUR[base];
  if (VOZ[base]) VOZ[id] = VOZ[base];
}
const HZ = { guardia: 'espejo_' };
for (const k in D) if ('hec esc'.includes(D[k].k)) HZ[k] ??= k;
SALE.luna = 0.7;
IMPACTO.luna = 0.8;
deriva('capa', 'luna', 'Capa de Estrellas', ['#3a2fd8', '#fff6c0', '#7a6bff', '#c8c0ff', '#ffffff'], ['#a89bff', '#fffbe0'], 'caracol');
deriva('muralla', 'luna', 'Muralla de Tinta', ['#24489c', '#eaf4ff', '#4f86e8', '#a9d0ff', '#ffffff'], ['#7fb0ff', '#ffffff'], 'rayo');
deriva('espejo_', 'luna', 'Escudo Espejo', ['#0f8a9c', '#f0ffff', '#3fd0e0', '#b4f8ff', '#ffffff'], ['#7ff0ff', '#ffffff'], 'subida');
deriva('velo', 'luna', 'Velo de Humo', ['#4a5468', '#eef4ff', '#8a97b0', '#c4cede', '#ffffff'], ['#c4d4f0', '#ffffff'], 'bucle');
deriva('sombra_', 'luna', 'Paso de Sombra', ['#2a0a58', '#d8a0ff', '#5a1fb0', '#a35cff', '#f0e0ff'], ['#8a3cff', '#ecd4ff'], 'zeta');
deriva('campana', 'luna', 'Campana de Luna', ['#c08a1a', '#fffbe0', '#f0c040', '#ffe99a', '#ffffff'], ['#ffdf6a', '#ffffff'], 'corona');
deriva('halo', 'luna', 'Halo de Luz', ['#ff9a2a', '#fffbe0', '#ffc85a', '#ffe9a0', '#ffffff'], ['#ffd36a', '#ffffff'], 'aro');
deriva('sacrificio', 'luna', 'Sacrificio', ['#c8480a', '#fff0c0', '#ff8a2a', '#b98cff', '#fff8e6'], ['#ff9a3a', '#f0e0ff'], 'llama');
deriva('mantomas', 'luna', 'Escudo de Mascotas', ['#4a6a7c', '#ffffff', '#9cc0d0', '#d8eaf2', '#ffffff'], ['#d0e8f4', '#ffffff'], 'flor');
deriva('hostis', 'electro', 'Hostis Bestiarium', ['#8a0410', '#ffd0b0', '#ff1a2a', '#ff6a5a', '#fff0ea'], ['#ff2a30', '#ffe0d8'], 'garra');
deriva('toxicum', 'danza', 'Toxicum', ['#0a6a1a', '#e8ff9a', '#2ad83a', '#8cff5a', '#f6ffe0'], ['#4cff3c', '#eaffc8'], 'remolino');
deriva('detonata', 'impacto', 'Detonata', ['#5a1fc0', '#ffe08a', '#ff7a1e', '#6ac8ff', '#fff8ea'], ['#ff9a3a', '#e4f0ff'], 'astro');
for (const k of ['sacrificio', 'mantomas', 'muralla', 'espejo_', 'capa', 'velo', 'sombra_', 'campana', 'halo']) VOZ[k] = S.escudo;
/* segundos de gesto antes de que salga */
/* lanza y devuelve cuándo impacta (ms); el gesto va a su ritmo natural */
const RITMO = 1.05,
  RAPIDO = () => G && !G.amigo && !G.j[G.turno].hum,
  RIT = (i) => (RAPIDO() && G.turno === i ? RITMO * 1.35 : RITMO); /* contra el ordenador, sus turnos van más ligeros */
/* lo que tarda en salir; si ya has dibujado la figura tú, el mago no la repite */
const TRAZADO = {};
for (const h in GESTO) {
  const i = GESTO[h].findLastIndex((c) => c[4] && !c[5]);
  TRAZADO[h] = [i + 1, GESTO[h].slice(0, i + 1).reduce((s, c) => s + (c[2] ? Math.max(c[1], 0.24) : c[1]), 0)];
}
const sale = (i, h) => SALE[h] - (G?.j[i]?.dibujado ? TRAZADO[h][1] : 0),
  sinTrazo = (i, m, h) => {
    const j = G?.j[i];
    if (j?.dibujado) {
      m.cola = m.cola.slice(TRAZADO[h][0]);
      j.dibujado = false;
    }
  };
function hechiza(i, h, v = RIT(i)) {
  if (SIM) return Promise.resolve();
  const m = S3.magos[i],
    cg = sale(i, h) / v;
  m.vel = m.vel2 = v;
  m.ocupado = true;
  S3.mags[i].velFx = v;
  m.haz(h);
  sinTrazo(i, m, h);
  S.traza(HECHIZOS[h] ? h : 'vahido', Math.max(0.2, cg));
  const id_ = juego;
  setTimeout(() => {
    if (id_ !== juego) return;
    m.ocupado = false;
    if (m.grita) {
      m.grita = false;
      VOCES.lanza(i);
    }
    suena(h, v);
  }, cg * 1000);
  return llega(i, h, (cg + IMPACTO[h] / v) * 1000);
}

const pila = [];
function flota(x, y, h, c = '#fff') {
  if (SIM) return;
  x = Math.max(90, Math.min(1510, x));
  y = Math.max(150, y);
  const t = performance.now();
  while (pila.length && t - pila[0].t > 850) pila.shift();
  /* si hay otro número reciente al lado, este sale más arriba */ while (pila.some((q) => Math.abs(q.x - x) < 150 && Math.abs(q.y - y) < 44)) y -= 46;
  pila.push({ x, y, t });
  const e = document.createElement('div');
  e.className = 'flo';
  e.innerHTML = h;
  e.style.cssText = `left:${x}px;top:${y}px;color:${c}`;
  $('#stage').append(e);
  e.animate(
    [
      { transform: 'translate(-50%,-30%) scale(.5)', opacity: 0 },
      { transform: 'translate(-50%,-50%) scale(1.150)', opacity: 1, offset: 0.15 },
      { transform: 'translate(-50%,-50%)', opacity: 1, offset: 0.75 },
      { transform: 'translate(-50%,-80%)', opacity: 0 },
    ],
    { duration: 1300, easing: 'ease-out' },
  ).onfinish = () => e.remove();
}
/* lo que pasa, contado con una sola frase y siempre en el mismo sitio: la nueva espera a que dé tiempo a leer la anterior */
const DICHO = { q: [], t: 0, h: 0 };
function di(h, c = '#fff', k = '') {
  if (SIM) return;
  DICHO.q.push([h, c, k]);
  if (DICHO.q.length > 3) DICHO.q.shift();
  if (!DICHO.h) dice_();
}
function dice_() {
  clearTimeout(DICHO.h);
  const e = $('#dice'),
    q = DICHO.q.shift();
  if (!e) {
    DICHO.h = 0;
    return;
  }
  if (!q) {
    e.classList.remove('ve');
    DICHO.h = 0;
    return;
  }
  e.innerHTML = `<span>${q[2] ? ic(q[2]) : ''}${q[0]}</span>`;
  e.style.setProperty('--k', q[1]);
  e.classList.add('ve');
  e.firstChild.animate(
    [
      { opacity: 0, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 220 },
  );
  const corre = () => {
    DICHO.h = DICHO.q.length ? setTimeout(dice_, 0) : setTimeout(dice_, 1500);
  };
  DICHO.h = setTimeout(corre, 1300);
}
function voz(i, t) {
  if (SIM) return;
  const e = document.createElement('div');
  e.className = 'voz';
  e.textContent = t;
  e.style.cssText = `left:${Math.max(170, Math.min(1430, XM(i)))}px;top:${Math.max(112, CUERPO(i).y - 262)}px;translate:-50% 0`;
  $('#stage').append(e);
  e.animate(
    [
      { transform: 'scale(.3)', opacity: 0 },
      { transform: 'scale(1.080)', opacity: 1, offset: 0.12 },
      { transform: 'none', opacity: 1, offset: 0.8 },
      { opacity: 0 },
    ],
    { duration: 1300 },
  ).onfinish = () => e.remove();
}
async function cartel(t, s = '', c = '#fff', ms = 900) {
  if (SIM) return;
  const dur = ms * lento;
  $('#ban').innerHTML = `<h2 style="color:${c}">${t}</h2><p>${s}</p>`;
  $('#ban').animate(
    [{ opacity: 0, transform: 'scaleY(.3)' }, { opacity: 1, transform: 'none', offset: 0.16 }, { opacity: 1, offset: 0.82 }, { opacity: 0 }],
    { duration: dur },
  );
  await W(ms * 0.9);
}

/* ═════════════ LOS MAGOS RETROCEDEN POR LA MONTAÑA ═════════════ cuesta abajo; al último paso, caen */
const ES = 0.9024,
  X0 = 563,
  cresta = (x, i) => {
    if (i) x = 1600 - x;
    const u = Math.max(0, Math.min(MONTE.c.length - 1.001, (x - MONTE.x) / MONTE.paso)),
      k = Math.floor(u);
    return MONTE.y + lerp(MONTE.c[k], MONTE.c[k + 1], u - k) + 5;
  };
const XP = (p) => {
    const fin = Math.max(-92, 800 - S3.an / 2 + 96);
    return p >= VIDA ? fin - 34 : X0 + ((fin - X0) * p) / (VIDA - 1);
  },
  /* en el pulso de definitivos los dos se apartan para que se vea el rayo */ APARTE = (i, p) => (G?.aparte ? Math.max(p, (VIDA - 1) * 0.72) : p),
  XM = (i) => {
    const x = XP(APARTE(i, G.j[i].pos));
    return i ? 1600 - x : x;
  },
  YM = (i) => cresta(XM(i), i),
  CUERPO = (i) => ({ x: XM(i), y: YM(i) - 205 });
function coloca(i) {
  const m = S3.magos[i],
    p = G.j[i].pos;
  m.andar = (x) => cresta(x, i);
  S3.pon(i, { x: XM(i), y: m.o && m.ver ? m.obj.y : YM(i), s: ES });
  m.mal = Math.min(1, p / (VIDA - 1));
  m.on = G.turno === i ? 1 : 0;
}
const tiembla = () => {
  const s = $('#stage');
  s.classList.remove('shake');
  s.offsetWidth;
  s.classList.add('shake');
};

/* ═════════════ MESA: una sola fila de cartas ═════════════ */
const els = new Map(),
  MZ = { x: 70, y: 824 },
  pos = (x, y, s, r = 0) => `translate(${x - 100}px,${y - 140}px) rotate(${r}deg) scale(${s})`,
  vista = () => (G.j[G.turno].hum ? G.turno : 0);
function elemento(c, x, y, s) {
  let e = els.get(c.u);
  if (!e) {
    e = document.createElement('div');
    e.className = 'card dn';
    e.innerHTML = `<div class="in">${cara(c.id, true)}${dorso}</div>`;
    e.style.setProperty('--c', colorDe(c.id));
    e.style.transform = pos(x, y, s);
    $('#cards').append(e);
    els.set(c.u, e);
    e.offsetWidth;
    e.onclick = () => {
      if (MOV.tac && !G?.elige && (MOV.on || G?.j[G.turno]?.mano.includes(c))) MOV.toca(c);
      else pulsa(c);
    };
    e.onkeydown = (k) => {
      if (k.key === 'Enter') {
        k.preventDefault();
        pulsa(c);
      }
    };
  }
  return e;
}
/* las cartas que no te guardas se parten en trozos y caen */
function rompe_(L) {
  if (SIM || quieto || !L.length) return;
  L.forEach((c, i) => {
    const e = els.get(c.u);
    if (!e) return;
    els.delete(c.u);
    const t = e.style.transform;
    setTimeout(() => {
      tono(900 + Math.random() * 300, 0.05, { f2: 240, v: 0.06, tipo: 'square' });
      soplo(3200, 900, 0.16, { v: 0.13, q: 1.4 });
    }, i * 90);
    /* grieta: cinco trozos que encajan */ const q = () => 30 + Math.random() * 40,
      a = q(),
      b = q(),
      m = [38 + Math.random() * 24, 38 + Math.random() * 24],
      T = MOV.on
        ? [
            [[0, 0], [100, 0], [100, b], m],
            [[100, b], [100, 100], [0, 100], m],
            [[0, 100], [0, 0], m],
          ]
        : [
            [[0, 0], [a, 0], m, [0, b]],
            [[a, 0], [100, 0], [100, a], m],
            [[100, a], [100, 100], [b, 100], m],
            [[b, 100], [0, 100], m],
            [[0, 100], [0, b], m],
          ];
    const z = document.createElement('div');
    z.className = 'rota_';
    z.style.transform = t;
    z.style.zIndex = e.style.zIndex;
    $('#cards').append(z);
    T.forEach((P) => {
      const k = e.cloneNode(true);
      k.className = 'card trz_ ' + [...e.classList].filter((x) => /leg|eli/.test(x)).join(' ');
      k.style.cssText = `--c:${colorDe(c.id)};transform:none;clip-path:polygon(${P.map(([x, y]) => `${x}% ${y}%`).join(',')})`;
      z.append(k);
      const cx = P.reduce((s, p) => s + p[0], 0) / P.length - 50,
        cy = P.reduce((s, p) => s + p[1], 0) / P.length - 50,
        g = (Math.random() - 0.5) * 50 + cx * 0.6;
      k.animate(
        [
          { transform: 'none', opacity: 1, filter: 'brightness(1)' },
          {
            transform: `translate(${cx * 0.16}px,${cy * 0.12}px) rotate(${cx * 0.05}deg)`,
            opacity: 1,
            filter: 'brightness(1.9)',
            offset: 0.16,
            easing: 'cubic-bezier(.5,0,.9,.6)',
          },
          { transform: `translate(${cx * 1.1}px,${330 + Math.random() * 120}px) rotate(${g}deg)`, opacity: 0, filter: 'brightness(.5)' },
        ],
        { duration: 760, delay: i * 90, fill: 'both' },
      );
    });
    e.remove();
    setTimeout(() => z.remove(), 800 + i * 90);
  });
}
const TX = (i, n) => 800 + (i - (n - 1) / 2) * (MOV.on ? 270 : 226);
const hayCombo = (j, id) => {
  const d = D[id];
  return !!d.extra && (j.casa === d.b || j.aliados.some((a) => D[a.id].b === d.b));
};
function pinta() {
  if (SIM || !G) return;
  const V = vista(),
    yo = G.j[V],
    de = G.j[G.turno],
    act = G.turno === V && yo.hum && !bloqueado,
    tienda = G.tienda && de.hum,
    vis = new Set();
  const pon = (c, x, y, s, { r = 0, z = 1, k = '', de: d0 = MZ, des = 0.3 } = {}) => {
    if (!c) return;
    const e = elemento(c, d0.x, d0.y, des);
    vis.add(c.u);
    e.style.transform = pos(x, y, s, r);
    e.style.zIndex = z;
    e.style.opacity = 1;
    e.className = 'card ' + k + (D[c.id].r === 'l' ? ' leg' : D[c.id].r === 'e' ? ' eli' : '') + (hayCombo(de, c.id) ? ' cmb' : '');
    const a = /act/.test(k);
    {
      /* los números de la carta son los de verdad ahora mismo: en verde si dan más de lo que pone, en rojo si dan menos, y debajo el porqué */ const mk =
          de.hum && !tienda && /hand/.test(k),
        t = mk || e.dataset.mk ? marcaN_(e, mk ? de : null, c.id) : '';
      if (mk) e.dataset.mk = 1;
      else delete e.dataset.mk;
      let w = e.querySelector('.porq_');
      if (t) {
        if (!w) {
          w = document.createElement('div');
          w.className = 'porq_';
          e.append(w);
        }
        if (w.textContent !== t) w.textContent = t;
      } else w?.remove();
    }
    e.tabIndex = a ? 0 : -1;
    a ? (e.setAttribute('role', 'button'), e.setAttribute('aria-label', D[c.id].n)) : e.removeAttribute('role');
  };
  if (tienda) {
    const q = [...G.claustro, G.archivo.at(-1)];
    q.forEach(
      (c, i) =>
        c &&
        pon(c, TX(i, q.length), MOV.on ? 428 : 440, MOV.on ? 1.22 : 1, {
          z: 40 + i,
          k: 'venta ' + (act ? (yo.luz >= D[c.id].coste ? 'act' : 'dim') : ''),
          de: { x: TX(i, q.length), y: 470 },
          des: 0.8,
        }),
    );
  } else if (!de.hum) {
    const c = de.fila.at(-1);
    if (c) pon(c, 1352, 338, 0.86, { r: 4, z: 45, k: 'riv', de: { x: 1420, y: 90 }, des: 0.2 });
  } else {
    const L = yo.mano,
      n = L.length,
      K_ = MOV.on,
      J_ = MOV.justo,
      sep = K_ ? Math.min(J_ ? 204 : 252, (J_ ? 1010 : 1230) / Math.max(1, n)) : Math.min(196, 980 / Math.max(1, n));
    L.forEach((c, i) => {
      const o = i - (n - 1) / 2;
      pon(c, 800 + o * sep, (K_ && !J_ ? 752 : 762) + (de.hum ? o * o * 2 : 0), K_ ? (J_ ? 1 : 1.2) : 0.92, {
        r: de.hum ? o * 1.6 : 0,
        z: 40 + i,
        k: de.hum
          ? 'hand' + (cola.includes(c) ? ' enc' : (act || (finTurno && !G.elige)) && (G.guarda || de.usos > 0) ? ' act' : act ? ' dim' : '')
          : 'riv' + (i < n - 1 ? ' ant' : ''),
        ...(de.hum ? {} : { de: { x: 1420, y: 130 } }),
      });
    });
  }
  if (G.foco) {
    const q = G.focoDe,
      x = q == null ? 800 : q ? 1230 : 370,
      ri = q != null && !G.j[q].hum;
    pon(G.foco, x, 390, 1.15, { z: 600, k: ri ? 'riv' : 'mia', de: { x, y: 390 }, des: 0.4 });
    const e = els.get(G.foco.u);
    if (e)
      e.dataset.lab =
        q == null
          ? 'Nueva en tu mazo'
          : D[G.foco.id].fx.mald
            ? ri
              ? 'Maldición sobre el rival'
              : G.amigo
                ? `Maldición sobre ${limpio(G.j[q].nom)}`
                : 'Maldición sobre ti'
            : ri
              ? 'El rival se defiende'
              : G.amigo
                ? 'Se defiende'
                : 'Te defiendes';
  }
  {
    const B = $('#bandeja'),
      v = de.hum && !tienda && (yo.mano.length > 0 || !!finTurno);
    B.classList.toggle('on', v);
    B.style.setProperty('--k', claro(yo.casa));
    const t = G.amigo ? `Cartas de ${limpio(yo.nom)}` : 'Tus cartas';
    if (B.dataset.t !== t) {
      B.dataset.t = t;
      B.innerHTML = `<b>${t}</b>`;
    }
    $('#stage').classList.toggle('turnorival', !de.hum && !G.fin);
  }
  {
    const e = $('#diario'),
      q = !G.amigo && de.hum && !tienda ? (G.j[1].uso || []).slice(-3) : [],
      k = q.join('|');
    if (e.dataset.k !== k) {
      e.dataset.k = k;
      e.innerHTML = q.length
        ? `<b>El rival ha usado</b>${q.map((id) => `<span style="--c:${colorDe(id)}">${ic(TIPO[D[id].k].i)}${D[id].n}</span>`).join('')}`
        : '';
    }
  }
  $('#stage').classList.toggle('comprando', !!tienda);
  $('#stage').classList.toggle('apunta', !!G.elige);
  if (tienda) {
    const T = $('#tienda'),
      q = [...G.claustro, G.archivo.at(-1)];
    T.querySelector('.din').innerHTML = `Tienes <b>${yo.luz}</b>${ic('luz')}`;
    T.querySelector('.pre').innerHTML = q
      .map((c, i) => {
        if (!c) return '';
        const f = D[c.id].coste - yo.luz,
          ok = act && f <= 0;
        return `<button data-u="${c.u}" style="left:${TX(i, q.length)}px" ${ok ? '' : 'disabled'} aria-label="${f > 0 ? 'Te faltan ' + f : 'Comprar ' + D[c.id].n}">${f > 0 ? `Te faltan ${f}` : `Comprar ${D[c.id].coste}`}${ic('luz')}</button>`;
      })
      .join('');
    T.querySelectorAll('.pre button').forEach((b) => (b.onclick = () => pulsa(q.find((c) => c && c.u == b.dataset.u))));
  }
  for (const [u, e] of els)
    if (!vis.has(u)) {
      els.delete(u);
      e.style.opacity = 0;
      e.style.pointerEvents = 'none';
      if (e.dataset.a) {
        const [x, y] = e.dataset.a.split(',');
        e.style.transform = pos(+x, +y, 0.12);
      }
      setTimeout(() => e.remove(), 480);
    }
  G.j.forEach((j, i) => {
    const w = $('#w' + i);
    w.classList.toggle('on', G.turno === i);
    coloca(i);
    w.querySelectorAll('.pas i').forEach((e, k) => e.classList.toggle('x', k >= VIDA - j.pos));
    w.querySelector('small').textContent = j.pos >= VIDA ? '¡cae!' : VIDA - j.pos;
    w.querySelectorAll('.est i').forEach((e, k) => e.classList.toggle('x', k < G.j[1 - i].aturd));
    {
      const e = w.querySelector('.esn_');
      if (e) e.textContent = `${G.j[1 - i].aturd}/${G.meta}`;
    }
    const E = w.querySelector('.esq');
    E.classList.toggle('hid', !j.esc);
    E.querySelector('b').textContent = j.esc;
    {
      const M = $('#m' + i),
        ya = G.turno === i ? Object.keys(MALES).filter((m) => m !== 'tropiezo' && j[m]) : [],
        q =
          (ya.length
            ? `<em>${j.hum ? 'Este turno' : 'En su turno'}</em>` + ya.map((m) => `<button data-m="${m}">${ic('ojo')}${MALES[m].s}</button>`).join('')
            : '') +
          (j.mald.length ? '<em>Próximo turno</em>' : '') +
          j.mald.map((m) => `<button data-m="${m}">${ic('ojo')}${MALES[m].s}</button>`).join('') +
          (j.poder || j.doble
            ? `<button data-m="poder" class="pod">${ic('libro')}${j.poder ? '+' + j.poder : ''}${j.doble ? ' ×2' : ''}</button>`
            : '') +
          (j.esq ? `<button data-m="esq" class="esq_">${ic('esquiva')}Esquiva${j.esq > 1 ? ' ×2' : ''}</button>` : '') +
          (j.manto ? `<button data-m="manto" class="esq_">${ic('manto')}Mascotas a salvo</button>` : '');
      if (M.dataset.k !== q) {
        M.dataset.k = q;
        M.innerHTML = q;
      }
    }
    {
      const V = w.querySelector('.var_'),
        n = VARITAS[j.mago.varita || 0].c;
      V.classList.toggle('casi', (j.cv || 0) === n - 1);
      V.querySelectorAll('i').forEach((e, k) => e.classList.toggle('x', k < (j.cv || 0)));
    }
    const F = w.querySelector('.defi');
    F.classList.toggle('lleno', !j.usado && j.carga >= CARGA);
    F.querySelector('i').style.width = (j.usado ? 0 : (j.carga / CARGA) * 100) + '%';
    F.querySelector('span').textContent = j.usado ? 'Definitivo usado' : j.carga >= CARGA ? 'Definitivo listo' : 'Definitivo';
    {
      const e = w.querySelector(':scope>.esc'),
        L = G.turno === i && !j.don && !G.fin;
      e && e.classList.toggle('donya', L);
    }
    $('#a' + i).classList.toggle('manto_', !!j.manto);
    const key = j.aliados.map((c) => c.u + '.' + c.pv + (c.vn ? 'v' : '')).join(),
      A = $('#a' + i);
    if (A.dataset.k !== key) {
      A.dataset.k = key;
      A.innerHTML = j.aliados
        .map(
          (c) =>
            `<button class="med ${D[c.id].guardia ? 'gua_m' : ''} ${c.vn ? 'ven_m' : ''}" data-u="${c.u}" style="--c:${colorDe(c.id)}" aria-label="${D[c.id].n}"><div class="ar">${retrato(c.id)}</div><em>${c.pv}</em>${D[c.id].guardia ? `<s title="Guardia: recibe los golpes por las demás">${ic('guardia')}</s>` : ''}${c.vn ? `<s class="vn_" title="Envenenada: pierde 1 de vida cada turno">${ic('veneno')}</s>` : ''}<div class="tip">${estatica(c.id)}</div></button>`,
        )
        .join('');
      A.querySelectorAll('.med').forEach(
        (b) =>
          (b.onclick = () => {
            if (MOV.on && !G?.elige) {
              const c = j.aliados.find((c) => c.u == b.dataset.u);
              if (c) MOV.lupa(c.id, null, `Le quedan ${c.pv} de vida${c.vn ? '. Está envenenada: pierde 1 cada turno' : ''}`);
              return;
            }
            if (G?.elige && i !== G.turno) G.elige(j.aliados.find((c) => c.u == b.dataset.u));
          }),
      );
    }
  });
  $('#mon b').textContent = yo.luz;
  $('#mazo b').textContent = G.amigo ? `Mazo de ${yo.nom}` : 'Tu mazo';
  $('#mazo small').innerHTML = `${yo.mazo.length} por salir<br>${yo.desc.length} ya usadas`;
  $('#f1').classList.toggle('on', de.hum && !G.tienda);
  $('#f2').classList.toggle('on', de.hum && !!G.tienda);
  $('#f1').textContent = de.hum ? '1 · Usa tus cartas' : 'Turno del rival';
  $('#f2').classList.toggle('hid', !de.hum);
  $('#allb').classList.toggle('hid', !act || G.tienda);
  $('#allb').textContent = G.guarda ? 'No guardar ninguna' : 'Ya no uso más';
  $('#stage').classList.toggle('guardando', !!G.guarda && act);
  G.j.forEach((j, i) => {
    const e = $('#g' + i),
      c = j.guarda,
      ver = c && (j.hum || G.amigo),
      k = c ? c.u + '.' + ver : '';
    if (e.dataset.k !== k) {
      e.dataset.k = k;
      e.innerHTML = c ? (ver ? estatica(c.id) : `<div class="card dn"><div class="in">${dorso}</div></div>`) + '<small>Guardada</small>' : '';
    }
  });
  $('#endb').classList.toggle('hid', !act || !G.tienda);
  $('#camb').classList.toggle('hid', !act || !G.tienda || !yo.cambio);
  const df = act && !yo.usado && yo.carga >= CARGA,
    Z = $('#defi');
  {
    const q = defDe(yo),
      ll = yo.carga >= CARGA,
      es = yo.usado ? 'usada' : ll ? (df ? 'lista' : 'espera') : '',
      /* si ya le has pegado, el máximo por turno también le afecta */ R_ = rival(yo),
      menos = q.fx.imp && !q.rompe && TOPE - R_.perd + R_.esc < q.fx.imp ? TOPE - R_.perd + R_.esc + 1 : 0,
      k = [q.n, es, yo.carga, menos].join();
    Z.disabled = !df;
    if (Z.dataset.k !== k) {
      Z.dataset.k = k;
      Z.className = 'ft ' + es;
      Z.innerHTML = `<b>${q.n}</b><small>${yo.usado ? 'Ya lo has usado' : df && menos ? `Ahora quitaría <b class="baja_">${menos - 1}</b>` : df ? q.txt : ll ? 'Listo para tu turno' : `Definitivo · ${Math.min(yo.carga, CARGA)} de ${CARGA}`}</small><i style="width:${yo.usado ? 0 : Math.min(1, yo.carga / CARGA) * 100}%"></i>`;
      Z.style.backgroundImage = `linear-gradient(180deg,#0a071800 20%,#0a0718f0 78%),url(${FOTO[q.h] || ''})`;
    }
  }
  pintaPoti(act, yo, tienda);
  const R = rival(de),
    dn = $('#diana');
  dn.classList.toggle('hid', !G.elige || !!G.solo);
  $('#stage').classList.toggle('solo_', !!G.solo && !!G.elige);
  if (G.elige) {
    const b = CUERPO(R.i); /* el sitio se pone en cada fotograma, donde de verdad está el mago: ver sigueDiana */
  }
  $('#hint').innerHTML = G.elige
    ? `<span>${G.solo ? '¿A qué mascota atacas? Tócala' : '¿A quién atacas? Toca al mago o a una mascota'}</span>`
    : act && G.guarda
      ? '<span class="gu">Guárdate una carta para el próximo turno. Un escudo te puede salvar antes</span>'
      : act && !G.tienda && yo.mano.length && yo.usos > 0
        ? `${R.perd >= TOPE ? `<span class="tope_">Ya le has quitado ${TOPE}, el máximo por turno. Guarda tus golpes</span>` : ''}<span class="us">${'<i></i>'.repeat(Math.max(0, yo.usos))}${yo.usos === 1 ? 'Puedes usar 1 carta más' : `Puedes usar ${yo.usos} cartas`}</span>${((v) => ((yo.cv || 0) === v.c - 1 ? `<span class="va_">${ic('varita')} Tu próximo hechizo activa la varita</span>` : ''))(VARITAS[yo.mago.varita || 0])}`
        : '';
}
/* la señal para atacar va pegada al mago aunque aún esté andando. Si está al fondo, lo que tiene delante se aparta: se vuelve casi transparente y deja pasar el toque */
const ATRAS_ = 0.5;
function sigueDiana() {
  const A = $('#stage'),
    ap = !!G?.elige && !SIM;
  if (!ap) {
    if (A.dataset.at) {
      delete A.dataset.at;
      A.classList.remove('atras_');
    }
    return;
  }
  const r = rival(G.j[G.turno]),
    o = S3.magos[r.i].o,
    dn = $('#diana');
  if (!o) return;
  const x = Math.max(110, Math.min(1490, o.x)),
    y = o.y - 205;
  dn.style.left = x.toFixed(0) + 'px';
  dn.style.top = y.toFixed(0) + 'px';
  const at = r.pos >= VIDA * ATRAS_ ? '1' : '0';
  if (A.dataset.at !== at) {
    A.dataset.at = at;
    A.classList.toggle('atras_', at === '1');
  }
}
const hacia = (c, x, y) => {
  const e = els.get(c.u);
  if (e) e.dataset.a = x + ',' + y;
};

/* ═════════════ REGLAS ═════════════ cada carta hace lo suyo al momento; al acabar, tienda */
const nueva = (id) => ({ id, u: ++uid, pv: D[id].pv || 0, dur: D[id].dura || 0 }),
  rival = (j) => G.j[1 - j.i],
  META = () => G.meta,
  VACIO = () => ({
    don: 0,
    perd: 0,
    poder: 0,
    doble: 0,
    niebla: 0,
    helada: 0,
    eco: 0,
    ojo: 0,
    sinesc: 0,
    retorno: 0,
    manto: 0,
    usos: USOS,
    fila: [],
  });
const compras = (j) => [...G.claustro.filter(Boolean), ...(G.archivo.length ? [G.archivo.at(-1)] : [])].filter((c) => D[c.id].coste <= j.luz);
/* saca del mazo la primera carta que cumpla; si no queda ninguna, baraja las usadas que cumplan */
function toma(j, f) {
  let k = j.mazo.findLastIndex(f);
  if (k < 0) {
    const q = j.desc.filter(f);
    if (!q.length) return null;
    j.desc = j.desc.filter((c) => !f(c));
    j.mazo.unshift(...mezcla(q));
    k = j.mazo.findLastIndex(f);
  }
  return j.mazo.splice(k, 1)[0];
}
async function roba(j, n) {
  for (let k = 0; k < n && j.mano.length < 8; k++) {
    const c = toma(j, () => true);
    if (!c) return;
    j.mano.push(c);
    /* robar da más donde elegir, pero no más jugadas */ S.carta();
    pinta();
    await Pau(170);
  }
}
/* mano equilibrada: lo comprado y los maleficios primero, luego 2 ataques y el resto de otras cosas */
async function reparte(j) {
  if (G.lec) return reparteLec_(j);
  if (j.titere) j.usos = 2;
  const n = MANO,
    hec = (x) => !!(D[x.id].k === 'hec' && (D[x.id].fx.imp || D[x.id].fx.elige)),
    L = [];
  if (j.guarda) {
    L.push(j.guarda);
    j.guarda = null;
  }
  for (const c of j.prox) {
    const k = j.mazo.indexOf(c);
    if (k >= 0 && L.length < n) L.push(j.mazo.splice(k, 1)[0]);
  }
  j.prox = [];
  while (L.length < n && L.filter(hec).length < ATQS) {
    const c = toma(j, hec);
    if (!c) break;
    L.push(c);
  }
  while (L.length < n) {
    const c = toma(j, (x) => !hec(x)) || toma(j, () => true);
    if (!c) break;
    L.push(c);
  }
  const o = { tra: 0, ali: 1, sab: 2, poc: 3, esc: 4, mal: 4, hec: 5 };
  L.sort((a, b) => o[D[a.id].k] - o[D[b.id].k]);
  for (const c of L) {
    j.mano.push(c);
    if (j.hum) S.carta();
    pinta();
    await Pau(j.hum ? 80 : 20);
  }
}
const mini_ = (t) => t[0].toLowerCase() + t.slice(1);
const /* sin distancia: al lado del mago, por fuera, donde no tapa ni pisa nada */ enc = (j, d) =>
    d === undefined ? [CUERPO(j.i).x + (j.i ? 165 : -165), CUERPO(j.i).y - 90] : [CUERPO(j.i).x, CUERPO(j.i).y - d];
/* daño: primero el escudo, y nadie pierde más de TOPE pasos en un turno */
/* poder de la varita: vara(j,'efecto') dice si salta esta vez */
const vara = (j, e) => {
    const v = VARITAS[j.mago?.varita];
    return v && v.e === e && j.salta ? v : null;
  },
  /* la varita acaba de soltar su poder: su línea, bajo el nombre, crece, brilla y dice lo que ha hecho */ placaV_ = (j, v, t) => {
    if (SIM) return;
    const e = $('#w' + j.i + ' .var_'),
      sp = e?.querySelector('span');
    if (!e) return;
    clearTimeout(e.t_);
    e.classList.remove('salta_');
    e.offsetWidth;
    sp.innerHTML = `<small>Efecto de ${j.hum ? 'tu' : 'su'} varita</small><b>${ic(v.i)}${t}</b>`;
    e.classList.add('salta_');
    e.t_ = setTimeout(() => {
      e.classList.remove('salta_');
      sp.textContent = efV_(v);
    }, 3000);
  },
  efV_ = (v) => `${CADA(v)} ${v.t}`,
  avisa = (j, v, t) => {
    placaV_(j, v, t);
    if (!SIM) {
      S.combo();
    }
    if (!SIM && S3.magos[j.i]) S3.magos[j.i].brillo = 5;
  },
  carga = (j, k) => {
    j.carga = Math.min(CARGA, j.carga + k);
  };
/* el don de tu orden: una vez por turno tuyo. Oscuridad: el primer hechizo quita más. Luz: la primera carta que te cura o te protege da más */
const toDon = (j, k) => j.casa === k && !j.don && G.turno === j.i && !G.ronda_fin;
function don(j, k) {
  if (!toDon(j, k)) return 0;
  j.don = 1;
  const n = DON[k].n;
  if (!SIM && j.hum && !j.i) MISION.suma('don');
  if (!SIM) {
    const e = $('#w' + j.i + '>.esc');
    if (e && !quieto)
      e.animate(
        [
          { scale: 1, filter: 'brightness(1)' },
          { scale: 1.42, filter: `brightness(1.7) drop-shadow(0 0 16px ${claro(k)})`, offset: 0.3 },
          { scale: 1, filter: 'brightness(1)' },
        ],
        { duration: 950, easing: 'ease-out' },
      );
    tono(k === 'clar' ? 880 : 220, 0.5, 0.07);
    if (j.hum && !G.dicho) {
      G.dicho = 1;
      di(`Don de la ${CASAS[k].n}: ${DON[k].y}`, claro(k), k);
    }
  }
  return n;
}
async function dana(j, n, rompe, atra, hechizo) {
  const r = rival(j);
  if (G.ronda_fin || n <= 0) return;
  const tope = rompe ? VIDA : TOPE,
    t = rompe || atra ? 0 : Math.min(r.esc, n);
  if (rompe) r.esc = 0;
  if (t) {
    r.esc -= t;
    S.bloqueo();
    flota(...enc(r), `${ic('escudo')} −${t}`, '#bfe6ff');
    n -= t;
  }
  const k = Math.min(n, tope - r.perd);
  if (n > 0 && k <= 0) {
    di(`En un turno no se puede quitar más de ${TOPE}`);
    await W(500);
    return;
  }
  if (k > 0) {
    r.perd += k;
    carga(j, k);
    carga(r, k);
    S.imp(k);
    if (hechizo && !SIM && r.pos + k < VIDA) VOCES.golpe(r.i, k);
    flota(...enc(r), '−' + k, '#ff9a8c');
    if (!SIM && k > 2) tiembla();
    await cae(r, k);
  }
  if (!G.ronda_fin) await W(420);
}
/* ── mascotas ── la que tiene Guardia recibe los golpes que van a las demás */
const guardian = (r) => r.aliados.find((a) => D[a.id].guardia),
  deja_ = (j, a) => {
    const k = j.aliados.indexOf(a);
    if (k >= 0) j.aliados.splice(k, 1);
    a.pv = D[a.id].pv;
    a.dur = D[a.id].dura || 0;
    a.vn = 0;
    j.desc.push(a);
  },
  medalla = (a) => (SIM ? null : $(`.med[data-u="${a.u}"]`)),
  /* ¿sirve de algo jugar esta carta ahora? */ sirve = (c, j) => {
    const f = D[c.id].fx,
      r = rival(j);
    return f.sacri
      ? j.aliados.length > 0
      : f.bestia || f.veneno
        ? r.aliados.length > 0 && !r.manto && !(f.veneno && !f.imp && ((g) => (g ? g.vn : r.aliados.every((a) => a.vn)))(guardian(r)))
        : f.manto
          ? j.aliados.length > 0
          : true;
  },
  noSirve = (c, j) => {
    const f = D[c.id].fx,
      r = rival(j);
    return f.sacri || f.manto
      ? 'No tienes ninguna mascota'
      : r.manto && r.aliados.length
        ? 'Sus mascotas están protegidas este turno'
        : r.aliados.length
          ? 'Sus mascotas ya están envenenadas'
          : 'El rival no tiene mascotas';
  };
async function hiere(r, a, n, col = '#ff8a7a') {
  a.pv -= n;
  S.imp(n);
  if (!SIM) {
    const e = medalla(a),
      q = blancoDe(a, r.i);
    if (q) {
      fx.burst(q.x, q.y, ['#fff', col, colorDe(a.id)], 60, 420);
      fx.anillo(q.x, q.y, '#fff', 130);
      flota(q.x, q.y + 100, '−' + n, col === '#ff8a7a' ? '#ff9a8c' : '#a8ff9a');
      e.animate(
        [
          { transform: 'none' },
          { transform: 'translate(-14px,5px) rotate(-14deg) scale(1.2)' },
          { transform: 'translate(11px,-3px) rotate(9deg)' },
          { transform: 'none' },
        ],
        { duration: 460 },
      );
    }
  }
  await W(520);
  if (a.pv <= 0) {
    medalla(a)?.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: 'translateY(150px) rotate(70deg) scale(.4)', opacity: 0 },
      ],
      { duration: 520, easing: 'ease-in', fill: 'forwards' },
    );
    di(r.hum ? `Tu ${D[a.id].n} ha caído` : `Su ${D[a.id].n} ha caído`, '#d9c9ff', 'pata');
    await W(480);
    deja_(r, a);
  }
  pinta();
  await W(200);
}
/* a todas a la vez: la de Guardia se lleva también lo de las demás mientras aguante */
async function onda_(j, n) {
  const r = rival(j);
  if (!r.aliados.length) return;
  if (r.manto) {
    di(r.hum ? 'Tus mascotas están protegidas' : 'Sus mascotas están protegidas', '#dfeaf2', 'manto');
    await W(500);
    return;
  }
  const D_ = new Map(),
    pv = new Map(r.aliados.map((a) => [a, a.pv]));
  for (const a of r.aliados) {
    const g = r.aliados.find((x) => D[x.id].guardia && pv.get(x) > 0) || a;
    pv.set(g, pv.get(g) - n);
    D_.set(g, (D_.get(g) || 0) + n);
  }
  if (guardian(r) && r.aliados.length > 1) di(`${D[guardian(r).id].n} protege a las demás`, '#ffd98a', 'guardia');
  await Promise.all([...D_].map(([a, k]) => hiere(r, a, k, '#ffb35c')));
}
async function envenena(j, L) {
  const r = rival(j);
  for (const a of L) {
    a.vn = 1;
    const q = SIM ? null : blancoDe(a, r.i);
    if (q) {
      fx.burst(q.x, q.y, ['#6df06a', '#d8ff9a', '#1f8a2a'], 50, 320);
      fx.anillo(q.x, q.y, '#6df06a', 120);
    }
  }
  S.sombra();
  pinta();
  di(
    L.length > 1
      ? `${r.hum ? 'Tus' : 'Sus'} mascotas están envenenadas: pierden 1 cada turno`
      : `${r.hum ? 'Tu' : 'Su'} ${D[L[0].id].n} se envenena: pierde 1 cada turno`,
    '#a8ff9a',
    'veneno',
  );
  await W(600);
}
/* un hechizo que se vuelve contra quien lo lanza */
async function vuelve_(j, n, h, nom) {
  const r = rival(j);
  /* vuelve con la mitad de fuerza */ n = Math.ceil(n / 2);
  if (!SIM) {
    voz(j.i, nom);
    S3.mags[j.i].falla = 'para';
    const m = S3.magos[r.i],
      id = juego;
    setTimeout(
      () => {
        if (id !== juego) return;
        m.esc = 1;
        m.para = true;
        m.vel = 1.1;
        m.vel2 = 0;
        m.haz('escudo');
        S.escudo();
        setTimeout(() => (m.esc = 0), 700);
      },
      Math.max(0, ((sale(j.i, h) + IMPACTO[h]) / RIT(j.i)) * 1000 - 380),
    );
  }
  await hechiza(j.i, h);
  if (!SIM) {
    S3.mags[j.i].falla = null;
    S3.magos[r.i].esc = 0;
  }
  di(j.hum ? `¡${nom} se vuelve contra ti!` : `¡${nom} se vuelve contra el rival!`, '#ff9fe0', 'ojo');
  S.combo();
  if (!SIM) S3.mags[r.i].falla = j.esc >= n ? 'para' : null;
  await hechiza(r.i, h, 1.5);
  if (!SIM) S3.mags[r.i].falla = null;
  await dana(r, n, false, false, true);
  return 'falla';
}
/* la carta guardada: si es un escudo (o Retorno), se puede usar en el turno del otro cuando te atacan. El Escudo de Mascotas salva a la que te van a pegar */
async function defiende(r, n, nom, o, a) {
  const c = r.guarda,
    d = D[c.id],
    ret = d.fx.mald === 'retorno',
    man = !!d.fx.manto;
  if (
    n <= 0 ||
    !(ret || (man ? !!a || (!!o.onda && r.aliados.length) : d.k === 'esc' && !a)) ||
    (r.esq && !a && !man) ||
    (r.sinesc && d.fx.escudo && !d.fx.esquiva) ||
    !(await cerebro(r).defiende(r, c, n, nom, o, a))
  )
    return;
  r.guarda = null;
  G.focoDe = r.i;
  G.foco = c;
  S.rara('r');
  pinta();
  di(
    ret
      ? r.hum
        ? 'Le devuelves el hechizo'
        : 'El rival te devuelve el hechizo'
      : r.hum
        ? 'Te defiendes con tu carta guardada'
        : 'El rival se defiende con su carta guardada',
    ret ? '#ff9fe0' : '#bfe6ff',
    ret ? 'ojo' : 'escudo',
  );
  await W(850);
  G.foco = null;
  pinta();
  if (ret) {
    r.desc.push(c);
    return 'vuelve';
  }
  const f = { ...d.fx };
  if (hayCombo(r, c.id)) for (const k in d.extra) f[k] = (f[k] || 0) + d.extra[k];
  await efectos(r, f, c);
  r.desc.push(c);
  pinta();
}
/* cuánto va a quitar un hechizo ahora mismo y por qué: la misma cuenta que hace el ataque, para enseñarla en la carta */
function cuenta_hz(j, n0) {
  let n = n0;
  const L = [];
  if (j.poder) {
    n += j.poder;
    L.push(['Libro', '+' + j.poder]);
  }
  if (j.doble) {
    n *= 2;
    L.push(['Doble', '×2']);
  }
  if (j.niebla) {
    const k = Math.min(2, n);
    n -= k;
    L.push(['Niebla', '−' + k]);
  }
  if (toDon(j, 'oscu')) {
    n += DON.oscu.n;
    L.push(['Tu orden', '+' + DON.oscu.n]);
  }
  const v = VARITAS[j.mago?.varita || 0];
  if ((j.cv || 0) + 1 >= v.c) {
    if (v.e === 'doble') {
      n *= 2;
      L.push(['Varita', '×2']);
    } else if (v.e === 'fuerza' || v.e === 'atra') {
      n += v.v;
      L.push(['Varita', '+' + v.v]);
    }
  }
  return { n, L };
}
/* lo que haría esta carta si la usas ahora: {o: números que cambian, L: por qué} */
function ahora_(j, id) {
  const d = D[id],
    r = rival(j),
    ali = d.k === 'ali',
    f = Object.assign({}, d.fx, ...(d.fx.elige || [])),
    o = {},
    L = [],
    queda = Math.max(0, TOPE - r.perd);
  if (G.ronda_fin) return { o, L };
  const tope = (n, pasa) => {
    if (r.esq && !ali) {
      L.push(['Lo esquiva', '']);
      return 0;
    }
    const m = queda + (pasa ? 0 : r.esc);
    if (n <= m) return n;
    L.push([queda ? `Máximo ${TOPE} por turno` : `Ya le has quitado ${TOPE} este turno`, '']);
    return m;
  };
  if (f.imp || f.bestia) {
    const k = f.imp ? 'imp' : 'bestia';
    let n = f[k],
      pasa = false;
    if (!ali) {
      const q = cuenta_hz(j, n),
        v = VARITAS[j.mago?.varita || 0];
      n = q.n;
      L.push(...q.L);
      if ((j.cv || 0) + 1 >= v.c) {
        if (v.e === 'doble') {
          n *= 2;
          L.push(['Varita', '×2']);
        } else if (v.e === 'fuerza' || v.e === 'atra') {
          n += v.v;
          pasa = v.e === 'atra';
          L.push(['Varita', '+' + v.v]);
        }
      }
    }
    const t = n;
    if (k === 'imp') {
      n = tope(n, pasa);
      if (n < t && !ali && r.aliados.length && !r.manto) L.push(['A una mascota:', t]);
    }
    o[k] = n;
  }
  if (f.drena) o.drena = tope(f.drena);
  const cu = f.vida && j.pos && !j.helada,
    n = !ali && (cu || (f.escudo && !j.sinesc)) && toDon(j, 'clar') ? DON.clar.n : 0,
    ck = n ? (cu && (!f.escudo || j.sinesc || j.pos >= f.vida + n) ? 'vida' : 'escudo') : '';
  if (n) L.push(['Tu orden', '+' + n]);
  if (f.vida) {
    o.vida = j.helada ? 0 : f.vida + (ck === 'vida' ? n : 0);
    if (j.helada) L.push(['Maldición: no te curas', '']);
  }
  if (f.escudo) {
    const v = f.escudo + (ck === 'escudo' ? n : 0),
      m = ESMAX - j.esc;
    o.escudo = j.sinesc ? 0 : Math.min(v, m);
    if (j.sinesc) L.push(['Maldición: sin escudo', '']);
    else if (v > m) L.push([`Máximo ${ESMAX} de escudo`, '']);
  }
  return { o, L };
}
/* los pone en la carta. Sin mago (j), la deja como estaba */
function marcaN_(el, j, id) {
  const A = j ? ahora_(j, id) : null;
  let cam = false;
  el.querySelectorAll('.ef').forEach((e) => {
    const k = [...e.classList].find((c) => /^k-(imp|bestia|drena|vida|escudo)$/.test(c))?.slice(2);
    if (!k) return;
    const b = e.querySelector('b'),
      t = b.firstChild,
      sp = e.querySelector('span');
    if (t?.nodeType !== 3) return;
    const de = +(b.dataset.o ??= t.textContent),
      v = A?.o[k] ?? de;
    if (t.textContent !== String(v)) {
      t.textContent = v;
      if (sp) sp.textContent = DICE[k](v);
    }
    b.classList.toggle('sube_', v > de);
    b.classList.toggle('baja_', v < de);
    cam ||= v !== de;
  });
  return A && (cam || A.L.length) ? A.L.map((x) => x.filter((y) => y !== '').join(' ')).join(' · ') : '';
}
async function ataca(j, n, h, nom, o = {}) {
  const r = rival(j),
    base = n,
    por = [];
  if (G.ronda_fin) return;
  if (!o.defi && !SIM) por.push(...cuenta_hz(j, n).L);
  /* la varita cuenta tus hechizos */ j.salta = false;
  if (!o.defi) {
    const v = VARITAS[j.mago?.varita || 0];
    j.cv = (j.cv || 0) + 1;
    if (j.cv >= v.c) {
      j.cv = 0;
      j.salta = true;
    }
    pinta();
  }
  if ((j.poder || j.doble) && !o.defi) {
    const m = (n + j.poder) * (j.doble ? 2 : 1);
    n = m;
    j.poder = j.doble = 0;
    pinta();
  }
  if (j.niebla) {
    j.niebla = 0;
    n = Math.max(0, n - 2);
    di(j.hum ? 'Maldición: tu hechizo pega 2 menos' : 'Maldición: su hechizo pega 2 menos', '#ff9fe0', 'ojo');
  }
  if (!o.defi) n += don(j, 'oscu');
  let vu = !!j.retorno && !o.defi;
  if (vu) j.retorno = 0;
  if (o.solo && !vu && (r.manto || !r.aliados.length)) return;
  let a =
    vu || o.defi || o.onda || r.manto || !r.aliados.length
      ? null
      : o.solo && r.aliados.length === 1
        ? r.aliados[0]
        : await cerebro(j).blanco(j, n, o.solo);
  if (o.solo && !a && !vu) a = r.aliados[0];
  if (a) {
    const g = guardian(r);
    if (g && g !== a) {
      di(`${D[g.id].n} se pone delante de ${D[a.id].n}`, '#ffd98a', 'guardia');
      medalla(g)?.animate([{ scale: 1 }, { scale: 1.5 }, { scale: 1 }], { duration: 600, easing: 'ease-out' });
      a = g;
      await W(500);
    }
  }
  /* los élite y el definitivo se dibujan, pero solo contra el rival: contra un aliado salen sin más */ if (o.fig && !a && !vu) {
    const q = await traza_(j, o.fig, nom, o.defi ? j.casa : null);
    /* perfecto: la mitad de las veces quita 1 más. Mal o sin dibujar: puede fallar */ if (q === 'perf' && azar() < TRAZO_P.mas) {
      n++;
      por.push(['Trazo perfecto', '+1']);
      if (j.hum) flota(...enc(j), 'Trazo perfecto: +1', '#fff3b0');
    } else if (q === 'flojo' && !G.lec && azar() < TRAZO_P.falla) {
      S.mal();
      if (!SIM) {
        const m = S3.magos[j.i];
        j.dibujado = false;
        m.vel = 1;
        m.haz('guardia');
        fx.burst(...Object.values(S3.punta(j.i)).slice(0, 2), ['#8f86b8', '#5b5480'], 46, 260, 160);
      }
      flota(...enc(j), '¡Falla!', '#ffb3c6');
      pinta();
      /* por qué: bien grande, que dé tiempo a leerlo */ await cartel(
        j.hum ? `¡${nom} falla!` : `¡Al rival le falla ${nom}!`,
        j.hum
          ? 'No has dibujado bien la figura. Cuando sale mal, 4 de cada 10 veces el hechizo falla'
          : 'Ha dibujado mal la figura. Cuando sale mal, 4 de cada 10 veces el hechizo falla',
        j.hum ? '#ffb3c6' : '#bfffd8',
        2900,
      );
      return 'falla';
    }
  }
  if (!o.defi) {
    let v;
    if ((v = vara(j, 'doble'))) {
      avisa(j, v, 'este hechizo pega el doble');
      n *= 2;
    }
    if ((v = vara(j, 'fuerza'))) {
      n += v.v;
      avisa(j, v, '+1 de daño');
    }
    if (!a && !o.atra && (v = vara(j, 'atra'))) {
      o.atra = true;
      n += v.v;
      avisa(j, v, '+1 y atraviesa el escudo');
    }
  }
  if (!vu && !o.defi && r.guarda && (await defiende(r, n, nom, o, a)) === 'vuelve') vu = true;
  if (vu) {
    const q = await vuelve_(j, n, h, nom);
    if (!G.ronda_fin) await varaTras(j);
    return q;
  }
  if (a && r.manto) {
    di(r.hum ? 'Tus mascotas están protegidas' : 'Sus mascotas están protegidas', '#dfeaf2', 'manto');
    if (!SIM) {
      S3.mags[j.i].blanco = blancoDe(a, r.i);
      voz(j.i, nom);
    }
    await hechiza(j.i, h);
    if (!SIM) {
      S3.mags[j.i].blanco = null;
      const q = blancoDe(a, r.i);
      if (q) fx.anillo(q.x, q.y, '#dfeaf2', 150);
      S.bloqueo();
    }
    await W(500);
    await varaTras(j);
    return;
  }
  /* si no va a quitar lo que pone en la carta, se dice por qué */ if (!SIM) {
    const P = [...por];
    let q = n;
    if (!a && !o.rompe && !o.atra && !r.esq && r.esc) {
      const k = Math.min(r.esc, n);
      q -= k;
      P.push([r.hum ? 'Tu escudo' : 'Su escudo', '−' + k]);
    }
    if (!a && !r.esq && !o.rompe && q > TOPE - r.perd) {
      P.push([`Máximo ${TOPE} por turno`, '−' + (q - (TOPE - r.perd))]);
      q = TOPE - r.perd;
    }
    if (P.length && q !== base)
      di(
        `${nom} quita ${q}: ${base} ${P.map(([t, v]) => `<small class="por_">${t} ${v}</small>`).join('')}`,
        q < base ? '#ffc2b3' : '#bfe6ff',
        'imp',
      );
  }
  /* esquivar: el mago se deshace en tinta justo antes del golpe y vuelve a juntarse */
  const cg0 = SIM ? 0 : sale(j.i, h),
    falla = a || o.defi ? null : r.esq ? 'huye' : r.esc >= n && !o.rompe && !o.atra ? 'para' : null;
  if (!SIM) S3.mags[j.i].falla = falla;
  if (!a && !o.defi && r.esq) {
    r.esq--;
    if (!SIM) {
      S3.magos[j.i].grita = n > 1;
      voz(j.i, nom);
      const m = S3.magos[r.i],
        idj = juego;
      m.ocupado = true;
      setTimeout(
        () => {
          if (idj !== juego) return;
          m.dis = 0.96;
          soplo(1800, 300, 0.45, { v: 0.3, q: 0.8 });
        },
        Math.max(0, ((cg0 + IMPACTO[h]) / RIT(j.i)) * 1000 - 170),
      );
      await hechiza(j.i, h);
      m.ocupado = false;
      m.fl = 0;
      S3.mags[j.i].falla = null;
    }
    flota(...enc(r), 'Esquivado', '#d9c9ff');
    pinta();
    await W(700);
    await varaTras(j);
    /* esquivado entero: tampoco hace nada más de lo que pone en la carta */ return 'falla';
  }
  const lim = o.rompe ? VIDA : TOPE - r.perd,
    letal = !a && r.pos + Math.min(Math.max(0, n - (o.rompe || o.atra ? 0 : r.esc)), lim) >= VIDA,
    /* cámara lenta solo si este golpe lo tumba seguro */ cine = !SIM && letal;
  if (!SIM) {
    S3.magos[j.i].grita = n > 1;
    S3.magos[r.i].letal = letal;
    if (cine) $('#stage').classList.add('noche');
    if (!o.defi) voz(j.i, nom);
    S3.mags[j.i].blanco = a ? blancoDe(a, r.i) : null;
    if (!a && r.esc && !o.rompe && !o.atra && !cine)
      setTimeout(
        () => {
          if (!G) return;
          const m = S3.magos[r.i];
          m.esc = 1;
          m.para = n <= r.esc;
          m.vel = 1.1;
          m.vel2 = 0;
          m.haz('escudo');
          S.escudo();
          setTimeout(() => (m.esc = 0), h === 'marioneta' && !m.para ? 520 : 900);
        },
        Math.max(0, ((cg0 + IMPACTO[h]) / RIT(j.i)) * 1000 - 380),
      );
  }
  if (cine) await hechizaCine(j, h, j.casa);
  else await hechiza(j.i, h);
  if (!SIM) {
    S3.mags[j.i].blanco = null;
    S3.mags[j.i].falla = null;
  }
  if (cine) setTimeout(() => $('#stage').classList.remove('noche'), 900);
  if (a) {
    await hiere(r, a, n);
    await W(180);
    await varaTras(j);
    return;
  }
  await dana(j, n, o.rompe, o.atra, true);
  if (o.onda && !G.ronda_fin) await onda_(j, o.onda);
  if (!o.defi && !G.ronda_fin) await varaTras(j);
  if (cine && !G.ronda_fin) {
    await W(500);
    await CINE.cierra();
  }
}
/* lo que hace la varita después de pegar */
async function varaTras(j) {
  let v;
  if ((v = vara(j, 'hurta'))) {
    j.luz += v.v;
    S.luz();
    avisa(j, v, `+${v.v} monedas`);
  } else if ((v = vara(j, 'vida'))) {
    const k = j.helada ? 0 : Math.min(j.pos, v.v);
    j.pos -= k;
    if (k) S.vida();
    avisa(j, v, k ? `+${k} de vida` : 'no había nada que curar');
  } else if ((v = vara(j, 'escudo'))) {
    avisa(j, v, `+${v.v} de escudo`);
    await masEsc(j, v.v);
  } else if ((v = vara(j, 'carta'))) {
    avisa(j, v, '+1 carta');
    await roba(j, v.v);
  } else if ((v = vara(j, 'mal'))) {
    avisa(j, v, 'echa una maldición');
    await maldice(j, 1, null, false, 'vara');
  } else if ((v = vara(j, 'esquiva'))) {
    j.esq = Math.min(2, j.esq + 1);
    (j.porq ??= {}).esq = 'vara';
    S.sombra();
    avisa(j, v, j.hum ? 'esquivas el próximo hechizo' : 'esquiva tu próximo hechizo');
  } else return;
  pinta();
  await W(550);
}
async function cura(j, n, h = 'cura') {
  if (j.helada) {
    di(j.hum ? 'Maldición: este turno no te puedes curar' : 'Maldición: el rival no se puede curar', '#ff9fe0', 'ojo');
    await W(450);
    return;
  }
  const m = Math.min(n, j.pos);
  if (!m) {
    if (j.hum) di('Ya tienes toda la vida');
    await W(350);
    return;
  }
  if (h) await hechiza(j.i, h, h === 'cura' ? 1.5 : 1.2);
  S.vida();
  flota(...enc(j), `+${m} ${ic('vida')}`, '#8ff5b5');
  for (let k = 0; k < m; k++) {
    j.pos--;
    pinta();
    await W(120);
  }
  await W(300);
}
/* maldición: se queda pendiente y hace efecto en el próximo turno de quien la recibe */
async function maldice(j, n, cual, anima, por) {
  const r = rival(j);
  for (let k = 0; k < n; k++) {
    const L = Object.keys(MALES).filter((m) => !r.mald.includes(m)),
      m = cual || L[rndD(L.length)];
    if (!m || r.mald.includes(m)) {
      di('Esa maldición ya estaba puesta', '#ff9fe0', 'ojo');
      await W(500);
      continue;
    }
    if (anima) await hechiza(j.i, m === 'titere' ? 'marioneta' : 'vahido', 1.15);
    r.mald.push(m);
    (r.porq ??= {})[m] = por;
    S.sombra();
    di(r.hum ? `En tu próximo turno: ${mini_(MALES[m].y)}` : `En su próximo turno: ${mini_(MALES[m].txt)}`, '#ff9fe0', 'ojo');
    pinta();
    await W(550);
  }
}
async function masEsc(j, n) {
  if (j.sinesc) {
    di(j.hum ? 'Maldición: no te puedes poner escudo' : 'Maldición: el rival no se puede poner escudo', '#ff9fe0', 'ojo');
    await W(450);
    return;
  }
  j.esc = Math.min(ESMAX, j.esc + n);
  S.escudo();
  flota(...enc(j), `+${n} ${ic('escudo')}`, '#bfe6ff');
  pinta();
  await W(300);
}
async function efectos(j, f, c, ali) {
  const d = c && D[c.id];
  if (f.elige) {
    const o = f.elige[await cerebro(j).elige(f.elige, j, c)];
    f = { ...f, ...o };
  }
  if (f.sacri) {
    const a = j.aliados.length < 2 ? j.aliados[0] : await cerebro(j).ofrece(j, c);
    if (a) {
      const n = OFRENDA(a.id);
      if (!SIM) {
        const q = blancoDe(a, j.i);
        if (q) {
          fx.burst(q.x, q.y, ['#ffb35c', '#fff', '#b98cff'], 90, 520);
          estela((u) => ({ x: lerp(q.x, CUERPO(j.i).x, u), y: lerp(q.y, CUERPO(j.i).y, u) - Math.sin(u * 3.14) * 60 }), 620, '#ffb35c', 18);
        }
        medalla(a)?.animate(
          [
            { opacity: 1, scale: 1 },
            { opacity: 0, scale: 1.8 },
          ],
          { duration: 480, fill: 'forwards' },
        );
      }
      S.sombra();
      di(j.hum ? `Sacrificas a tu ${D[a.id].n}` : `El rival sacrifica a su ${D[a.id].n}`, '#ffc98a', 'pata');
      await W(560);
      deja_(j, a);
      pinta();
      if (!SIM) await hechiza(j.i, HZ[c.id], 1.3);
      await masEsc(j, n + don(j, 'clar'));
    }
  }
  if (f.bestia && (await ataca(j, f.bestia, HZ[c.id], d.n, { solo: 1 })) === 'falla') return;
  if (f.veneno) {
    const r = rival(j);
    if (j.retorno) {
      j.retorno = 0;
      di(j.hum ? `¡${d.n} se vuelve contra ti!` : `¡${d.n} se vuelve contra el rival!`, '#ff9fe0', 'ojo');
      await hechiza(j.i, 'vahido', 1.3);
      if (j.aliados.length) await envenena(r, j.aliados.slice());
    } else if (r.aliados.length && !r.manto) {
      const g = guardian(r),
        L = g ? [g] : r.aliados.filter((a) => !a.vn);
      if (!SIM) S3.mags[j.i].blanco = blancoDe(L[0] || r.aliados[0], r.i);
      await hechiza(j.i, HZ[c.id]);
      if (!SIM) S3.mags[j.i].blanco = null;
      if (L.length) await envenena(j, L);
    }
  }
  if (f.imp) {
    if (ali) {
      await dana(j, f.imp);
    } else if ((await ataca(j, f.imp, HZ[c.id], d.n, { ...(dibujada(c.id) ? { fig: FIGURA(c.id) } : {}), onda: f.onda || 0 })) === 'falla') return;
  }
  if (G.ronda_fin) return;
  if (f.onda && ali) await onda_(j, f.onda);
  if (f.drena) {
    const r = rival(j),
      p = r.pos;
    await dana(j, f.drena);
    if (G.ronda_fin) return;
    const k = r.pos - p;
    if (k > 0 && j.pos && !j.helada) await cura(j, k, null);
  }
  if (f.muerde) {
    const r = rival(j),
      g = guardian(r),
      L = (g ? [g] : r.aliados).filter((a) => !a.vn);
    if (L.length && !r.manto) await envenena(j, [L[0]]);
    else await dana(j, f.muerde);
    if (G.ronda_fin) return;
  }
  if (f.mima) {
    const L = j.aliados.filter((a) => a.vn || a.pv < D[a.id].pv);
    for (const a of L) {
      a.vn = 0;
      a.pv = Math.min(D[a.id].pv, a.pv + f.mima);
      const q = SIM ? null : blancoDe(a, j.i);
      if (q) {
        fx.anillo(q.x, q.y, '#6fe39a', 110);
        flota(q.x, q.y + 100, '+' + f.mima, '#8ff5b5');
      }
    }
    if (L.length) {
      S.vida();
      pinta();
      await W(350);
    }
  }
  if (f.robaesc) {
    const r = rival(j),
      k = Math.min(r.esc, f.robaesc);
    if (k) {
      r.esc -= k;
      flota(...enc(r), `−${k} ${ic('escudo')}`, '#bfe6ff');
      await masEsc(j, k);
    }
  }
  if (f.quitaesc) {
    const r = rival(j),
      k = Math.min(r.esc, f.quitaesc);
    await hechiza(j.i, 'vahido', 1.3);
    r.esc -= k;
    if (k) {
      S.bloqueo();
      flota(...enc(r), `${ic('escudo')} −${k}`, '#ff9fe0');
      if (!SIM) fx.burst(...enc(r, 60), ['#7fd4ff', '#fff', '#ff96e2'], 70, 460);
    }
    di(k ? (r.hum ? `Te rompen ${k} de escudo` : `Le rompes ${k} de escudo`) : 'No tenía escudo que romper', '#ff9fe0', 'ojo');
    pinta();
    await W(500);
  }
  if (f.manto) {
    j.manto = 1;
    (j.porq ??= {}).manto = c?.id;
    if (!SIM) await hechiza(j.i, HZ[c.id], 1.3);
    di(j.hum ? 'Tus mascotas están a salvo hasta tu próximo turno' : 'Sus mascotas están a salvo hasta su próximo turno', '#dfeaf2', 'manto');
    pinta();
    await W(350);
  }
  if (f.poder) {
    j.poder += f.poder;
    (j.porq ??= {}).poder = c?.id;
    S.vida();
    flota(...enc(j), `${ic('libro')} +${f.poder}`, '#9fd0ff');
    if (!SIM) {
      S3.magos[j.i].brillo = 4;
      fx.anillo(...enc(j, 60), '#7fc0ff', 150);
    }
    pinta();
    await W(350);
  }
  if (f.doble) {
    j.doble = 1;
    (j.porq ??= {}).poder = c?.id;
    S.perfecto();
    flota(...enc(j), `${ic('libro')} ×2`, '#9fd0ff');
    if (!SIM) {
      S3.magos[j.i].brillo = 6;
      fx.anillo(...enc(j, 60), '#7fc0ff', 200);
    }
    pinta();
    await W(400);
  }
  if (f.esquiva) {
    if (!f.escudo) await hechiza(j.i, HZ[c.id], 1.3);
    j.esq = Math.min(2, j.esq + 1);
    (j.porq ??= {}).esq = c?.id;
    S.sombra();
    di(j.hum ? 'Esquivarás el próximo hechizo' : 'El rival esquivará tu próximo hechizo', '#d9c9ff', 'esquiva');
    pinta();
    await W(350);
  }
  if (!ali) {
    const cu = f.vida && j.pos && !j.helada,
      n = cu || f.escudo ? don(j, 'clar') : 0;
    if (n) {
      const k = cu && (!f.escudo || j.sinesc || j.pos >= f.vida + n) ? 'vida' : 'escudo';
      f[k] += n;
    }
  }
  if (f.vida) await cura(j, f.vida, ali || f.imp || f.escudo ? null : 'cura');
  if (f.escudo && j.sinesc) {
    di(j.hum ? 'Maldición: no te puedes poner escudo' : 'Maldición: el rival no se puede poner escudo', '#ff9fe0', 'ojo');
    await W(450);
  } else if (f.escudo) {
    const antes_ = j.esc;
    j.esc = Math.min(ESMAX, j.esc + f.escudo);
    if (j.hum && j.esc - antes_ < f.escudo) di(`Como mucho puedes tener ${ESMAX} de escudo`, '#bfe6ff', 'escudo');
    f.escudo = j.esc - antes_;
    if (!ali && 'hec esc'.includes(d.k) && !f.imp) {
      await hechiza(j.i, d.k === 'esc' ? HZ[c.id] : HZ.guardia, 1.3);
    } else S.escudo();
    if (f.escudo) flota(...enc(j), `+${f.escudo} ${ic('escudo')}`, '#bfe6ff');
    pinta();
    await W(300);
  }
  if (f.luz) {
    j.luz += f.luz;
    S.luz();
    flota(...enc(j), `+${f.luz} ${ic('luz')}`, '#ffd9f4');
    if (!SIM && j.hum) {
      const b = $('#mon b');
      b.classList.remove('bump');
      b.offsetWidth;
      b.classList.add('bump');
    }
    pinta();
    await W(200);
  }
  if (f.hurta) {
    const r = rival(j),
      k = Math.min(r.luz, f.hurta);
    r.luz -= k;
    j.luz += k;
    S.luz();
    if (k) {
      flota(...enc(j), `+${k} ${ic('luz')}`, '#ffd9f4');
      flota(...enc(r), `−${k} ${ic('luz')}`, '#ffd9f4');
    } else if (j.hum) di('El rival no tiene monedas que robar');
    pinta();
    await W(350);
  }
  if (f.mald) await maldice(j, 1, f.mald, !f.imp, c?.id);
  if (f.mal) await maldice(j, f.mal, null, false, c?.id);
  if (f.roba) await roba(j, f.roba);
  if (f.quita) await quita(j);
}
/* desterrar: una carta tuya sale del duelo para siempre */
async function quita(j) {
  const q = [...j.mano, ...j.desc, ...j.mesa].filter((c) => D[c.id].ini);
  if (!q.length) return;
  const x = await cerebro(j).destierra(q, j);
  if (!x) return;
  for (const z of [j.mano, j.desc, j.mesa]) {
    const k = z.indexOf(x);
    if (k >= 0) z.splice(k, 1);
  }
  S.sombra();
  di(`${D[x.id].n} sale ${j.hum ? 'de tu' : 'del'} mazo`);
  pinta();
  await W(550);
}
async function juega(j, c) {
  if (j.usos <= 0 || !j.mano.includes(c) || !sirve(c, j)) return;
  if (j.hum) SALA.di('j', j.mano.indexOf(c));
  j.usos--;
  const d = D[c.id],
    on = hayCombo(j, c.id),
    f = { ...d.fx };
  j.mano.splice(j.mano.indexOf(c), 1);
  j.fila.push(c);
  (j.uso ??= []).push(c.id);
  if (j.i === 0 && j.hum && !SIM) CUENTA.usa(c.id);
  if (j.hum) hacia(c, ...enc(j, 60));
  S.carta();
  pinta();
  await W(j.hum ? 140 : 900);
  if (on) {
    for (const k in d.extra) f[k] = k === 'mald' ? d.extra[k] : (f[k] || 0) + d.extra[k];
    S.combo();
    await W(260);
  }
  if (d.k === 'ali') {
    j.aliados.push(c);
    pinta();
    await W(200);
    await efectos(j, f, c, true);
    if (j.aliados.length > 3) {
      /* si no cabe, se va el más antiguo, pero nunca la mascota */ const v = j.aliados.splice(
        Math.max(
          0,
          j.aliados.findIndex((a) => a.id !== j.fam),
        ),
        1,
      )[0];
      v.pv = D[v.id].pv;
      v.dur = D[v.id].dura || 0;
      v.vn = 0;
      j.desc.push(v);
    }
    if (d.dura) c.dur = d.dura - 1;
  } else {
    j.mesa.push(c);
    await efectos(j, f, c);
    if (j.ojo && d.k === 'hec' && !G.ronda_fin && j.pos < VIDA - 1) {
      flota(...enc(j), '−1', '#ff9a8c');
      di(j.hum ? 'Maldición: cada hechizo que lanzas te quita 1' : 'Maldición: cada hechizo que lanza le quita 1', '#ff9fe0', 'ojo');
      await cae(j, 1);
    }
  }
  pinta();
  await W(j.hum ? 60 : 220);
}
/* el definitivo del clan, una vez por duelo */
/* de dónde sale cada estado: al tocarlo se enseña la carta (o la varita, o el definitivo) que lo ha puesto */
function previa(i, m, b) {
  const v = $('#previa');
  if (v) {
    v.remove();
    if (v.dataset.k === i + m) return;
  }
  const j = G.j[i],
    mio = m === 'poder' || m === 'esq' || m === 'manto',
    o = mio ? j : rival(j),
    q = j.porq?.[m],
    e = document.createElement('div');
  e.id = 'previa';
  e.dataset.k = i + m;
  const de = o.hum ? 'tu' : 'su',
    V = VARITAS[o.mago?.varita || 0],
    F = q === 'def' ? defDe(o) : null,
    po_ = POCIONES.find((p) => p[0] === q);
  const t = mio ? (o.hum ? 'Te lo ha dado' : 'Se lo ha dado') : o.hum ? 'Se lo has echado con' : 'Te lo ha echado con';
  e.innerHTML =
    `<p>${t} ${D[q] ? 'esta carta' : po_ ? 'una poción' : q === 'def' ? `${de} definitivo` : `${de} varita`}</p>` +
    (D[q]
      ? estatica(q)
      : po_
        ? `<div class="otra v"><img alt="" src="${window.FONDO[po_[0]]}"><b>${po_[1]}</b><small>${po_[5]}</small></div>`
        : q === 'def'
          ? `<div class="otra" style="background-image:linear-gradient(#0a071800 40%,#0a0718f0 85%),url(${FOTO[F.h] || ''})"><b>${F.n}</b></div>`
          : `<div class="otra v"><img alt="" src="${mini('varita_' + ((o.mago?.varita || 0) + 1), o.mago?.tinta || 0)}"><b>${V.n}</b><small>${CADA(V)} ${V.t}</small></div>`);
  const y = (b.getBoundingClientRect().top - $('#stage').getBoundingClientRect().top) / escala;
  e.style.top = Math.max(132, Math.min(300, y - 90)) + 'px';
  e.style[i ? 'right' : 'left'] = '330px';
  $('#stage').append(e);
  S.carta();
}
addEventListener('pointerdown', (e) => {
  if (!e.target.closest?.('.mald button,#previa')) $('#previa')?.remove();
});
const defDe = (j) => {
  const c = CASAS[j.casa];
  return { ...c.def, ...c.defs[j.def?.[j.casa] || 0] };
};
async function definitivo(j) {
  if (j.hum) SALA.di('d');
  let q = defDe(j),
    choca = false;
  const r = rival(j);
  j.usado = true;
  if (!SIM && j.hum && !j.i) MISION.suma('def');
  pinta();
  S.combo();
  if (!j.hum) await cartel(q.n, q.txt, claro(j.casa), 1300);
  /* si el otro también lo tiene cargado puede responder: pulso de varitas, y solo sale el definitivo de quien gana */ if (
    !r.usado &&
    r.carga >= CARGA &&
    (await cerebro(r).responde(r, q, defDe(r)))
  ) {
    choca = true;
    r.usado = true;
    pinta();
    if (!r.hum) await cartel('¡El rival responde!', defDe(r).n, claro(r.casa), 1200);
    const g = await pulso(j, r);
    rival(g).perd = 0;
    j = g;
    q = defDe(j);
  }
  if (!SIM) S3.magos[j.i].agita = 2.4;
  await ataca(j, q.fx.imp, q.h, q.n, { defi: 1, rompe: q.rompe, fig: choca ? null : figura(q.h) });
  if (G.ronda_fin) return;
  const { imp, ...f } = q.fx;
  if (f.vida) await cura(j, f.vida, null);
  if (f.mald) await maldice(j, 1, f.mald, true, 'def');
  if (f.mal) await maldice(j, f.mal, null, false, 'def');
  if (f.roba) await roba(j, f.roba);
  pinta();
}
/* las maldiciones pendientes se enseñan y hacen lo suyo este turno */
async function sufre(j, m) {
  G.focoDe = j.i;
  {
    const q = j.porq?.[m];
    G.foco = D[q] ? (G.focos[q] ??= nueva(q)) : null;
  }
  S.sombra();
  pinta();
  di(`${j.hum ? 'Tu maldición' : 'Su maldición'}: ${mini_(j.hum ? MALES[m].y : MALES[m].txt)}`, '#ff9fe0', 'ojo');
  if (!SIM) {
    const q = S3.magos[j.i];
    q.vel = 1;
    q.vel2 = 0;
    q.haz('tortura');
    q.agita = 2;
  }
  await W(1500);
  G.foco = null;
  if (m === 'tropiezo') {
    if (j.pos < VIDA - 1) {
      const n = Math.min(2, VIDA - 1 - j.pos);
      flota(...enc(j), '−' + n, '#ff9a8c');
      await cae(j, n);
    }
  } else j[m] = 1;
  pinta();
  await W(300);
}
async function cae(r, n) {
  if (!SIM && r.pos + n >= VIDA) {
    if (!CINE.on) {
      CINE.abre(rival(r).casa);
      const b = CUERPO(r.i);
      CINE.cam(b.x, b.y, 1.45, 260);
      await W(140);
      await CINE.impacto(b.x, b.y, false);
    }
    return aturde(r);
  }
  for (let k = 0; k < n && r.pos < VIDA; k++) {
    r.pos++;
    pinta();
    await W(90);
  }
  if (r.pos >= VIDA) await aturde(r);
}
async function aturde(r) {
  r.pos = VIDA;
  G.ronda_fin = true;
  r.aturd++;
  G.ultimo = r.i;
  if (r.aturd >= META()) G.fin = true;
  if (SIM) return;
  const fin = G.fin,
    m = S3.magos[r.i],
    b = CUERPO(r.i);
  S.stun();
  VOCES.cae(r.i);
  nota(420, 1.6, 'sawtooth', 0.06, 0.2, 40);
  TIEMPO = 0.22;
  m.tropieza();
  tiembla();
  pinta();
  /* la cámara lo sigue mientras vuela */ const x = XM(r.i);
  CINE.cam((b.x + x) / 2, b.y + 30, 1.5, 1500, 'cubic-bezier(.2,.6,.4,1)');
  fx.burst(b.x, b.y, [claro(rival(r).casa), '#fff'], 70, 520, 200);
  await W(fin ? 2300 : 1700);
  TIEMPO = 0.6;
  CINE.cam(x, 560, 1.25, 800, 'ease-in');
  await W(600);
  TIEMPO = 1;
  await W(450);
  await CINE.cierra(900);
  if (fin) {
    const g = S3.magos[rival(r).i];
    g.vel = 1;
    g.vel2 = 1;
    S3.mags[g.i].velFx = 1;
    g.haz('alba');
    VOZ.alba();
  }
  await cartel(`¡${limpio(r.nom)} cae!`, META() > 1 ? `${limpio(rival(r).nom)} lleva ${r.aturd} de ${META()}` : '', '#e2f2ff', 2000);
}
async function compra(j, c) {
  G.comprado = true;
  j.luz -= D[c.id].coste;
  const k = G.claustro.indexOf(c);
  if (j.hum) SALA.di('c', k);
  if (k >= 0) {
    G.claustro[k] = null;
    G.claustro[k] = saca(k);
  } else G.archivo.pop();
  S.luz();
  if (!j.hum) di(`El rival compra ${D[c.id].n}`, '#ffd9f4', 'luz');
  hacia(c, j.hum ? MZ.x : 1500, j.hum ? MZ.y : 90);
  j.prox.push(c);
  j.mazo.push(c);
  pinta();
  await W(j.hum ? 600 : 1000);
}
let REDT = false;
const mazoComun = () => {
  const m = [];
  for (const id in D) {
    const d = D[id];
    if (d.coste && !d.arch && !HUE(id) && (REDT || G?.red || tengo(id))) for (let i = 0; i < RAR[d.r].copias; i++) m.push(nueva(id));
  }
  return m;
};
/* la tienda siempre tiene una de sabiduría (hueco 0), una de escudo (hueco 1) y dos de lo demás */
const HUECO = [(k) => k === 'sab', (k) => k === 'esc'],
  toca = (k, i) => (HUECO[i] ? HUECO[i](k) : !HUECO.some((f) => f(k)));
function saca(n) {
  const v = G.claustro.filter(Boolean).map((c) => c.id),
    ok = (c) => toca(D[c.id].k, n) && !v.includes(c.id);
  let i = G.reserva.findLastIndex(ok);
  if (i < 0) {
    G.reserva.unshift(...mezcla(mazoComun()));
    i = G.reserva.findLastIndex(ok);
  }
  return G.reserva.splice(i, 1)[0];
}
/* tormenta: si una ronda pasa de estos turnos */ const TORMENTA = 16,
  VR = () => G.vueltas - (G.v0 || 0),
  EMPIEZA = 0; /* quien va segundo empieza con un poco de escudo */
async function partida() {
  try {
    let t = G.lec ? 0 : G.red ? (G.red.host ? rndD(2) : 1 - rndD(2)) : !SIM && !mem.get('v.jugado') ? 0 : rnd(2);
    G.inicial = t;
    G.turno = t;
    mem.set('v.jugado', '1');
    if (G.red && !SIM) await versus_({ ...fichaDuelo() }, { ...G.red.rival });
    G.j[1 - t].esc = EMPIEZA;
    G.j[1 - t].nt = 1;
    pinta();
    if (!SIM) {
      const v = (q) => q.hum && !G.amigo;
      await cartel(
        v(G.j[t]) ? 'Empiezas tú' : `Empieza ${limpio(G.j[t].nom)}`,
        v(G.j[1 - t]) ? 'Vas segundo: tus hechizos raros te llegan ya' : `${limpio(G.j[1 - t].nom)} va segundo: sus hechizos raros le llegan antes`,
        '#bfe6ff',
        2100,
      );
    }
    while (!G.fin && !(SIM && G.vueltas > 99)) {
      const j = G.j[t],
        r = rival(j);
      G.turno = t;
      G.vueltas++;
      G.tienda = false;
      Object.assign(j, VACIO(), { cambio: 1 });
      G.guarda = G.guardado = G.comprado = false;
      j.uso = [];
      lento = RAPIDO() && !SIM ? 0.62 : 1;
      r.perd = 0;
      cola = [];
      carga(j, 1);
      pinta();
      S.turno();
      await cartel(j.hum && !G.amigo ? 'Tu turno' : j.hum ? `Turno de ${limpio(j.nom)}` : 'Turno del rival', '', claro(j.casa), 1000);
      j.luz++;
      j.nt++;
      {
        const v = j.llegan.filter((x) => x.t <= j.nt);
        j.llegan = j.llegan.filter((x) => x.t > j.nt);
        v.forEach((x, i) => {
          x.c = nueva(x.id);
          j.mazo.push(x.c);
          if (!i || x.r === 'a') /* un aliado nuevo te sale seguro ese mismo turno */ j.prox.push(x.c);
        });
        if (v.length && !SIM && j.hum) {
          const { r, c } = v[0],
            q = r === 'a' ? '#c9b2ff' : KR[r];
          G.focoDe = null;
          G.foco = c;
          pinta();
          S.rara(r === 'l' || r === 'e' ? 'l' : 'r');
          di(r === 'a' ? `Tu aliado ${D[c.id].n} entra en tu mazo` : `Desde ahora te salen tus hechizos ${PLU[r].toLowerCase()}`, q);
          await W(r === 'a' ? 1000 : 1500);
          G.foco = null;
        }
      }
      if (j.hum)
        flota(
          ...enc(j),
          `+1 ${ic('luz')}`,
          '#ffd9f4',
        ); /* si el duelo se alarga, la tormenta rompe las defensas y va quitando vida (nunca la última) */
      if (VR() > TORMENTA && !G.ronda_fin) {
        if (!SIM && !G.tor) {
          G.tor = 1;
          await cartel('¡Tormenta!', 'Desde ahora, cada turno rompe los escudos y quita 1 de vida', '#c9b2ff', 2300);
        }
        if (j.esc || j.esq) {
          j.esc = 0;
          j.esq = 0;
          S.bloqueo();
        }
        if (j.pos < VIDA - 1) {
          j.pos++;
          flota(...enc(j), '−1', '#ff9a8c');
          di('Tormenta: cada turno quita 1 de vida', '#c9b2ff');
        }
        S.sombra();
        pinta();
        await W(500);
      }
      j.titere = 0;
      const ms = j.mald;
      j.mald = [];
      for (const m of ms) await sufre(j, m);
      await reparte(j);
      await W(250);
      /* el veneno hace lo suyo antes de que ayuden */ {
        const L = j.aliados.filter((a) => a.vn);
        if (L.length && !G.ronda_fin) {
          di(j.hum ? 'El veneno daña a tus mascotas' : 'El veneno daña a sus mascotas', '#a8ff9a', 'veneno');
          await Promise.all(L.map((a) => hiere(j, a, 1, '#6df06a')));
        }
      }
      for (const c of [...j.aliados])
        if (!G.ronda_fin && !j.eco) {
          if (!SIM)
            $(`.med[data-u="${c.u}"]`)?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], {
              duration: 420,
              easing: 'ease-in-out',
            });
          await efectos(j, D[c.id].fx, c, true);
          if (D[c.id].dura && --c.dur < 0) {
            if (!j.aliados.includes(c)) continue;
            deja_(j, c);
            di(j.hum ? `Tu ${D[c.id].n} se marcha` : `Su ${D[c.id].n} se marcha`, '#d9c9ff', 'pata');
            pinta();
          }
          await W(150);
        }
      if (!G.ronda_fin) await cerebro(j).turno(j);
      j.desc.push(...j.mesa, ...j.mano);
      j.mesa = [];
      j.mano = [];
      j.fila = [];
      G.tienda = false;
      pinta();
      await Pau(250);
      if (G.fin) break;
      if (G.ronda_fin) {
        /* se baraja siempre en el mismo orden en los dos ordenadores */ for (const q of G.red && !G.red.host ? [G.j[1], G.j[0]] : G.j) {
          q.aliados.forEach((c) => {
            c.pv = D[c.id].pv;
            c.vn = 0;
          });
          q.mazo = mezcla([...q.mazo, ...q.desc, ...q.aliados, ...q.mano, ...(q.guarda ? [q.guarda] : [])]);
          q.guarda = null;
          q.desc = [];
          {
            /* y vuelve con cada ronda */ const k = q.mazo.findIndex((c) => c.id === q.fam);
            q.aliados = k < 0 ? [] : q.mazo.splice(k, 1);
          }
          q.mano = [];
          /* ronda nueva, todo limpio: ni protecciones, ni maldiciones, ni veneno, ni la cuenta de la varita. Solo siguen las cartas, las monedas y la carga del definitivo */ Object.assign(
            q,
            VACIO(),
            { pos: 0, esc: 0, esq: 0, mald: [], porq: {}, titere: 0, salta: false, cv: 0 },
          );
          q.mazo.forEach((c) => {
            c.vn = 0;
            c.pv = D[c.id].pv || 0;
            c.dur = D[c.id].dura || 0;
          });
        }
        G.ronda++;
        G.v0 = G.vueltas;
        G.tor = 0;
        G.ronda_fin = false;
        if (!SIM) {
          S3.mags.forEach((a) => (a.fx = []));
          S3.magos.forEach((m, i) => {
            m.levanta();
            m.letal = false;
            m.esc = 0;
            coloca(i);
            S3.salta(i);
          });
        }
        pinta();
        await cartel(`Ronda ${G.ronda}`, 'Volvéis arriba con todas las cartas que habéis comprado', '#fff', 1900);
        t = G.ultimo;
      } else t = 1 - t;
    }
    if (!SIM) await final();
  } catch (e) {
    if (e !== 'fin') throw e;
  }
}

/* ═════════════ RIVAL ═════════════ */
const precio = (c, j) => {
  const d = D[c.id],
    f = d.fx;
  return (
    d.coste * 1.05 +
    (d.b ? (hayCombo(j, c.id) || (d.k === 'ali' && d.b === j.casa) ? 1.3 : -0.6) : 0) -
    (f.quita ? 1 : 0) +
    (d.k === 'ali' ? 1.2 : 0) +
    (f.imp ? 0.9 : 0) -
    (d.arch && j.nG > 1 ? 4 : 0) +
    (f.vida && !f.imp ? (j.pos > VIDA * 0.45 ? 1 : -0.8) : 0)
  );
};
/* primero lo que da cartas y enciende combos, los ataques al final y el que hace combo con otro ataque el último */
const orden = (c, j) => {
  const d = D[c.id];
  return (d.fx.roba ? 50 : 0) + ({ ali: 45, tra: 40, sab: 30, poc: 20, esc: 18, mal: 15, hec: 10 }[d.k] || 0);
};
const vale = (f, j) =>
  Object.entries(f).reduce(
    (s, [k, v]) =>
      s +
      (k === 'vida' ? (j.helada ? 0 : Math.min(v, j.pos) * (j.pos > VIDA * 0.6 ? 1.6 : 0.9)) : k === 'imp' ? v * 1.5 : k === 'roba' ? v * 1.6 : v),
    0,
  );
/* cuánto le vale una carta ahora mismo al ordenador, y cuánto le vale guardársela */
const valM = (a) => 1.5 + OFRENDA(a.id) * 0.9 + a.pv * 0.3 - (a.vn ? 1.5 : 0),
  puntua = (c, j) => {
    if (!sirve(c, j)) return -99;
    const d = D[c.id],
      f = { ...d.fx, ...(d.fx.elige?.[0] || {}) },
      r = rival(j),
      falta = VIDA - j.pos,
      H = j.mano.filter((x) => x !== c && D[x.id].fx.imp).map((x) => D[x.id].fx.imp),
      mejor = Math.max(0, ...H);
    if (hayCombo(j, c.id)) for (const k in d.extra) f[k] = (f[k] || 0) + (+d.extra[k] || 1);
    let s = 0;
    for (const [k, v] of Object.entries(f))
      s +=
        k === 'imp'
          ? v * (r.pos + v >= VIDA ? 9 : 1.7)
          : k === 'vida'
            ? Math.min(v, j.pos) * (falta <= VIDA * 0.4 ? 1.7 : 0.75)
            : k === 'escudo'
              ? v * (falta <= VIDA * 0.4 ? 1 : 0.6)
              : k === 'esquiva'
                ? falta <= VIDA * 0.4
                  ? 3.6
                  : 2.2
                : k === 'poder'
                  ? mejor && j.usos > 1
                    ? v * 1.3
                    : 0.2
                  : k === 'doble'
                    ? mejor && j.usos > 1
                      ? (mejor + j.poder) * 1.6
                      : 0.2
                    : k === 'luz'
                      ? v * (G.vueltas < 10 ? 0.95 : 0.55)
                      : k === 'hurta'
                        ? Math.min(r.luz, v) * 1.1
                        : k === 'roba'
                          ? v * 2
                          : k === 'mal' || k === 'mald'
                            ? v === 'retorno'
                              ? 2.9
                              : v === 'sinesc'
                                ? 1.7
                                : 2.1
                            : k === 'sacri'
                              ? OFRENDA(peor_(j).id) * (falta <= VIDA * 0.4 ? 1.5 : 0.8) - valM(peor_(j)) * 0.7
                              : k === 'bestia'
                                ? Math.max(...r.aliados.map((a) => (a.pv <= v ? 1 : 0.5) * valM(a))) * 1.1
                                : k === 'veneno'
                                  ? r.aliados.filter((a) => !a.vn).length * 1.7
                                  : k === 'onda'
                                    ? r.manto
                                      ? 0
                                      : r.aliados.length * v * 0.9
                                    : k === 'manto'
                                      ? j.aliados.length * 0.8
                                      : k === 'drena'
                                        ? 2.6
                                        : k === 'muerde'
                                          ? 1.7
                                          : k === 'robaesc'
                                            ? 0.5 + Math.min(1, r.esc)
                                            : k === 'quitaesc'
                                              ? Math.min(r.esc, v) * 0.9
                                              : k === 'mima'
                                                ? j.aliados.length * 0.5
                                                : k === 'quita'
                                                  ? 1
                                                  : 0;
    if (d.k !== 'ali' && toDon(j, 'clar') && (f.escudo || (f.vida && j.pos))) s += DON.clar.n;
    if (d.guardia) s += 1.8;
    /* con Retorno encima, primero se gasta el hechizo más flojo */ if (j.retorno && d.k === 'hec' && (f.imp || f.bestia || f.veneno))
      s = (f.imp || 1) <= Math.min(9, ...H) ? 1.2 : 0.1;
    return d.k === 'ali' ? s * 2.3 + 1 : s;
  },
  peor_ = (j) => [...j.aliados].sort((a, b) => valM(a) - valM(b))[0];
const reserva = (c, j) => {
  const d = D[c.id];
  return d.fx.mald === 'retorno'
    ? 8.5
    : d.fx.manto
      ? 4
      : d.k === 'esc'
        ? 7 + (d.fx.esquiva ? 2 : 0)
        : d.fx.doble
          ? 6
          : (d.fx.imp || 0) * 1.6 + (d.fx.poder || 0) * 0.8 + (d.k === 'ali' ? 3 : 0);
};
/* lo listo que es el rival: cuánto se equivoca al elegir cartas, cuánto compra y cómo dibuja (perfecto, mal) */ const DIFI = {
  ruido: [9, 5.5, 0],
  compra: [1, 1, 3],
  perf: [0.05, 0.15, 0.45],
  flojo: [0.45, 0.25, 0.06],
};
const IA = {
  async ofrece(j) {
    return peor_(j);
  },
  async defiende(r, c, n, nom, o, a) {
    const e = D[c.id].fx;
    if (e.manto) return a ? a.pv <= n && Math.random() < [0.4, 0.7, 0.9][G.nivel] : r.aliados.length > 1;
    if (a) return n >= 3 && Math.random() < 0.5;
    if (e.mald) return r.pos + n >= VIDA || (n >= (G.nivel === 0 ? 3 : 2) && r.esc < n);
    return (
      r.pos + n >= VIDA || (G.nivel === 0 ? Math.random() < 0.5 : r.esc >= n ? false : e.esquiva ? n >= 3 || (r.pos > VIDA * 0.6 && n >= 2) : n >= 2)
    );
  },
  async elige(v, j) {
    return G.nivel === 0 ? rnd(v.length) : vale(v[1], j) > vale(v[0], j) ? 1 : 0;
  },
  async destierra(q, j) {
    return j.mazo.length + j.desc.length + j.mano.length + j.mesa.length > 9 ? q.find((c) => c.id === 'fregar') || null : null;
  },
  /* responder con su definitivo: siempre si el golpe lo tumba */ async responde(r, q) {
    return r.pos + (q.fx.imp || 0) >= VIDA || Math.random() < [0.5, 0.75, 0.9][G.nivel];
  },
  async blanco(j, n, solo) {
    const r = rival(j);
    if (solo) {
      const g = guardian(r);
      return g || [...r.aliados].sort((a, b) => (b.pv <= n) - (a.pv <= n) || valM(b) - valM(a))[0];
    }
    const g_ = guardian(r);
    if (g_ && r.pos + n < VIDA && g_.pv > n) return null;
    const L = [...r.aliados].sort((a, b) => (D[b.id].coste || 1) - (D[a.id].coste || 1));
    if (r.perd >= TOPE) return L[0];
    if (r.pos + n >= VIDA) return null;
    const k = L.find((a) => a.pv <= n && (a.id !== r.fam || G.vueltas > 4));
    return k && Math.random() < [0.2, 0.5, 0.6][G.nivel] ? k : null;
  },
  /* usa las 3 cartas que más le valen ahora, en buen orden, y se guarda otra */
  async turno(j) {
    let n = 0;
    const r = rival(j);
    while (j.mano.some((c) => sirve(c, j)) && j.usos > 0 && n++ < 40 && !G.ronda_fin) {
      if (!j.usado && j.carga >= CARGA && !r.perd && (r.pos >= VIDA * 0.3 || Math.random() < 0.3)) {
        await definitivo(j);
        continue;
      }
      const ruido = DIFI.ruido[G.nivel] * (G.suave ? 1.7 : 1),
        P = new Map(j.mano.map((c) => [c, puntua(c, j) + Math.random() * ruido])),
        T = j.mano
          .filter((c) => sirve(c, j))
          .sort((a, b) => P.get(b) - P.get(a))
          .slice(0, j.usos);
      await juega(j, G.nivel === 0 ? T[rnd(T.length)] : T.sort((a, b) => orden(b, j) - orden(a, j))[0]);
    }
    if (G.fin || G.ronda_fin) return;
    if (!j.usado && j.carga >= CARGA && !r.perd && r.pos >= VIDA * 0.3) await definitivo(j);
    if (G.fin || G.ronda_fin) return;
    if (j.mano.length) {
      const g = G.nivel === 0 ? j.mano[rnd(j.mano.length)] : [...j.mano].sort((a, b) => reserva(b, j) - reserva(a, j))[0];
      j.mano.splice(j.mano.indexOf(g), 1);
      j.guarda = g;
      S.carta();
      pinta();
    }
    await W(300);
    n = 0;
    const mx = DIFI.compra[G.nivel];
    while (n++ < mx) {
      const q = compras(j);
      if (!q.length || (G.nivel === 0 && Math.random() < 0.35)) break;
      const c = G.nivel === 0 ? q[rnd(q.length)] : q.sort((a, b) => precio(b, j) - precio(a, j))[0];
      if (c.id === 'grimorios') j.nG = (j.nG || 0) + 1;
      await compra(j, c);
    }
  },
};

/* ═════════════ JUGADOR ═════════════ */
let finTurno = null;
const cerebro = (j) => (G.lec && !j.hum ? MAESTRO : SIM ? IA : j.hum ? (G.red ? YOR : YO) : G.red ? LEJ : IA);
const YO = {
  elige: (v, j, c) =>
    new Promise((r) => {
      const o = capaOv(
        `<h2>${D[c.id].n}: elige una</h2><div class="opts">${v.map((q, i) => `<button class="opt" data-i="${i}">${Object.entries(q).map(fila_).join('')}</button>`).join('')}</div>`,
      );
      o.querySelectorAll('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            o.remove();
            r(+b.dataset.i);
          }),
      );
    }),
  destierra: (q, j) =>
    new Promise((r) => {
      const L = [...q].sort((a, b) => a.id.localeCompare(b.id)).filter((c, i, a) => i === 0 || a[i - 1].id !== c.id);
      const o = capaOv(
        `<h2>Quita una carta floja</h2><p>Sale de tu mazo para todo el duelo, y así las buenas te tocan más.</p><div class="grid">${L.map((c, i) => estatica(c.id, 'button', `data-i="${i}" aria-label="${D[c.id].n}"`)).join('')}</div><button class="btn no">No quitar ninguna</button>`,
      );
      o.querySelectorAll('.sc').forEach(
        (b) =>
          (b.onclick = () => {
            o.remove();
            r(L[b.dataset.i]);
          }),
      );
      o.querySelector('.no').onclick = () => {
        o.remove();
        r(null);
      };
    }),
  responde: (r, q, mio) =>
    new Promise((ok) => {
      S.turno();
      const o = capaOv(
        `<div class="pan defp resp"><h2>¡Te lanzan ${q.n}!</h2><p>Tú también tienes el tuyo listo. ¿Respondes con <b>${mio.n}</b>?<br>Quien gane el pulso lanza el suyo. El otro lo pierde.</p><div class="opts"><button class="btn pri" data-s>¡Responder!</button><button class="btn" data-n>Aguantar el golpe</button></div><div class="tmp"><i></i></div></div>`,
      );
      const fin = (v) => {
          clearTimeout(t);
          o.remove();
          ok(v);
        },
        t = setTimeout(() => fin(false), 6000);
      o.querySelector('[data-s]').onclick = () => fin(true);
      o.querySelector('[data-n]').onclick = () => fin(false);
    }),
  blanco: (j, n, solo) =>
    new Promise((r) => {
      G.solo = !!solo;
      G.elige = (a) => {
        if (solo && !a) return;
        G.elige = null;
        G.solo = false;
        pinta();
        r(a);
      };
      pinta();
    }),
  ofrece: (j, c) =>
    new Promise((r) => {
      const o = capaOv(
        `<h2>¿A quién sacrificas?</h2><p>Se va y te deja su fuerza en forma de escudo.</p><div class="opts ofre_">${j.aliados.map((a, i) => `<button class="opt" data-i="${i}" style="--c:${colorDe(a.id)}"><i>${retrato(a.id)}</i><b>${D[a.id].n}</b><span>+${OFRENDA(a.id)} ${ic('escudo')}</span></button>`).join('')}</div>`,
      );
      o.querySelectorAll('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            S.carta();
            o.remove();
            r(j.aliados[+b.dataset.i]);
          }),
      );
    }),
  defiende: (r, c, n, nom, o, a) =>
    new Promise((ok) => {
      S.turno();
      const ret = D[c.id].fx.mald === 'retorno',
        v = capaOv(
          `<div class="pan defp"><h2>${G.amigo ? limpio(r.nom) + ', te' : 'Te'} lanzan ${nom}</h2><p>${a ? `Va contra tu ${D[a.id].n}: le quitaría` : 'Te quitaría'} <b>${n}</b>${o.atra ? '. Trazo perfecto: atraviesa los escudos' : ''}${ret ? `. Si se lo devuelves, le quita ${Math.ceil(n / 2)}` : ''}${r.esc && !a && !o.atra ? `. Ya tienes ${r.esc} de escudo` : ''}</p>${estatica(c.id)}<div class="opts"><button class="btn pri">${ret ? '¡Devolver el hechizo!' : a || D[c.id].fx.manto ? 'Proteger a mis mascotas' : 'Defenderme'}</button><button class="btn">Aguantar y guardarla</button></div></div>`,
        ),
        b = v.querySelectorAll('.opts .btn'),
        z = (x) => () => {
          v.remove();
          ok(x);
        };
      v.classList.add('clara');
      b[0].onclick = z(true);
      b[1].onclick = z(false);
      b[0].focus({ preventScroll: true });
    }),
  async turno(j) {
    bloqueado = false;
    pinta();
    const p = new Promise((r) => (finTurno = r));
    sigue();
    await p;
    finTurno = null;
    bloqueado = true;
    pinta();
  },
};
/* cartas → tienda → fin */
let cola = [];
async function sigue(pasa) {
  const j = G.j[G.turno];
  if (!finTurno || bloqueado) return;
  if (G.fin || G.ronda_fin) return finTurno();
  if (!pasa) {
    while (cola.length && j.usos > 0) {
      const c = cola.shift();
      if (j.mano.includes(c)) return accion(() => juega(j, c));
    }
    if (G.guarda || (j.mano.length && j.usos > 0)) return;
  } /* tener el definitivo cargado no para el turno: se lanza cuando se quiera */
  cola = [];
  if (!G.tienda && !G.guardado && j.mano.length) {
    if (!G.guarda) {
      G.guarda = true;
      pinta();
    }
    return;
  }
  /* la tienda se abre siempre, aunque no llegue para nada: así se ve qué hay y se pueden mirar otras cartas. Se cierra sola cuando ya has comprado y no te llega para más */ if (
    !compras(j).length &&
    (G.comprado || !G.claustro.some(Boolean))
  ) {
    const f = finTurno,
      t = !G.tienda && j.luz ? `Guardas ${j.luz} ${ic('luz')} para otro turno` : '';
    bloqueado = true;
    G.tienda = false;
    pinta();
    if (t) $('#hint').innerHTML = `<span>${t}</span>`;
    await Pau(t ? 1200 : 300);
    f();
    return;
  }
  if (!G.tienda) {
    bloqueado = true;
    pinta();
    await Pau(450);
    G.tienda = true;
    S.luz();
    bloqueado = false;
    pinta();
  }
}
/* te guardas una de las que sobran; el resto se va */
function guarda(c) {
  const j = G.j[G.turno];
  SALA.di('g', c ? j.mano.indexOf(c) : -1);
  G.guarda = false;
  G.guardado = true;
  if (c) {
    j.mano.splice(j.mano.indexOf(c), 1);
    j.guarda = c;
    hacia(c, j.i ? 1420 : 180, 250);
  }
  S.carta();
  rompe_(j.mano);
  j.desc.push(...j.mano);
  j.mano = [];
  pinta();
  sigue(true);
}
function capaOv(h) {
  const o = document.createElement('div');
  o.className = 'ov';
  o.innerHTML = h;
  $('#stage').append(o);
  return o;
}
async function accion(f) {
  if (bloqueado) return;
  bloqueado = true;
  pinta();
  try {
    await f();
    bloqueado = false;
    pinta();
    await sigue();
  } catch (e) {
    if (e !== 'fin') throw e;
  }
}
function pulsa(c) {
  if (!G || !c) return;
  const j = G.j[G.turno];
  if (!j.hum) return;
  if (G.guarda && !bloqueado && j.mano.includes(c)) return guarda(c);
  if (bloqueado) {
    if (finTurno && !G.elige && j.mano.includes(c) && !cola.includes(c) && cola.length < j.usos) {
      cola.push(c);
      S.carta();
      pinta();
    }
    return;
  }
  if (j.mano.includes(c)) {
    if (j.usos > 0 && !sirve(c, j)) {
      flota(800, 560, noSirve(c, j), '#ffd9f4');
      S.mal();
    } else if (j.usos > 0) accion(() => juega(j, c));
    else S.mal();
  } else if (G.tienda) {
    if (compras(j).includes(c)) accion(() => compra(j, c));
    else {
      flota(800, 600, `Te faltan ${D[c.id].coste - j.luz} ${ic('luz')}`, '#ffd9f4');
      S.mal();
    }
  }
}
const otrasCartas = () => {
  G.reserva.unshift(...G.claustro.filter(Boolean));
  G.claustro = [];
  for (let i = 0; i < TIENDA; i++) G.claustro.push(saca(i));
};
const cambia = () => {
  const j = G.j[G.turno];
  if (bloqueado || !G.tienda || !j.cambio) return;
  j.cambio = 0;
  SALA.di('x');
  S.carta();
  otrasCartas();
  pinta();
  sigue();
};
const pasa = () => {
    if (bloqueado || !finTurno || G.elige) return;
    if (G.guarda) return guarda(null);
    cola = [];
    sigue(true);
  },
  suelta = () =>
    accion(async () => {
      const j = G.j[G.turno],
        t = G.tienda;
      if (j.usado || j.carga < CARGA) return;
      /* desde la tienda: se aparta, se lanza y vuelve */ G.tienda = false;
      pinta();
      if (t) await W(350);
      await definitivo(j);
      if (t && !G.ronda_fin) {
        G.tienda = true;
        pinta();
      }
    });

/* ═════════════ PANTALLAS ═════════════ */
const MASC = [
    ['lechuza', 'te cura 1 cada turno'],
    ['gato', 'ataca 1 cada turno'],
    ['rata', '+2 monedas por turno'],
  ],
  cuantas = (k) => Object.keys(PIEZAS_IMG).filter((x) => x.startsWith(k + '_')).length;
const PARTES = {
    cabeza: cuantas('cabeza'),
    sombrero: cuantas('sombrero') + 1,
    torso: cuantas('torso'),
    varita: cuantas('varita'),
    tinta: TINTAS.length,
    nucleo: NUC.length,
    pose: ESPERA.length,
    voz: 4,
    gafas: cuantas('gafas') + 1,
    escoba: cuantas('escoba') + 1,
  },
  LACC = [
    [0, 0, 0],
    ...['bufanda', 'broche', 'capa'].flatMap((k, z) => Array.from({ length: cuantas(k) }, (_, i) => [0, 1, 2].map((q) => (q === z ? i + 1 : 0)))),
  ],
  /* ¿lo lleva puesto? (0 = nada) */ acc = (m, i) => (i ? llevas(m, pieza('acc', i)) : !m.bufanda && !m.broche && !m.capa),
  /* toca un accesorio: se pone o, si ya lo llevaba, se quita */ ponAcc = (m, i) => {
    if (i) ponte(m, pieza('acc', i), !acc(m, i));
    else m.bufanda = m.broche = m.capa = 0;
  },
  /* uno al azar de la lista L y, si es bufanda o capa, a veces las dos */ azarAcc = (m, L) => {
    ponAcc(m, 0);
    const i = L[rnd(L.length)];
    if (!i) return;
    ponAcc(m, i);
    const z = LACC[i].findIndex(Boolean),
      R = L.filter((x) => x && LACC[x][2 - z]);
    if (z !== 1 && R.length && rnd(2)) ponAcc(m, R[rnd(R.length)]);
  };
/* la bolsa: monedas y objetos comprados. Se guarda con el resto del progreso */
/* se empieza con lo justo: la primera escoba, el mazo y un compañero. La varita es gratis */ const ESC1 = 250,
  P_MAZO = 150,
  P_FAM = 100,
  P_FAM2 = 150,
  BOL0 = () => ({ m: ESC1 + P_MAZO + P_FAM, c: {}, p: {}, g: [] }),
  BOL = (() => {
    let b = {};
    try {
      b = JSON.parse(mem.get('bolsa') || '{}') || {};
    } catch {}
    return saneaBol(b);
  })(),
  guardaBol = () => mem.set('bolsa', JSON.stringify(BOL)),
  tengoO = (id) => !!BOL.c[id];
function saneaBol(b) {
  const o = BOL0();
  const c = b?.c && typeof b.c === 'object' ? { ...b.c } : {},
    m = Number.isFinite(b?.m) ? Math.max(0, Math.floor(b.m)) : o.m;
  /* sin escoba siempre hay para la primera: nadie se queda atascado sin poder jugar */ const hay = (p) =>
    Object.keys(c).some((k) => k.startsWith(p));
  return {
    m: Math.max(m, (hay('escoba_') ? 0 : ESC1) + (hay('mazo_') ? 0 : P_MAZO) + (hay('fam_') ? 0 : P_FAM)),
    c,
    /* pociones: 4 de cada como mucho */ p: Object.fromEntries(
      Object.entries(b?.p || {})
        .filter(([k, n]) => /^pocion_([1-9]|10)$/.test(k) && n > 0)
        .map(([k, n]) => [k, Math.min(4, n | 0)]),
    ),
    /* códigos de regalo ya usados */ g: (Array.isArray(b?.g) ? b.g : []).filter((k) => typeof k === 'string').slice(0, 99),
  };
}
/* prova/?monedas = 3000 monedas y nivel alto, para mirar las tiendas */ if (window.PROVA && /[?&]monedas/.test(location.search)) {
  window.RICO = true;
  history.replaceState(null, '', location.pathname);
}
/* la orden a la que juraste: {c: bando, n: nombre, f: firma, d: día}. Una vez firmada no cambia */ const saneaOrd = (o) =>
  o && CASAS[o.c]
    ? {
        c: o.c,
        n: String(o.n || '').slice(0, 12),
        f: (Array.isArray(o.f) ? o.f : []).slice(0, 80).map((t) => (Array.isArray(t) ? t : []).slice(0, 2400).map((v) => +v || 0)),
        d: /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : '',
      }
    : null;
let ORD = null;
try {
  ORD = saneaOrd(JSON.parse(mem.get('orden') || 'null'));
} catch {}
const conOrden = () => !!ORD;
/* para jugar hacen falta la varita que te elige, una escoba y una orden */ const conVarita = () => tengoO('varita_10'),
  conEscoba = () => Object.keys(BOL.c).some((k) => k.startsWith('escoba_')),
  conMazo = () => tengoO('mazo_1'),
  conMasc = () => Object.keys(BOL.c).some((k) => k.startsWith('fam_')),
  pFam = () => (conMasc() ? P_FAM2 : P_FAM),
  equipo = () => conVarita() && conEscoba() && conMazo() && conMasc(),
  listoJ = () => equipo() && conOrden();
/* los primeros pasos. TUTO: 0 empezando, 2 tutorial acabado (premio cobrado en el Perfil). etapa: 0 Castillo · 1 Mercado (varita, escoba, mazo y compañero) · 2 Perfil · 3 todo abierto */ const P_TUTO = 500;
let TUTO = Math.min(2, +mem.get('tuto') || 0);
const avanza = (n) => {
    if (n > TUTO) {
      TUTO = n;
      mem.set('tuto', String(n));
    }
  },
  etapa = () => (!conOrden() ? 0 : !equipo() ? 1 : TUTO < 2 ? 2 : 3);
/* quita del mago lo que no es suyo */ const soloMio = (m) => {
  for (const k of ['sombrero', 'bufanda', 'broche', 'capa', 'gafas', 'escoba']) if (m[k] && !tengoO(k + '_' + m[k])) m[k] = 0;
  if (m.torso && !tengoO('torso_' + (m.torso + 1))) m.torso = 0;
  if (!tengoO('varita_' + (m.varita + 1))) m.varita = 9;
  if (tengoO('varita_' + (m.varita + 1))) delete m.sinv;
  else m.sinv = 1;
  return m;
};
const alAzar = () => {
  const m = {};
  for (const k in PARTES) m[k] = rnd(PARTES[k]);
  azarAcc(
    m,
    LACC.map((_, i) => i),
  );
  if (rnd(3)) m.gafas = 0;
  m.escoba = 0;
  return m;
};
const perfil = (n) => {
  const b = {
    casa: n ? 'oscu' : 'clar',
    fam: n ? 'gato' : 'lechuza',
    nom: n ? 'Jugador 2' : 'Jugador 1',
    mago: n
      ? { cabeza: 1, sombrero: 3, torso: 1, bufanda: 2, broche: 0, varita: 6, tinta: 2, nucleo: 2, voz: 2 }
      : { cabeza: 2, sombrero: 1, torso: 0, bufanda: 0, broche: 1, varita: 0, tinta: 0, nucleo: 3 },
  };
  let q = {};
  try {
    q = JSON.parse(mem.get('mago2.' + n) || '{}');
    if (!q.mago && !n) q.mago = JSON.parse(localStorage.getItem('creador2') || 'null') || {};
  } catch {}
  Object.assign(b, q, { mago: { ...b.mago, ...q.mago } });
  for (const k in PARTES) if (!(b.mago[k] >= 0 && b.mago[k] < PARTES[k])) b.mago[k] = 0;
  if (b.mago.broche && (b.mago.bufanda || b.mago.capa)) b.mago.broche = 0;
  if (!n) soloMio(b.mago);
  if (!CASAS[b.casa]) b.casa = n ? 'oscu' : 'clar';
  if (!n && ORD) b.casa = ORD.c;
  if (!MASC.some((m) => m[0] === b.fam)) b.fam = 'lechuza';
  if (!n && conMasc() && !tengoO('fam_' + b.fam)) b.fam = MASC.find((m) => tengoO('fam_' + m[0]))[0];
  return b;
};
/* caídas para ganar: de 1 a 9 */ const metaOk = (n) => Math.max(1, Math.min(9, n | 0 || 2));
const sel = { p: [perfil(0), perfil(1)], nivel: 1, meta: 2, amigo: false };
{
  let a = {};
  try {
    a = JSON.parse(mem.get('ajustes') || '{}');
  } catch {}
  if ([0, 1, 2].includes(a.nivel)) sel.nivel = a.nivel;
  if (a.m2 >= 1) sel.meta = metaOk(a.m2);
}
function limpia(sigue) {
  if (!sigue) SALA.cierra();
  DADO_ = null;
  juego++;
  PORTADA_ = false;
  VIAJA_.corta();
  $('#previa')?.remove();
  MOV.cierra();
  $('#tools')?.classList.remove('ab_');
  clearTimeout(DICHO.h);
  DICHO.h = 0;
  DICHO.q = [];
  $('#dice')?.classList.remove('ve');
  S3.base = null;
  {
    const v = $('#vest');
    if (v) {
      if (v.mueve) removeEventListener('pointermove', v.mueve);
      v.remove();
    }
    $('#suelo')?.remove();
    S3.magos.forEach((m) => (m.camina = 0));
  }
  CALLA = false;
  CINE.limpia();
  document.querySelectorAll('#dibujo').forEach((e) => e.remove());
  AURORA.pon(false);
  LOGO.quita();
  S3.magos.forEach((m) => (m.para = false));
  els.forEach((e) => e.remove());
  els.clear();
  document.querySelectorAll('.ov,.scr,.flo,.voz,.aro').forEach((e) => e.remove());
  bloqueado = true;
  finTurno = null;
  G = null;
  lento = 1;
  S3.mags.forEach((a) => (a.fx = []));
  S3.magos.forEach((m) => {
    m.andar = null;
    m.levanta();
    m.dis = 0;
    m.on = 1;
    m.esc = 0;
    m.ocupado = false;
    m.letal = false;
    m.vel = 1;
    m.vel2 = 0;
  });
  escenario(true);
  $('#mesa').classList.add('hid');
  $('#tools').classList.remove('arr');
}
