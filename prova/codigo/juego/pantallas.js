/* ── creador ── */
const PES = [
  ['cabeza', 'Cabeza'],
  ['sombrero', 'Sombrero', 1],
  ['torso', 'Torso'],
  ['acc', 'Accesorios'],
  ['varita', 'Varita'],
  ['magia', 'Magia'],
  ['pose', 'Pose'],
  ['voz', 'Voz'],
  ['mascota', 'Mascota'],
];
const IPES = {
  voz: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500Z"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
  cabeza: '<path d="M12 3c5 0 7 3.500 7 7l2 3.500-2 .7V18h-4v3H8v-4c-2.500-1.500-4-4-4-7 0-4 3.500-7 8-7Z"/>',
  sombrero: '<path d="M2 18c3 2.500 17 2.500 20 0-2-.4-4-1.200-5-2L13 4 7 7l2 1-2 8c-1 .8-3 1.600-5 2Z"/>',
  torso: '<path d="M9 3h6l5 3-2 5-2-1 2 11H6l2-11-2 1-2-5Z"/>',
  acc: '<path d="M6 5c4-2 8-2 12 0v5c-4 2-8 2-12 0ZM9 11l-2 10h5l1-9.500"/>',
  varita: '<path d="M4 20 16 8M14 6l4 4M19 2v3M21 6h-3M21 3l-1 1"/>',
  pose: '<path d="M12 3a2.200 2.200 0 1 1 0 4.400A2.200 2.200 0 0 1 12 3ZM12 8v7M12 15l-4 6M12 15l4 6M5 11l7-1.500 7-3"/>',
  magia: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11ZM9.500 15a2.500 2.500 0 0 0 2.500 2.500"/>',
  mascota:
    '<ellipse cx="12" cy="16" rx="4.500" ry="3.700"/><ellipse cx="5.500" cy="11" rx="1.800" ry="2.400"/><ellipse cx="9.500" cy="6.500" rx="1.800" ry="2.500"/><ellipse cx="14.500" cy="6.500" rx="1.800" ry="2.500"/><ellipse cx="18.500" cy="11" rx="1.800" ry="2.400"/>',
};
const minis = {};
function mini(id, t) {
  const k = id + '_' + t;
  if (minis[k]) return minis[k];
  const i = ATLAS.r[id].i,
    v = id.startsWith('varita'),
    es = id.startsWith('escoba'),
    w0 = v ? 420 : es ? 620 : 220,
    h0 = v ? 74 : es ? 124 : 200,
    c = document.createElement('canvas');
  c.width = w0;
  c.height = h0;
  const q = c.getContext('2d'),
    e = Math.min((w0 - 16) / i.width, (h0 - 16) / i.height),
    w = i.width * e,
    h = i.height * e,
    x = (w0 - w) / 2,
    y = (h0 - h) / 2;
  q.imageSmoothingQuality = 'high';
  q.drawImage(i, x, y, w, h);
  const g = q.createLinearGradient(x, y, x + w, y + h),
    C = TINTAS[t].c;
  g.addColorStop(0, C[1]);
  g.addColorStop(0.45, C[4]);
  g.addColorStop(1, C[3]);
  q.globalCompositeOperation = 'multiply';
  q.fillStyle = g;
  q.fillRect(0, 0, w0, h0);
  q.globalCompositeOperation = 'destination-in';
  q.drawImage(i, x, y, w, h);
  return (minis[k] = c.toDataURL());
}
/* a qué objeto de la tienda corresponde cada opción (null = es de todos) */
const pieza = (k, i) => {
  if (k === 'acc') {
    const a = LACC[i],
      z = a.findIndex(Boolean);
    return z < 0 ? null : ['bufanda', 'broche', 'capa'][z] + '_' + a[z];
  }
  const id = k === 'torso' || k === 'varita' ? k + '_' + (i + 1) : k + '_' + i;
  return NVENTA[id] ? id : null;
};
function crea(n, vuelve) {
  limpia();
  const vest = vestuario();
  MUSICA.pon('crear');
  escenario(false);
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'crea';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[n],
    yo = p.mago,
    M = S3.magos[0];
  let pes = 'cabeza';
  M.avisa = (q) => {
    if (s.isConnected) SONT.vuelo[q]?.();
  };
  S3.pon(1, { x: 2600, ver: false });
  M.dis = 1;
  M.viste(yo);
  S3.base = { x: 110, y: 688, w: 740, h: 149 };
  S3.pon(0, { x: 480, y: 746, s: 1.46 });
  S3.salta(0);
  const guarda = () => mem.set('mago2.' + n, JSON.stringify(p));
  s.innerHTML = `<button class="btn vol_" data-v>${vuelve === mercado ? 'Volver al mercado' : 'Volver al menú'}</button><h2 class="tit">Tu mago</h2><input maxlength="12" value="${limpio(p.nom)}" aria-label="Nombre"><div id="panel"><div id="pes" role="tablist"></div><div id="ops"></div><div class="avl_" role="status"></div><div class="fin"><button class="btn" id="az">Al azar</button><button class="btn pri" id="ir">${vuelve === duelo ? '¡Al duelo!' : 'Guardar'}</button></div></div>`;
  const q = (x) => s.querySelector(x);
  const pinta = () => {
    TINTAS[yo.tinta].c.forEach((c, i) => s.style.setProperty('--c' + i, c));
    if (vest.t !== yo.tinta) {
      vest.t = yo.tinta;
      vest.tinta(TINTAS[yo.tinta].c).catch(() => {});
    }
    const fl_ = (d, t, r) =>
        `<button class="flp_" data-fl="${d}" aria-label="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="${r}"/></svg></button>`,
      des = q('.pesl_')?.scrollLeft || 0;
    q('#pes').innerHTML =
      fl_(-1, 'Sección anterior', 'M15 5L8 12L15 19') +
      '<div class="pesl_">' +
      PES.map(
        ([k, t]) =>
          `<button role="tab" aria-selected="${k === pes}" data-p="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round">${IPES[k]}</svg>${t}</button>`,
      ).join('') +
      '</div>' +
      fl_(1, 'Sección siguiente', 'M9 5L16 12L9 19');
    /* en el móvil las secciones son grandes y corren: la elegida se pone en el centro */ if (MOV.on) {
      const l = q('.pesl_'),
        e = l.querySelector('[aria-selected=true]');
      l.scrollLeft = des;
      l.scrollTo({ left: e.offsetLeft - l.offsetLeft + e.offsetWidth / 2 - l.clientWidth / 2, behavior: quieto ? 'auto' : 'smooth' });
    }
    const bt = (k, i, d, cl = '', t = '') => {
        const id = pieza(k, i),
          no = id && !tengoO(id);
        return `<button class="op ${cl} ${no ? 'cerr' : ''}" data-k="${k}" data-i="${i}" aria-pressed="${k === 'acc' ? acc(yo, i) : (yo[k] || 0) === i}" aria-label="${id && NVENTA[id] ? NVENTA[id].n : t}${no ? '. Bloqueado' : ''}">${d}${no ? CANDADO : ''}</button>`;
      },
      im = (id) => `<img alt="" src="${mini(id, yo.tinta)}">`;
    let h;
    if (pes === 'magia')
      h = `<button class="btn pri prb" data-pr>Probar la magia</button><h3>Color de la tinta</h3><div class="colo">${TINTAS.map((t, i) => bt('tinta', i, `<i style="background:linear-gradient(140deg,${t.c[1]},${t.c[0]} 45%,${t.c[2]} 65%,${t.c[3]})"></i>${t.n}`, 'co', t.n)).join('')}</div><h3>Luz de la varita</h3><div class="colo">${NUC.map((t, i) => bt('nucleo', i, `<i style="background:radial-gradient(circle,#fff 8%,${t.b} 24%,${t.a} 52%,transparent 72%)"></i>${t.n}`, 'co', t.n)).join('')}</div>`;
    else if (pes === 'pose')
      h = `<h3>¿Cómo espera tu mago?</h3><div class="poses4 cinco">${ESPERA.map((e, i) => bt('pose', i, `<b>${e.n}</b><small>${e.t}</small>`, 'ps', e.n)).join('')}</div>`;
    else if (pes === 'voz')
      h =
        [0, 1]
          .map(
            (v) =>
              `<h3>Voz ${v + 1}</h3><div class="poses4 voces">${[0, 1].map((k) => bt('voz', v * 2 + k, `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IPES.voz}</svg><b>Versión ${k + 1}</b>`, 'ps', `Voz ${v + 1}, versión ${k + 1}`)).join('')}</div>`,
          )
          .join('') + '<p class="nota_">Toca una para oírla. Suena al lanzar hechizos fuertes, al recibir golpes y al caer.</p>';
    else if (pes === 'acc')
      h = `<h3>Cuello y hombro</h3><div class="rej acc">${LACC.map(([b, r, c], i) => (i ? bt('acc', i, im(b ? 'bufanda_' + b : r ? 'broche_' + r : 'capa_' + c), '', b ? 'Bufanda ' + b : r ? 'Broche ' + r : 'Capa ' + c) : bt('acc', 0, 'Sin nada', 'nada', 'Sin accesorio'))).join('')}</div><h3>Gafas</h3><div class="rej acc">${Array.from({ length: PARTES.gafas }, (_, i) => (i ? bt('gafas', i, im('gafas_' + i), '', 'Gafas ' + i) : bt('gafas', 0, 'Sin gafas', 'nada', 'Sin gafas'))).join('')}</div><h3>Escoba</h3><div class="rej acc esco">${Array.from({ length: PARTES.escoba }, (_, i) => (i ? bt('escoba', i, im('escoba_' + i)) : bt('escoba', 0, 'Sin escoba', 'nada', 'Sin escoba'))).join('')}</div>`;
    else if (pes === 'varita')
      h = `<div class="lvar">${VARITAS.map((v, i) => `<button class="op vara ${tengoO('varita_' + (i + 1)) ? '' : 'cerr'}" data-k="varita" data-i="${i}" aria-pressed="${yo.varita === i}" aria-label="${v.n}${tengoO('varita_' + (i + 1)) ? '' : '. Bloqueada'}">${im('varita_' + (i + 1))}<span><b>${v.n}</b><small><em>${CADA(v)}</em> ${v.t}</small></span>${tengoO('varita_' + (i + 1)) ? '' : CANDADO}</button>`).join('')}</div>`;
    else if (pes === 'mascota')
      h = `<h3>¿Quién te acompaña?</h3><p class="msc_">Empieza cada duelo a tu lado, en su círculo. Si la derriban, vuelve a tu mazo</p><div class="poses4">${MASC.map(([k, t]) => `<button data-f="${k}" class="op ps masc ${tengoO('fam_' + k) ? '' : 'cerr'}" aria-pressed="${p.fam === k}"><i>${retrato(k)}</i><span><b>${D[k].n}</b><small>${t}</small></span>${tengoO('fam_' + k) ? '' : CANDADO}</button>`).join('')}</div>`;
    else {
      const P = PES.find((x) => x[0] === pes),
        o = P[2];
      h = `<div class="rej ${pes}">${Array.from({ length: PARTES[pes] }, (_, i) => (o && !i ? bt(pes, 0, 'Sin nada', 'nada', 'Sin ' + P[1].toLowerCase()) : bt(pes, i, im(pes + '_' + (o ? i : i + 1)), '', P[1] + ' ' + (o ? i : i + 1)))).join('')}</div>`;
    }
    q('#ops').innerHTML = h;
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('v' in d) {
      p.nom = q('input').value.trim() || `Jugador ${n + 1}`;
      guarda();
      S.carta();
      vuelve === mercado ? mercado() : titulo();
      return;
    }
    if ('pr' in d) {
      pruebaMagia(M);
      return;
    }
    if (d.fl) {
      const i = PES.findIndex((x) => x[0] === pes),
        k = PES[(i + +d.fl + PES.length) % PES.length][0];
      return q(`[data-p=${k}]`).click();
    }
    if ('ti' in d) {
      p.nom = q('input').value.trim() || `Jugador ${n + 1}`;
      guarda();
      S.turno();
      mercado();
      return;
    }
    const av = q('.avl_');
    if (d.f && b.classList.contains('cerr')) {
      av.innerHTML = `<span>${CANDADO}<b>${D[d.f].n}</b> se compra en la tienda de cartas</span><button class="btn" data-ti="cartas">Ir al mercado</button>`;
      av.classList.add('ve');
      S.mal();
      b.classList.remove('no_');
      b.offsetWidth;
      b.classList.add('no_');
      return;
    }
    if (d.k && b.classList.contains('cerr')) {
      const id = pieza(d.k, +d.i);
      av.innerHTML = `<span>${CANDADO}<b>${NVENTA[id].n}</b> ${id === 'varita_10' ? 'te espera en la tienda' : 'se compra en el mercado'}</span><button class="btn" data-ti="${d.k === 'escoba' ? 'escobas' : d.k === 'varita' ? 'varitas' : 'ropa'}">Ir al mercado</button>`;
      av.classList.add('ve');
      S.mal();
      b.classList.remove('no_');
      b.offsetWidth;
      b.classList.add('no_');
      return;
    }
    av.classList.remove('ve');
    if (d.p) {
      pes = d.p;
      M.baja();
    } else if (d.k === 'escoba') {
      yo.escoba = +d.i;
      +d.i ? M.monta(+d.i) : M.baja();
    } else if (d.k) {
      d.k === 'acc' ? ponAcc(yo, +d.i) : (yo[d.k] = +d.i);
      M.viste(yo);
      M.agita = 1.4;
      if (d.k === 'nucleo') M.brillo = 4;
      if (d.k === 'nucleo' || d.k === 'tinta') pruebaMagia(M);
      if (d.k === 'voz') VOCES.prueba(+d.i);
    } else if (d.f) p.fam = d.f;
    else if (b.id === 'az') {
      {
        const e = yo.escoba,
          a = alAzar(),
          su = (k) => [0, ...Array.from({ length: cuantas(k) }, (_, i) => i + 1).filter((i) => tengoO(k + '_' + i))],
          uno = (L) => L[rnd(L.length)];
        a.sombrero = uno(su('sombrero'));
        a.gafas = uno(su('gafas'));
        a.varita = uno(VARITAS.map((_, i) => i).filter((i) => tengoO('varita_' + (i + 1)))) ?? 9;
        a.torso = tengoO('torso_2') ? rnd(2) : 0;
        {
          const L = LACC.map((_, i) => i).filter((i) => {
            const x = pieza('acc', i);
            return !x || tengoO(x);
          });
          azarAcc(a, L);
        }
        a.escoba = e;
        Object.assign(yo, a);
      }
      M.viste(yo);
      M.agita = 2.2;
      M.fl = 0.5;
    } else {
      p.nom = q('input').value.trim() || `Jugador ${n + 1}`;
      guarda();
      S.turno();
      (vuelve || verPerfil)();
      return;
    }
    S.carta();
    guarda();
    pinta();
    const f = d.p ? `[data-p=${pes}]` : d.k ? `.op[data-k=${d.k}][data-i="${d.i}"]` : null;
    if (f) q(f)?.focus({ preventScroll: true });
  };
  pinta();
}
function prepara(a, b, o) {
  const j = (p, i) => {
    const Z = p.maz || (p.hum ? COL.maz[i] : mazoIA(p.casa));
    return {
      i,
      ...p,
      maz: undefined,
      nt: 0,
      llegan: ['r', 'e', 'l', 'a'].flatMap((r) => mezcla([...Z[r]]).map((id, k) => ({ id, r, t: r === 'a' ? LLEGAN.a[k] : LLEGAN[r] }))),
      pos: 0,
      aturd: 0,
      luz: 0,
      esc: 0,
      esq: 0,
      mald: [],
      guarda: null,
      carga: 0,
      usado: false,
      prox: [],
      ...VACIO(),
      mano: [],
      desc: [],
      /* la mascota empieza el duelo contigo */ aliados: [nueva(p.fam)],
      mesa: [],
      mazo: mezcla([...Array(3).fill('fregar'), 'guardia', 'guardia', 'apuntes', 'apuntes', 'infusion', ...Z.c].map(nueva)),
    };
  };
  /* con un amigo los mazos se barajan en el mismo orden en los dos ordenadores: primero el del que crea la sala */ let J0, J1;
  if (o.red && !o.red.host) {
    J1 = j(b, 1);
    J0 = j(a, 0);
  } else {
    J0 = j(a, 0);
    J1 = j(b, 1);
  }
  if (o.red) REDT = true;
  G = {
    focos: {},
    j: [J0, J1],
    turno: 0,
    vueltas: 0,
    ronda: 1,
    reserva: mezcla(mazoComun()),
    claustro: [],
    archivo: Array.from({ length: 8 }, () => nueva('grimorios')),
    ...o,
  };
  REDT = false;
  for (let i = 0; i < TIENDA; i++) G.claustro.push(saca(i));
}
function duelo(red) {
  if (red?.rival === undefined) red = null;
  if (!listoJ()) {
    titulo();
    return;
  }
  limpia(!!red);
  DADO_ = red ? dados_(red.sem) : null;
  /* en el móvil el duelo necesita la memoria del mercado; en el ordenador se guarda, y al volver no hay que pintarlo otra vez */ if (
    MOV.on ||
    MOV.poca ||
    (navigator.deviceMemory || 8) < 8
  )
    CALLE_ = CASA_ = LIBRO_ = PORTON_ = VEST_ = null;
  /* cada duelo vuelve a intentar un punto más de calidad */ if (NIV > (MOV.poca > 1 ? 4 : MOV.poca ? 2 : 0)) calidad(NIV - 1);
  MUSICA.pon('duelo');
  setTimeout(() => {
    MUSICA.prepara('victoria');
    MUSICA.prepara('derrota');
  }, 9000);
  let a = { ...sel.p[0], hum: true },
    b = { nom: 'Rival', casa: otro(a.casa), fam: MASC[rnd(3)][0], mago: alAzar(), hum: false };
  {
    b.mago.pose = rnd(ESPERA.length);
    b.def = { [b.casa]: rnd(2) };
    if (b.mago.voz === a.mago.voz) b.mago.voz = (a.mago.voz + 1 + rnd(3)) % 4;
  }
  if (b.mago.tinta === a.mago.tinta) b.mago = { ...b.mago, tinta: (a.mago.tinta + 1 + rnd(TINTAS.length - 1)) % TINTAS.length };
  if (red) {
    a = { ...saneaFicha(fichaDuelo()), hum: true };
    b = { ...red.rival, hum: false };
  }
  /* los primeros duelos se aprende: el rival falla más, y su varita no es mejor que las que tú puedes comprar */ {
    const mias = VARITAS.map((_, i) => i).filter((i) => i === 9 || pideN('varita_' + (i + 1)) <= nivelJ());
    if (!red && sel.nivel < 2 && !mias.includes(b.mago.varita)) b.mago.varita = mias[rnd(mias.length)];
  }
  prepara(a, b, {
    suave: !red && sel.nivel < 2 && EST.victorias < 3,
    nivel: red ? 1 : sel.nivel,
    meta: red ? red.meta : sel.meta,
    amigo: false,
    red,
    premio0: MISION.premios(),
  });
  if (LEC.pide) preparaLec_();
  G.j.forEach((q, i) => {
    S3.magos[i].voz = q.mago.voz || 0;
    VOCES.prepara(q.mago.voz);
  });
  $('#mesa').classList.remove('hid');
  G.j.forEach((q, i) => {
    const w = $('#w' + i);
    w.style.setProperty('--k', claro(q.casa));
    w.innerHTML = `${escudo(q.casa)}<div class="don_" title="Don de la ${CASAS[q.casa].n}: ${mini_(DON[q.casa].t)}"></div><div class="inf"><h2>${limpio(q.nom)}</h2><div class="pas">${'<i></i>'.repeat(VIDA)}<small></small></div></div><div class="defi"><i></i><span></span></div><div class="var_"><img alt="${VARITAS[q.mago.varita || 0].n}" src="${mini('varita_' + ((q.mago.varita || 0) + 1), q.mago.tinta || 0)}"><u>${'<i></i>'.repeat(VARITAS[q.mago.varita || 0].c)}</u><span>${efV_(VARITAS[q.mago.varita || 0])}</span></div><div class="esq hid" title="Escudo">${ic('escudo')}<b></b></div><div class="est" title="Caídas conseguidas">${`<i><svg viewBox="0 0 24 24"><path d="M12 2l3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9Z"/></svg></i>`.repeat(G.meta > 3 ? 1 : G.meta)}${G.meta > 3 ? `<b class="esn_"></b>` : ''}</div>`;
    S3.magos[i].viste(q.mago);
    S3.magos[i].dis = 1;
    coloca(i);
    S3.salta(i);
    $('#a' + i).dataset.k = 'x';
    $('#g' + i).dataset.k = 'x';
  });
  partida();
}
async function final() {
  if (G.lec) return finLec_();
  if (G.red) return finalRed();
  const g = G.j[0].aturd < G.meta ? 0 : 1,
    w = G.j[g];
  /* la primera victoria del día vale más, y perder dos seguidas da un sobre de consuelo */ const pri_ = !g && !G.amigo && mem.get('pri') !== hoy_(),
    der_ = g ? (+mem.get('der') || 0) + 1 : 0,
    con_ = der_ >= 2;
  if (pri_) mem.set('pri', hoy_());
  mem.set('der', String(con_ ? 0 : der_));
  const ganas = (g ? 20 : [30, 45, 65][G.nivel]) + (pri_ ? 50 : 0);
  BOL.m += ganas;
  guardaBol();
  {
    const antes = MISION.premios();
    if (!G.amigo) MISION.fin(!g, G.nivel);
    G.premio = MISION.premios() > antes || G.premio0 < MISION.premios();
  }
  CUENTA.acaba(!g, G.amigo);
  const xp_ = g ? 15 : [30, 45, 60][G.nivel],
    sube_ = ganaXP(xp_);
  MUSICA.pon(G.amigo || !g ? 'victoria' : 'derrota', () => MUSICA.pon('inicio'));
  if (!MUSICA.on) S.fin();
  const pre = G.amigo ? 1 : g ? +con_ : [1, 1, 2][G.nivel] + +pri_;
  if (!LIBRE) {
    COL.sob += pre;
    guardaCol();
  }
  await Pau(700);
  const o = capaOv(
    `<h2 style="font-size:104px;color:#ffdc86">${G.amigo ? `¡Gana ${limpio(w.nom)}!` : g ? 'Has perdido' : '¡Has ganado!'}</h2><p>${LIBRE ? `${limpio(w.nom)} se queda con la montaña` : con_ ? 'Te llevas 1 sobre para la revancha' : pre > 1 ? `Te llevas ${pre} sobres` : pre ? 'Te llevas 1 sobre' : 'Gana y te llevarás un sobre'}</p>${pri_ ? '<p class="pmis_">Primera victoria del día: +50 monedas y 1 sobre más</p>' : ''}<p class="gana_">+${ganas} ${ic('luz')} para el Mercado Mágico <em class="xp_">+${xp_} XP</em></p><p class="gana_ tot_">Ahora tienes ${BOL.m} ${ic('luz')}</p><div class="nvf_">${barraN()}</div>${G.premio ? '<p class="pmis_">¡Misión cumplida! Recoge tu premio en el Castillo</p>' : ''}<div class="opts"><button class="btn pri">${LIBRE || !COL.sob ? 'Cambiar tu mazo' : 'Abrir sobres'}</button><button class="btn">Revancha</button><button class="btn">Cambiar de mago</button><button class="btn">Inicio</button></div>`,
  );
  if (w.hum)
    for (let i = 0; i < 8; i++)
      setTimeout(() => fx.burst(250 + rnd(1100), 130 + rnd(420), ['#ffd257', '#fff', claro(w.casa)], 60, 480, 260), i * 240);
  const b = o.querySelectorAll('.btn');
  b[0].onclick = () => coleccion(true);
  b[1].onclick = duelo;
  b[2].onclick = () => crea(0, duelo);
  b[3].onclick = () => titulo();
  if (sube_)
    setTimeout(() => {
      if (o.isConnected) avisoNivel(() => b[1].focus({ preventScroll: true }));
    }, 900);
}
/* final de un duelo con un amigo */
async function finalRed() {
  const g = G.j[0].aturd < G.meta ? 0 : 1,
    w = G.j[g],
    otro = SALA.otro,
    gana = !g,
    mo = gana ? 30 : 20,
    xp = gana ? 30 : 20;
  apuntaDuelo(SALA.sala(), otro, gana);
  BOL.m += mo;
  guardaBol();
  CUENTA.acaba(gana, true);
  MISION.suma('red');
  MISION.suma('due');
  if (gana) MISION.suma('gan');
  const sube = ganaXP(xp);
  MUSICA.pon(gana ? 'victoria' : 'derrota', () => MUSICA.pon('inicio'));
  await Pau(700);
  const o = capaOv(
    `<h2 style="font-size:104px;color:#ffdc86">${gana ? '¡Has ganado!' : `Gana ${limpio(otro.nom)}`}</h2><p class="marc_"></p><p class="gana_">+${mo} ${ic('luz')} <em class="xp_">+${xp} XP</em></p><p class="gana_ tot_">Ahora tienes ${BOL.m} ${ic('luz')}</p><div class="nvf_">${barraN()}</div><div class="opts"><button class="btn pri" data-rev>Revancha</button><button class="btn" data-ini>Inicio</button></div>`,
  );
  const r = o.querySelector('[data-rev]');
  marcador_(otro).then((t) => {
    const e = o.querySelector('.marc_');
    if (e && t) e.textContent = t;
  });
  SALA.ui = (k) => {
    if (k === 'rev' && !SALA.rev[0]) r.textContent = `${otro.nom} quiere la revancha`;
  };
  if (SALA.rev[1]) SALA.ui('rev');
  if (!SALA.c) {
    r.disabled = true;
    r.textContent = 'Se ha ido';
  }
  r.onclick = () => {
    r.disabled = true;
    r.textContent = `Esperando a ${otro.nom}…`;
    SALA.pide();
  };
  o.querySelector('[data-ini]').onclick = () => titulo();
  if (gana)
    for (let i = 0; i < 8; i++)
      setTimeout(() => fx.burst(250 + rnd(1100), 130 + rnd(420), ['#ffd257', '#fff', claro(w.casa)], 60, 480, 260), i * 240);
  if (sube)
    setTimeout(() => {
      if (o.isConnected) avisoNivel(() => {});
    }, 900);
}
function reglas() {
  if ($('#rul')) return;
  const o = capaOv(
    `<div id="rul" class="pan"><h2>Cómo se juega</h2><div class="cg"><div><h3>Tu turno</h3>Te tocan 5 cartas y solo puedes usar ${USOS}. De las que sobran te guardas una para el turno siguiente. Si guardas un escudo, puedes usarlo cuando te ataquen. Cada turno ganas una moneda. Después, a la tienda: lo que compras te sale en tu próximo turno. Los hechizos y aliados de tu mazo llegan solos: los raros desde tu turno 2, los élite desde el ${LLEGAN.e} y los legendarios desde el ${LLEGAN.l}. Tus 3 aliados te salen uno a uno, en tus turnos 1, 2 y 3: úsalos para que se queden contigo.</div><div><h3>Ganar</h3>El ${ic('escudo')} para golpes y dura hasta que se gasta. ${ic('esquiva')} esquiva un hechizo entero, menos el definitivo. Cada mago tiene ${VIDA} de vida. Cada ${ic('imp')} quita 1 y le hace retroceder; sin vida, se cae. Nadie pierde más de ${TOPE} en un turno.</div><div><h3>Las dos órdenes</h3>Las cartas con ${ic('clar')} o ${ic('oscu')} tienen un extra. Se enciende si eres de ese bando o si tienes un aliado suyo. Y cada orden tiene un don. <b>Luz</b>: ${mini_(DON.clar.t)}. <b>Oscuridad</b>: ${mini_(DON.oscu.t)}.</div><div><h3>Mascotas</h3>Las que tienen ${ic('guardia')} <b>Guardia</b> reciben los golpes que van a las demás. Una mascota con ${ic('veneno')} <b>veneno</b> pierde 1 de vida cada turno hasta que cae. Si guardas <b>Retorno</b>, puedes devolver el próximo hechizo que te lancen.</div><div><h3>Rarezas</h3>Un hechizo común quita 1, uno raro 2, un élite 3 y un legendario 4. Los élite, los legendarios y el definitivo se dibujan en el aire cuando van contra el rival. Si sale <b>perfecto</b>, la mitad de las veces quita 1 más. Si sale <b>bien</b>, quita lo que pone. Si sale <b>mal</b> o no lo dibujas, 4 de cada 10 veces falla.</div></div><p class="rv">Tu varita se carga con cada hechizo que lanzas (las lucecitas bajo tu nombre). Cuando se llenan, salta su poder y vuelve a empezar. La eliges en tu Perfil.</p><h3>Los tipos de carta</h3><div class="tip4 seis">${Object.values(
      TIPO,
    )
      .map((t) => `<div style="--c:${t.c}">${ic(t.i)}<b>${t.n}</b><small>${t.t}</small></div>`)
      .join(
        '',
      )}</div><div class="opts"><button class="btn pri" data-x>Seguir</button>${G && !G.fin && !$('#mesa').classList.contains('hid') ? '<button class="btn" data-s>Salir al inicio</button>' : ''}</div></div>`,
  );
  o.querySelector('[data-x]').onclick = () => o.remove();
  const s = o.querySelector('[data-s]');
  if (s) s.onclick = () => titulo();
}
function verMazo() {
  if (!G || $('.ov')) return;
  const j = G.j[vista()],
    q = [...j.mazo, ...j.desc, ...j.mano, ...j.mesa, ...j.aliados, ...(j.guarda ? [j.guarda] : [])].sort(
      (a, b) => (D[b.id].coste || 0) - (D[a.id].coste || 0) || a.id.localeCompare(b.id),
    );
  const o = capaOv(
    `<h2>Todas tus cartas: ${q.length}</h2><p>Cada turno te tocan 5 de estas. Cuando se acaban, se vuelven a barajar.</p><div class="grid">${q.map((c) => estatica(c.id)).join('')}</div><button class="btn pri">Cerrar</button>`,
  );
  o.querySelector('.btn').onclick = () => o.remove();
}
