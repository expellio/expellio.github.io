/* ═════════════ MÓVIL ═════════════ on = pantalla pequeña (mandos y letra grandes) · tac = se toca con el dedo (también tabletas).
   Una carta se toca para verla de cerca y se usa desde ahí, o se lanza directamente deslizándola hacia arriba */
/* poca = móvil con la memoria justa (iPhone, iPad y móviles sencillos), o uno en el que la web ya se cayó al abrirla: todo más ligero */
const POCA_ = (() => {
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || '')),
    dedo = matchMedia('(pointer:coarse)').matches;
  let caida = 0;
  try {
    caida = Math.min(3, +localStorage.getItem('exp.arranca') || 0);
    localStorage.setItem('exp.arranca', String(caida + 1));
  } catch {}
  /* si en un rato todo sigue en pie, o te vas tú, no ha habido caída */ const ok = () => {
    try {
      localStorage.removeItem('exp.arranca');
    } catch {}
  };
  addEventListener('pagehide', ok);
  setTimeout(ok, 45000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) ok();
  });
  /* 2 = se ha caído aun yendo ligero: fuera también la aurora y el logo vivo, y los magos más pequeños */ const lig = /[?&]ligero/.test(
    location.search,
  );
  return ((ios || dedo) && caida > (ios ? 0 : 1)) || /[?&]ligero=2/.test(location.search)
    ? 2
    : ios || (dedo && ((navigator.deviceMemory || 8) <= 3 || caida)) || lig
      ? 1
      : 0;
})();
/* lo que se ve de verdad, sin las barras del navegador. Se usa la proporción de la parte visible, que no cambia aunque la página esté ampliada */
const medida = () => {
  const v = window.visualViewport,
    w = document.documentElement.clientWidth || innerWidth;
  return { w, h: v && v.width ? Math.min((w * v.height) / v.width, innerHeight * 1.02) : innerHeight, y: v ? Math.max(0, v.pageTop) : 0 };
};
const MOV = {
  on: false,
  poca: POCA_,
  tac: matchMedia('(pointer:coarse)').matches,
  pad: false,
  mide() {
    this.on = this.tac && Math.min(innerWidth, innerHeight, screen.width, screen.height) < 560;
    const s = $('#stage');
    s.classList.toggle('movil', this.on);
    s.classList.toggle('tactil', this.tac);
    s.classList.toggle('poca', this.poca);
    s.style.setProperty('--esc', escala);
    this.lado = Math.max(0, Math.min(390, (medida().w / escala - 1600) / 2));
    s.style.setProperty('--lado', this.lado.toFixed(1) + 'px');
    /* justo = no sobra sitio a los lados */ this.justo = this.on && this.lado < 110;
    s.classList.toggle('justo', this.justo);
    document.documentElement.classList.toggle('de_pie', this.tac && innerHeight > innerWidth * 1.05);
  },
  /* calidad de las escenas pintadas: en el móvil más ligera, para no llenar la memoria */ calidad(t = 1.35, m = 0.85) {
    return Math.max(this.poca ? 0.55 : 0.7, Math.min(this.poca ? 0.62 : this.on ? m : t, this.llena() * (devicePixelRatio || 1)));
  },
  /* se cuenta con la pantalla entera, no con la ventana: así, al pasar a pantalla completa no hay que volver a pintar nada */ llena() {
    const a = Math.max(screen.width, screen.height),
      b = Math.min(screen.width, screen.height);
    return Math.max(escala, Math.min(a / 1600, b / 900));
  },
  /* pantalla completa y en horizontal donde el móvil lo permita (en iPhone se consigue añadiéndolo a la pantalla de inicio) */ completa() {
    if (!this.tac || this.fs || document.fullscreenElement || matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches) return;
    const e = document.documentElement,
      f = e.requestFullscreen || e.webkitRequestFullscreen;
    if (!f) return;
    this.fs = true;
    try {
      Promise.resolve(f.call(e, { navigationUI: 'hide' }))
        .then(() => screen.orientation?.lock?.('landscape'))
        .catch(() => {});
    } catch {}
  },
  /* la carta, enorme, con lo que se puede hacer con ella. b = {t: texto del botón, f: qué hace} */ lupa(id, b, nota) {
    this.cierra();
    const d = D[id];
    if (!d) return;
    const o = document.createElement('div');
    o.id = 'lupa';
    o.style.setProperty('--c', colorDe(id));
    o.innerHTML = `<div class="lc_">${cartaCol(id)}</div><div class="lt_"><h2>${d.n}</h2><p>${TIPO[d.k].n}${d.r ? ' · ' + RAR[d.r].n : ''}</p>${nota ? `<small>${nota}</small>` : ''}${b ? `<button class="btn pri" data-u>${b.t}</button>` : ''}<button class="btn" data-x>${b ? 'Volver' : 'Cerrar'}</button></div>`;
    o.onclick = (e) => {
      if (e.target.closest('[data-u]')) {
        this.cierra();
        b.f();
      } else if (!e.target.closest('.lc_')) {
        S.carta();
        this.cierra();
      }
    };
    $('#stage').append(o);
    S.carta();
  },
  cierra() {
    $('#lupa')?.remove();
  },
  /* en el móvil solo se guarda una escena pintada a la vez, y los dibujos sueltos se sueltan en cuanto están pintados */ solo(k) {
    if (!this.on && !this.poca) return;
    if (k !== 'calle') CALLE_ = null;
    if (k !== 'casa' && k !== 'porton' && k !== 'libro') {
      CASA_ = null;
      PORTON_ = null;
    }
    if (k !== 'libro') LIBRO_ = null;
    if (k !== 'vest') VEST_ = null;
  },
  olvida() {
    if (this.on || this.poca) for (const k in IMGS) delete IMGS[k];
  },
  /* una carta del duelo: qué se puede hacer con ella ahora */ accion_(c) {
    if (!G) return null;
    const j = G.j[G.turno];
    if (!j.hum) return null;
    if (j.mano.includes(c)) {
      if (G.guarda) return bloqueado ? null : { t: 'Guardarme esta' };
      return j.usos > 0 && !G.elige ? { t: 'Usar carta' } : null;
    }
    if (G.tienda) {
      const f = D[c.id].coste - j.luz;
      return f <= 0 && !bloqueado ? { t: `Comprar ${D[c.id].coste} ${ic('luz')}` } : { no: f > 0 ? `Te faltan ${f} monedas` : '' };
    }
    return null;
  },
  toca(c) {
    const a = this.accion_(c);
    this.lupa(c.id, a?.t ? { t: a.t, f: () => pulsa(c) } : null, a?.no || (a ? '' : 'Ahora no la puedes usar'));
    const j = G?.j[G.turno];
    if (j?.hum && j.mano.includes(c)) {
      const t = marcaN_($('#lupa'), j, c.id);
      if (t) {
        const e = document.createElement('small');
        e.textContent = t;
        $('#lupa .lt_ p').after(e);
      }
    }
  },
};
/* dedo sobre las cartas del duelo: tocar = ver de cerca, deslizar hacia arriba = usar */
(() => {
  let t = null;
  const fuera = () => {
    if (!t) return;
    t.e.classList.remove('lleva_');
    t.i.style.transform = '';
    t = null;
  };
  addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'mouse' || !G) return;
      const el = e.target.closest?.('#cards .card.hand');
      if (!el || el.classList.contains('dn')) return;
      const u = [...els].find((x) => x[1] === el)?.[0],
        c = G.j[G.turno]?.mano.find((x) => x.u === u);
      if (!c) return;
      t = { id: e.pointerId, x: e.clientX, y: e.clientY, e: el, i: el.querySelector('.in'), c, m: false };
    },
    { passive: true },
  );
  addEventListener(
    'pointermove',
    (e) => {
      if (!t || e.pointerId !== t.id) return;
      const dx = (e.clientX - t.x) / escala,
        dy = (e.clientY - t.y) / escala;
      if (!t.m && Math.hypot(dx, dy) < 26) return;
      t.m = true;
      t.e.classList.add('lleva_');
      t.i.style.transform = `translate(${dx}px,${dy}px) scale(1.12)`;
      t.e.classList.toggle('suelta_', dy < -150);
    },
    { passive: true },
  );
  addEventListener('pointerup', (e) => {
    if (!t || e.pointerId !== t.id) return;
    const dy = (e.clientY - t.y) / escala,
      c = t.c,
      m = t.m;
    t.e.classList.remove('suelta_');
    fuera();
    if (m) {
      MOV.arr = performance.now();
      if (dy < -150 && MOV.accion_(c)?.t) pulsa(c);
    }
  });
  addEventListener('pointercancel', fuera);
})();
/* dejar el dedo encima de cualquier carta quieta también la enseña de cerca */
(() => {
  let h = 0,
    x0 = 0,
    y0 = 0;
  addEventListener(
    'pointerdown',
    (e) => {
      clearTimeout(h);
      if (e.button > 0) return;
      const el = e.target.closest?.('.sc,.nc_,.mc_,.mzc_,.hz_,.tcar_');
      if (!el || el.closest('#lupa')) return;
      x0 = e.clientX;
      y0 = e.clientY;
      h = setTimeout(() => {
        const t = el.textContent,
          id = el.dataset.k && D[el.dataset.k] ? el.dataset.k : el.dataset.id || Object.keys(D).find((k) => t.includes(D[k].n));
        if (id) {
          MOV.arr = performance.now() + 400;
          MOV.lupa(id);
        }
      }, 430);
    },
    { passive: true },
  );
  addEventListener(
    'pointermove',
    (e) => {
      if (Math.hypot(e.clientX - x0, e.clientY - y0) > 10) clearTimeout(h);
    },
    { passive: true },
  );
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => clearTimeout(h));
  addEventListener(
    'click',
    (e) => {
      if (MOV.arr && performance.now() - MOV.arr < 350 && !e.target.closest('#lupa')) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true,
  );
})();
if (MOV.tac) {
  /* nada de zoom ni de menús del navegador en medio del duelo */ for (const k of ['gesturestart', 'contextmenu'])
    addEventListener(
      k,
      (e) => {
        if (!e.target.closest?.('input')) e.preventDefault();
      },
      { passive: false },
    );
  document.addEventListener(
    'touchmove',
    (e) => {
      if (
        !e.target.closest?.(
          '.lis_,.titl_,.favl_,.mzg_,.mzs_,.mzd_ .tipos,.pesl_,.tpe_,#ops,.rejc_,.todas,.maz,.grid,#botes,#rul,.ficha,.tipos,.desl_',
        )
      )
        e.preventDefault();
    },
    { passive: false },
  );
  /* al escribir, el juego sube para que el teclado no tape la casilla */ addEventListener('focusin', (e) => {
    if (!MOV.on || !e.target.matches?.('input')) return;
    MOV.pad = true;
    const r = e.target.getBoundingClientRect();
    document.body.style.transform = `translateY(${Math.round(Math.min(0, 26 - r.top))}px)`;
  });
  addEventListener('focusout', (e) => {
    if (!e.target.matches?.('input')) return;
    document.body.style.transform = '';
    MOV.pad = false;
    setTimeout(() => {
      scrollTo(0, 0);
      if (!MOV.pad) encaja();
    }, 80);
  });
  addEventListener('click', () => MOV.completa());
  const g = document.createElement('div');
  g.id = 'gira';
  g.innerHTML =
    '<svg viewBox="0 0 120 120" aria-hidden="true"><g class="tel_"><rect x="38" y="14" width="44" height="84" rx="8" fill="none" stroke="#fff" stroke-width="4"/><path d="M54 90h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M60 36Q60 52 76 52Q60 52 60 68Q60 52 44 52Q60 52 60 36Z" fill="#d9c2ff"/></g></svg><h2>Gira el móvil</h2><p>Expellio se juega en horizontal</p>';
  document.body.append(g);
}
/* zona grande para firmar con el dedo. Devuelve los trazos en las mismas medidas que el libro */
function firmaGrande(TR, k, listo) {
  const Z = 2.9,
    o = capaOv(
      `<div class="pad_"><h2>Firma con el dedo</h2><div class="lz2_"><canvas width="${AF * Z}" height="${BF * Z}"></canvas><span></span></div><div class="fin"><button class="btn" data-b>Borrar</button><button class="btn pri" data-l>Listo</button></div></div>`,
    );
  o.classList.add('opad_');
  const c = o.querySelector('canvas'),
    x = c.getContext('2d'),
    T = TR.map((t) => [...t]);
  x.scale(Z, Z);
  let act = null,
    ult = null;
  const pinta = () => {
      x.clearRect(0, 0, AF, BF);
      firma_(x, T, AURO[k][1], AURO[k][2]);
    },
    pos = (e) => {
      const r = c.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * AF, ((e.clientY - r.top) / r.height) * BF];
    };
  pinta();
  c.onpointerdown = (e) => {
    e.preventDefault();
    try {
      c.setPointerCapture(e.pointerId);
    } catch {}
    const [a, b] = pos(e);
    act = [Math.round(a), Math.round(b), 22];
    T.push(act);
    ult = [a, b, 2.2, e.timeStamp];
    pinta();
  };
  c.onpointermove = (e) => {
    if (!act) return;
    for (const g of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
      const [a, b] = pos(g),
        d = Math.hypot(a - ult[0], b - ult[1]);
      if (d < 2.2 || T.reduce((n, t) => n + t.length, 0) > 2400) continue;
      const w =
        Math.max(
          1.3,
          Math.min(
            5.4,
            (1.7 + 4 * Math.abs(Math.sin(Math.atan2(b - ult[1], a - ult[0]) + 0.7))) *
              (1 - 0.4 * Math.min(1, d / Math.max(1, g.timeStamp - ult[3]) / 1.2)),
          ),
        ) *
          0.4 +
        ult[2] * 0.6;
      act.push(Math.round(a), Math.round(b), Math.round(w * 10));
      ult = [a, b, w, g.timeStamp];
    }
    pinta();
  };
  c.onpointerup = c.onpointercancel = () => {
    act = null;
  };
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if ('b' in b.dataset) {
      T.length = 0;
      S.carta();
      pinta();
    } else {
      S.turno();
      o.remove();
      listo(T);
    }
  };
}

/* el dedo no acierta siempre justo ni se queda quieto: un toque corto vale aunque resbale un poco, y los botones de volver y las pestañas se pueden tocar también por su alrededor */
if (MOV.tac)
  (() => {
    let t = null;
    const mm = () =>
        (document.documentElement.clientWidth || innerWidth) /
        Math.max(
          320,
          innerWidth > innerHeight ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height),
        ) /* puntos de la página por cada punto de pantalla */,
      NO = '#dibujo,#pulso,#cards,form,.pad_,.play',
      busca = (x, y, el) => {
        if (el?.closest?.(NO + ',input')) return null;
        const b = el?.closest?.('button');
        if (b) return b.disabled ? null : b;
        /* lo que está encima de verdad manda: solo se ayuda si el botón más cercano es de la misma capa */ const k = 14 * mm();
        let m = null,
          d = k;
        for (const q of document.querySelectorAll('#stage .vol_,#stage [role=tab],#stage .mzt_ .btn,#tools button')) {
          if (q.disabled) continue;
          const r = q.getBoundingClientRect();
          if (!r.width) continue;
          const e = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
          if (e >= d) continue;
          const c = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
          if (c && q.contains(c)) {
            m = q;
            d = e;
          }
        }
        return m;
      };
    addEventListener(
      'touchstart',
      (e) => {
        t = null;
        if (e.touches.length > 1) return;
        const q = e.touches[0],
          b = busca(q.clientX, q.clientY, e.target);
        if (b) {
          let l = b.parentElement;
          while (
            l &&
            l !== document.body &&
            !(
              (l.scrollWidth > l.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(l).overflowX)) ||
              (l.scrollHeight > l.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(l).overflowY))
            )
          )
            l = l.parentElement;
          const sc = l && l !== document.body ? l : null;
          t = { b, x: q.clientX, y: q.clientY, h: e.timeStamp, k: (sc ? 11 : 26) * mm(), sc, s: sc && sc.scrollLeft + sc.scrollTop };
        }
      },
      { passive: true, capture: true },
    );
    addEventListener(
      'touchmove',
      (e) => {
        const q = e.touches[0];
        if (t && (e.touches.length > 1 || Math.hypot(q.clientX - t.x, q.clientY - t.y) > t.k)) t = null;
      },
      { passive: true, capture: true },
    );
    addEventListener('touchcancel', () => (t = null), { capture: true });
    addEventListener(
      'touchend',
      (e) => {
        const u = t;
        t = null;
        if (
          !u ||
          !e.cancelable ||
          !u.b.isConnected ||
          u.b.disabled ||
          e.timeStamp - u.h > 1100 ||
          (u.sc && Math.abs(u.sc.scrollLeft + u.sc.scrollTop - u.s) > 3)
        )
          return;
        /* se pulsa aquí y el navegador ya no lo repite */ e.preventDefault();
        document.activeElement?.matches?.('input') && document.activeElement.blur();
        u.b.click();
      },
      { passive: false, capture: true },
    );
  })();
