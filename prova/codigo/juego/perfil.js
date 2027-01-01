/* ═════════════ TÍTULOS ═════════════ van bajo tu nombre. Dos son de todos; los demás se ganan. [nombre, cómo se consigue, cuánto llevas, cuánto hace falta] */
const TITULOS = {
  aprendiz: ['Aprendiz de mago', 'Es tuyo desde el principio'],
  curioso: ['Alma curiosa', 'Es tuyo desde el principio'],
  niv3: ['Mago con varita', 'Llega al nivel 3', () => nivelJ(), 3],
  niv5: ['Conjurador', 'Llega al nivel 5', () => nivelJ(), 5],
  niv8: ['Hechicero', 'Llega al nivel 8', () => nivelJ(), 8],
  niv12: ['Archimago', 'Llega al nivel 12', () => nivelJ(), 12],
  niv16: ['Señor de la Aurora', 'Llega al nivel 16', () => nivelJ(), 16],
  niv20: ['Leyenda viva', 'Llega al nivel 20', () => nivelJ(), 20],
  gan10: ['Duelista', 'Gana 10 duelos', () => EST.victorias, 10],
  gan50: ['Campeón del Club', 'Gana 50 duelos', () => EST.victorias, 50],
  seg5: ['Imparable', 'Gana 5 duelos seguidos', () => EST.mejor, 5],
  dif5: ['Sin miedo', 'Gana 5 duelos en Difícil', () => MIS.t.dif || 0, 5],
  pvp1: ['Retador', 'Juega un duelo contra otra persona', () => EST.amigo, 1],
  pvp10: ['Rey de la montaña', 'Gana 10 duelos contra otras personas', () => EST.pv, 10],
  per15: ['Pulso perfecto', 'Dibuja 15 hechizos perfectos', () => MIS.t.per || 0, 15],
  def20: ['Mano del destino', 'Lanza tu definitivo 20 veces', () => MIS.t.def || 0, 20],
  mal30: ['Lengua maldita', 'Echa 30 maldiciones con cartas', () => MIS.t.mal || 0, 30],
  poc20: ['Alma de alquimista', 'Bébete 20 pociones', () => MIS.t.poi || 0, 20],
  esc40: ['Muralla humana', 'Usa 40 cartas de escudo', () => MIS.t.esc || 0, 40],
  mas8: ['Amigo de las bestias', 'Ten 8 mascotas', () => nMasc_(), 8],
  masT: ['Guardián del zoo', 'Ten todas las mascotas', () => nMasc_(), () => JAULAS_().length],
  car40: ['Ratón de biblioteca', 'Ten 40 cartas', () => COLECC.filter(tengo).length, 40],
  esco5: ['Dueño del viento', 'Ten todas las escobas', () => cuanto_(/^escoba_/), 5],
  var5: ['Coleccionista de varitas', 'Ten 5 varitas', () => cuanto_(/^varita_/), 5],
  rop8: ['Elegancia pura', 'Compra 8 prendas', () => cuanto_(/^(sombrero|bufanda|broche|capa|torso|gafas)_/), 8],
};
const nMasc_ = () => JAULAS_().filter(tengoM).length,
  metaT_ = (k) => {
    const m = TITULOS[k][3];
    return typeof m === 'function' ? m() : m || 0;
  },
  tengoT = (k) => !TITULOS[k][2] || TITULOS[k][2]() >= metaT_(k),
  titOk_ = (k) => (Object.hasOwn(TITULOS, k) ? k : 'aprendiz'),
  miTit_ = () => {
    const k = titOk_(sel.p[0].tit);
    return tengoT(k) ? k : 'aprendiz';
  };
/* los que has ganado y aún no has visto */ const titVis_ = () => {
    try {
      return JSON.parse(mem.get('titv') || '[]');
    } catch {
      return [];
    }
  },
  titNue_ = () => {
    const v = titVis_();
    return Object.keys(TITULOS).filter((k) => TITULOS[k][2] && tengoT(k) && !v.includes(k));
  };
const guardaYo_ = () => mem.set('mago2.0', JSON.stringify(sel.p[0]));
function eligeTitulo_(fin) {
  const nue = titNue_(),
    L = Object.keys(TITULOS).sort((a, b) => tengoT(b) - tengoT(a)),
    act = miTit_();
  mem.set('titv', JSON.stringify([...new Set([...titVis_(), ...nue])]));
  const o = capaOv(
    `<div class="tits_"><h2>Tu título</h2><p>Tienes ${L.filter(tengoT).length} de ${L.length}. Los demás se ganan subiendo de nivel y jugando.</p><div class="titl_">${L.map(
      (k) => {
        const [n, d, f] = TITULOS[k],
          t = tengoT(k),
          m = metaT_(k),
          v = f ? Math.min(m, f() || 0) : 0;
        return `<button data-k="${k}" aria-pressed="${k === act}" ${t ? '' : 'disabled'}>${t ? '' : CANDADO}<b>${n}</b><small>${t ? (f ? 'Conseguido' : d) : d}</small>${t ? (nue.includes(k) ? '<em>Nuevo</em>' : '') : `<span class="bar_m"><u style="width:${(v / m) * 100}%"></u></span><i>${v} de ${m}</i>`}</button>`;
      },
    ).join('')}</div><button class="btn" data-x>Cerrar</button></div>`,
  );
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.k) {
      sel.p[0].tit = b.dataset.k;
      guardaYo_();
      S.turno();
    } else S.carta();
    o.remove();
    fin();
  };
  o.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
}
/* tus tres cartas favoritas: las que elijas; mientras no elijas, las que más usas */ const favs_ = () => {
    const L = (sel.p[0].fav || []).filter((k) => D[k] && tengoC_(k)).slice(0, 3);
    if (L.length) return L;
    return Object.entries(EST.usos)
      .filter(([k]) => D[k] && !D[k].ini && tengo(k))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map((x) => x[0]);
  },
  tengoC_ = (k) => D[k].ini || tengo(k);
function eligeFavs_(fin) {
  let L = [...(sel.p[0].fav || [])].filter((k) => D[k] && tengo(k)).slice(0, 3);
  if (!L.length) L = favs_();
  const T = COLECC.filter(tengo).sort((a, b) => 'lerc'.indexOf(D[a].r) - 'lerc'.indexOf(D[b].r) || D[a].k.localeCompare(D[b].k)),
    o = capaOv(
      `<div class="favs_"><h2>Tus 3 cartas favoritas</h2><p></p><div class="favl_">${T.map((k) => `<button class="mzc_" data-k="${k}" aria-label="${D[k].n}"><div>${cartaCol(k)}</div></button>`).join('')}</div><button class="btn pri" data-x>Listo</button></div>`,
    ),
    pinta = () => {
      o.querySelector('p').textContent = L.length < 3 ? `Elige ${3 - L.length} más. Se verán en tu perfil` : 'Perfecto. Toca una para quitarla';
      o.querySelectorAll('.mzc_').forEach((b) => {
        const i = L.indexOf(b.dataset.k);
        b.classList.toggle('fav_s', i >= 0);
        b.dataset.n = i >= 0 ? i + 1 : '';
      });
    };
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if ('x' in b.dataset) {
      sel.p[0].fav = L;
      guardaYo_();
      S.turno();
      o.remove();
      fin();
      return;
    }
    const k = b.dataset.k,
      i = L.indexOf(k);
    if (i >= 0) L.splice(i, 1);
    else {
      if (L.length >= 3) L.shift();
      L.push(k);
    }
    S.carta();
    pinta();
  };
  pinta();
}
/* ═════════════ LA TARJETA ═════════════ la misma para ti y para tus amigos. P = lo que se sabe de un mago */
const pcV = (v, d) => (d ? Math.round((v / d) * 100) + ' %' : '–'),
  nEsc_ = (i) => (i ? NVENTA['escoba_' + i]?.n || 'Escoba' : 'A pie');
const saneaP_ = (p) => {
  const n = (v) => Math.max(0, Math.min(99999, v | 0)),
    due = n(p?.due),
    pd = n(p?.pd);
  return {
    casa: CASAS[p?.casa] ? p.casa : 'clar',
    niv: Math.max(1, Math.min(99, p?.niv | 0)),
    mago: saneaMago(p?.mago),
    fam: MASC.some((m) => m[0] === p?.fam) ? p.fam : 'gato',
    tit: titOk_(p?.tit),
    due,
    vic: Math.min(due, n(p?.vic)),
    mej: n(p?.mej),
    pd,
    pv: Math.min(pd, n(p?.pv)),
    car: Math.min(COLECC.length, n(p?.car)),
    fav: (Array.isArray(p?.fav) ? p.fav : [p?.fav]).filter((k) => D[k]).slice(0, 3),
  };
};
function tarjeta_(P, o = {}) {
  const V = VARITAS[P.mago.varita || 0],
    t = P.mago.tinta || 0,
    es = P.mago.escoba || 0,
    cif = (L) => L.map(([n, x]) => `<div><b>${n}</b><small>${x}</small></div>`).join('');
  return `<header class="tcab_"><i class="mio_" title="${NORD[P.casa].join(' ')}">${escudo(P.casa)}</i><div><h2>${limpio(P.nom)}</h2>${o.yo ? `<button class="tit_" data-tit>${TITULOS[P.tit][0]}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19ZM14 7l3 3"/></svg>${titNue_().length ? '<small class="sob_">Nuevo</small>' : ''}</button>` : `<span class="tit_">${TITULOS[P.tit][0]}</span>`}</div><div class="tniv_"><i class="nvg_">${P.niv}</i><small>${o.yo ? xpTxt() : o.visto || 'Nivel'}</small>${o.yo ? `<span class="bar_m"><u style="width:${xpPct()}%"></u></span>` : ''}</div></header>
    ${o.entre || ''}<div class="tsta_"><section><h3>${ic('varita')}Contra el ordenador</h3><div>${cif([
      [P.due, 'duelos'],
      [P.vic, 'ganados'],
      [pcV(P.vic, P.due), 'victorias'],
      [P.mej, 'racha'],
    ])}</div></section><section class="pvp_"><h3>${ic('imp')}Contra personas</h3><div>${cif([
      [P.pd, 'duelos'],
      [P.pv, 'ganados'],
      [pcV(P.pv, P.pd), 'victorias'],
    ])}</div></section></div>
    <div class="tmed_"><section class="tfav_"><h3>Cartas favoritas${o.yo ? '<button class="btn" data-fav>Elegir</button>' : ''}</h3><div>${[0, 1, 2].map((i) => (P.fav[i] ? `<div class="tcar_" style="--i:${i}">${cartaCol(P.fav[i], o.yo ? undefined : 0)}</div>` : `<div class="tcar_ vacia_" style="--i:${i}">${INSIG_()}</div>`)).join('')}</div></section>
    <div class="tequ_"><div class="tobj_"><i><img alt="" src="${mini('varita_' + ((P.mago.varita || 0) + 1), t)}"></i><span><small>Varita</small><b>${V.n}</b><em>${CADA(V)} ${V.t}</em></span></div><div class="tobj_ ${es ? '' : 'sin_'}"><i>${es ? `<img alt="" src="${mini('escoba_' + es, t)}">` : ''}</i><span><small>Escoba</small><b>${nEsc_(es)}</b></span></div><${o.yo ? 'button data-c' : 'div'} class="tobj_"><i>${ic('roba')}</i><span><small>Cartas</small><b>${P.car} de ${COLECC.length}</b><span class="bar_m"><u style="width:${(P.car / COLECC.length) * 100}%"></u></span></span></${o.yo ? 'button' : 'div'}></div></div>`;
}
/* su mascota, en su jaula, colgada a su lado */ const jaulaP_ = (f) => `<div class="jper_">${jaula_(f, 1, { txt: 'Mascota', off: true })}</div>`;
function verPerfil() {
  escenaPerfil_(sel.p[0].mago);
  const s = document.createElement('div');
  s.className = 'scr tper_';
  s.id = 'perfil';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const p = sel.p[0];
  const pinta = () => {
    const P = { ...saneaP_(AMI.ficha()), nom: p.nom };
    s.innerHTML = `<button class="btn vol_" data-v>Volver al menú</button>${PEST_('perfil')}${jaulaP_(p.fam)}<div class="tarj_">${tarjeta_(P, { yo: true })}<div class="opts"><button class="btn pri" data-m>Cambiar mi mago</button><button class="btn" data-rg>Código de regalo</button><small>${CUENTA.tipo === 'cuenta' ? CUENTA.estado || 'Guardado en tu cuenta' : 'Invitado: tu progreso solo está en este navegador'}</small></div></div>`;
  };
  pinta();
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.pst) return vaPest(d.pst, 'perfil');
    S.carta();
    if ('v' in d) titulo();
    else if ('tit' in d) eligeTitulo_(pinta);
    else if ('fav' in d) eligeFavs_(pinta);
    else if ('c' in d) coleccion();
    else if ('m' in d) crea(0, verPerfil);
    else if ('rg' in d) regalo_();
  };
  /* fin del tutorial: las monedas de premio y el aviso de que ya está todo abierto. Se queda en el Perfil: cada uno decide a dónde va */
  if (etapa() === 2)
    setTimeout(
      () => {
        if (!s.isConnected || $('.ov') || etapa() !== 2) return;
        avanza(2);
        BOL.m += P_TUTO;
        guardaBol();
        const t = p.mago.tinta,
          o = capaOv(
            `<div class="falta_ avi_"><h2>¡Tutorial completado!</h2><div class="pretu_"><b>+${P_TUTO}</b>${ic('luz')}</div><p>Ya están abiertas todas las tiendas del Mercado Mágico. Ve cuando quieras: está en el menú.</p><div class="tres_i">${['sombrero_4', 'capa_1', 'varita_3', 'escoba_3'].map((k) => `<img alt="" src="${mini(k, t)}">`).join('')}</div><button class="btn pri" data-ok>¡Genial!</button></div>`,
          ),
          b = o.querySelector('button');
        SONT.compra();
        S.perfecto?.();
        b.onclick = () => {
          S.turno();
          o.remove();
        };
        b.focus({ preventScroll: true });
      },
      quieto ? 0 : 900,
    );
}
/* el perfil público de un amigo */
function verAmigo(a) {
  const P = { ...saneaP_(a.publico), nom: a.nombre },
    mias = +a.mias || 0,
    suyas = +a.suyas || 0,
    tot = mias + suyas;
  escenaPerfil_(P.mago);
  const s = document.createElement('div');
  s.className = 'scr tper_ deam_';
  s.id = 'perfil';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  const entre = `<div class="entre_"><span><b>${mias}</b><small>Ganas tú</small></span><div><h3>${!tot ? 'Todavía no habéis jugado ninguno' : mias === suyas ? `Empate en ${tot} duelos` : mias > suyas ? 'Vas por delante' : 'Te lleva ventaja'}</h3><u><i style="width:${tot ? (mias / tot) * 100 : 50}%"></i></u></div><span><b>${suyas}</b><small>Gana ${limpio(a.nombre)}</small></span></div>`;
  s.innerHTML = `<button class="btn vol_" data-v>Volver a Amigos</button>${jaulaP_(P.fam)}<div class="tarj_">${tarjeta_(P, { visto: hace_(a.visto), entre })}<div class="opts"><button class="btn pri" data-reta>Retar a un duelo</button><button class="btn" data-quita>Quitar amigo</button></div></div>`;
  s.onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('v' in d) {
      S.carta();
      return verAmigos();
    }
    if ('reta' in d) return reta(a);
    if ('quita' in d) {
      S.carta();
      if (!b.dataset.seg) {
        b.dataset.seg = 1;
        b.textContent = '¿Seguro? Toca otra vez';
        setTimeout(() => {
          if (b.isConnected) {
            delete b.dataset.seg;
            b.textContent = 'Quitar amigo';
          }
        }, 3500);
        return;
      }
      b.disabled = true;
      await NUBE.llama('quita_amigo', { p_id: a.id }).catch(() => {});
      await AMI.carga();
      verAmigos();
    }
  };
}
/* ═════════════ VERSUS ═════════════ antes de un duelo entre personas: los dos magos, cara a cara, con lo que llevan */
async function versus_(A, B) {
  const E = $('#stage'),
    id = juego;
  E.classList.add('vs_on');
  escenario(false);
  const bg = document.createElement('div');
  bg.id = 'vsf_';
  bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<i></i><i></i><u></u>';
  $('#tres').before(bg);
  const o = document.createElement('div');
  o.id = 'vs_';
  const col = (p) => claro(p.casa),
    lado = (p, i) => {
      const V = VARITAS[p.mago.varita || 0],
        t = p.mago.tinta || 0,
        es = p.mago.escoba || 0;
      return `<section class="l${i}" style="--k:${col(p)}"><header>${escudo(p.casa)}<div><h2>${limpio(p.nom)}</h2><p>${TITULOS[titOk_(p.tit)][0]}</p></div><i class="nvg_">${p.niv || 1}</i></header><div class="vob_" style="--i:1"><i><img alt="" src="${mini('varita_' + ((p.mago.varita || 0) + 1), t)}"></i><span><b>${V.n}</b><small>${CADA(V)} ${V.t}</small></span></div><div class="vob_" style="--i:2"><i>${es ? `<img alt="" src="${mini('escoba_' + es, t)}">` : ''}</i><span><b>${nEsc_(es)}</b><small>${es ? 'Escoba' : 'Sin escoba'}</small></span></div><div class="vja_">${jaula_(p.fam, i, { txt: 'Mascota', off: true })}</div></section>`;
    };
  bg.style.setProperty('--a', col(A));
  bg.style.setProperty('--b', col(B));
  o.innerHTML = `${lado(A, 0)}${lado(B, 1)}<div class="vsx_" aria-label="contra"><b>VS</b></div><small class="vss_">${G.meta > 1 ? `Gana quien tire al otro ${G.meta} veces` : 'Gana quien tire al otro'} · ${G.red?.poc ? 'con' : 'sin'} pociones</small>`;
  E.append(o);
  [
    [0, A, 600],
    [1, B, 1000],
  ].forEach(([i, p, x]) => {
    const m = S3.magos[i];
    m.andar = null;
    m.dis = 1;
    S3.pon(i, { x, y: 812, s: 1.42, ver: true });
    S3.salta(i);
  });
  S.combo();
  soplo(200, 2400, 0.6, { v: 0.18, q: 1 });
  setTimeout(
    () => {
      if (id !== juego) return;
      tiembla();
      S.perfecto?.();
      tono(90, 0.5, { f2: 40, v: 0.35, tipo: 'triangle' });
      campanas([392, 587, 784], 0.09, { d: 1.2, v: 0.05 });
      S3.magos.forEach((m) => {
        m.brillo = 5;
        m.agita = 1.6;
      });
    },
    quieto ? 0 : 720,
  );
  setTimeout(() => {
    if (id === juego && o.isConnected)
      S3.magos.forEach((m) => {
        m.vel = 1;
        m.haz('carga');
      });
  }, 1500);
  let ya = false;
  o.onclick = () => (ya = true);
  const t0 = performance.now();
  while (!ya && performance.now() - t0 < 5600) await W(80);
  o.classList.add('fuera_');
  bg.classList.add('fuera_');
  await W(quieto ? 0 : 420);
  o.remove();
  bg.remove();
  E.classList.remove('vs_on');
  escenario(true);
  S3.magos.forEach((m, i) => {
    m.dis = 1;
    m.haz('guardia');
    coloca(i);
    S3.salta(i);
  });
  pinta();
  await W(200);
}
