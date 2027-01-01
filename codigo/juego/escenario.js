/* ═════════════ ESCENARIO ═════════════ la interfaz vive en 1600×900; el dibujo sigue por los lados si la ventana es más ancha */
let S3 = null;
function escenario(m) {
  if (S3.monte === m && S3.grande === !m) return;
  S3.monte = m;
  S3.grande = !m;
  S3.mags.forEach((a) => (a.k = m ? 0.778 : 1));
  S3.tam(S3.dpr);
  $('#stage').classList.toggle('mundo', m);
}
function encaja() {
  if (MOV.pad) return;
  if (scrollY || scrollX) scrollTo(0, 0);
  const Z = medida();
  escala = Math.min(Z.w / 1600, Z.h / 900);
  MOV.mide();
  const E_ = $('#stage').style;
  E_.left = Z.w / 2 + 'px';
  E_.top = Z.y + Z.h / 2 + 'px';
  E_.transform = `scale(${escala}) translate(-50%,-50%)`;
  if (!S3?.g) return;
  const an = Math.round(Math.max(1600, Math.min(2300, Z.w / escala)));
  if (an !== S3.an || !S3.listo) {
    S3.listo = true;
    S3.an = an;
    const c = $('#tres');
    c.style.width = an + 'px';
    c.style.left = (1600 - an) / 2 + 'px';
    S3.tam(S3.dpr);
    if (G && !SIM) {
      G.j.forEach((_, i) => coloca(i));
    }
  }
}

const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* [hechizos, mago, pantalla] */ const CALIDAD = [
  [1, 1.6, 1.12],
  [1, 1.6, 1],
  [0.85, 1.5, 1],
  [0.75, 1.4, 0.9],
  [0.7, 1.3, 0.8],
];
let NIV = 0,
  DPR = 1,
  NAT = 1,
  tapa_ = false,
  PORTADA_ = false;
const TAPADO = () => {
  if (document.getElementById('cole')) return true;
  for (const q of ['mercado', 'castillo']) {
    const e = document.getElementById(q);
    if (e && e.classList.contains('ve') && (!e.classList.contains('vuelo_') || e.classList.contains('llego'))) return true;
  }
  return false;
};
function calidad(n) {
  NIV = n;
  const [a, b, c] = CALIDAD[n];
  S3.mg = a;
  S3.fino = b;
  S3.tam(c ? NAT * c : DPR);
  AURORA.talla([512, 512, 448, 384, 320][n]);
}
function bucle() {
  let l = performance.now(),
    md = [],
    sua = 1 / 60,
    deu = 0,
    vt = 0,
    ta = 0,
    cal = 0,
    pend = -1,
    chica = 0;
  const f = (t) => {
    requestAnimationFrame(f);
    const dt = Math.max(0, (t - l) / 1000);
    l = t;
    if (document.hidden) return;
    /* el paso de tiempo se suaviza: un fotograma tarde no se nota como un salto */ let p;
    if (dt > 0.12) {
      p = 0.016;
      deu = 0;
    } else {
      sua += (dt - sua) * 0.12;
      deu += dt - sua;
      const z = Math.max(-sua * 0.25, Math.min(sua * 0.25, deu));
      p = sua + z;
      deu -= z;
      if (Math.abs(deu) > 0.06) deu = 0;
    }
    vt += p * TIEMPO;
    /* cambiar el tamaño borra el lienzo: se hace justo antes de pintar, nunca después (era el parpadeo del menú) */ if (chica) {
      AURORA.talla(chica);
      chica = 0;
    }
    if (pend >= 0 && !VIA_) {
      calidad(pend);
      pend = -1;
    }
    ANTES_?.(p * TIEMPO);
    /* si una escena lo tapa todo, lo de detrás ni se pinta */ const tp = TAPADO();
    if (tp !== tapa_) {
      tapa_ = tp;
      $('#stage').classList.toggle('tapado', tp);
    }
    ta += p;
    if (G) sigueDiana();
    else if ($('#stage').dataset.at) sigueDiana();
    if (!tp) {
      /* en la portada los magos no se ven: no se pintan */ if (!PORTADA_) S3.paso(p * TIEMPO, vt);
      AURORA.paso(p, ta);
      LOGO.paso(p);
    }
    const go = Math.max(...S3.mags.map((a) => a.golpe || 0)) * (G ? 1 : 0.15);
    if (go > 0.05) {
      for (const a of S3.mags) a.golpe = (a.golpe || 0) * Math.exp(-p * 7);
      $('#tres').style.transform = quieto ? '' : `translate(${Math.sin(t * 0.05) * go}px,${Math.cos(t * 0.06) * go * 0.7}px)`;
    }
    /* viajando o con todo tapado no se mide */ if (VIA_ || tp) md = [];
    else if (dt < 0.12) {
      md.push(dt);
      if (md.length === 24) {
        md.sort((a, b) => a - b);
        const m = md[14];
        md = [];
        if (m <= (NIV ? 0.025 : 0.0195)) {
          cal = 0;
          return;
        }
        if (++cal < (NIV ? 5 : 3)) return;
        /* solo si va lento un buen rato: primero se quita el extra que no se nota, y los hechizos y los magos solo si va mal de verdad */ cal = 0;
        if (PORTADA_) chica = Math.max(288, AURORA.ancho - 96);
        else if (NIV < CALIDAD.length - 1) pend = NIV + 1;
      }
    }
  };
  requestAnimationFrame(f);
}
/* la carga: todo lo pesado (imágenes, letras, hechizos, calle, castillo y tiendas) se prepara aquí, con la portada aún tapada, para que después nada tenga que pararse a pintar */
async function carga_() {
  const C = $('#carga_'),
    hilo = C.querySelector('s'),
    resp = () => new Promise((r) => setTimeout(r, 0));
  let hecho = 0;
  const TOTAL = 100,
    suma = (n) => {
      hecho += n;
      hilo.style.transform = `scaleX(${Math.min(1, hecho / TOTAL).toFixed(3)})`;
    };
  /* si algo de lo opcional falla o tarda demasiado, el juego sigue: ya se pintará cuando haga falta */ const t0 = performance.now(),
    opc = (p, n) =>
      Promise.race([
        Promise.resolve(p).catch((e) => console.warn(e)),
        new Promise((r) => setTimeout(r, Math.max(0, 15000 - (performance.now() - t0)))),
      ]).then(() => suma(n));
  const lig = MOV.on || MOV.poca || (MOV.tac && Math.min(screen.width, screen.height) < 560),
    fotos = opc(lig ? 0 : Promise.all(precarga()), 12),
    letras = opc(document.fonts?.ready, 3);
  await Promise.all([
    S3.carga(PIEZAS_IMG).then(() => suma(14)),
    S3.cargaMonte(MONTE_IMG).then(() => suma(5)),
    S3.cargaBase(window.FONDO.base)
      .catch((e) => console.warn(e))
      .then(() => suma(2)),
  ]);
  titulo(true);
  VIA_ = 'carga';
  await resp();
  calienta();
  suma(10);
  await resp();
  LOGO.prepara();
  AURORA.prepara();
  suma(4);
  await resp();
  const c = TINTAS[sel.p[0].mago.tinta].c;
  if (lig) suma(50);
  for (const [f, n] of lig
    ? []
    : [
        [calle, 16],
        [() => VIAJA_.prepara(), 4],
        [porton_, 8],
        [casa_, 13],
        [vest_, 9],
      ])
    await opc(
      Promise.resolve().then(() => f(c)),
      n,
    );
  await Promise.all([fotos, letras]);
  MUSICA.prepara('inicio');
  VIA_ = '';
  titulo();
  bucle();
  /* unos fotogramas con todo ya puesto, y se destapa */ for (let i = 0; i < 4; i++)
    await new Promise((r) => {
      requestAnimationFrame(r);
      setTimeout(r, 200);
    });
  await new Promise((r) => setTimeout(r, 250));
  C.classList.add('fin_');
  setTimeout(() => C.remove(), 1000);
}
/* pinta cada hechizo una vez a escondidas para que la tarjeta gráfica lo tenga listo y el primero no se atasque */
function calienta() {
  const T = 1;
  for (const i of [0, 1]) {
    const m = S3.magos[i],
      a = S3.mags[i];
    if (!m.o) m.o = { ...m.obj };
    for (const h of ['choque', 'arcano', 'fuegosol', 'escudo', 'juicio', 'cura', 'furia']) {
      try {
        a.lanza(h, m, { q: { x: 0 } });
        a.fx.forEach((f) => {
          f.t = 0.3;
          f.falla = 'huye';
        });
        m.dis = 0.4;
        S3.paso(0.016, T);
      } catch {}
      a.fx = [];
    }
    a.golpe = 0;
    m.dis = 0;
    m.nucV = null;
  }
  S3.hechizo.intensity = 0;
}
(function monta() {
  $('#base').innerHTML =
    `<div class="pan who" id="w0"></div><div class="pan who" id="w1"></div><div class="ali" id="a0"></div><div class="ali" id="a1"></div><button id="poti" class="hid"></button><div id="botes" class="hid"></div><div class="gda" id="g0"></div><div class="gda" id="g1"></div><div id="dice" aria-live="polite"></div><div class="mald" id="m0"></div><div class="mald" id="m1"></div><div id="bandeja"></div><div id="diario"></div><div id="fase"><div class="pasf" id="f1"></div><div class="pasf" id="f2">2 · Tienda</div></div><div id="tienda"><h2>Tienda</h2><p>Compra cartas para tu mazo. Te saldrán en tu próximo turno</p><div class="din"></div><div class="pre"></div></div><div class="pan" id="mon">${ic('luz')}<b>0</b><small>monedas (se guardan)</small></div><button class="pan" id="mazo"><i class="mz"></i><span><b></b><small></small></span></button><button id="defi" class="hid"></button><button id="diana" class="hid">Al mago</button>`;
  S3 = new Escena($('#tres'));
  if (!S3.g) {
    document.body.textContent = 'Este juego necesita WebGL 2. Activa la aceleración por hardware y recarga.';
    return;
  }
  fx.c = $('#fx').getContext('2d');
  $('#endb').onclick = () => {
    if (!bloqueado && finTurno) {
      S.carta();
      finTurno();
    }
  };
  $('#allb').onclick = pasa;
  $('#camb').onclick = cambia;
  $('#defi').onclick = suelta;
  for (const i of [0, 1])
    $('#m' + i).onclick = (e) => {
      const b = e.target.closest('button');
      if (b && G) previa(i, b.dataset.m, b);
    };
  $('#diana').onclick = () => G?.elige?.(null);
  $('#mazo').onclick = verMazo;
  {
    /* en el móvil los mandos pequeños se recogen en un botón */ const b = document.createElement('button');
    b.className = 'tb pan';
    b.id = 'mas';
    b.setAttribute('aria-label', 'Opciones');
    b.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>';
    $('#tools').prepend(b);
    b.onclick = () => {
      $('#tools').classList.toggle('ab_');
      S.carta();
    };
    addEventListener('click', (e) => {
      if (!e.target.closest('#tools')) $('#tools').classList.remove('ab_');
    });
    if (!document.documentElement.requestFullscreen) $('#bf').classList.add('hid');
  }
  $('#br').onclick = reglas;
  const ico = () =>
    ($('#bs').innerHTML =
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500Z" fill="currentColor"/>${son ? '<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>' : '<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`);
  ico();
  $('#bs').onclick = () => {
    son = !son;
    mem.set('son', son ? '1' : '0');
    ico();
    S.luz();
  };
  {
    const p = () => ($('#bm').innerHTML = ICO_MUS(MUSICA.on));
    p();
    $('#bm').onclick = () => {
      MUSICA.activa(!MUSICA.on);
      p();
      S.luz();
    };
  }
  $('#bf').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}));
  addEventListener('resize', encaja);
  /* el móvil esconde y saca sus barras sin avisar siempre: se vuelve a mirar al girar y de vez en cuando */ visualViewport?.addEventListener(
    'resize',
    encaja,
  );
  addEventListener('orientationchange', () => {
    for (const t of [120, 450, 1000]) setTimeout(encaja, t);
  });
  if (MOV.tac) {
    let u = '';
    setInterval(() => {
      const z = medida(),
        k = [z.w, z.h, z.y].map(Math.round).join();
      if (k !== u) {
        u = k;
        encaja();
      }
    }, 700);
  }
  addEventListener('keydown', (e) => {
    if (e.key >= '1' && e.key <= '9' && G && !$('.ov')) {
      const y = G.j[G.turno];
      if (y?.hum) pulsa(G.tienda && !y.mano.length ? [...G.claustro, G.archivo.at(-1)][e.key - 1] : y.mano[e.key - 1]);
    }
    if (e.key === 'Escape') $('#rul')?.closest('.ov').remove();
  });
  NAT = Math.max(MOV.poca ? 0.8 : 1, Math.min(MOV.poca ? 1 : 1.9, (devicePixelRatio || 1) * Math.min(innerWidth / 1600, innerHeight / 900)));
  S3.dpr = DPR = NAT * CALIDAD[0][2];
  S3.fino = CALIDAD[0][1];
  S3.atlas = MOV.poca ? 0.5 : MOV.tac ? 0.66 : 1;
  if (MOV.poca) {
    NIV = MOV.poca > 1 ? 4 : 2;
    S3.mg = CALIDAD[NIV][0];
    S3.fino = CALIDAD[NIV][1];
    if (MOV.poca > 1) NAT = 0.6;
    S3.dpr = DPR = NAT;
  }
  encaja();
  carga_().catch((e) => {
    console.error(e);
    document.body.innerHTML =
      '<p style="position:fixed;inset:0;display:grid;place-items:center;color:#fff;font:22px system-ui">No se ha podido cargar el juego. Recarga la página.</p>';
  });
})();
