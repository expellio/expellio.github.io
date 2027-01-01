/* ═════════════ LA TIENDA DE CARTAS ═════════════ tu primer mazo y los compañeros (gato, rata, lechuza) */
const BASICAS = ['fregar', 'guardia', 'apuntes', 'infusion'];
/* qué toca después de una compra mientras aprendes */
const sigue_ = () =>
  equipo()
    ? { h: '¡Ya lo tienes todo!', b: 'Volver al menú', f: () => (conOrden() ? titulo() : castillo()) }
    : { h: '¡Es tuyo!', b: 'Seguir comprando', f: () => mercado() };
const PNAI = (v) =>
  etapa() < 3
    ? ''
    : `<div class="pest_ tpe_" role="tablist">${[
        ['cartas', 'Cartas'],
        ['comp', 'Mascotas'],
      ]
        .map(
          ([k, t]) =>
            `<button role="tab" aria-selected="${k === v}" data-pn="${k}">${t}${NUEVO.de(k === 'comp' ? 'mascotas' : 'cartas').length ? NUEVO.p : ''}</button>`,
        )
        .join('')}</div>`;
function naipes(vista = 'cartas') {
  if (etapa() === 3) return vista === 'cartas' ? catalogo() : jaulas();
  limpia();
  const vest = vestuario();
  MUSICA.pon('mercado');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr tie poc nai';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[0],
    M = S3.magos[0],
    TI = TINTAS[p.mago.tinta].c;
  let toca = conMazo() ? (MASC.find((m) => !tengoO('fam_' + m[0])) || MASC[0])[0] : 'mazo',
    hecho = null;
  TI.forEach((c, i) => s.style.setProperty('--c' + i, c));
  vest.tinta(TI).catch(() => {});
  S3.pon(1, { x: 2600, ver: false });
  M.viste(p.mago);
  M.dis = M.disO = 1;
  S3.base = { x: 110, y: 688, w: 740, h: 149 };
  S3.pon(0, { x: 480, y: 746, s: 1.46 });
  S3.salta(0);
  const sobre_ = (k) => `<div class="maz_ ${k}"><i></i><i></i><b>${INSIG_(ORD?.c)}</b></div>`;
  s.innerHTML = `<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">Cartas</h2><div class="bol_" role="status" aria-label="Tus monedas">${mon_(BOL.m)}</div><div class="fras_ vit_" aria-hidden="true"><div class="ex_"></div><u></u></div><div id="panel">${PNAI('comp')}<div id="ops"></div><div class="caja_" aria-live="polite"></div></div>`;
  const q = (x) => s.querySelector(x);
  const precio_ = () => (toca === 'mazo' ? P_MAZO : pFam()),
    suyo = () => (toca === 'mazo' ? conMazo() : tengoO('fam_' + toca));
  const pinta = (anima) => {
    const e1 = !conMazo();
    q('#ops').innerHTML =
      `${etapa() === 3 && !e1 ? '' : `<h3>Tu mazo</h3><button class="op nai_" data-id="mazo" aria-pressed="${toca === 'mazo'}">${sobre_('chi_')}<span><b>Mazo inicial</b><small>12 hechizos, 3 aliados y 8 cartas básicas</small></span><em class="pre">${e1 ? mon_(P_MAZO) : 'Lo tienes'}</em></button>`}<h3>Tu compañero</h3><div class="jar_ comp_">${MASC.map(
        ([k, t], i) => {
          const mio = tengoO('fam_' + k);
          return jaula_(k, i, {
            mia: mio,
            off: e1,
            sel: toca === k,
            txt: e1 ? CANDADO + 'Primero, el mazo' : mio ? (p.fam === k ? 'Va contigo' : 'Es tuya') : mon_(pFam()),
          });
        },
      ).join('')}</div>`;
    const X = q('.ex_');
    X.innerHTML = toca === 'mazo' ? sobre_(conMazo() ? '' : 'late_m') : `<div class="cgr_">${cartaCol(toca)}</div>`;
    if (anima && !quieto)
      X.animate(
        [
          { opacity: 0, transform: 'translateY(34px) scale(.9) rotate(-4deg)' },
          { opacity: 1, transform: 'translateY(-8px) scale(1.02) rotate(1.5deg)', offset: 0.6 },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1)' },
      );
    const c = q('.caja_'),
      f = precio_() - BOL.m;
    if (hecho) {
      c.innerHTML = `<h3>${hecho.h}</h3><button class="btn pri" data-s>${hecho.b}</button>`;
      return;
    }
    c.innerHTML = `<h3>${toca === 'mazo' ? 'Mazo inicial' : D[toca].n}</h3>${suyo() ? (toca === 'mazo' ? '<button class="btn" data-ver>Ver mis cartas</button>' : `<button class="btn ${p.fam === toca ? '' : 'pri'}" data-u ${p.fam === toca ? 'disabled' : ''}>${p.fam === toca ? 'Va contigo' : 'Que venga conmigo'}</button>`) : f > 0 ? `<div class="falta">Te faltan ${mon_(f)}</div>` : etapa() < 3 && toca !== 'mazo' && conMasc() ? '<div class="falta">Después podrás tener más</div>' : `<button class="btn pri" data-c>Comprar ${mon_(precio_())}</button>`}`;
  };
  const guarda = () => mem.set('mago2.0', JSON.stringify(p));
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      mercado();
      return;
    }
    if (d.pn) {
      S.carta();
      naipes(d.pn);
      return;
    }
    if ('s' in d) {
      S.turno();
      hecho.f();
      return;
    }
    if ('ver' in d) {
      S.carta();
      coleccion();
      return;
    }
    if (d.id) {
      hecho = null;
      const otra = toca !== d.id;
      toca = d.id;
      S.carta();
      pinta(otra);
      q(`[data-id=${toca}]`)?.focus({ preventScroll: true });
      return;
    }
    if ('u' in d) {
      p.fam = toca;
      guarda();
      S.turno();
      pinta();
      return;
    }
    if ('c' in d) {
      const n = precio_();
      if (suyo() || BOL.m < n) return;
      BOL.m -= n;
      BOL.c[toca === 'mazo' ? 'mazo_1' : 'fam_' + toca] = 1;
      if (toca !== 'mazo') p.fam = toca;
      guardaBol();
      compro(n);
      guarda();
      SONT.compra();
      q('.bol_').innerHTML = mon_(BOL.m);
      q('.bol_').animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 380 });
      if (toca === 'mazo')
        abreMazo(() => {
          toca = (MASC.find((m) => !tengoO('fam_' + m[0])) || MASC[0])[0];
          if (conMasc()) hecho = etapa() < 3 ? sigue_() : null;
          pinta(true);
          q('.comp_ button,.caja_ button')?.focus({ preventScroll: true });
        });
      else {
        fx.burst(480, 420, [colorDe(toca), '#fff', claro('oscu')], 70, 460);
        if (etapa() < 3) hecho = sigue_();
      }
      pinta(toca !== 'mazo');
      if (toca !== 'mazo') q('.caja_ button')?.focus({ preventScroll: true });
    }
  };
  pinta();
}
const INSIG_ = (o) =>
  `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 18Q100 100 182 100Q100 100 100 182Q100 100 18 100Q100 100 100 18Z" fill="#fff"/><circle cx="100" cy="100" r="72" fill="none" stroke="#fff" stroke-width="3"/></svg>`;
/* se abre el mazo: las cartas salen por tandas, y al final se ven todas juntas */
function abreMazo(fin) {
  const Z = MAZO0[0],
    T = [
      ['c', '3 hechizos comunes'],
      ['r', '3 hechizos raros'],
      ['e', '3 hechizos élite'],
      ['l', '3 hechizos legendarios'],
      ['a', '3 aliados'],
    ].map(([k, t]) => [t, Z[k], k]);
  T.push(['Y las básicas, para empezar', BASICAS, 'b']);
  const o = capaOv(
    '<h2>Toca tu mazo para abrirlo</h2><button class="paq" aria-label="Abrir el mazo"><i class="s1"></i><i class="s2"></i>' +
      INSIG_() +
      '</button><div class="tanda_"></div><p class="sub_"></p>',
  );
  o.classList.add('amz_');
  const h = o.querySelector('h2'),
    X = o.querySelector('.tanda_'),
    sub = o.querySelector('.sub_'),
    id = juego;
  let n = -1,
    reloj = 0;
  const todas = () => {
    clearTimeout(reloj);
    n = 99;
    h.textContent = 'Tu primer mazo';
    sub.textContent = 'Los hechizos fuertes te irán llegando según avance el duelo';
    X.className = 'tanda_ todas_m';
    X.innerHTML = [...T.flatMap((t) => t[1])].map((k, i) => `<div class="mc_" style="--i:${i}">${cartaCol(k)}</div>`).join('');
    S.perfecto?.();
    campanas([659, 784, 988, 1319], 0.08, { d: 1.1, v: 0.045 });
    const b = document.createElement('button');
    b.className = 'btn pri';
    b.textContent = '¡Me gusta!';
    b.onclick = (e) => {
      e.stopPropagation();
      S.turno();
      o.remove();
      fin();
    };
    o.append(b);
    b.focus({ preventScroll: true });
  };
  const otra = () => {
    clearTimeout(reloj);
    if (id !== juego || !o.isConnected) return;
    if (++n >= T.length) return todas();
    const [t, L, k] = T[n],
      g = KR[k] || (k === 'a' ? TIPO.ali.c : '#c9b8f0');
    h.textContent = t;
    sub.textContent = 'Toca para seguir';
    X.className = 'tanda_';
    X.style.setProperty('--g', g);
    X.innerHTML = L.map((c, i) => `<div class="mc_" style="--i:${i};--x:${(L.length - 1) / 2 - i}">${cartaCol(c)}</div>`).join('');
    S.carta();
    S.rara('el'.includes(k) ? k : 'r');
    fx.burst(800, 470, [g, '#fff'], { c: 20, r: 40, e: 80, l: 130 }[k] || 30, { c: 260, r: 380, e: 560, l: 760 }[k] || 300);
    reloj = setTimeout(otra, quieto ? 2600 : 2300);
  };
  o.querySelector('.paq').onclick = function (e) {
    e.stopPropagation();
    if (n >= 0 || this.classList.contains('ab')) return;
    this.classList.add('ab');
    S.sobre();
    fx.burst(800, 430, ['#c98bff', '#66e0ff', '#fff'], 110, 820);
    setTimeout(() => {
      this.remove();
      otra();
    }, 480);
  };
  o.onclick = () => {
    if (n >= 0 && n < T.length) otra();
  };
  o.querySelector('.paq').focus({ preventScroll: true });
}
/* todas las cartas: se filtran por tipo y por rareza. Los hechizos y aliados van a tu mazo; el resto sale en la tienda del duelo */
const FNAI = { tipo: '', rar: '', mias: false, nue: false };
function catalogo() {
  limpia();
  NUEVO.entra('cartas');
  const vest = vestuario();
  MUSICA.pon('mercado');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr tie poc nai cat_';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const M = S3.magos[0],
    TI = TINTAS[sel.p[0].mago.tinta].c;
  let toca = null,
    comprada = null;
  TI.forEach((c, i) => s.style.setProperty('--c' + i, c));
  vest.tinta(TI).catch(() => {});
  S3.pon(1, { x: 2600, ver: false });
  M.viste(sel.p[0].mago);
  M.dis = M.disO = 1;
  S3.base = { x: 110, y: 688, w: 740, h: 149 };
  S3.pon(0, { x: 480, y: 746, s: 1.46 });
  S3.salta(0);
  s.innerHTML = `<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">Cartas</h2><div class="bol_" role="status" aria-label="Tus monedas">${mon_(BOL.m)}</div><div class="fras_ vit_"><div class="ex_"></div><u></u></div><div id="panel">${PNAI('cartas')}<div class="tipos fti_"></div><div class="tipos fra_"></div><div id="ops" class="rejc_"></div><div class="caja_" aria-live="polite"></div></div>`;
  const q = (x) => s.querySelector(x),
    O = 'crel',
    lista = () =>
      COLECC.filter(
        (k) =>
          D[k].k !== 'ali' &&
          (!FNAI.nue || RECIEN.includes(k)) &&
          (FNAI.mias || FNAI.nue || !tengo(k)) &&
          (!FNAI.tipo || D[k].k === FNAI.tipo) &&
          (!FNAI.rar || D[k].r === FNAI.rar),
      ).sort((a, b) => O.indexOf(D[a].r) - O.indexOf(D[b].r) || D[a].k.localeCompare(D[b].k) || D[a].coste - D[b].coste);
  const grande = (anima) => {
    const X = q('.ex_');
    X.innerHTML = toca ? `<div class="cgr_">${cartaCol(toca)}</div>` : '<div class="maz_"><i></i><i></i><b>' + INSIG_() + '</b></div>';
    if (anima && !quieto)
      X.animate(
        [
          { opacity: 0, transform: 'translateY(30px) scale(.9) rotate(-3deg)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 420, easing: 'cubic-bezier(.2,.8,.3,1)' },
      );
  };
  const caja = () => {
    const c = q('.caja_');
    q('.bol_').innerHTML = mon_(BOL.m);
    if (!toca) {
      c.innerHTML = '<p>Toca una carta para verla de cerca</p>';
      return;
    }
    const d = D[toca],
      p = PCAR[d.r],
      nv = NIVR[d.r];
    c.innerHTML = `<h3>${d.n}<small>${comprada === toca ? (HUE(toca) ? '¡Tuya! Ponla en tu mazo cuando quieras' : '¡Tuya! Te saldrá en la tienda del duelo') : HUE(toca) ? 'Para tu mazo' : 'Sale en la tienda del duelo'}</small></h3>${tengo(toca) ? (HUE(toca) ? '<button class="btn" data-mz>Ir a mi mazo</button>' : '<div class="falta">La tienes</div>') : nivelJ() < nv ? `<div class="falta">Se abre en el nivel ${nv}</div>` : BOL.m < p ? `<div class="falta">Te faltan ${mon_(p - BOL.m)}</div>` : `<button class="btn pri" data-c>Comprar ${mon_(p)}</button>`}`;
  };
  const pinta = () => {
    q('.fti_').innerHTML =
      `<button data-t="" aria-pressed="${!FNAI.tipo}">Todas</button>` +
      Object.entries(TIPO)
        .filter(([k]) => k !== 'ali')
        .map(
          ([k, t]) =>
            `<button data-t="${k}" aria-pressed="${FNAI.tipo === k}" style="--c:${t.c}" aria-label="${t.s}" title="${t.s}">${ic(t.i)}${FNAI.tipo === k ? t.s : ''}</button>`,
        )
        .join('');
    q('.fra_').innerHTML =
      Object.entries(RAR)
        .map(([k, r]) => `<button data-r="${k}" aria-pressed="${FNAI.rar === k}" style="--c:${KR[k]}">${r.n}</button>`)
        .join('') +
      `<button data-nu aria-pressed="${FNAI.nue}" style="--c:#ffe08a">Nuevas</button><button data-m aria-pressed="${FNAI.mias}">Ver también las mías</button>`;
    const L = lista(),
      y = q('.rejc_').scrollTop;
    q('.rejc_').innerHTML = L.length
      ? L.map((k) => {
          const t = tengo(k),
            ab = nivelJ() >= NIVR[D[k].r];
          return `<button class="nc_ ${t ? 'mia_c' : ''} ${!t && !ab ? 'lej_' : ''}" data-id="${k}" aria-pressed="${k === toca}" aria-label="${D[k].n}"><div>${cartaCol(k)}</div>${RECIEN.includes(k) ? '<small class="rec_n">Nueva</small>' : ''}${NUEVO.es(k)}<span class="pre">${t ? 'La tienes' : ab ? mon_(PCAR[D[k].r]) : CANDADO + 'Nivel ' + NIVR[D[k].r]}</span></button>`;
        }).join('')
      : '<p class="nada_">Ya tienes todas las de este grupo</p>';
    q('.rejc_').scrollTop = y;
    caja();
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      mercado();
      return;
    }
    if (d.pn) {
      S.carta();
      naipes(d.pn);
      return;
    }
    if ('mz' in d) {
      S.turno();
      coleccion();
      return;
    }
    if ('t' in d || 'r' in d || 'm' in d || 'nu' in d) {
      S.carta();
      if ('nu' in d) FNAI.nue = !FNAI.nue;
      else if ('t' in d) FNAI.tipo = d.t;
      else if ('r' in d) FNAI.rar = FNAI.rar === d.r ? '' : d.r;
      else FNAI.mias = !FNAI.mias;
      pinta();
      q('.rejc_').scrollTop = 0;
      return;
    }
    if (d.id) {
      if (toca !== d.id) {
        toca = d.id;
        grande(true);
      }
      S.carta();
      s.querySelectorAll('.nc_').forEach((x) => x.setAttribute('aria-pressed', x.dataset.id === toca));
      caja();
      return;
    }
    if ('c' in d) {
      const p = PCAR[D[toca].r];
      if (tengo(toca) || BOL.m < p || nivelJ() < NIVR[D[toca].r]) return;
      BOL.m -= p;
      COL.c[toca] = [1, 0, 0];
      comprada = toca;
      guardaBol();
      guardaCol();
      compro(p, 'car');
      SONT.compra();
      S.rara(D[toca].r);
      fx.burst(480, 430, [KR[D[toca].r], '#fff'], 80, 520);
      pinta();
      q('.caja_ button')?.focus({ preventScroll: true });
    }
  };
  grande();
  pinta();
}
