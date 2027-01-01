/* ═════════════ POCIONES EN EL DUELO ═════════════ el círculo junto a tus monedas: una por ronda. Se gasta al beberla */
const misPo = () => POCIONES.filter((p) => tienePo(p[0]) > 0);
let boteAb = false;
function pintaPoti(act, yo, tienda) {
  const B = $('#poti'),
    L = $('#botes');
  if (!B) return;
  const ve = !!G && !G.amigo && !G.lec && (!G.red || !!G.red.poc) && G.j[0].hum && !tienda,
    us = G.j[0].poR === G.ronda,
    P = misPo(),
    puede = ve && act && G.turno === 0 && !us && P.length > 0 && !G.guarda && !G.elige;
  B.classList.toggle('hid', !ve);
  if (!puede) boteAb = false;
  const u = P.find((p) => p[0] === G.poV) || P[0],
    k = [us, P.length, u?.[0], puede, boteAb].join();
  if (B.dataset.k !== k) {
    B.dataset.k = k;
    B.disabled = !puede;
    B.className = us ? 'us_' : !P.length ? 'vac_' : puede ? 'lista_' : '';
    B.style.setProperty('--p', u?.[2] || '#8f7bd0');
    B.innerHTML = `<i style="background-image:url(${window.FONDO.poc_fondo})"></i>${us ? '' : u ? `<img alt="" src="${window.FONDO[u[0]]}">` : ''}<small>${us ? 'Ya has bebido' : P.length ? 'Poción' : 'Sin pociones'}</small>`;
    B.setAttribute('aria-label', us ? 'Ya has bebido una poción en esta ronda' : P.length ? 'Beber una poción' : 'No llevas pociones');
  }
  const kl = boteAb ? P.map((p) => p[0] + tienePo(p[0])).join() : '';
  if (L.dataset.k !== kl) {
    L.dataset.k = kl;
    L.classList.toggle('hid', !boteAb);
    L.innerHTML = boteAb
      ? `<b>Bébete una</b>${P.map((p) => `<button data-b="${p[0]}" style="--p:${p[2]}"><img alt="" src="${window.FONDO[p[0]]}"><span><b>${p[1]}</b><small>${p[5]}</small></span><em>${tienePo(p[0])}</em></button>`).join('')}`
      : '';
  }
}
addEventListener(
  'click',
  (e) => {
    const t = e.target;
    if (!G || !t.closest) return;
    if (t.closest('#poti')) {
      if ($('#poti').disabled) return;
      boteAb = !boteAb;
      S.carta();
      pinta();
      return;
    }
    const b = t.closest('#botes [data-b]');
    if (b) {
      boteAb = false;
      accion(() => bebe(b.dataset.b));
      return;
    }
    if (boteAb && !t.closest('#botes')) {
      boteAb = false;
      pinta();
    }
  },
  true,
);
async function bebe(id, j = G.j[0]) {
  const p = POCIONES.find((x) => x[0] === id);
  if (!p || (G.red && !G.red.poc) || G.turno !== j.i || j.poR === G.ronda || (j.hum && !tienePo(id))) return;
  j.poR = G.ronda;
  if (j.hum) {
    SALA.di('o', POCIONES.indexOf(p));
    BOL.p[id]--;
    if (!BOL.p[id]) delete BOL.p[id];
    guardaBol();
    MISION.suma('poi');
  }
  pinta();
  SONT.frasco(POCIONES.indexOf(p));
  di(`${j.hum ? '' : 'El rival bebe '}${p[1]}: ${mini_(p[5])}`, p[2], 'frasco');
  /* la botella sube hasta el mago, se inclina y se vacía */ const b = CUERPO(j.i),
    e = document.createElement('img');
  e.className = 'bebe_';
  e.alt = '';
  e.src = window.FONDO[id];
  e.style.left = b.x + 96 + 'px';
  e.style.top = b.y - 150 + 'px';
  $('#stage').append(e);
  if (!quieto)
    e.animate(
      [
        { transform: 'translate(-50%,-50%) translate(-130px,210px) scale(.3)', opacity: 0 },
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: 0.35 },
        { transform: 'translate(-50%,-50%) translate(-34px,-16px) rotate(-78deg) scale(1)', opacity: 1, offset: 0.62 },
        { transform: 'translate(-50%,-50%) translate(-34px,-16px) rotate(-92deg) scale(.96)', opacity: 1, offset: 0.84 },
        { transform: 'translate(-50%,-50%) translate(-34px,-16px) rotate(-92deg) scale(.7)', opacity: 0 },
      ],
      { duration: 1250, fill: 'both', easing: 'ease-in-out' },
    );
  setTimeout(() => e.remove(), quieto ? 500 : 1260);
  await W(quieto ? 300 : 820);
  [0, 0.13, 0.25].forEach((q, i) => tono(240 + i * 30, 0.08, { f2: 130 + i * 20, v: 0.1, tipo: 'sine', en: q }));
  S3.magos[j.i].brillo = 6;
  fx.burst(b.x, b.y - 90, [p[2], '#fff'], 60, 380);
  fx.anillo(b.x, b.y - 60, p[2], 170);
  await W(360);
  if (id === 'pocion_1') await cura(j, 3, null);
  else if (id === 'pocion_6') await cura(j, 6, null);
  else if (id === 'pocion_2') await masEsc(j, 4);
  else if (id === 'pocion_3') {
    j.poder += 3;
    (j.porq ??= {}).poder = id;
    S.vida();
    flota(...enc(j), `${ic('libro')} +3`, '#9fd0ff');
  } else if (id === 'pocion_8') {
    const n = j.mald.length + ['niebla', 'helada', 'eco', 'ojo', 'sinesc', 'retorno'].filter((k) => j[k]).length;
    j.mald = [];
    j.niebla = j.helada = j.eco = j.ojo = j.sinesc = j.retorno = 0;
    S.vida();
    flota(...enc(j), n ? 'Limpio' : 'No tenías ninguna', '#e8ecff');
  } else if (id === 'pocion_4') await maldice(j, 1, null, true, id);
  else if (id === 'pocion_5') {
    j.esq = Math.min(2, j.esq + 1);
    (j.porq ??= {}).esq = id;
    S.sombra();
    flota(...enc(j), `${ic('esquiva')} +1`, '#d9c9ff');
  } else if (id === 'pocion_9') await roba(j, 3);
  else if (id === 'pocion_10') {
    j.luz += 5;
    S.luz();
    flota(...enc(j), `+5 ${ic('luz')}`, '#ffd9f4');
  } else if (id === 'pocion_7') await dana(j, 3);
  pinta();
  await W(300);
}
