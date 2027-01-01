/* ═════════════ DUELO CON UN AMIGO ═════════════
   Los dos ordenadores juegan el mismo duelo a la vez. Solo se mandan las decisiones (qué carta, a quién, cómo ha salido el dibujo…), numeradas y en orden;
   el azar sale de una semilla común, así que a los dos les pasa exactamente lo mismo. Los mensajes van por un canal de Supabase con el nombre de la sala. */
const RED_V = 7,
  LETRAS_ = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789',
  codigo_ = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => LETRAS_[b % LETRAS_.length]).join('');
/* un canal: avisa de lo que llega y se vuelve a conectar solo si se cae */
function canal_(tema, alLlegar, alCambiar) {
  let w = null,
    ref = 0,
    vivo = true,
    lat = 0,
    ok = false,
    esp = 800;
  const pon = (v) => {
      if (ok !== v) {
        ok = v;
        alCambiar?.(v);
      }
    },
    T = 'realtime:' + tema,
    envia = (event, payload, topic = T) => {
      if (w?.readyState === 1) w.send(JSON.stringify({ topic, event, payload, ref: String(++ref) }));
    };
  const abre = () => {
    if (!vivo) return;
    try {
      w = new WebSocket(NUBE.ws);
    } catch {
      return setTimeout(abre, esp);
    }
    const este = w;
    w.onopen = () => {
      envia('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false } });
      clearInterval(lat);
      lat = setInterval(() => envia('heartbeat', {}, 'phoenix'), 22000);
    };
    w.onmessage = (e) => {
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m.topic !== T) return;
      if (m.event === 'phx_reply' && m.payload?.status === 'ok' && !ok) {
        esp = 800;
        pon(true);
      } else if (m.event === 'phx_error' || m.event === 'phx_close' || (m.event === 'phx_reply' && m.payload?.status === 'error')) {
        este.close();
      } else if (m.event === 'broadcast') alLlegar(m.payload?.payload || {});
    };
    w.onclose = () => {
      if (w !== este) return;
      clearInterval(lat);
      pon(false);
      if (vivo) setTimeout(abre, (esp = Math.min(6000, esp * 1.6)));
    };
    w.onerror = () => {};
  };
  abre();
  return {
    manda: (d) => envia('broadcast', { type: 'broadcast', event: 'm', payload: d }),
    cierra() {
      vivo = false;
      clearInterval(lat);
      envia('phx_leave', {});
      const k = w;
      w = null;
      setTimeout(() => k?.close(), 150);
    },
  };
}
/* dados iguales para los dos */ const dados_ = (s) => {
  let a = s >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
let DADO_ = null;
/* lo que el otro necesita saber de ti, y lo que se acepta de él: nada raro puede colarse en el duelo */
const fichaDuelo = () => {
  const p = sel.p[0];
  return {
    nom: p.nom,
    casa: p.casa,
    fam: p.fam,
    tit: miTit_(),
    mago: p.mago,
    def: p.def || {},
    maz: COL.maz[0],
    id: CUENTA.tipo === 'cuenta' ? NUBE.ses?.id : null,
    niv: nivelJ(),
  };
};
function saneaFicha(f) {
  const casa = CASAS[f?.casa] ? f.casa : 'clar',
    mago = saneaMago(f?.mago);
  if (f?.mago?.sinv) mago.sinv = 1;
  const maz = {};
  for (const [r, n] of Object.entries(CUPO)) {
    const L = [...new Set(Array.isArray(f?.maz?.[r]) ? f.maz[r] : [])].filter((k) => COLECC.includes(k) && HUE(k) === r).slice(0, n);
    for (const k of COLECC) if (L.length < n && HUE(k) === r && !D[k].b && !L.includes(k)) L.push(k);
    maz[r] = L;
  }
  return {
    nom: String(f?.nom || 'Mago').slice(0, 12),
    casa,
    fam: MASC.some((m) => m[0] === f?.fam) ? f.fam : 'gato',
    tit: titOk_(f?.tit),
    mago,
    def: { clar: +!!f?.def?.clar, oscu: +!!f?.def?.oscu },
    maz,
    id: typeof f?.id === 'string' && /^[0-9a-f-]{36}$/.test(f.id) ? f.id : null,
    niv: Math.max(1, Math.min(99, f?.niv | 0)),
  };
}
const SALA = {
  cod: null,
  host: false,
  c: null,
  otro: null,
  meta: 2,
  poc: false,
  sem: 0,
  listo: false,
  n: 0,
  mios: [],
  suyos: new Map(),
  sig: 0,
  esperan: [],
  visto: 0,
  t: 0,
  ui: null,
  fin_: null,
  rev: [false, false],
  abre(cod, host, meta, poc) {
    this.cierra();
    Object.assign(this, {
      cod,
      host,
      meta: metaOk(meta),
      poc: !!poc,
      otro: null,
      listo: false,
      n: 0,
      rev: [false, false],
      quien: codigo_(8),
      suyo: null,
      nacio: Date.now(),
    });
    this.limpia_();
    this.c = canal_(
      'expellio-' + cod,
      (m) => this.llega(m),
      (ok) => {
        this.ui?.(ok ? 'espera' : 'sinred');
        if (ok) this.saluda();
      },
    );
    this.t = setInterval(() => this.late(), 2500);
  },
  limpia_() {
    this.mios = [];
    this.suyos = new Map();
    this.sig = 0;
    this.esperan = [];
    this.visto = performance.now();
  },
  saluda() {
    this.c?.manda({ k: 'hola', q: this.quien, v: RED_V, h: this.host, f: fichaDuelo(), m: this.meta });
  },
  late() {
    if (!this.c) return;
    if (!this.listo) return this.saluda();
    this.c.manda({ k: 'late', q: this.quien, d: this.n, n: this.mios.length, r: this.sig });
    const calla = (performance.now() - this.visto) / 1000;
    if (G?.red && !G.fin) {
      if (calla > 75) this.fuera(`${this.otro.nom} ha perdido la conexión`);
      else if (calla > 14) this.cartel(`Esperando a ${this.otro.nom}…`, 'Parece que se ha quedado sin conexión');
      else this.cartel();
    }
  },
  /* mensajes del otro */ llega(m) {
    if (!m || m.q === this.quien || typeof m.q !== 'string') return;
    if (m.k === 'hola') {
      if (this.suyo && m.q !== this.suyo) {
        /* ya somos dos */ this.c.manda({ k: 'llena', q: this.quien, a: m.q });
        return;
      }
      if (m.h === this.host) return;
      if (m.v !== RED_V) {
        this.ui?.('version');
        return;
      }
      const nuevo = !this.suyo;
      this.suyo = m.q;
      this.visto = performance.now();
      this.otro = saneaFicha(m.f);
      if (nuevo) this.saluda();
      if (this.host && !this.listo) {
        this.sem = (Math.random() * 2 ** 32) >>> 0;
        this.c.manda({ k: 'ya', q: this.quien, s: this.sem, m: this.meta, p: this.poc, d: 0 });
        this.empieza();
      } else if (this.host)
        /* sigue saludando: no le llegó la señal de empezar */ this.c.manda({
          k: 'ya',
          q: this.quien,
          s: this.sem,
          m: this.meta,
          p: this.poc,
          d: this.n,
        });
      return;
    }
    if (m.k === 'llena' && m.a === this.quien && !this.listo) {
      this.ui?.('llena');
      return;
    }
    if (m.q !== this.suyo) return;
    this.visto = performance.now();
    if (m.k === 'ya') {
      if (!this.host && (!this.listo || m.d > this.n)) {
        this.sem = m.s >>> 0;
        this.meta = metaOk(m.m);
        this.poc = !!m.p;
        this.n = m.d | 0;
        this.empieza();
      }
    } else if (m.k === 'j' && m.d === this.n) {
      if (m.i >= this.sig && !this.suyos.has(m.i)) this.suyos.set(m.i, m.x);
      this.reparte();
      /* hay un hueco: se pide enseguida */ if (m.i > this.sig && !this.suyos.has(this.sig))
        this.c.manda({ k: 'late', q: this.quien, d: this.n, n: this.mios.length, r: this.sig });
    } else if (m.k === 'late') {
      if (!this.host && m.d > this.n) {
        /* me he perdido la señal de empezar */ this.c.manda({ k: 'otra', q: this.quien });
        return;
      }
      if (m.d !== this.n) return;
      /* le faltan mensajes míos: se los repito */ for (let i = m.r; i < this.mios.length && i < m.r + 40; i++)
        this.c.manda({ k: 'j', q: this.quien, d: this.n, i, x: this.mios[i] });
    } else if (m.k === 'otra' && this.host) this.c.manda({ k: 'ya', q: this.quien, s: this.sem, m: this.meta, p: this.poc, d: this.n });
    else if (m.k === 'rev' && m.d === this.n) {
      this.rev[1] = true;
      this.ui?.('rev');
      this.otraVez();
    } else if (m.k === 'nulo') this.fuera('Los dos duelos se han descuadrado', true);
    else if (m.k === 'adios') this.fuera(`${this.otro?.nom || 'Tu amigo'} se ha ido`);
  },
  empieza() {
    this.listo = true;
    this.rev = [false, false];
    this.limpia_();
    this.ui?.('ya');
    this.ui = null;
    duelo({ rival: this.otro, host: this.host, sem: this.sem, meta: this.meta, poc: this.poc });
  },
  /* lo que decido yo sale numerado; lo suyo se lee en el mismo orden */ di(...x) {
    if (!G?.red) return;
    this.mios.push(x);
    this.c?.manda({ k: 'j', q: this.quien, d: this.n, i: this.mios.length - 1, x });
  },
  lee(tipo) {
    const id = juego;
    return new Promise((ok, no) => {
      this.esperan.push({
        ok: (x) => {
          if (id !== juego) return no('fin');
          if (tipo && x[0] !== tipo) {
            this.fuera('Los dos duelos se han descuadrado', true);
            return no('fin');
          }
          ok(x);
        },
        no,
      });
      this.reparte();
    });
  },
  reparte() {
    while (this.esperan.length && this.suyos.has(this.sig)) {
      const x = this.suyos.get(this.sig);
      this.suyos.delete(this.sig++);
      this.esperan.shift().ok(x);
    }
  },
  cartel(t, s) {
    let e = $('#redav');
    if (!t) {
      e?.remove();
      return;
    }
    if (!e) {
      e = document.createElement('div');
      e.id = 'redav';
      $('#stage').append(e);
    }
    e.innerHTML = `<b>${limpio(t)}</b><small>${limpio(s || '')}</small>`;
  },
  /* el otro se va: si el duelo seguía, lo ganas tú */ fuera(t, nulo) {
    this.cartel();
    const jug = G?.red && !G.fin,
      otro = this.otro,
      sala = this.sala();
    if (!this.c) return;
    if (!jug) {
      this.ui?.('fuera');
      const r = $('.ov [data-rev]');
      if (r) {
        r.disabled = true;
        r.textContent = 'Se ha ido';
      }
      this.corta_();
      return;
    }
    if (nulo) this.c.manda({ k: 'nulo', q: this.quien });
    juego++;
    G.fin = true;
    bloqueado = true;
    finTurno = null;
    this.corta_();
    if (!nulo) {
      apuntaDuelo(sala, otro, true);
      CUENTA.acaba(true, true);
    }
    CINE.limpia();
    document.querySelectorAll('.ov,#dibujo,#pulso').forEach((e) => e.remove());
    $('#stage').classList.remove('noche', 'dibujando');
    const o = capaOv(
      `<div class="falta_ avi_"><h2>${nulo ? 'Duelo anulado' : '¡Has ganado!'}</h2><p>${limpio(t)}.</p><button class="btn pri" data-n>Volver al menú</button></div>`,
    );
    const b = o.querySelector('button');
    b.onclick = () => titulo();
    b.focus({ preventScroll: true });
  },
  sala() {
    return `${this.cod}-${this.nacio_ || ''}${this.sem.toString(36)}-${this.n}`;
  },
  /* revancha: cuando los dos quieren */ pide() {
    this.rev[0] = true;
    this.c?.manda({ k: 'rev', q: this.quien, d: this.n });
    this.otraVez();
  },
  otraVez() {
    if (!this.rev[0] || !this.rev[1] || !this.host) return;
    this.n++;
    this.sem = (Math.random() * 2 ** 32) >>> 0;
    this.c.manda({ k: 'ya', q: this.quien, s: this.sem, m: this.meta, p: this.poc, d: this.n });
    this.empieza();
  },
  corta_() {
    const c = this.c;
    this.c = null;
    clearInterval(this.t);
    this.esperan = [];
    this.ui = null;
    this.listo = false;
    c?.cierra();
    this.suyo = null;
  },
  cierra() {
    if (!this.c) return;
    this.c.manda({ k: 'adios', q: this.quien });
    this.cartel();
    this.corta_();
  },
};
addEventListener('pagehide', () => SALA.cierra());
/* el cerebro del rival cuando es tu amigo: hace lo que va llegando */
const LEJ = {
  ofrece: async (j) => j.aliados[(await SALA.lee('s'))[1]] || j.aliados[0],
  elige: async () => (await SALA.lee('e'))[1] | 0,
  destierra: async (q) => q[(await SALA.lee('q'))[1]] || null,
  responde: async () => !!(await SALA.lee('r'))[1],
  defiende: async () => !!(await SALA.lee('p'))[1],
  traza: async () => {
    const q = (await SALA.lee('t'))[1];
    return q === 'perf' || q === 'bien' ? q : 'flojo';
  },
  blanco: async (j) => {
    const i = (await SALA.lee('b'))[1];
    return i >= 0 ? rival(j).aliados[i] || null : null;
  },
  async turno(j) {
    for (;;) {
      const [k, v] = await SALA.lee();
      if (k === 'f') return;
      if (G.ronda_fin || G.fin) continue;
      if (k === 'j') {
        const c = j.mano[v];
        if (c) await juega(j, c);
      } else if (k === 'c') {
        const c = v < 0 ? G.archivo.at(-1) : G.claustro[v];
        if (c && D[c.id].coste <= j.luz) await compra(j, c);
      } else if (k === 'o') {
        const p = POCIONES[v];
        if (p && G.red?.poc) await bebe(p[0], j);
      } else if (k === 'd') {
        if (!j.usado && j.carga >= CARGA) await definitivo(j);
      } else if (k === 'x') {
        if (j.cambio) {
          j.cambio = 0;
          otrasCartas();
          pinta();
        }
      } else if (k === 'g') {
        const c = j.mano[v];
        if (c) {
          j.mano.splice(v, 1);
          j.guarda = c;
        }
        j.desc.push(...j.mano);
        j.mano = [];
        S.carta();
        pinta();
        await W(300);
      } else {
        SALA.fuera('Los dos duelos se han descuadrado', true);
        throw 'fin';
      }
    }
  },
};
/* y el tuyo: decides igual que siempre, y además se lo cuenta */
const YOR = {
  ofrece: async (j, c) => {
    const a = await YO.ofrece(j, c);
    SALA.di('s', j.aliados.indexOf(a));
    return a;
  },
  elige: async (v, j, c) => {
    const i = await YO.elige(v, j, c);
    SALA.di('e', i);
    return i;
  },
  destierra: async (q, j) => {
    const x = await YO.destierra(q, j);
    SALA.di('q', q.indexOf(x));
    return x;
  },
  responde: async (...a) => {
    const v = await YO.responde(...a);
    SALA.di('r', +v);
    return v;
  },
  defiende: async (...a) => {
    const v = await YO.defiende(...a);
    SALA.di('p', +v);
    return v;
  },
  blanco: async (j, n, solo) => {
    const a = await YO.blanco(j, n, solo);
    SALA.di('b', a ? rival(j).aliados.indexOf(a) : -1);
    return a;
  },
  async turno(j) {
    await YO.turno(j);
    SALA.di('f');
  },
};
/* la ventana: crear un código o escribir el de tu amigo */
const enlace_ = (c) => location.origin + location.pathname + '?sala=' + c;
function conAmigo(M, volver, cod) {
  M.className = 'menu cambia antes red_';
  let meta = sel.meta,
    poc = false,
    cerrada = false,
    reta_ = cod?.reta || null;
  const caja = (h) => {
      M.innerHTML = `<div class="caja">${h}</div>`;
    },
    fuera = () => {
      cerrada = true;
      SALA.ui = null;
      SALA.cierra();
      M.onclick = null;
      volver();
    };
  const regl_ = () =>
      `<div class="dos_ am2_"><div><h3>Gana quien tire al otro</h3>${caidas_(meta)}</div><div><h3>Pociones</h3><div class="fila_">${[
        [0, 'No'],
        [1, 'Sí'],
      ]
        .map(([v, t]) => `<button data-po="${v}" aria-pressed="${!!v === poc}">${t}</button>`)
        .join('')}</div></div></div>`,
    yo_ = sel.p[0],
    /* con qué vas: tu definitivo y tu mazo */ mio_ = () =>
      `<div class="mio_"><h3>Tu definitivo</h3>${defs_(yo_)}<div class="lmz_"><h3>Tu mazo</h3>${eligeM_()}</div></div>`;
  const inicio = () => {
    SALA.cierra();
    if (reta_)
      return caja(
        `<h3 class="tr_">Retas a ${limpio(reta_.nombre)}</h3>${mio_()}${regl_()}<button class="btn pri gra_" data-crea>Enviar reto</button><button class="btn" data-v>Volver</button>`,
      );
    caja(
      `${clubT_('ami')}<div class="dosc_"><div>${mio_()}${regl_()}</div><div class="dcha_"><button class="btn pri gra_" data-crea>Crear sala</button><div class="o_"><span>o entra en la de tu amigo</span></div><form class="cod_"><input maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CÓDIGO" aria-label="Código de la sala"><button class="btn">Entrar</button></form><p class="av_" role="alert"></p></div></div><button class="btn" data-v>Volver</button>`,
    );
    const f = M.querySelector('form'),
      I = f.querySelector('input');
    I.onkeydown = (e) => e.stopPropagation();
    I.oninput = () => {
      I.value = I.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      M.querySelector('.av_').textContent = '';
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      const c = I.value.trim().toUpperCase();
      if (c.length !== 5) {
        M.querySelector('.av_').textContent = 'El código tiene 5 letras';
        S.mal();
        return;
      }
      entra(c);
    };
  };
  const pie = '<p class="av_" role="status"></p><button class="btn" data-v2>Cancelar</button>',
    av = (t) => {
      const e = M.querySelector('.av_');
      if (e) e.textContent = t;
    };
  const crea_ = (c0) => {
    const c = c0 || codigo_(5);
    caja(
      `<h3 class="tr_">Tu sala</h3><p>Pásale este código a tu amigo. En cuanto entre, empieza el duelo.</p><div class="num_" aria-label="Código">${[...c].map((l) => `<b>${l}</b>`).join('')}</div><div class="fin_"><button class="btn" data-cc="${c}">Copiar código</button><button class="btn pri" data-ce="${c}">${navigator.share && MOV.tac ? 'Enviar enlace' : 'Copiar enlace'}</button></div>${pie}`,
    );
    SALA.abre(c, true, meta, poc);
    if (reta_) AMI.manda(reta_.id, { k: 'reto', c });
    SALA.ui = (k) =>
      av(
        k === 'espera'
          ? 'Esperando a tu amigo…'
          : k === 'sinred'
            ? 'Conectando…'
            : k === 'version'
              ? 'Tu amigo tiene otra versión del juego: que recargue la página'
              : k === 'fuera'
                ? 'Tu amigo se ha ido'
                : '',
      );
    av('Conectando…');
  };
  /* te han invitado: antes de entrar, eliges con qué */ const invita = (c) => {
    caja(
      `<h3 class="tr_">Te esperan en la sala</h3><div class="num_">${[...c].map((l) => `<b>${l}</b>`).join('')}</div>${mio_()}<button class="btn pri gra_" data-en="${c}">¡Al duelo!</button><button class="btn" data-v>Volver</button>`,
    );
    M.querySelector('[data-en]').focus({ preventScroll: true });
  };
  const entra = (c) => {
    caja(`<h3 class="tr_">Entrando en la sala</h3><div class="num_">${[...c].map((l) => `<b>${l}</b>`).join('')}</div>${pie}`);
    SALA.abre(c, false);
    const t = setTimeout(() => {
      if (!cerrada && SALA.cod === c && !SALA.listo && SALA.c) av('No hay nadie en esa sala todavía. Mira que el código esté bien');
    }, 9000);
    SALA.ui = (k) => {
      if (k === 'ya') clearTimeout(t);
      av(
        k === 'espera'
          ? 'Buscando a tu amigo…'
          : k === 'sinred'
            ? 'Conectando…'
            : k === 'llena'
              ? 'En esa sala ya hay dos jugadores'
              : k === 'version'
                ? 'Tienes otra versión del juego: recarga la página'
                : k === 'fuera'
                  ? 'Tu amigo se ha ido'
                  : '',
      );
    };
    av('Conectando…');
  };
  M.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      return fuera();
    }
    if ('v2' in d) {
      S.carta();
      SALA.ui = null;
      return inicio();
    }
    if (d.club) {
      if (d.club !== 'ami') {
        cerrada = true;
        SALA.ui = null;
        SALA.cierra();
        aClub_(d.club, M, volver);
      }
      return;
    }
    if (d.pa || d.po) {
      if (d.pa) meta = metaOk(meta + +d.pa);
      else poc = d.po === '1';
      S.carta();
      const e = M.querySelector('.am2_');
      e.outerHTML = regl_();
      M.querySelector(d.pa ? `[data-pa="${d.pa}"]` : `[data-po="${d.po}"]`)?.focus({ preventScroll: true });
      return;
    }
    if (d.d || d.mzp) {
      if (d.mzp) pasaM_(+d.mzp);
      else {
        yo_.def = { ...yo_.def, [yo_.casa]: +d.d };
        mem.set('mago2.0', JSON.stringify(yo_));
      }
      S.carta();
      M.querySelector('.mio_').outerHTML = mio_();
      M.querySelector(d.mzp ? `[data-mzp="${d.mzp}"]` : `[data-d="${d.d}"]`)?.focus({ preventScroll: true });
      return;
    }
    if (d.en) {
      S.luz();
      return entra(d.en);
    }
    if ('crea' in d) {
      S.luz();
      return crea_();
    }
    const cop = d.cc || d.ce;
    if (cop) {
      S.luz();
      const t = d.ce ? enlace_(cop) : cop;
      if (d.ce && navigator.share && MOV.tac) {
        navigator.share({ title: 'Expellio', text: `Te reto a un duelo en Expellio. Sala: ${cop}`, url: t }).catch(() => {});
        return;
      }
      const ok = () => {
        const x = b.textContent;
        b.textContent = '¡Copiado!';
        setTimeout(() => {
          if (b.isConnected) b.textContent = x;
        }, 1400);
      };
      navigator.clipboard?.writeText(t).then(ok, () => av(t));
    }
  };
  cod?.crea ? crea_(cod.crea) : cod?.entra ? invita(cod.entra) : inicio();
}
/* se entra con un enlace: …?sala=ABCDE */ let SALA_URL = (new URLSearchParams(location.search).get('sala') || '').toUpperCase();
if (!/^[A-Z0-9]{5}$/.test(SALA_URL)) SALA_URL = '';
if (SALA_URL) history.replaceState(null, '', location.pathname);
