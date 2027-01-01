/* ═════════════ NOVEDADES ═════════════ las enseña el caballero del pergamino. Arriba, lo último. Al añadir una nota nueva con su número, el pergamino vuelve a brillar */
const NOTAS = [
  {
    v: 9,
    f: '1 de enero de 2027',
    t: 'Compañeros y ropa',
    L: ['La lechuza ahora te cura 1 cada turno', 'La rata ahora te da 1 moneda cada turno', 'Ya puedes llevar bufanda y capa a la vez'],
  },
  {
    v: 7,
    f: '1 de enero de 2027',
    t: 'Todo más fluido',
    L: ['Los viajes al mercado y al castillo van más ligeros', 'Las pantallas se preparan antes, para que no haya tirones al entrar'],
  },
  {
    v: 6,
    f: '1 de enero de 2027',
    t: 'Expellio en el móvil',
    L: [
      'Ya se puede jugar con el dedo, con el móvil en horizontal',
      'Toca una carta para verla de cerca, o deslízala hacia arriba para usarla',
      'Para jugar a pantalla completa en iPhone, añade la web a la pantalla de inicio',
    ],
  },
  {
    v: 5,
    f: '1 de enero de 2027',
    t: 'Niveles, pociones y misiones',
    L: [
      'Ahora subes de nivel jugando y haciendo misiones',
      'Misiones diarias, semanales y especiales',
      'Las pociones se compran en el Mercado: máximo 4 de cada, y una por ronda',
      'La tienda de Cartas abre sus puertas: compra las que te falten',
      'Escobas, varitas y algo de ropa se abren al subir de nivel',
    ],
  },
  {
    v: 4,
    f: '1 de enero de 2027',
    t: 'Las órdenes',
    L: [
      'Ve al Castillo, haz la ceremonia y jura tu orden',
      'La Luz: cada turno, tu primera carta de cura o escudo da 2 más',
      'La Oscura: cada turno, tu primer hechizo quita 1 más',
    ],
  },
  {
    v: 3,
    f: '31 de diciembre de 2026',
    t: 'El Mercado Mágico',
    L: ['Tiendas de ropa, varitas y escobas', 'Una varita te elige a ti', 'Las escobas se montan: elige la tuya'],
  },
];
const notasNuevas = () => (+mem.get('notas') || 0) < NOTAS[0].v;
function notas(alCerrar) {
  const ult = +mem.get('notas') || 0;
  mem.set('notas', String(NOTAS[0].v));
  const o = capaOv(
    `<div class="mis_ not_" role="dialog" aria-label="Novedades"><div class="cabm_"><h2>Novedades</h2></div><div class="lis_">${NOTAS.map((n, i) => `<article style="--i:${i}"><h3>${n.t}${n.v > ult ? '<small class="sob_">Nuevo</small>' : ''}</h3><time>${n.f}</time><ul>${n.L.map((x) => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</div><div class="piem_"><small></small><button class="btn" data-x>Cerrar</button></div></div>`,
  );
  o.classList.add('movis_', 'izq_');
  const cierra = () => {
      S.carta();
      removeEventListener('keydown', tecla, true);
      o.remove();
      alCerrar?.();
    },
    tecla = (e) => {
      if (!o.isConnected) return removeEventListener('keydown', tecla, true);
      if (e.key === 'Escape') {
        e.stopPropagation();
        cierra();
      }
    };
  addEventListener('keydown', tecla, true);
  o.onclick = (e) => {
    if (e.target === o || e.target.closest('[data-x]')) cierra();
  };
  o.querySelector('[data-x]').focus({ preventScroll: true });
  S.turno();
  return o;
}
