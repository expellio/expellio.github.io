/* ═════════════ TUS MAZOS ═════════════ hasta seis, con nombre. Juegas con el que lleva la marca; los demás se pueden mirar y cambiar. Un mazo puede tener cartas que aún no son tuyas: mientras tanto juega otra en su sitio */
const TOPEM = 6;
/* mazos recomendados, uno para cada orden. a|b = la primera si eres de la Luz, la segunda si eres Oscuro */
const RECOM = [
  {
    n: 'Curandero',
    ic: 'vida',
    t: 'Te curas más de lo que te quitan. El más seguro para empezar.',
    z: {
      c: ['espectral', 'sello', 'empuje'],
      r: ['energia|lazo', 'danza', 'marioneta'],
      e: ['perforante|juicio', 'cortes', 'trampa'],
      l: ['ejecucion|impacto', 'fuegosol', 'carmesi'],
      a: ['fenix|murcielago', 'unicornio|estatua', 'murcielago|susurros'],
    },
  },
  {
    n: 'Maldito',
    ic: 'ojo',
    t: 'Cada turno, una maldición nueva. El rival nunca juega tranquilo.',
    z: {
      c: ['electro', 'espectral', 'arcano'],
      r: ['marioneta', 'danza|grilletes', 'lazo'],
      e: ['trampa', 'juicio|ruptura', 'espiral'],
      l: ['impacto|simbolos', 'carcel', 'fuegosol'],
      a: ['serpiente|cuervo', 'carnero|lago', 'susurros'],
    },
  },
  {
    n: 'Todo al ataque',
    ic: 'imp',
    t: 'Golpes fuertes y mascotas que pegan. Duelos cortos.',
    z: {
      c: ['electro', 'arcano', 'atadura'],
      r: ['lazo', 'danza', 'marioneta'],
      e: ['juicio', 'espiral', 'detonata'],
      l: ['carmesi', 'impacto', 'fuegosol'],
      a: ['fenix|lago', 'carnero', 'draco'],
    },
  },
  {
    n: 'Ladrón de cartas',
    ic: 'roba',
    t: 'Robas tantas cartas que siempre tienes la que necesitas.',
    z: {
      c: ['espectral', 'electro', 'arcano'],
      r: ['danza', 'toxicum|grilletes', 'marioneta'],
      e: ['juicio', 'espiral', 'cortes'],
      l: ['carmesi', 'carcel', 'impacto'],
      a: ['susurros', 'murcielago', 'estatua'],
    },
  },
  {
    n: 'La manada',
    ic: 'guardia',
    t: 'El Pulpo y el Hipogrifo protegen, las demás muerden y envenenan.',
    z: {
      c: ['sello', 'electro', 'espectral'],
      r: ['toxicum', 'danza', 'hostis'],
      e: ['detonata', 'cortes', 'juicio'],
      l: ['carmesi', 'impacto', 'carcel'],
      a: ['pulpo', 'hipogrifo', 'murcielago'],
    },
  },
];
const recom_ = (i) => {
  const o = ORD?.c || sel.p[0].casa;
  return Object.fromEntries(
    Object.entries(RECOM[i].z).map(([r, L]) => [
      r,
      L.map((k) => {
        const q = k.split('|');
        return q[1] && o === 'oscu' ? q[1] : q[0];
      }),
    ]),
  );
};
const faltan_ = (z) =>
    Object.values(z)
      .flat()
      .filter((k) => !tengo(k)),
  nomMazo = () => limpio(COL.mz[COL.ac].n),
  nombreLibre_ = (b) => {
    let n = b,
      i = 2;
    while (COL.mz.some((m) => m.n === n)) n = `${b} ${i++}`;
    return n.slice(0, 18);
  };
/* dónde se consigue una carta que no tienes */ const dondeC_ = (k) => {
  const a = D[k].k === 'ali',
    nv = NIVR[D[k].r],
    p = (a ? PALI : PCAR)[D[k].r];
  return `${a ? 'En la tienda de mascotas' : 'En la tienda de cartas'}: ${p} monedas${nivelJ() < nv ? `, desde el nivel ${nv}` : ''}`;
};
/* elegir mazo antes de un duelo: flechas a los lados del nombre */ const eligeM_ = () =>
    `<div class="pasos_ pmz_"><button data-mzp="-1" aria-label="Mazo anterior" ${COL.mz.length < 2 ? 'disabled' : ''}>‹</button><b>${nomMazo()}</b><button data-mzp="1" aria-label="Mazo siguiente" ${COL.mz.length < 2 ? 'disabled' : ''}>›</button></div>`,
  pasaM_ = (n) => {
    COL.ac = (COL.ac + n + COL.mz.length) % COL.mz.length;
    guardaCol();
  };
function coleccion(abrir) {
  limpia();
  MUSICA.pon('inicio');
  escenario(true);
  S3.magos.forEach((m) => (m.ver = false));
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'mz_';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  let hueco = null,
    carta = null,
    tipo = '',
    aviso = '',
    ya = -1,
    ver = COL.ac;
  const PLUR = { c: 'Comunes', r: 'Raros', e: 'Élite', l: 'Legend.', a: 'Mascotas' },
    Z = () => COL.mz[ver].z,
    di_ = (t, m) => {
      aviso = t;
      if (m) S.mal();
    },
    guarda = () => guardaCol();
  s.innerHTML = '<div class="mzt_"></div><div class="mzi_"></div><div class="mzd_"><div class="tipos"></div><div class="mzg_"></div></div>';
  const q = (x) => s.querySelector(x);
  const pinta = () => {
    const z = Z(),
      F = faltan_(z),
      m = COL.mz[ver],
      sob = sobran_();
    q('.mzt_').innerHTML =
      `<button class="btn" data-v>Volver al menú</button>${PEST_('cole')}<span class="hue_"></span>${sob ? `<button class="btn ven_" data-ven>Vender repetidas: +${sob} ${ic('luz')}</button>` : ''}${COL.sob ? `<button class="btn pri" data-s>Abrir sobre (${COL.sob})</button>` : ''}`;
    q('.mzi_').innerHTML =
      `<div class="mzs_" role="tablist">${COL.mz.map((x, i) => `<button role="tab" data-mz="${i}" aria-selected="${i === ver}" class="${i === COL.ac ? 'uso_' : ''}">${i === COL.ac ? '<i aria-label="Juegas con este">✓</i>' : ''}${limpio(x.n)}</button>`).join('')}${COL.mz.length < TOPEM ? '<button class="mas_" data-nuevo aria-label="Mazo nuevo">+</button>' : ''}</div>
      <div class="mzn_"><input maxlength="18" value="${limpio(m.n)}" aria-label="Nombre del mazo" spellcheck="false">${ver === COL.ac ? '<span class="enu_">✓ Juegas con este</span>' : '<button class="btn pri" data-usa>Usar este mazo</button>'}<button class="btn" data-rec>Recomendados</button>${COL.mz.length > 1 ? `<button class="btn bor_" data-bor aria-label="Borrar este mazo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 4h4M6.500 7l1 13h9l1-13M10 11v5.500M14 11v5.500"/></svg></button>` : ''}</div>
      <div class="mzr_">${Object.keys(CUPO)
        .map(
          (r) =>
            `<section style="--g:${r === 'a' ? '#b89cff' : KR[r]}" class="${carta && HUE(carta) === r ? 'pide_' : ''}"><h3>${PLUR[r]}</h3>${z[r].map((k, i) => `<button class="hz_ ${tengo(k) ? '' : 'nol_'}" data-h="${r}${i}" aria-pressed="${!!hueco && hueco[0] === r && hueco[1] === i}" aria-label="${D[k].n}${tengo(k) ? '' : '. Te falta'}"><i>${dibujo(k)}</i><b>${D[k].n}</b>${tengo(k) ? '' : '<em>Te falta</em>'}</button>`).join('')}</section>`,
        )
        .join('')}</div>
      <p class="mza_" role="status"><span>${aviso || (carta ? `¿Qué carta quitas para poner <b>${D[carta].n}</b>?` : hueco ? 'Elige a la derecha la carta que quieres ahí' : F.length ? `<b>Te ${F.length > 1 ? `faltan ${F.length} cartas` : 'falta 1 carta'}.</b> Puedes jugar igual: de momento sale otra tuya en su sitio` : `${ver === COL.ac ? 'Juegas con este mazo.' : `Lo estás mirando. Ahora juegas con <b>${nomMazo()}</b>.`} Toca un hueco para cambiar una carta. Mantén pulsada cualquiera para verla grande`)}</span></p>`;
    const K = Object.entries(TIPO);
    q('.tipos').innerHTML = hueco
      ? `<button data-t="" aria-pressed="true" style="--c:${hueco[0] === 'a' ? '#7d4fdc' : KR[hueco[0]]}">${hueco[0] === 'a' ? 'Mascotas' : 'Hechizos ' + PLU[hueco[0]].toLowerCase()} · ver todas</button>`
      : `<button data-t="" aria-pressed="${!tipo}">Todas</button>` +
        K.map(([k, t]) => `<button data-t="${k}" aria-pressed="${tipo === k}" style="--c:${t.c}">${ic(t.i)}<span>${t.s}</span></button>`).join('');
    const T = q('.mzg_'),
      y = T.scrollTop,
      en = (k) => HUE(k) && z[HUE(k)].includes(k),
      L = COLECC.filter((k) => (hueco ? HUE(k) === hueco[0] : !tipo || D[k].k === tipo)).sort(
        (a, b) => tengo(b) - tengo(a) || !!HUE(b) - !!HUE(a) || 'crel'.indexOf(D[a].r) - 'crel'.indexOf(D[b].r) || D[a].coste - D[b].coste,
      );
    T.innerHTML = L.map((k) => {
      const t = tengo(k);
      return `<button class="mzc_ ${en(k) ? 'en_' : ''} ${t ? '' : 'nol_'} ${k === carta ? 'sel_' : ''}" data-k="${k}" aria-label="${D[k].n}"><div>${cartaCol(k, t ? undefined : 0)}</div><span>${en(k) ? 'En tu mazo' : !t ? 'Te falta' : HUE(k) ? '' : 'Sale en la tienda'}</span></button>`;
    }).join('');
    T.scrollTop = y;
    const I = q('.mzn_ input');
    I.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') I.blur();
    };
    I.onchange = () => {
      m.n = I.value.trim().slice(0, 18) || 'Mi mazo';
      guarda();
      pinta();
    };
    if (ya !== ver) {
      ya = ver;
      q('.mzs_ [aria-selected=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };
  /* poner k en el hueco [r,i]; si ya estaba en otro, se cambian el sitio */ const pon = (r, i, k) => {
    const L = Z()[r],
      v = L[i],
      j = L.indexOf(k);
    if (v === k) {
      di_('Esa ya está ahí');
    } else {
      if (j >= 0) L[j] = v;
      L[i] = k;
      S.luz();
      di_(
        tengo(k)
          ? j >= 0
            ? `${D[k].n} y ${D[v].n} se cambian el sitio`
            : `<b>${D[k].n}</b> entra por ${D[v].n}`
          : `<b>${D[k].n}</b> está en tu mazo, pero aún no la tienes. ${dondeC_(k)}`,
      );
    }
    hueco = carta = null;
    guarda();
    pinta();
  };
  s.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.pst) return vaPest(d.pst, 'cole');
    if ('v' in d) {
      S.carta();
      return titulo();
    }
    if ('s' in d) return sobre(pinta);
    aviso = '';
    if ('ven' in d) {
      const n = vendeRep();
      SONT.compra();
      di_(`Has vendido tus repetidas por ${n} monedas. Ahora tienes ${BOL.m}`);
      return pinta();
    }
    if (d.mz) {
      if (+d.mz !== ver) {
        ver = +d.mz;
        hueco = carta = null;
        S.carta();
      }
      return pinta();
    }
    if ('usa' in d) {
      COL.ac = ver;
      guarda();
      S.perfecto?.();
      di_(`Ahora juegas con <b>${nomMazo()}</b>`);
      return pinta();
    }
    if ('nuevo' in d) {
      COL.mz.push({ n: nombreLibre_('Mi mazo'), z: JSON.parse(JSON.stringify(Z())) });
      ver = COL.mz.length - 1;
      hueco = carta = null;
      guarda();
      S.turno();
      di_('Mazo nuevo, con las mismas cartas. Cambia lo que quieras y dale a «Usar este mazo»');
      return pinta();
    }
    if ('rec' in d) {
      S.carta();
      return recomendados_(ver, (t) => {
        ver = COL.ac;
        hueco = carta = null;
        di_(t);
        pinta();
        q('.mzi_').animate?.(
          [
            { opacity: 0.2, translate: '-14px 0' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 350, easing: 'ease-out' },
        );
      });
    }
    if ('bor' in d) {
      if (!b.dataset.seg) {
        b.dataset.seg = 1;
        b.classList.add('seg_');
        b.textContent = '¿Borrar?';
        S.carta();
        setTimeout(() => {
          if (b.isConnected) pinta();
        }, 3200);
        return;
      }
      const n = COL.mz[ver].n;
      const usa = ver === COL.ac;
      COL.mz.splice(ver, 1);
      if (ver < COL.ac) COL.ac--;
      else if (usa) COL.ac = Math.max(0, ver - 1);
      ver = usa ? COL.ac : Math.max(0, ver - 1);
      hueco = carta = null;
      guarda();
      S.carta();
      di_(`«${limpio(n)}» borrado${usa ? `. Ahora juegas con <b>${nomMazo()}</b>` : ''}`);
      return pinta();
    }
    if ('t' in d) {
      tipo = d.t;
      hueco = carta = null;
      S.carta();
      pinta();
      q('.mzg_').scrollTop = 0;
      return;
    }
    if (d.h) {
      const r = d.h[0],
        i = +d.h[1],
        k = Z()[r][i];
      S.carta();
      if (carta && HUE(carta) === r) return pon(r, i, carta);
      hueco = hueco && hueco[0] === r && hueco[1] === i ? null : [r, i];
      carta = null;
      if (hueco && !tengo(k)) di_(`Te falta <b>${D[k].n}</b>. ${dondeC_(k)}. O elige otra a la derecha`);
      pinta();
      q('.mzg_').scrollTop = 0;
      return;
    }
    if (d.k) {
      const k = d.k,
        r = HUE(k);
      if (!r) {
        S.carta();
        di_(tengo(k) ? `<b>${D[k].n}</b> no va en el mazo: la compras en la tienda durante el duelo` : `Te falta <b>${D[k].n}</b>. ${dondeC_(k)}`);
        return pinta();
      }
      if (hueco && hueco[0] === r) return pon(r, hueco[1], k);
      hueco = null;
      if (Z()[r].includes(k)) {
        S.carta();
        di_(`<b>${D[k].n}</b> ya está en tu mazo`);
        carta = null;
        return pinta();
      }
      S.carta();
      carta = carta === k ? null : k;
      pinta();
    }
  };
  pinta();
  if (abrir && COL.sob && !LIBRE) sobre(pinta);
}
/* elegir un mazo ya hecho: se guarda como uno más (o cambia el que tienes abierto si ya no caben) */
function recomendados_(ver, fin) {
  const lleno = COL.mz.length >= TOPEM,
    o = capaOv(
      `<div class="rec_"><h2>Mazos recomendados</h2><p>${lleno ? `Ya tienes ${TOPEM} mazos: el que elijas cambiará <b>${limpio(COL.mz[ver].n)}</b>.` : 'Se guarda como un mazo más. El tuyo no se toca.'} Si te falta alguna carta, puedes jugar igual y ya la conseguirás.</p><div class="recl_">${RECOM.map(
        (R, i) => {
          const z = recom_(i),
            F = faltan_(z),
            T = Object.values(z).flat();
          return `<article style="--i:${i}"><i>${ic(R.ic)}</i><div><h3>${R.n}</h3><p>${R.t}</p></div><div class="ver_">${[z.l[0], z.e[0], ...z.a].map((k) => `<u class="${tengo(k) ? '' : 'nol_'}" title="${D[k].n}" style="background-image:url(${FOTO['ret_' + k] || FOTO[k]})"></u>`).join('')}</div><small class="${F.length ? '' : 'todo_ok'}" title="${F.map((k) => D[k].n).join(', ')}">${F.length ? `Tienes ${T.length - F.length} de ${T.length}` : 'Las tienes todas'}</small><button class="btn pri" data-r="${i}">Usar</button></article>`;
        },
      ).join('')}</div><button class="btn" data-x>Volver</button></div>`,
    );
  o.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('x' in d) {
      S.carta();
      return o.remove();
    }
    const i = +d.r,
      z = recom_(i),
      F = faltan_(z);
    if (lleno) {
      COL.mz[ver] = { n: RECOM[i].n, z };
      COL.ac = ver;
    } else {
      COL.mz.push({ n: nombreLibre_(RECOM[i].n), z });
      COL.ac = COL.mz.length - 1;
    }
    guardaCol();
    S.perfecto?.();
    o.remove();
    fin(
      F.length
        ? `<b>${RECOM[i].n}</b> listo. Te ${F.length > 1 ? 'faltan' : 'falta'} ${F.slice(0, 3)
            .map((k) => D[k].n)
            .join(', ')}${F.length > 3 ? ` y ${F.length - 3} más` : ''}: de momento sale otra tuya en su sitio`
        : `<b>${RECOM[i].n}</b> listo: ya juegas con él`,
    );
  };
  o.querySelector('button').focus({ preventScroll: true });
}
