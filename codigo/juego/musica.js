window.MUS_V = {
  crear: '68020158',
  derrota: '18ce7a27',
  duelo: '6b74a5f9',
  elige: '0c4186e3',
  inicio: 'fee61115',
  mercado: '2b9d7244',
  prueba: 'fb8e0853',
  victoria: '2038440c',
};
/* ═════════════ MÚSICA ═════════════ una pista por pantalla; se funden entre ellas y las largas se repiten sin corte */
const MUSICA = (() => {
  const LISTA = {
      inicio: [0.5, 1],
      crear: [0.46, 1],
      duelo: [0.34, 1],
      victoria: [0.62, 0],
      derrota: [0.58, 0],
      /* mercado y tiendas; test de la varita; la varita te elige */ mercado: [0.48, 1],
      prueba: [0.5, 1],
      elige: [0.72, 0],
    },
    V = window.MUS_V || {},
    FUNDE = 4;
  const lee = (k) => {
      try {
        return localStorage.getItem('duelo.' + k);
      } catch {
        return null;
      }
    },
    pasa = (k, v) => {
      try {
        sessionStorage.setItem('duelo.' + k, v);
      } catch {}
    },
    saca = (k) => {
      try {
        const v = sessionStorage.getItem('duelo.' + k);
        sessionStorage.removeItem('duelo.' + k);
        return v;
      } catch {
        return null;
      }
    };
  let on = lee('mus') !== '0',
    pista = null,
    vivas = [],
    lista = {},
    reloj = 0,
    fin = null,
    espera = false;
  const url = (n) => `musica/${n}.mp3${V[n] ? '?v=' + V[n] : ''}`;
  const arranca = (n, t = 0, sube = 1.6) => {
    const a = lista[n] || new Audio(url(n));
    delete lista[n];
    a.preload = 'auto';
    a.volume = 0;
    if (t) a.currentTime = t;
    const o = { n, a, obj: LISTA[n][0], vel: LISTA[n][0] / sube, rel: 0 };
    vivas.push(o);
    a.play()
      .then(() => {
        espera = false;
      })
      .catch(() => {
        espera = true;
      });
    a.onended = () => {
      if (!LISTA[n][1] && pista === o) {
        pista = null;
        const f = fin;
        fin = null;
        f?.();
      }
    };
    a.onerror = () => {
      vivas = vivas.filter((x) => x !== o);
      if (pista === o) pista = null;
    };
    tic();
    return o;
  };
  const suelta = (o, baja = 1.4) => {
    if (!o) return;
    o.obj = 0;
    o.vel = Math.max(0.05, o.a.volume / baja);
  };
  /* sube y baja volúmenes, y enlaza el final con el principio */
  const tic = () => {
    if (reloj) return;
    let l = performance.now();
    reloj = setInterval(() => {
      const t = performance.now(),
        dt = Math.min(0.08, (t - l) / 1000);
      l = t;
      for (const o of [...vivas]) {
        const v = o.a.volume,
          d = o.obj - v;
        o.a.volume = Math.max(0, Math.min(1, Math.abs(d) <= o.vel * dt ? o.obj : v + Math.sign(d) * o.vel * dt));
        if (!o.obj && o.a.volume <= 0.001) {
          o.a.pause();
          o.a.removeAttribute('src');
          vivas = vivas.filter((x) => x !== o);
        }
      }
      if (pista && LISTA[pista.n][1] && pista.a.duration && pista.a.duration - pista.a.currentTime < FUNDE) {
        const n = pista.n;
        suelta(pista, FUNDE);
        pista = arranca(n, 0, FUNDE * 0.7);
      }
      if (!vivas.length) {
        clearInterval(reloj);
        reloj = 0;
      }
    }, 25);
  };
  const despierta = () => {
    if (on && espera)
      for (const o of vivas)
        if (o.obj)
          o.a
            .play()
            .then(() => {
              espera = false;
            })
            .catch(() => {});
  };
  for (const e of ['pointerdown', 'keydown', 'touchend']) addEventListener(e, despierta, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => {
    for (const o of vivas) document.hidden ? o.a.pause() : o.obj && on && o.a.play().catch(() => {});
  });
  let pedida = null;
  return {
    get on() {
      return on;
    },
    get suena() {
      return pista?.n;
    },
    pon(n, luego) {
      /* la fanfarria no se corta por pasear por el mercado: acaba y sigue la música de siempre */ if (
        n === 'mercado' &&
        pista?.n === 'elige' &&
        !pista.a.ended
      ) {
        pedida = n;
        fin = () => this.pon('mercado');
        return;
      }
      pedida = n;
      fin = luego || null;
      if (!on || pista?.n === n) return;
      suelta(pista, LISTA[n][1] ? 1.6 : 0.7);
      let t = 0;
      const g = saca('mus.t');
      if (g) {
        const [m, s] = g.split('|');
        if (m === n) t = +s || 0;
      }
      pista = arranca(n, t, LISTA[n][1] ? 1.8 : 0.25);
    },
    activa(v) {
      on = v;
      try {
        localStorage.setItem('duelo.mus', v ? '1' : '0');
      } catch {}
      if (!v) {
        for (const o of vivas) suelta(o, 0.4);
        pista = null;
      } else if (pedida) {
        const n = pedida;
        this.pon(LISTA[n][1] ? n : n === 'elige' ? 'mercado' : 'inicio');
      }
    },
    /* baja un momento el volumen para que mande la escena */ baja(k) {
      if (pista) {
        pista.obj = LISTA[pista.n][0] * k;
        pista.vel = 0.6;
      }
    },
    /* la va cargando para que entre a tiempo */ prepara(n) {
      if (on && !lista[n] && pista?.n !== n) {
        const a = (lista[n] = new Audio(url(n)));
        a.preload = 'auto';
        a.onerror = () => delete lista[n];
        a.load();
      }
    },
    guarda() {
      if (pista) pasa('mus.t', pista.n + '|' + pista.a.currentTime.toFixed(2));
    },
  };
})();
const ICO_MUS = (v) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" width="25" height="25"><path d="M9 18V6l10-2.500V15.500"/><circle cx="6.500" cy="18" r="2.500" fill="currentColor"/><circle cx="16.500" cy="15.500" r="2.500" fill="currentColor"/>${v ? '' : '<path d="M3 3l18 18" stroke="#ff7d9a"/>'}</svg>`;
