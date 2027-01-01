/* ═════════════ AMIGOS ═════════════ peticiones con código, perfil público de cada uno y el marcador de los duelos entre vosotros. Hace falta una cuenta */
let RETO_ = null;
const AMI = {
  L: [],
  cod: '',
  err: '',
  t: 0,
  c: null,
  yo: null,
  get pide() {
    return this.L.filter((a) => a.estado === 'recibida').length;
  },
  /* lo que ven de ti */ ficha() {
    const p = sel.p[0],
      fav = Object.entries(EST.usos)
        .filter(([k]) => D[k] && !D[k].ini)
        .sort((a, b) => b[1] - a[1])[0];
    return {
      casa: ORD ? ORD.c : p.casa,
      niv: nivelJ(),
      mago: p.mago,
      fam: p.fam,
      due: EST.duelos,
      vic: EST.victorias,
      mej: EST.mejor,
      fav: fav ? fav[0] : null,
      car: COLECC.filter(tengo).length,
    };
  },
  async carga() {
    if (CUENTA.tipo !== 'cuenta') return;
    try {
      this.cod = (await NUBE.llama('mi_ficha', { p_nombre: (sel.p[0].nom || 'Mago').slice(0, 12), p_publico: this.ficha() })) || '';
      this.L = ((await NUBE.llama('mis_amigos')) || []).map((a) => ({
        ...a,
        nombre: String(a.nombre || 'Mago').slice(0, 12),
        publico: a.publico || {},
      }));
      this.err = '';
      this.oye();
    } catch (e) {
      this.err = e.txt || 'No se ha podido cargar. Vuelve a probar';
    }
    this.avisa();
  },
  /* número rojo en el menú y en la pestaña */ avisa() {
    $('#amig')?.pinta?.();
    const b = [...document.querySelectorAll('.m-principal .mbt')].find((x) => x.querySelector('b')?.textContent === 'Perfil');
    if (b && this.pide && !b.querySelector('.ami_')) {
      const s = document.createElement('small');
      s.className = 'sob_ ami_';
      s.textContent = this.pide > 1 ? `${this.pide} peticiones` : 'Petición de amistad';
      b.querySelector('.sob_')?.remove();
      b.append(s);
    }
  },
  /* tu buzón: te llega aquí si un amigo te reta o te pide amistad */ oye() {
    const id = NUBE.ses?.id;
    if (!id || this.yo === id) return;
    this.c?.cierra();
    this.yo = id;
    this.c = canal_('expellio-u-' + id, (m) => {
      if (m.k === 'ami') return this.carga();
      if (m.k === 'reto' && /^[A-Z0-9]{5}$/.test(m.c)) {
        const a = this.L.find((x) => x.id === m.de && x.estado === 'amigo');
        if (a) this.reta_(a, m.c);
      }
    });
  },
  calla() {
    this.c?.cierra();
    this.c = null;
    this.yo = null;
    this.L = [];
    this.cod = '';
  },
  manda(id, d) {
    const c = canal_(
      'expellio-u-' + id,
      () => {},
      (ok) => {
        /* se repite por si alguno se pierde */ if (ok) for (const t of [0, 500, 1400]) setTimeout(() => c.manda({ ...d, de: NUBE.ses?.id }), t);
      },
    );
    setTimeout(() => c.cierra(), 9000);
  },
  /* te retan: se acepta desde cualquier pantalla menos en mitad de un duelo */ reta_(a, c) {
    if (this.ult === c) return;
    this.ult = c;
    if ((G && !G.fin) || $('#reto_') || etapa() < 3) return;
    const e = document.createElement('div');
    e.id = 'reto_';
    e.setAttribute('role', 'alert');
    e.innerHTML = `<span><b>${limpio(a.nombre)}</b> te reta a un duelo</span><button class="btn pri" data-s>Aceptar</button><button class="btn" data-n>Ahora no</button>`;
    $('#stage').append(e);
    S.turno();
    campanas([784, 1175, 1568], 0.1, { d: 1, v: 0.05 });
    const t = setTimeout(() => e.remove(), 45000);
    e.onclick = (x) => {
      const b = x.target.closest('button');
      if (!b) return;
      clearTimeout(t);
      e.remove();
      if ('s' in b.dataset) {
        S.luz();
        INTRO = true;
        RETO_ = { entra: c };
        titulo();
      } else S.carta();
    };
  },
};
const apuntaDuelo = (sala, otro, gano) => {
  if (CUENTA.tipo !== 'cuenta' || !otro?.id) return;
  NUBE.llama('apunta_duelo', { p_sala: sala, p_con: otro.id, p_gano: gano }).catch(() => {});
};
/* «Entre vosotros: tú 3, Leo 2» */ async function marcador_(otro) {
  const a = AMI.L.find((x) => x.id === otro?.id && x.estado === 'amigo');
  if (!a) return '';
  await new Promise((r) => setTimeout(r, 900));
  await AMI.carga();
  const b = AMI.L.find((x) => x.id === otro.id);
  return b ? `Entre vosotros: tú ${b.mias}, ${b.nombre} ${b.suyas}` : '';
}
const hace_ = (t) => {
  const m = (Date.now() - Date.parse(t)) / 6e4;
  return !isFinite(m)
    ? ''
    : m < 5
      ? 'Conectado ahora'
      : m < 60
        ? `Hace ${Math.round(m)} min`
        : m < 1440
          ? `Hace ${Math.round(m / 60)} h`
          : m < 2880
            ? 'Ayer'
            : `Hace ${Math.round(m / 1440)} días`;
};
/* tu amigo en persona, a la izquierda */ const saneaMago = (m) => {
  const r = {};
  for (const k in PARTES) {
    const v = m?.[k] | 0;
    r[k] = v >= 0 && v < PARTES[k] ? v : 0;
  }
  return r;
};
function escenaPerfil_(mago) {
  limpia();
  MUSICA.pon('crear');
  escenario(false);
  const M = S3.magos[0];
  S3.pon(1, { x: 2600, ver: false });
  M.dis = 1;
  M.viste(mago);
  S3.pon(0, { x: 360, y: 806, s: 1.6 });
  S3.salta(0);
  suelo(TINTAS[mago.tinta || 0].c);
}
/* la pestaña Amigos */
function verAmigos() {
  escenaPerfil_(sel.p[0].mago);
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'amig';
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  s.innerHTML = `<button class="btn vol_" data-v>Volver al menú</button>${PEST_('amigos')}<div class="ficha"><div class="ami_c"></div></div>`;
  const C = s.querySelector('.ami_c');
  let txt = '',
    val = '';
  s.pinta = () => {
    if (!s.isConnected) return;
    const act = document.activeElement?.closest?.('#amig input');
    if (act) val = act.value;
    if (CUENTA.tipo !== 'cuenta') {
      C.innerHTML = `<h2>Amigos</h2><p class="vac_">Para tener amigos necesitas una cuenta: así os podéis encontrar y guardar vuestros duelos.${NUBE.lista ? ' Lo que ya has conseguido se queda contigo.' : ''}</p>${NUBE.lista ? '<button class="btn pri" data-cu>Crear cuenta o entrar</button>' : '<p class="vac_">En la web de prueba no hay cuentas.</p>'}<p class="vac_">Para un duelo suelto no hace falta: en el menú, «Con un amigo».</p>`;
      return;
    }
    const G_ = (e) => AMI.L.filter((a) => a.estado === e),
      fila = (a) => {
        const p = a.publico;
        return a.estado === 'amigo'
          ? `<div class="amf_"><button class="amp_" data-ver="${a.id}"><i>${escudo(CASAS[p.casa] ? p.casa : 'clar')}</i><span><b>${limpio(a.nombre)}</b><small>Nivel ${p.niv | 0 || 1} · ${hace_(a.visto)}</small></span><em>${a.mias} – ${a.suyas}</em></button><button class="btn" data-reta="${a.id}">Retar</button></div>`
          : a.estado === 'recibida'
            ? `<div class="amf_ pet_"><span class="amp_"><span><b>${limpio(a.nombre)}</b><small>Quiere ser tu amigo</small></span></span><button class="btn pri" data-si="${a.id}">Aceptar</button><button class="btn" data-no="${a.id}">Rechazar</button></div>`
            : `<div class="amf_ env_"><span class="amp_"><span><b>${limpio(a.nombre)}</b><small>Petición enviada</small></span></span><button class="btn" data-quita="${a.id}">Retirar</button></div>`;
      };
    const A = G_('amigo'),
      R = G_('recibida'),
      E = G_('enviada');
    C.innerHTML = `<div class="amh_"><h2>Amigos</h2><div class="amc_"><small>Tu código</small><b>${AMI.cod || '······'}</b><button class="btn" data-cop ${AMI.cod ? '' : 'disabled'}>Copiar</button></div></div><form class="cod_ ama_"><input maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Código de tu amigo" aria-label="Código de tu amigo" value="${val}"><button class="btn pri">Enviar petición</button></form><p class="av_" role="status">${AMI.err || txt}</p><div class="aml_">${R.length ? '<h3>Peticiones</h3>' + R.map(fila).join('') : ''}${A.length ? (R.length || E.length ? '<h3>Tus amigos</h3>' : '') + A.map(fila).join('') : !R.length && !AMI.err ? `<p class="vac_">${AMI.cod ? 'Aún no tienes amigos aquí. Pásale tu código a alguien, o escribe el suyo.' : 'Cargando…'}</p>` : ''}${E.length ? '<h3>Enviadas</h3>' + E.map(fila).join('') : ''}</div>`;
    const f = C.querySelector('form'),
      I = f.querySelector('input');
    if (act) I.focus({ preventScroll: true });
    I.onkeydown = (e) => e.stopPropagation();
    I.oninput = () => {
      I.value = val = I.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    };
    f.onsubmit = async (e) => {
      e.preventDefault();
      const c = I.value.trim();
      if (c.length !== 6) {
        txt = 'El código tiene 6 letras';
        S.mal();
        return s.pinta();
      }
      f.querySelector('button').disabled = true;
      try {
        const r = await NUBE.llama('pide_amistad', { p_codigo: c });
        txt =
          {
            no_existe: 'No hay nadie con ese código',
            tu: 'Ese es tu propio código',
            ya: 'Ya sois amigos',
            enviada: 'Petición enviada. Te saldrá aquí cuando la acepte',
            amigo: '¡Ya sois amigos!',
            llena: 'Tenéis demasiadas peticiones o amigos',
            sesion: 'Tienes que volver a entrar',
          }[r] || '';
        if (r === 'enviada' || r === 'amigo') {
          val = '';
          S.perfecto?.();
        } else S.mal();
        await AMI.carga();
        const a = AMI.L.find((x) => x.codigo === c);
        if (a) AMI.manda(a.id, { k: 'ami' });
      } catch (x) {
        txt = x.txt || 'Algo ha fallado';
        S.mal();
      }
      s.pinta();
    };
  };
  s.onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b || (b.type === 'submit' && b.closest('form'))) return;
    const d = b.dataset,
      a = AMI.L.find((x) => x.id === (d.ver || d.reta || d.si || d.no || d.quita));
    if (d.pst) return vaPest(d.pst, 'amigos');
    if ('v' in d) {
      S.carta();
      return titulo();
    }
    if ('cu' in d) {
      S.carta();
      b.disabled = true;
      await CUENTA.sale().catch(() => {});
      return titulo();
    }
    if ('cop' in d) {
      S.luz();
      navigator.clipboard?.writeText(AMI.cod).then(
        () => {
          b.textContent = '¡Copiado!';
        },
        () => {},
      );
      return;
    }
    if (!a) return;
    if (d.ver) {
      S.carta();
      return verAmigo(a);
    }
    if (d.reta) return reta(a);
    b.disabled = true;
    S.carta();
    try {
      if (d.si || d.no) await NUBE.llama('contesta_amistad', { p_id: a.id, p_ok: !!d.si });
      else await NUBE.llama('quita_amigo', { p_id: a.id });
      if (d.si) {
        S.perfecto?.();
        AMI.manda(a.id, { k: 'ami' });
      }
      txt = d.si ? `¡${a.nombre} y tú ya sois amigos!` : '';
      await AMI.carga();
    } catch (x) {
      txt = x.txt || '';
    }
    s.pinta();
  };
  s.pinta();
  AMI.carga();
  const id = juego,
    t = setInterval(() => {
      if (id !== juego) return clearInterval(t);
      if (!document.hidden) AMI.carga();
    }, 20000);
}
/* retar: se abre la sala y a tu amigo le sale el aviso */
function reta(a) {
  if (!listoJ()) return titulo();
  S.luz();
  const c = codigo_(5);
  AMI.manda(a.id, { k: 'reto', c });
  RETO_ = { crea: c };
  titulo();
}
/* el perfil público de un amigo */
function verAmigo(a) {
  const p = a.publico,
    m = saneaMago(p.mago),
    casa = CASAS[p.casa] ? p.casa : 'clar',
    due = p.due | 0,
    vic = Math.min(due, p.vic | 0),
    tot = +a.mias + +a.suyas,
    V = VARITAS[m.varita || 0],
    fam = MASC.some((x) => x[0] === p.fam) ? p.fam : 'gato',
    fav = D[p.fav] ? p.fav : null;
  escenaPerfil_(m);
  const s = document.createElement('div');
  s.className = 'scr';
  s.id = 'perfil';
  s.classList.add('deam_');
  $('#stage').append(s);
  $('#tools').classList.add('arr');
  s.innerHTML = `<button class="btn vol_" data-v>Volver a Amigos</button><div class="ficha"><div class="quien_"><i class="mio_" title="${NORD[casa].join(' ')}">${escudo(casa)}</i><h2>${limpio(a.nombre)}</h2><span>Nivel ${Math.max(1, p.niv | 0)}</span></div><p class="est_">${NORD[casa].join(' ')} · ${hace_(a.visto)}</p><div class="entre_"><h3>Duelos entre vosotros</h3><div><span><b>${a.mias}</b><small>Ganas tú</small></span><u><i style="width:${tot ? (a.mias / tot) * 100 : 50}%"></i></u><span><b>${a.suyas}</b><small>Gana ${limpio(a.nombre)}</small></span></div><p>${!tot ? 'Todavía no habéis jugado ninguno' : a.mias == a.suyas ? `Empate: ${tot} ${tot === 1 ? 'duelo' : 'duelos'}` : a.mias > a.suyas ? `Vas por delante en ${tot} ${tot === 1 ? 'duelo' : 'duelos'}` : `Te lleva ventaja en ${tot} ${tot === 1 ? 'duelo' : 'duelos'}`}</p></div>
    <div class="cifras">${[
      [due, 'duelos'],
      [vic, 'victorias'],
      [due ? Math.round((vic / due) * 100) + ' %' : '–', 'ganados'],
      [p.mej | 0, 'mejor racha'],
    ]
      .map(([n, t]) => `<div><b>${n}</b><small>${t}</small></div>`)
      .join('')}</div>
    <div class="datos"><div class="dato" style="--c:#7d5fd0"><i>${retrato(fam)}</i><span><small>Mascota</small><b>${D[fam].n}</b></span></div><div class="dato" style="--c:#7d5fd0"><i class="mv"><img alt="" src="${mini('varita_' + ((m.varita || 0) + 1), m.tinta || 0)}"></i><span><small>Varita</small><b>${V.n}</b></span></div><div class="dato" style="--c:#7d5fd0"><i>${ic('roba')}</i><span><small>Cartas</small><b>${Math.min(COLECC.length, p.car | 0)} de ${COLECC.length}</b></span></div><div class="dato" style="--c:#7d5fd0"><i>${ic('varita')}</i><span><small>Carta favorita</small><b>${fav ? D[fav].n : 'Aún no tiene'}</b></span></div></div>
    <div class="opts"><button class="btn pri" data-reta>Retar a un duelo</button><button class="btn" data-quita>Quitar amigo</button></div></div>`;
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
