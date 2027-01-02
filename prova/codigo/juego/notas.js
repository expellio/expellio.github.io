/* ═════════════ NOVEDADES ═════════════ las enseña el caballero del pergamino. Arriba, lo último. Al añadir una nota nueva con su número, el pergamino vuelve a brillar */
const NOTAS = [
  {
    v: 21,
    f: '2 de enero de 2027',
    t: '13 de vida',
    L: [
      'Cada mago empieza ahora con 13 de vida',
      'La cámara lenta sale solo cuando un golpe tumba a alguien',
      'El fondo ya no se apaga de golpe en medio del duelo',
    ],
  },
  {
    v: 20,
    f: '1 de enero de 2027',
    t: 'Cartas que cambian de número',
    L: [
      'Los números de tus cartas son los de verdad: en verde si ahora mismo dan más, en rojo si dan menos, con el porqué al lado',
      'Si ya le has quitado el máximo del turno, lo verás: tus hechizos marcan 0 en rojo',
      'Robar cartas te da más donde elegir, pero ya no suma jugadas: son 3 por turno',
      'Un puntito rojo avisa cuando hay novedades o cosas nuevas en una tienda',
    ],
    C: [
      'El don de la Luz da 1 más (antes 2) y el Fénix aguanta 2',
      'Catena Obscura roba 2 monedas y echa una maldición si eres Oscuro',
      'Mal de Ojo roba 3 monedas si eres Oscuro; Fractura Arcana y Sigillum Arcanum roban 1 más',
      'El Cuervo aguanta 4',
      'Mapa Estelar también da 3 monedas y Encargo Real da 5',
      'Pétalo de Rosa te da 3 cartas',
    ],
  },
  {
    v: 19,
    f: '1 de enero de 2027',
    t: 'Arreglos del mercado, el móvil y la tienda',
    L: [
      'Elige tu mazo con «Usar este mazo», o justo antes de cualquier duelo',
      'En los duelos con amigos también eliges tu definitivo',
      'Tu amigo ya ve tu capa, tu bufanda y tu broche en el duelo',
      'El mercado ya no se queda en negro al volver de una tienda',
      'En el móvil, los botones de volver y las pestañas responden mucho mejor al dedo',
      'Cada ronda empieza limpia: no queda ningún efecto de la anterior',
      'Si te esquivan un hechizo, ya no deja ninguna maldición ni hace nada más',
      'Tus 3 aliados salen seguro, uno en cada uno de tus 3 primeros turnos',
      'En cada turno verás la tienda, aunque no te lleguen las monedas',
      'Si pasas del máximo de 6 de escudo, el juego te avisa',
    ],
    C: ['Muralla Mágica da 6 de escudo, que es el máximo (antes ponía 7)'],
  },
  {
    v: 18,
    f: '1 de enero de 2027',
    t: 'Tu perfil y el Versus',
    L: [
      'Perfil nuevo: tu título, tus duelos contra el ordenador y contra personas, tus 3 cartas favoritas, tu varita, tu escoba y tu mascota',
      '25 títulos: 2 son tuyos ya y los demás se ganan',
      'Antes de un duelo con un amigo, los dos magos salen cara a cara',
      'Si un hechizo falla, ahora se explica por qué',
    ],
  },
  {
    v: 17,
    f: '1 de enero de 2027',
    t: 'Tus mazos',
    L: [
      'Guarda hasta 6 mazos con su nombre, en tu Perfil, en «Cartas y mazo»',
      '5 mazos recomendados para empezar: si te falta alguna carta, puedes jugar igual',
      'Las tiendas están ordenadas por nivel y por precio',
      'En el duelo, tu varita está bajo tu nombre con lo que hace. Cuando lanza su poder, se ilumina',
    ],
  },
  {
    v: 16,
    f: '1 de enero de 2027',
    t: 'Cartas más equilibradas',
    L: ['Revisadas todas las cartas con miles de duelos de prueba, para que se pueda ganar con mazos muy distintos'],
    C: [
      'El don de la Luz ahora da 2 más',
      'La Rata da 2 monedas y aguanta 4; el Duende da 3',
      'Sacrificio y Toxicum también te hacen robar una carta',
      'El Pulpo da 1 de escudo cada turno y la Serpiente aguanta 4',
      'Retorno devuelve el hechizo con la mitad de fuerza',
      'Catena Obscura ya no roba monedas y la Sombra aguanta 3',
      'Inmovilizadora, Tallar Varitas, Dar Clases y Libro Maestro cuestan 1 moneda menos',
    ],
  },
  {
    v: 15,
    f: '1 de enero de 2027',
    t: 'Club de duelo y tienda de mascotas',
    L: [
      'Todos los duelos están ahora en el Club de duelo: contra el ordenador o con un amigo',
      '«Aprende a jugar», en el Club: un duelo guiado paso a paso, con premio',
      'Con un amigo eliges hasta 9 caídas y si se pueden usar pociones',
      'Las mascotas se compran en su tienda, cada una en su jaula. Al comprarla te da su carta',
      'Las cartas repetidas de los sobres se cambian solas por monedas. Las que ya tenías se venden en tu colección',
      'Precios y premios nuevos: las varitas son más baratas, las cartas buenas cuestan más',
      'La primera victoria de cada día da 50 monedas y un sobre más, y subir de nivel también da un sobre',
    ],
  },
  {
    v: 14,
    f: '1 de enero de 2027',
    t: '16 cartas nuevas',
    L: [
      '8 mascotas, 4 hechizos, 3 maldiciones y un escudo. Hay mascotas que protegen y otras que envenenan',
      'Todos los aliados tienen retrato nuevo',
      'En el móvil ya no se corta nada, y las secciones se cambian con flechas',
    ],
    C: [
      '8 aliados: Duende, Mono Pillo, Murciélago, Serpiente, Pulpo, Unicornio, Dragón e Hipogrifo',
      'El Pulpo y el Hipogrifo tienen Guardia: reciben los golpes que van a tus otras mascotas',
      '4 hechizos: Sacrificio, Hostis Bestiarium, Toxicum y Detonata',
      'Toxicum y la Serpiente envenenan: la mascota pierde 1 de vida cada turno',
      '3 maldiciones: Rompescudos, Sin Escudo y Retorno. Si te guardas Retorno, puedes devolver un hechizo',
      'Escudo de Mascotas: nadie las puede dañar hasta tu próximo turno',
    ],
  },
  {
    v: 13,
    f: '1 de enero de 2027',
    t: 'Arreglo en el móvil',
    L: ['En algunos móviles la página se cerraba al darle a Empezar: ahora gasta mucha menos memoria'],
  },
  {
    v: 12,
    f: '1 de enero de 2027',
    t: 'Duelos con amigos',
    L: [
      'En el menú, «Con un amigo»: crea una sala y pásale el código',
      'En tu Perfil, la pestaña Amigos: peticiones, su perfil y vuestros duelos',
      'Si una maldición o tu orden cambian un hechizo, ahora se ve en la carta',
      'Dibujar: perfecto puede quitar 1 más; mal o sin dibujar puede fallar',
      'Las misiones dan más monedas y hay muchas nuevas',
      'El rival en Normal es un poco más fácil',
    ],
  },
  {
    v: 11,
    f: '1 de enero de 2027',
    t: 'Duelos más rápidos',
    L: [
      'Arreglado: el botón Inicio, al acabar un duelo, a veces no volvía al menú',
      'En las Misiones puedes recoger todas las recompensas de golpe',
      'Cada mago tiene ahora 10 de vida, en vez de 20',
      'Puedes jugar a 1, 2 o 3 caídas: gana quien antes tire al otro esas veces',
      'Para que siga igualado: en un turno se quitan 5 como mucho, el definitivo quita 5 y el don de la Luz da 1 más',
    ],
  },
  {
    v: 10,
    f: '1 de enero de 2027',
    t: 'Compañeros, ropa y hechizos',
    L: ['Ya puedes llevar bufanda y capa a la vez', 'Los hechizos fuertes solo se dibujan si van contra el rival, no contra sus aliados'],
    C: ['La lechuza ahora te cura 1 cada turno', 'La rata ahora te da 1 moneda cada turno'],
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
    `<div class="mis_ not_" role="dialog" aria-label="Novedades"><div class="cabm_"><h2>Novedades</h2></div><div class="lis_">${Object.entries(
      NOTAS.reduce((o, n) => ((o[n.f] ??= []).push(n), o), {}),
    )
      .map(([f, N], i) => {
        const C = N.flatMap((n) => n.C || []);
        return `<article style="--i:${i}"><time>${f}</time>${N.map((n) => `<h3>${n.t}${n.v > ult ? '<small class="sob_">Nuevo</small>' : ''}</h3><ul>${n.L.map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}${C.length ? `<details><summary>${ic('roba')}Cambios en cartas <small>${C.length}</small></summary><ul>${C.map((x) => `<li>${x}</li>`).join('')}</ul></details>` : ''}</article>`;
      })
      .join('')}</div><div class="piem_"><small></small><button class="btn" data-x>Cerrar</button></div></div>`,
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

/* ═════════════ PUNTITOS ═════════════ todo lo que se añada a una tienda sale marcado hasta que entras a verlo: no hay que apuntar nada, se compara con lo que ya habías visto */
const NUEVO = (() => {
  const S_ = {
      ropa: () => VENTA.ropa.flatMap((g) => g.L.map((x) => x[0])),
      varitas: () => VENTA.varitas[0].L.map((x) => x[0]),
      escobas: () => VENTA.escobas[0].L.map((x) => x[0]),
      pociones: () => POCIONES.map((p) => p[0]),
      cartas: () => COLECC.filter((k) => D[k].k !== 'ali'),
      mascotas: () => COLECC.filter((k) => D[k].k === 'ali'),
    },
    todo = () => Object.values(S_).flatMap((f) => f());
  let v = null;
  const lee = () => {
    if (v) return v;
    try {
      v = JSON.parse(mem.get('vistos'));
    } catch {}
    if (!Array.isArray(v)) {
      v = todo();
      mem.set('vistos', JSON.stringify(v));
    }
    return v;
  };
  return {
    de(k) {
      const L = lee();
      return etapa() < 3 ? [] : k === 'puerta' ? [...this.de('cartas'), ...this.de('mascotas')] : S_[k]?.().filter((id) => !L.includes(id)) || [];
    },
    hay() {
      return Object.keys(S_).some((k) => this.de(k).length);
    },
    /* al entrar: dice qué era nuevo y lo da por visto */ entra(k) {
      const n = this.de(k);
      if (n.length) {
        v = [...lee(), ...n];
        mem.set('vistos', JSON.stringify(v));
      }
      this.ahora = new Set(n);
    },
    ahora: new Set(),
    es(id) {
      return this.ahora.has(id) ? this.p : '';
    },
    p: '<i class="pun_" role="img" aria-label="Nuevo"></i>',
  };
})();
