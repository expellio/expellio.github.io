/* ═════════════ NIVEL ═════════════ se sube jugando y con las misiones. Cada nivel abre cosas nuevas en el Mercado (que además se pagan) */
const TOPEN = 20,
  XPN = (n) => (n <= 1 ? 0 : 15 * (n - 1) * (n + 2)),
  nivelDe = (x) => {
    let n = 1;
    while (n < TOPEN && x >= XPN(n + 1)) n++;
    return n;
  };
let EXPE = Math.max(0, +mem.get('exp') || 0);
const nivelJ = () => nivelDe(EXPE),
  xpPct = () => {
    const n = nivelJ();
    return n >= TOPEN ? 100 : ((EXPE - XPN(n)) / (XPN(n + 1) - XPN(n))) * 100;
  },
  xpTxt = () => {
    const n = nivelJ();
    return n >= TOPEN ? 'Nivel máximo' : `${EXPE - XPN(n)} de ${XPN(n + 1) - XPN(n)} para el nivel ${n + 1}`;
  };
/* lo que no sale aquí se puede comprar desde el nivel 1 */ const NIVEL_DE = {
    escoba_5: 2,
    escoba_2: 4,
    escoba_4: 6,
    escoba_3: 9,
    varita_1: 2,
    varita_2: 3,
    varita_3: 4,
    varita_4: 5,
    varita_5: 6,
    varita_6: 7,
    varita_7: 8,
    varita_8: 9,
    varita_9: 10,
    sombrero_6: 2,
    bufanda_3: 2,
    sombrero_2: 3,
    broche_1: 3,
    bufanda_2: 3,
    sombrero_1: 4,
    broche_3: 4,
    torso_2: 5,
    bufanda_1: 5,
    broche_2: 6,
    capa_1: 7,
  },
  NIVR = { c: 1, r: 2, e: 4, l: 6 },
  PCAR = { c: 60, r: 120, e: 220, l: 400 };
const pideN = (id) => NIVEL_DE[id] || 1,
  abierto_ = (id) => nivelJ() >= pideN(id);
const nuevosEn = (n) => [
  ...Object.entries(NIVEL_DE)
    .filter(([, v]) => v === n)
    .map(([k]) => (k.startsWith('escoba') ? 'Escoba ' : k.startsWith('varita') ? 'Varita ' : '') + NVENTA[k].n),
  ...POCIONES.filter((p) => p[4] === n).map((p) => 'Poción ' + p[1]),
  ...Object.entries(NIVR)
    .filter(([, v]) => v === n && n > 1)
    .map(([r]) => ({ r: 'Cartas raras', e: 'Cartas élite', l: 'Cartas legendarias' })[r]),
  ...Object.entries(NIVR)
    .filter(([, v]) => v === n && n > 1)
    .map(([r]) => ({ r: 'Mascotas raras', e: 'Mascotas élite', l: 'Mascotas legendarias' })[r]),
];
/* suma experiencia; cada nivel regala 50 monedas */ function ganaXP(x) {
  const a = nivelJ();
  EXPE += x;
  mem.set('exp', String(EXPE));
  const b = nivelJ();
  if (b > a) {
    BOL.m += 50 * (b - a);
    guardaBol();
    COL.sob += b - a;
    guardaCol();
  }
  return b - a;
}
function avisoNivel(luego) {
  const n = nivelJ(),
    L = nuevosEn(n),
    o = capaOv(
      `<div class="falta_ avi_ niv_"><i class="nvg_">${n}</i><h2>¡Nivel ${n}!</h2>${L.length ? `<p>Ya puedes comprar</p><div class="abr_">${L.map((x) => `<span>${x}</span>`).join('')}</div>` : ''}<p class="gana_">+50 ${ic('luz')} y 1 sobre</p><button class="btn pri">¡Genial!</button></div>`,
    );
  campanas([523, 659, 784, 1047, 1319], 0.09, { d: 1.5, v: 0.055 });
  fx.burst(800, 330, ['#ffd9f4', '#c98bff', '#8fe2ff', '#fff'], 120, 760);
  const b = o.querySelector('button');
  b.onclick = () => {
    S.turno();
    o.remove();
    luego?.();
  };
  b.focus({ preventScroll: true });
}
const barraN = () =>
  `<div class="nvb_"><i class="nvg_">${nivelJ()}</i><div><b>Nivel ${nivelJ()}</b><span class="bar_m"><u style="width:${xpPct()}%"></u></span><small>${xpTxt()}</small></div></div>`;
if (window.PROVA && window.RICO) {
  BOL.m += 3000;
  guardaBol();
  EXPE = Math.max(EXPE, 2000);
  mem.set('exp', String(EXPE));
}
/* cada compra cuenta para las misiones */ const compro = (pre, que) => {
  MISION.suma('com');
  MISION.suma('gas', pre);
  if (que) MISION.suma(que);
};
