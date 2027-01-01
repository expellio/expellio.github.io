/* ═════════════ UTILIDADES ═════════════ */
const $ = (s) => document.querySelector(s),
  /* el azar de las reglas: en un duelo con un amigo los dos ordenadores tiran los mismos dados */ azar = () => (DADO_ ? DADO_() : Math.random()),
  rnd = (n) => Math.floor(Math.random() * n),
  rndD = (n) => Math.floor(azar() * n),
  mezcla = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(azar() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  limpio = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
let SIM = false,
  juego = 0,
  uid = 0,
  G = null,
  escala = 1,
  bloqueado = true,
  lento = 1;
const USOS = 3,
  MANO = 5,
  ATQS = 2,
  TIENDA = 4,
  CARGA = 12; /* cartas por turno, cuántas son ataques, cartas a la venta y lo que cuesta cargar el definitivo */
const W = (ms) => {
  if (SIM) return Promise.resolve();
  const id = juego;
  return new Promise((r, j) => setTimeout(() => (id === juego ? r() : j('fin')), ms * lento));
};
/* la web de prueba guarda lo suyo aparte */ const PRE = window.PROVA ? 'prova.' : 'duelo.';
/* prova/?orden = repetir solo la ceremonia */ if (window.PROVA && /[?&]orden/.test(location.search)) {
  try {
    localStorage.removeItem(PRE + 'orden');
  } catch {}
  history.replaceState(null, '', location.pathname);
}
/* prova/?nuevo = empezar de cero, como quien entra por primera vez */ if (window.PROVA && /[?&]nuevo/.test(location.search)) {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(PRE))
      .forEach((k) => localStorage.removeItem(k));
  } catch {}
  history.replaceState(null, '', location.pathname);
}
const mem = {
  get(k) {
    try {
      return localStorage.getItem(PRE + k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(PRE + k, v);
    } catch {}
    if (/^(col|est|mago2|bolsa|orden|mis|tuto|exp|notas)/.test(k)) this.oye?.();
  },
};
