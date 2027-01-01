/* ═════════════ LA TIENDA DE MASCOTAS ═════════════ cada una en su jaula colgada, meciéndose. Al comprarla sale de la jaula y te da su carta */
const PALI = { c: 150, r: 250, e: 400, l: 650 },
  FAMI = ['lechuza', 'gato', 'rata'],
  JAULAS_ = () => [
    ...FAMI,
    ...COLECC.filter((k) => D[k].k === 'ali').sort((a, b) => 'crel'.indexOf(D[a].r) - 'crel'.indexOf(D[b].r) || D[a].pv - D[b].pv),
  ];
const esFam = (k) => FAMI.includes(k),
  tengoM = (k) => (esFam(k) ? tengoO('fam_' + k) : tengo(k)),
  precioM = (k) => (esFam(k) ? pFam() : PALI[D[k].r]),
  nivelM = (k) => (esFam(k) ? 1 : NIVR[D[k].r]);
/* txt = lo que pone el cartelito */
const jaula_ = (k, i, { txt, mia, lej, sel, off } = {}) =>
  `<button class="jau_ ${mia ? 'suya_' : ''} ${lej ? 'lej_' : ''}" data-id="${k}" aria-pressed="${!!sel}" ${off ? 'disabled' : ''} aria-label="${D[k].n}" style="--i:${i};--c:${esFam(k) ? '#a98bff' : KR[D[k].r]}"><span class="bal_"><i class="den_">${retrato(k)}</i><img class="bar_" alt="" src="${window.FONDO['jaula_' + (((i * 2) % 3) + 1)]}"><span class="cart_"><b>${D[k].n}</b><em>${txt}</em></span></span></button>`;
function jaulas() {
  limpia();
  const vest = vestuario();
  MUSICA.pon('mercado');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr tie poc nai jaus_';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[0],
    M = S3.magos[0],
    TI = TINTAS[p.mago.tinta].c,
    L = JAULAS_();
  let toca = null;
  TI.forEach((c, i) => s.style.setProperty('--c' + i, c));
  vest.tinta(TI).catch(() => {});
  S3.pon(1, { x: 2600, ver: false });
  M.viste(p.mago);
  M.dis = M.disO = 1;
  S3.base = { x: 110, y: 688, w: 740, h: 149 };
  S3.pon(0, { x: 480, y: 746, s: 1.46 });
  S3.salta(0);
  s.innerHTML = `<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">Mascotas</h2><div class="bol_" role="status" aria-label="Tus monedas">${mon_(BOL.m)}</div><div class="fras_ vit_"><div class="ex_"></div><u></u></div><div id="panel">${PNAI('comp')}<div id="ops"><div class="jar_"></div></div><div class="caja_" aria-live="polite"></div></div>`;
  const q = (x) => s.querySelector(x);
  let vista = '';
  const carta = (k, anima) => {
    if (vista === k) return;
    vista = k;
    const X = q('.ex_');
    X.innerHTML = k ? `<div class="cgr_">${cartaCol(k)}</div>` : '<p class="asoma_">Acércate a una jaula</p>';
    if (anima && !quieto)
      X.animate(
        [
          { opacity: 0, transform: 'translateY(22px) scale(.94) rotate(-2deg)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 300, easing: 'cubic-bezier(.2,.8,.3,1)' },
      );
  };
  const caja = () => {
    const c = q('.caja_');
    q('.bol_').innerHTML = mon_(BOL.m);
    if (!toca) {
      c.innerHTML = '<p>Toca una jaula para conocer a la mascota</p>';
      return;
    }
    const k = toca,
      pr = precioM(k),
      nv = nivelM(k),
      fa = esFam(k);
    c.innerHTML = `<h3>${D[k].n}<small>${fa ? 'Compañera: empieza cada duelo contigo' : 'Aliada: su carta va a tu mazo'}</small></h3>${tengoM(k) ? (fa ? `<button class="btn ${p.fam === k ? '' : 'pri'}" data-u ${p.fam === k ? 'disabled' : ''}>${p.fam === k ? 'Va contigo' : 'Que venga conmigo'}</button>` : `<button class="btn" data-mz>${COL.maz[0].a.includes(k) ? 'Está en tu mazo' : 'Ponerla en mi mazo'}</button>`) : nivelJ() < nv ? `<div class="falta">Se abre en el nivel ${nv}</div>` : BOL.m < pr ? `<div class="falta">Te faltan ${mon_(pr - BOL.m)}</div>` : `<button class="btn pri" data-c>Comprar ${mon_(pr)}</button>`}`;
  };
  const pinta = () => {
    const y = q('#ops').scrollTop;
    q('.jar_').innerHTML = L.map((k, i) => {
      const mia = tengoM(k),
        lej = !mia && nivelJ() < nivelM(k);
      return jaula_(k, i, {
        mia,
        lej,
        sel: k === toca,
        txt: mia ? (p.fam === k ? 'Va contigo' : 'Es tuya') : lej ? CANDADO + 'Nivel ' + nivelM(k) : mon_(precioM(k)),
      });
    }).join('');
    q('#ops').scrollTop = y;
    caja();
  };
  /* con el ratón, su carta se ve solo con pasar por encima */ s.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = e.target.closest('.jau_');
    if (b) carta(b.dataset.id, true);
    else if (toca && !e.target.closest('.jar_')) carta(toca, false);
  });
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
    if (d.id) {
      toca = d.id;
      S.carta();
      tono(1250 + Math.random() * 200, 0.09, { f2: 900, v: 0.04, tipo: 'triangle' });
      carta(toca, true);
      s.querySelectorAll('.jau_').forEach((x) => x.setAttribute('aria-pressed', x.dataset.id === toca));
      const z = b.querySelector('.bal_');
      if (!quieto)
        z.animate([{ rotate: '0deg' }, { rotate: '5deg' }, { rotate: '-4deg' }, { rotate: '2deg' }, { rotate: '0deg' }], {
          duration: 1100,
          easing: 'ease-in-out',
        });
      caja();
      return;
    }
    if ('u' in d) {
      p.fam = toca;
      mem.set('mago2.0', JSON.stringify(p));
      S.turno();
      pinta();
      return;
    }
    if ('c' in d) {
      const k = toca,
        pr = precioM(k);
      if (tengoM(k) || BOL.m < pr || nivelJ() < nivelM(k)) return;
      BOL.m -= pr;
      if (esFam(k)) {
        BOL.c['fam_' + k] = 1;
        p.fam = k;
        mem.set('mago2.0', JSON.stringify(p));
      } else {
        COL.c[k] = [1, 0, 0];
        guardaCol();
      }
      guardaBol();
      compro(pr, esFam(k) ? null : 'car');
      SONT.compra();
      b.disabled = true;
      libera_(s, k, () => {
        pinta();
        suya_(k);
      });
    }
  };
  carta('');
  pinta();
}
/* los barrotes suben y la mascota queda libre */
function libera_(s, k, fin) {
  const j = s.querySelector(`.jau_[data-id="${k}"]`),
    id = juego,
    ya = () => {
      if (id === juego && s.isConnected) fin();
    };
  if (!j || quieto) return ya();
  soplo(300, 1500, 0.5, { v: 0.12, q: 1.4 });
  [0, 0.08, 0.15].forEach((e, i) => tono(420 + i * 130, 0.07, { f2: 320, v: 0.07, tipo: 'triangle', en: e }));
  j.querySelector('.bar_').animate(
    [
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(6px)', opacity: 1, offset: 0.2 },
      { transform: 'translateY(-170px) rotate(-5deg)', opacity: 0 },
    ],
    { duration: 780, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' },
  );
  j.querySelector('.den_').animate([{ scale: 1 }, { scale: 1.1 }], { duration: 780, easing: 'ease-out', fill: 'forwards' });
  const r = j.getBoundingClientRect(),
    z = $('#stage').getBoundingClientRect();
  setTimeout(() => {
    if (id === juego)
      fx.burst(
        (r.left + r.width / 2 - z.left) / escala,
        (r.top + r.height / 2 - z.top) / escala,
        [KR[D[k].r] || '#c98bff', '#fff', '#c98bff'],
        90,
        520,
      );
  }, 420);
  setTimeout(ya, 900);
}
function suya_(k) {
  const fa = esFam(k),
    o = capaOv(
      `<h2>¡${D[k].n} ya va contigo!</h2><div class="suca_">${cartaCol(k)}</div><p>${fa ? 'Empezará cada duelo a tu lado.' : 'Esta es su carta. Ponla en tu mazo para que te ayude.'}</p><div class="opts">${fa ? '' : '<button class="btn pri" data-z>Ponerla en mi mazo</button>'}<button class="btn ${fa ? 'pri' : ''}" data-n>${fa ? '¡Genial!' : 'Seguir mirando'}</button></div>`,
    );
  S.rara(D[k].r || 'r');
  S.perfecto?.();
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    S.carta();
    o.remove();
    if ('z' in b.dataset) coleccion();
  };
  o.querySelector('button').focus({ preventScroll: true });
}
