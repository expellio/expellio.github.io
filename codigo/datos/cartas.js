/* ═════════════ BANDOS Y CARTAS ═════════════
   k = tipo: atq ataque · def defensa · obj objeto · ali aliado (pv = lo que aguanta) · mal maleficio
   fx = lo que hace: imp empuja · vida · escudo · luz monedas · roba cartas · mal maleficio al rival · hurta monedas · quita destierra una carta tuya · elige [una, otra]
   b = bando de la carta · extra = efecto de más si eres de ese bando o tienes un aliado suyo */
const CASAS = {
  clar: {
    n: 'Luz',
    txt: 'Te curas, te proteges y aprendes más',
    c: '#3a9cc4',
    c2: '#dbf7ff',
    o: '#0a3346',
    defs: [
      { n: 'Furia Arcana', h: 'furia', t: 'Tres rayos enormes' },
      { n: 'Annihilatio', h: 'aniquila', t: 'Un rayo verde que no para' },
    ],
    def: { txt: 'Quita 5 de vida y recuperas 2', fx: { imp: 5, vida: 2 } },
  },
  oscu: {
    n: 'Oscuridad',
    txt: 'Maldiciones, robos y golpes fuertes',
    c: '#6a2bb8',
    c2: '#e0b8ff',
    o: '#1d0838',
    defs: [
      { n: 'Serpentia', h: 'serpentia', t: 'Una serpiente gigante' },
      { n: 'Damnatio Aeterna', h: 'condena', t: 'Cadenas que salen del suelo' },
    ],
    def: { txt: 'Quita 5 de vida y echa 2 maldiciones', fx: { imp: 5, mal: 2 } },
  },
};
/* los símbolos de las dos órdenes */
const INSIG = {
  clar: 'M219.35,10.81C86.21-37.9-37.9,86.21,10.81,219.35c15.2,41.55,48.07,74.43,89.63,89.63,133.14,48.71,257.25-75.4,208.54-208.54C293.78,58.89,260.91,26.01,219.35,10.81ZM193.39,35.85c20.52,37.34-17.56,75.42-54.9,54.9-5.09-2.8-9.29-7-12.09-12.09-20.53-37.34,17.56-75.42,54.9-54.9C186.39,26.56,190.59,30.76,193.39,35.85ZM193.39,132.36c20.52,37.34-17.56,75.42-54.9,54.9-5.09-2.8-9.29-7-12.09-12.09-20.53-37.34,17.55-75.42,54.9-54.9C186.39,123.07,190.59,127.27,193.39,132.36ZM246.94,168.89c-4.52,44.05-41.83,78.51-87.05,78.51s-82.53-34.46-87.05-78.51h31.84c6.65,24.25,28.88,42.13,55.21,42.13s48.56-17.88,55.22-42.13H246.94ZM18,159.89c0-61.32,39.1-113.67,93.68-133.45-5.71,8.9-9.04,19.48-9.04,30.82,0,20.25,10.58,38.07,26.5,48.25-15.16,9.7-25.48,26.32-26.43,45.38h-47.95c-4.93,59.14,39.24,109.3,96.13,114.13v36.47C76.83,296.83,18,235.11,18,159.89ZM168.89,301.49v-36.47c56.9-4.83,101.07-54.99,96.14-114.13h-47.95c-.95-19.06-11.27-35.68-26.43-45.38,15.92-10.18,26.5-28,26.5-48.25,0-11.34-3.33-21.92-9.04-30.82,54.58,19.78,93.68,72.13,93.68,133.45C301.79,235.11,242.96,296.83,168.89,301.49Z',
  oscu: 'M159.89,0C71.73,0,0,71.73,0,159.89s71.73,159.9,159.89,159.9,159.9-71.73,159.9-159.9S248.06,0,159.89,0ZM159.89,301.79c-21.64,0-39.25-17.61-39.25-39.26s17.61-39.25,39.25-39.25,39.26,17.61,39.26,39.25S181.54,301.79,159.89,301.79ZM72.84,150.89c4.52-44.04,41.84-78.51,87.05-78.51s82.53,34.47,87.05,78.51H72.84ZM18,159.89c0-75.21,58.83-136.94,132.89-141.6v36.48c-56.89,4.83-101.06,54.99-96.13,114.12h96.13v37.1c-27.31,4.33-48.25,28.03-48.25,56.54,0,11.34,3.33,21.91,9.04,30.82C57.1,273.57,18,221.21,18,159.89ZM208.11,293.35c5.71-8.91,9.04-19.48,9.04-30.82,0-28.51-20.95-52.21-48.26-56.54v-37.1h96.14c4.93-59.13-39.24-109.29-96.14-114.12V18.29c74.07,4.66,132.9,66.39,132.9,141.6C301.79,221.21,262.69,273.57,208.11,293.35Z',
};
/* el don de cada orden (n = cuánto suma; equilibrado con clanes.py) */
const DON = {
  clar: { n: 2, t: 'Cada turno, tu primera carta de cura o escudo da 2 más', y: '+2 a tu primera cura o escudo' },
  oscu: { n: 1, t: 'Cada turno, tu primer hechizo quita 1 más', y: '+1 a tu primer hechizo' },
};
const claro = (k) => ({ clar: '#a6ecff', oscu: '#c99bff' })[k],
  otro = (k) => (k === 'clar' ? 'oscu' : 'clar');
/* cada rareza pega lo suyo: común 1, rara 2, élite 3, legendaria 4 */
const RAR = { c: { n: 'Común', copias: 3 }, r: { n: 'Rara', copias: 2 }, e: { n: 'Élite', copias: 2 }, l: { n: 'Legendaria', copias: 2 } };
const TIPO = {
  hec: { n: 'Hechizo', s: 'Hechizos', c: '#d63d3d', i: 'varita', t: 'Sale de tu varita, cada uno con su magia' },
  sab: { n: 'Sabiduría', s: 'Sabiduría', c: '#2f74d8', i: 'libro', t: 'Tu próximo hechizo hace más daño' },
  tra: { n: 'Trabajo', s: 'Trabajos', c: '#b9790f', i: 'luz', t: 'Te da monedas para la tienda' },
  ali: {
    n: 'Aliado',
    s: 'Aliados',
    c: '#7d4fdc',
    i: 'pata',
    t: 'Se queda contigo y repite su efecto cada turno. El corazón es su vida: si se la quitan, se va',
  },
  poc: { n: 'Poción', s: 'Pociones', c: '#1f9a5a', i: 'frasco', t: 'Te cura' },
  esc: { n: 'Escudo', s: 'Escudos', c: '#6f7fa8', i: 'escudo', t: 'Para golpes y dura hasta que se gasta' },
  mal: { n: 'Maldición', s: 'Maldiciones', c: '#a3237f', i: 'ojo', t: 'Fastidia el próximo turno del rival' },
};
const VIDA = 10,
  TOPE = 5,
  ESMAX = 6;
/* lo que hace cada maldición en el siguiente turno de quien la recibe */
const MALES = {
  tropiezo: { n: 'Tropiezo', s: '−2 de vida', txt: 'Pierde 2 de vida al empezar', y: 'Pierdes 2 de vida' },
  niebla: { n: 'Niebla', s: 'Primer hechizo −2', txt: 'Su primer hechizo pega 2 menos', y: 'Tu primer hechizo pega 2 menos' },
  helada: { n: 'Helada', s: 'No puede curarse', txt: 'No se puede curar', y: 'No te puedes curar' },
  eco: { n: 'Aliados Dormidos', s: 'Aliados no ayudan', txt: 'Sus aliados no le ayudan', y: 'Tus aliados no te ayudan' },
  titere: { n: 'Inmovilizado', s: 'Solo 2 cartas', txt: 'Solo puede usar 2 cartas', y: 'Solo puedes usar 2 cartas' },
  ojo: { n: 'Mal de Ojo', s: 'Hechizo: −1 vida', txt: 'Cada hechizo que lance le quita 1 de vida', y: 'Cada hechizo que lances te quita 1 de vida' },
  sinesc: { n: 'Sin Escudo', s: 'Sin escudos', txt: 'No puede ponerse escudo', y: 'No te puedes poner escudo' },
  retorno: {
    n: 'Retorno',
    s: 'Primer hechizo: vuelve',
    txt: 'Su primer hechizo se vuelve contra él, a mitad de fuerza',
    y: 'Tu primer hechizo se vuelve contra ti, a mitad de fuerza',
  },
};
/* cuánto escudo da sacrificar a cada mascota: cuanto mejor es, más */ const OFRENDA = (id) => ({ c: 2, r: 3, e: 3, l: 4 })[D[id].r] || 1;
/* cada varita tiene un poder fijo: se carga con tus hechizos y al lanzar el número n salta solo. Nada de suerte */
const VARITAS = [
    { n: 'Roble Firme', e: 'fuerza', c: 3, v: 1, t: 'uno quita 1 más', i: 'imp' },
    { n: 'Garfio Ladrón', e: 'hurta', c: 2, v: 3, t: 'ganas 3 monedas', i: 'luz' },
    { n: 'Ojo Atento', e: 'carta', c: 7, v: 1, t: 'robas 1 carta y la puedes usar', i: 'roba' },
    { n: 'Runas de Vida', e: 'vida', c: 3, v: 1, t: 'recuperas 1 de vida', i: 'vida' },
    { n: 'La Guardiana', e: 'escudo', c: 3, v: 1, t: 'ganas 1 de escudo', i: 'escudo' },
    { n: 'Espina Negra', e: 'mal', c: 5, v: 1, t: 'echas una maldición al rival', i: 'mal' },
    { n: 'Aguja de Plata', e: 'atra', c: 4, v: 1, t: 'uno quita 1 más y atraviesa escudos', i: 'imp' },
    { n: 'Raíz Viva', e: 'esquiva', c: 7, v: 1, t: 'esquivas el próximo hechizo', i: 'esquiva' },
    { n: 'La Duelista', e: 'doble', c: 5, v: 1, t: 'uno quita el doble', i: 'varita' },
    /* la que te elige al empezar */ { n: 'Primera Chispa', e: 'fuerza', c: 5, v: 1, t: 'uno quita 1 más', i: 'imp' },
  ],
  CADA = (v) => `Cada ${v.c} hechizos,`;
/* las últimas en llegar: salen las primeras en la tienda */ const RECIEN = [
  'sacrificio',
  'hostis',
  'toxicum',
  'detonata',
  'mantomas',
  'rompescudos',
  'sinescudos',
  'retornos',
  'duende',
  'mono',
  'murcielago',
  'serpiente',
  'pulpo',
  'unicornio',
  'draco',
  'hipogrifo',
];
const D = {
  /* las de empezar */
  guardia: { n: 'Escudo Espejo', k: 'esc', ini: 1, fx: { escudo: 3 } },
  fregar: { n: 'Repartir Cartas', k: 'tra', ini: 1, fx: { luz: 2 } },
  apuntes: { n: 'Página Arrancada', k: 'sab', ini: 1, fx: { poder: 2 } },
  infusion: { n: 'Mesa de Pociones', k: 'poc', ini: 1, fx: { vida: 3 } },
  gato: { n: 'Gato', k: 'ali', ini: 1, pv: 3, fx: { imp: 1 } },
  rata: { n: 'Rata', k: 'ali', ini: 1, pv: 4, fx: { luz: 2 } },
  lechuza: { n: 'Lechuza', k: 'ali', ini: 1, pv: 3, fx: { vida: 1 } },
  /* ── hechizos: 6 de cada rareza, cada jugador elige 3 ── */
  /* comunes, quitan 1 */
  arcano: { n: 'Vexaris', k: 'hec', coste: 1, r: 'c', fx: { imp: 1, luz: 1 } },
  atadura: { n: 'Vinculum', k: 'hec', coste: 1, r: 'c', fx: { imp: 1, hurta: 1 } },
  empuje: { n: 'Repulsio', k: 'hec', coste: 1, r: 'c', fx: { elige: [{ imp: 1 }, { escudo: 3 }] } },
  espectral: { n: 'Sectaris', k: 'hec', coste: 1, r: 'c', fx: { imp: 1, roba: 1 } },
  sello: { n: 'Ignis Sigillum', k: 'hec', coste: 1, r: 'c', fx: { imp: 1, escudo: 1 } },
  electro: { n: 'Fulminis', k: 'hec', coste: 1, r: 'c', fx: { imp: 1, poder: 1 } },
  /* raros, quitan 2 */
  marioneta: { n: 'Marionettum', k: 'hec', coste: 2, r: 'r', fx: { imp: 2, mald: 'niebla' } },
  prision: { n: 'Crystallum', k: 'hec', b: 'clar', coste: 2, r: 'r', fx: { imp: 2 }, extra: { escudo: 3 } },
  grilletes: { n: 'Catena Obscura', k: 'hec', b: 'oscu', coste: 2, r: 'r', fx: { imp: 2 }, extra: { roba: 1 } },
  lazo: { n: 'Serpentis Vincula', k: 'hec', coste: 2, r: 'r', fx: { imp: 2, luz: 1 } },
  danza: { n: 'Spinae', k: 'hec', coste: 2, r: 'r', fx: { imp: 2, roba: 1 } },
  energia: { n: 'Fulmen Arcanum', k: 'hec', b: 'clar', coste: 2, r: 'r', fx: { imp: 2 }, extra: { vida: 2 } },
  sacrificio: { n: 'Sacrificio', k: 'hec', coste: 2, r: 'r', fx: { sacri: 1, roba: 1 } },
  hostis: { n: 'Hostis Bestiarium', k: 'hec', coste: 2, r: 'r', fx: { bestia: 4 } },
  toxicum: { n: 'Toxicum', k: 'hec', coste: 2, r: 'r', fx: { veneno: 1, roba: 1 } },
  /* élite, quitan 3 y se dibujan */
  juicio: { n: 'Tempestas Fulminis', k: 'hec', coste: 3, r: 'e', fx: { imp: 3, roba: 1 } },
  ruptura: { n: 'Fractura Arcana', k: 'hec', b: 'oscu', coste: 3, r: 'e', fx: { imp: 3 }, extra: { mal: 1, hurta: 1 } },
  trampa: { n: 'Vincula Mortis', k: 'hec', coste: 3, r: 'e', fx: { imp: 3, mald: 'eco' } },
  perforante: { n: 'Lux Perforans', k: 'hec', b: 'clar', coste: 3, r: 'e', fx: { imp: 3 }, extra: { vida: 3 } },
  cortes: { n: 'Sectum Furor', k: 'hec', coste: 3, r: 'e', fx: { imp: 3, escudo: 2 } },
  espiral: { n: 'Turbinis', k: 'hec', coste: 3, r: 'e', fx: { imp: 3, poder: 1 } },
  detonata: { n: 'Detonata', k: 'hec', coste: 3, r: 'e', fx: { imp: 3, onda: 1 } },
  /* legendarios, quitan 4 y se dibujan */
  simbolos: { n: 'Sigillum Arcanum', k: 'hec', b: 'oscu', coste: 4, r: 'l', fx: { imp: 4 }, extra: { mal: 2 } },
  ejecucion: { n: 'Astralis Ruina', k: 'hec', b: 'clar', coste: 4, r: 'l', fx: { imp: 4 }, extra: { vida: 3 } },
  carmesi: { n: 'Tempestas Rubra', k: 'hec', coste: 4, r: 'l', fx: { imp: 4, roba: 2 } },
  carcel: { n: 'Stasis Aeterna', k: 'hec', coste: 4, r: 'l', fx: { imp: 4, mald: 'titere' } },
  fuegosol: { n: 'Sol Ignis', k: 'hec', coste: 4, r: 'l', fx: { imp: 4, mald: 'tropiezo' } },
  impacto: { n: 'Impetus Maximus', k: 'hec', coste: 4, r: 'l', fx: { imp: 4, mald: 'helada' } },
  /* escudos */
  velo: { n: 'Velo de Humo', k: 'esc', coste: 3, r: 'c', fx: { esquiva: 1 } },
  muralla: { n: 'Muralla Mágica', k: 'esc', coste: 3, r: 'c', fx: { escudo: 7 } },
  sombra_: { n: 'Paso de Sombra', k: 'esc', b: 'oscu', coste: 3, r: 'r', fx: { esquiva: 1 }, extra: { hurta: 1 } },
  halo: { n: 'Halo de Luz', k: 'esc', b: 'clar', coste: 3, r: 'r', fx: { esquiva: 1 }, extra: { vida: 2 } },
  mantomas: { n: 'Escudo de Mascotas', k: 'esc', coste: 2, r: 'r', fx: { manto: 1 } },
  /* sabiduría */
  grimorios: { n: 'Biblioteca Mágica', k: 'sab', coste: 3, r: 'c', arch: 1, fx: { poder: 3 } },
  mapaest: { n: 'Mapa Estelar', k: 'sab', coste: 2, r: 'c', fx: { roba: 2 } },
  codice: { n: 'Códice Solar', k: 'sab', b: 'clar', coste: 3, r: 'r', fx: { poder: 3 }, extra: { escudo: 2 } },
  prohibido: { n: 'Libro Prohibido', k: 'sab', b: 'oscu', coste: 3, r: 'r', fx: { poder: 3 }, extra: { mal: 1 } },
  maestro: { n: 'Libro Maestro', k: 'sab', coste: 4, r: 'l', fx: { doble: 1, poder: 2 } },
  /* trabajos */
  varitas: { n: 'Tallar Varitas', k: 'tra', coste: 2, r: 'c', fx: { luz: 4 } },
  clases: { n: 'Dar Clases', k: 'tra', b: 'clar', coste: 2, r: 'r', fx: { luz: 4 }, extra: { poder: 2 } },
  encargo: { n: 'Encargo Real', k: 'tra', coste: 4, r: 'e', fx: { luz: 4, roba: 1 } },
  /* pociones */
  oleada: { n: 'Agua de Luna', k: 'poc', b: 'clar', coste: 2, r: 'c', fx: { vida: 4 }, extra: { escudo: 2 } },
  turbia: { n: 'Poción Descontrolada', k: 'poc', b: 'oscu', coste: 2, r: 'c', fx: { vida: 4 }, extra: { hurta: 2 } },
  estanque: { n: 'Manantial', k: 'poc', coste: 4, r: 'e', fx: { vida: 7, escudo: 2 } },
  /* aliados */
  cuervo: { n: 'Cuervo Ladrón', k: 'ali', b: 'oscu', coste: 3, r: 'c', pv: 3, fx: { hurta: 1 } },
  carnero: { n: 'Carnero Furioso', k: 'ali', coste: 3, r: 'c', pv: 3, dura: 2, fx: { imp: 2 } },
  estatua: { n: 'Gólem', k: 'ali', coste: 3, r: 'r', pv: 4, fx: { escudo: 1 } },
  susurros: { n: 'Fantasma', k: 'ali', coste: 4, r: 'e', pv: 2, fx: { roba: 1 } },
  fenix: { n: 'Fénix', k: 'ali', b: 'clar', coste: 5, r: 'l', pv: 3, fx: { imp: 1, vida: 2 } },
  lago: { n: 'Sombra', k: 'ali', b: 'oscu', coste: 5, r: 'l', pv: 3, fx: { imp: 2 } },
  duende: { n: 'Duende', k: 'ali', coste: 3, r: 'c', pv: 2, fx: { luz: 3 } },
  mono: { n: 'Mono Pillo', k: 'ali', coste: 3, r: 'c', pv: 3, fx: { robaesc: 1 } },
  murcielago: { n: 'Murciélago', k: 'ali', coste: 4, r: 'r', pv: 2, fx: { drena: 1 } },
  serpiente: { n: 'Serpiente', k: 'ali', coste: 4, r: 'r', pv: 4, fx: { muerde: 1 } },
  pulpo: { n: 'Pulpo', k: 'ali', coste: 4, r: 'e', pv: 7, guardia: 1, fx: { escudo: 1 } },
  unicornio: { n: 'Unicornio', k: 'ali', b: 'clar', coste: 4, r: 'e', pv: 3, fx: { vida: 1, mima: 1 } },
  draco: { n: 'Dragón', k: 'ali', coste: 5, r: 'l', pv: 4, fx: { imp: 1, onda: 1 } },
  hipogrifo: { n: 'Hipogrifo', k: 'ali', coste: 5, r: 'l', pv: 5, guardia: 1, fx: { imp: 1 } },
  /* maldiciones */
  rompescudos: { n: 'Rompescudos', k: 'mal', coste: 2, r: 'c', fx: { quitaesc: 4 } },
  sinescudos: { n: 'Sin Escudo', k: 'mal', coste: 2, r: 'r', fx: { mald: 'sinesc' } },
  retornos: { n: 'Retorno', k: 'mal', coste: 4, r: 'e', fx: { mald: 'retorno' } },
  tropiezos: { n: 'Tropiezo', k: 'mal', coste: 2, r: 'c', fx: { mald: 'tropiezo' } },
  nieblas: { n: 'Niebla', k: 'mal', coste: 1, r: 'c', fx: { mald: 'niebla' } },
  heladas: { n: 'Helada', k: 'mal', coste: 2, r: 'c', fx: { mald: 'helada' } },
  titeres: { n: 'Inmovilizadora', k: 'mal', coste: 2, r: 'e', fx: { mald: 'titere' } },
  ojos: { n: 'Mal de Ojo', k: 'mal', b: 'oscu', coste: 3, r: 'e', fx: { mald: 'ojo' }, extra: { roba: 1 } },
};
const ICO = {
  guardia:
    '<path d="M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11C7 21 2.500 17.500 2.500 12V5Z" fill="#ffd98a"/><g fill="#5a3205"><ellipse cx="12" cy="14.800" rx="3.600" ry="3"/><circle cx="7.800" cy="11" r="1.500"/><circle cx="10.500" cy="8.300" r="1.600"/><circle cx="13.500" cy="8.300" r="1.600"/><circle cx="16.200" cy="11" r="1.500"/></g>',
  manto:
    '<path d="M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11C7 21 2.500 17.500 2.500 12V5Z" fill="#dfeaf2"/><g fill="#3c5568"><ellipse cx="12" cy="14.800" rx="3.600" ry="3"/><circle cx="7.800" cy="11" r="1.500"/><circle cx="10.500" cy="8.300" r="1.600"/><circle cx="13.500" cy="8.300" r="1.600"/><circle cx="16.200" cy="11" r="1.500"/></g>',
  veneno:
    '<path d="M12 1.500C15 7 19.500 10.300 19.500 15.200A7.500 7.500 0 0 1 12 22.500a7.500 7.500 0 0 1-7.500-7.300C4.500 10.300 9 7 12 1.500Z" fill="#6df06a"/><circle cx="9.300" cy="14.500" r="1.800" fill="#0c3a12"/><circle cx="14.700" cy="14.500" r="1.800" fill="#0c3a12"/><path d="M9.500 18.800h5" stroke="#0c3a12" stroke-width="1.600" stroke-linecap="round"/>',
  muerde:
    '<path d="M12 1.500C15 7 19.500 10.300 19.500 15.200A7.500 7.500 0 0 1 12 22.500a7.500 7.500 0 0 1-7.500-7.300C4.500 10.300 9 7 12 1.500Z" fill="#6df06a"/><path d="M8.500 12.500 10 18l1.500-5.500M12.500 12.500 14 18l1.500-5.500" fill="#fff"/>',
  bestia:
    '<g fill="#ff7a6b"><ellipse cx="11" cy="17" rx="5.300" ry="4.500"/><circle cx="4.500" cy="11.500" r="2.200"/><circle cx="8.600" cy="7.400" r="2.300"/><circle cx="13.600" cy="7.400" r="2.300"/><circle cx="17.600" cy="11.500" r="2.200"/></g><path d="M21.500 1 15 8.200h3.200L16.400 14 23 6.600h-3.200Z" fill="#fff"/>',
  onda: '<circle cx="12" cy="12" r="3.600" fill="#ffb35c"/><g stroke="#ff8a5c" stroke-width="2.600" stroke-linecap="round"><path d="M12 1.500v4M12 18.500v4M1.500 12h4M18.500 12h4M4.600 4.600l2.800 2.800M16.600 16.600l2.800 2.800M19.400 4.600l-2.800 2.800M7.400 16.600l-2.800 2.800"/></g>',
  sacri:
    '<path d="M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11C7 21 2.500 17.500 2.500 12V5Z" fill="#7fd4ff"/><path d="M12.500 5c.7 3 3.700 4.300 3.700 8.200A4.200 4.200 0 0 1 12 17.500a4.200 4.200 0 0 1-4.200-4.300c0-2.400 1.700-3 4.700-8.200Z" fill="#ff8a3c"/>',
  drena:
    '<path d="M12 21.600C4 16 1.600 11.700 1.600 8.100 1.600 4.900 4 2.900 6.700 2.900c2.200 0 4 1.200 5.300 3.300 1.300-2.100 3.100-3.300 5.300-3.300 2.700 0 5.100 2 5.100 5.200 0 3.600-2.400 7.900-10.400 13.500Z" fill="#ff6f8e"/><path d="M8 7.500 9.800 13l1.700-5.500M12.800 7.500l1.700 5.500L16.300 7.500" fill="#fff"/>',
  mima: '<g fill="#6fe39a"><ellipse cx="11" cy="17" rx="5.300" ry="4.500"/><circle cx="4.500" cy="11.500" r="2.200"/><circle cx="8.600" cy="7.400" r="2.300"/><circle cx="13.600" cy="7.400" r="2.300"/><circle cx="17.600" cy="11.500" r="2.200"/></g><path d="M20 1v7M16.500 4.500h7" stroke="#fff" stroke-width="2.300" stroke-linecap="round"/>',
  robaesc:
    '<path d="M9 3.500 16.500 6v5.500c0 4.300-3.500 7-7.500 8.800-4-1.800-7.500-4.500-7.500-8.800V6Z" fill="#7fd4ff"/><path d="M15 4h7m0 0-3-3m3 3-3 3" fill="none" stroke="#ffd98a" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
  quitaesc:
    '<path d="M11 2 2.500 5v7c0 5.500 4 8.800 8 10.700L9 16l3.500-4L9.500 8Z" fill="#7fd4ff"/><path d="M14 2.200 21.500 5v7c0 5-3.700 8.300-8 10.400L12.500 16l3.500-4-3-4Z" fill="#ff96e2"/>',
  varita:
    '<path d="M4 21 16.500 7.500" stroke="#e3ccff" stroke-width="3.200" stroke-linecap="round"/><path d="M18 1.500 19.300 4.700 22.500 6 19.300 7.300 18 10.500 16.700 7.300 13.500 6 16.700 4.700Z" fill="#fff"/><circle cx="9" cy="6" r="1.400" fill="#fff"/>',
  libro:
    '<path d="M12 6C9 4 5.500 3.800 2 4.800V19c3.500-1 7-.8 10 1.200 3-2 6.500-2.200 10-1.200V4.800C18.500 3.800 15 4 12 6Z" fill="#fff"/><path d="M12 6v14M5 9c1.700-.3 3.200-.2 4.600.4M5 12.500c1.700-.3 3.200-.2 4.600.4M19 9c-1.700-.3-3.200-.2-4.600.4M19 12.500c-1.700-.3-3.200-.2-4.600.4" stroke="#2f74d8" stroke-width="1.400" fill="none"/>',
  frasco:
    '<path d="M9 2h6v2l-1 1v4l5.500 9.500A2.400 2.400 0 0 1 17.400 22H6.600a2.400 2.400 0 0 1-2.100-3.500L10 9V5L9 4Z" fill="#eafff2"/><path d="M8.300 14h7.400l2.600 4.600a1.200 1.200 0 0 1-1 1.900H6.700a1.200 1.200 0 0 1-1-1.900Z" fill="#2fd07c"/>',
  ojo: '<path d="M1.500 12C5 6.500 8.500 4.500 12 4.500S19 6.500 22.500 12C19 17.500 15.500 19.500 12 19.500S5 17.500 1.500 12Z" fill="#fff"/><circle cx="12" cy="12" r="5" fill="#a3237f"/><ellipse cx="12" cy="12" rx="1.500" ry="4" fill="#12040f"/>',
  doble: '<path d="M7 1.500 13 8.500H9.800V13H4.200V8.500H1ZM17 9 23 16h-3.200v5.500h-5.600V16H11Z" fill="#7fc0ff"/>',
  esquiva:
    '<path d="M2 8c4-4 7 3 11-1 2-2 5-2 8 0M2 13c4-4 7 3 11-1 2-2 5-2 8 0M2 18c4-4 7 3 11-1 2-2 5-2 8 0" fill="none" stroke="#c9b2ff" stroke-width="2.600" stroke-linecap="round"/>',
  poder:
    '<path d="M12 1.500 20 10h-4.500v5h-7v-5H4Z" fill="#7fc0ff"/><path d="M8.500 17.500h7M8.500 21h7" stroke="#7fc0ff" stroke-width="2.600" stroke-linecap="round"/>',
  luz: '<circle cx="12" cy="12" r="10.500" fill="#b78bf0"/><circle cx="12" cy="12" r="8.600" fill="#ffe6fa"/><path d="M12 5.500 13.700 10.300 18.500 12 13.700 13.700 12 18.500 10.300 13.700 5.500 12 10.300 10.300Z" fill="#8a4fc4"/>',
  imp: '<path d="M14.500 1 4 13.600h6.300L8.600 23 20 9.600h-6.700Z" fill="#ff7a6b"/>',
  vida: '<path d="M12 21.600C4 16 1.600 11.700 1.600 8.100 1.600 4.900 4 2.900 6.700 2.900c2.200 0 4 1.200 5.300 3.300 1.300-2.100 3.100-3.300 5.300-3.300 2.700 0 5.100 2 5.100 5.200 0 3.600-2.400 7.900-10.400 13.500Z" fill="#6fe39a"/>',
  roba: '<rect x="3" y="5" width="11" height="16" rx="2" fill="#6085ff"/><rect x="9" y="2.500" width="11.500" height="16.500" rx="2" fill="#dfe8ff"/><path d="M14.700 7v7.500M11 10.800h7.500" stroke="#3a49a8" stroke-width="2.200"/>',
  escudo:
    '<path d="M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11C7 21 2.500 17.500 2.500 12V5Z" fill="#7fd4ff"/><path d="M12 4.500v15.300C8 18 5 15.500 5 12V7Z" fill="#fff" opacity=".55"/>',
  lia: '<rect x="4" y="2" width="13" height="18" rx="2.200" fill="#d9b3ff"/><path d="M7 11h7" stroke="#4a1d78" stroke-width="2.600" stroke-linecap="round"/><circle cx="18" cy="18" r="5" fill="#ff5f7a"/><path d="M15.500 18h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  pata: '<g fill="#fff"><ellipse cx="12" cy="16.500" rx="5.600" ry="4.800"/><circle cx="5" cy="10.500" r="2.300"/><circle cx="9.400" cy="6.200" r="2.500"/><circle cx="14.600" cy="6.200" r="2.500"/><circle cx="19" cy="10.500" r="2.300"/></g>',
  mal: '<path d="M12 2c5.600 0 8.500 3.800 8.500 8.600V22l-2.900-2.300L14.900 22 12 19.700 9.100 22l-2.700-2.300L3.500 22V10.600C3.500 5.800 6.400 2 12 2Z" fill="#d9a8ff"/><circle cx="8.700" cy="10.500" r="1.900" fill="#1a1030"/><circle cx="15.300" cy="10.500" r="1.900" fill="#1a1030"/>',
  hurta:
    '<circle cx="9" cy="13" r="8" fill="#b78bf0"/><circle cx="9" cy="13" r="6" fill="#ffe6fa"/><path d="M14 5h7m0 0-3-3m3 3-3 3" fill="none" stroke="#ff7d9a" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
  sombra:
    '<path d="M12 2c5.600 0 8.500 3.800 8.500 8.600V22l-2.900-2.300L14.900 22 12 19.700 9.100 22l-2.700-2.300L3.500 22V10.600C3.500 5.800 6.400 2 12 2Z" fill="#c79bff"/><circle cx="8.700" cy="10.500" r="1.900" fill="#1a1030"/><circle cx="15.300" cy="10.500" r="1.900" fill="#1a1030"/>',
  destierra:
    '<path d="M12 2c1 4 5.500 5.600 5.500 11.200A5.600 5.600 0 0 1 12 19a5.600 5.600 0 0 1-5.500-5.800C6.500 10 9 9.500 12 2Z" fill="#ffb35c"/><path d="M4 21.500h16" stroke="#ffb35c" stroke-width="2.400" stroke-linecap="round"/>',
  descarta:
    '<rect x="5" y="2.500" width="14" height="19" rx="2.400" fill="none" stroke="#cfc8f2" stroke-width="2"/><path d="M12 7v9m-3.600-3.500L12 16l3.600-3.500" fill="none" stroke="#cfc8f2" stroke-width="2.200" stroke-linecap="round"/>',
  quita:
    '<path d="M12 2c1 4 5.500 5.600 5.500 11.200A5.600 5.600 0 0 1 12 19a5.600 5.600 0 0 1-5.500-5.800C6.500 10 9 9.500 12 2Z" fill="#ffb35c"/><path d="M4 21.500h16" stroke="#ffb35c" stroke-width="2.400" stroke-linecap="round"/>',
  clar: '<g stroke="#a6ecff" stroke-width="2.600" stroke-linecap="round"><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M19.400 4.600l-2.100 2.100M6.700 17.300l-2.100 2.100"/></g><circle cx="12" cy="12" r="5.400" fill="#ffffff"/>',
  oscu: '<path d="M15.500 2.200A10 10 0 1 0 21.800 15.500 8.300 8.300 0 0 1 15.500 2.200Z" fill="#c99bff"/><path d="M18 4.500l.9 2.300 2.300.9-2.300.9-.9 2.300-.9-2.300-2.300-.9 2.300-.9Z" fill="#fff"/>',
};
const NOMB = {
  luz: 'monedas',
  imp: 'ataque',
  vida: 'vida',
  roba: 'cartas',
  escudo: 'escudo',
  mal: 'maleficio',
  hurta: 'robar monedas',
  quita: 'desterrar',
  poder: 'más daño',
  doble: 'doble daño',
  esquiva: 'esquivar',
  varita: 'hechizo',
  libro: 'sabiduría',
  frasco: 'poción',
  ojo: 'maldición',
  pata: 'aliado',
  guardia: 'guardia',
  manto: 'mascotas protegidas',
  veneno: 'veneno',
  muerde: 'veneno',
  bestia: 'daño a una mascota',
  onda: 'daño a todas las mascotas',
  sacri: 'sacrificio',
  drena: 'robar vida',
  mima: 'curar a tus mascotas',
  robaesc: 'robar escudo',
  quitaesc: 'romper escudo',
};
const ic = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" role="img" aria-label="${NOMB[k] || CASAS[k]?.n || k}">${ICO[k]}</svg>`;
/* cada efecto, con número, dibujo y una frase que dice lo que hace */
const pl = (v, a) => (v > 1 ? `${v} ${a}s` : `1 ${a}`),
  DICE = {
    imp: (v) => `Quita ${v} de vida`,
    vida: (v) => `Recuperas ${v} de vida`,
    escudo: (v) => `Escudo: para ${v} de daño`,
    luz: (v) => `Ganas ${pl(v, 'moneda')}`,
    roba: (v) => (v > 1 ? `Robas ${v} cartas y las puedes usar` : 'Robas 1 carta y la puedes usar'),
    mal: (v) => (v > 1 ? `${v} maldiciones al rival` : 'Una maldición al rival'),
    hurta: (v) => `Robas ${pl(v, 'moneda')} al rival`,
    quita: () => 'Quitas de tu mazo una carta floja',
    poder: () => 'de daño en tu próximo hechizo',
    doble: () => 'Tu próximo hechizo quita el doble',
    esquiva: () => 'Esquivas el próximo hechizo que te lancen',
    bestia: (v) => `Quita ${v} a una mascota del rival`,
    onda: (v) => `y ${v} a cada mascota suya`,
    veneno: () => 'Sus mascotas pierden 1 de vida cada turno',
    muerde: () => 'Envenena a una mascota del rival. Si no puede, le quita 1 a él',
    sacri: () => 'Pierdes una mascota: te da de 1 a 4 de escudo',
    manto: () => 'Nadie puede dañar a tus mascotas hasta tu próximo turno',
    drena: (v) => `Le quita ${v} de vida al rival y te la da`,
    mima: (v) => `Cura ${v} a tus mascotas y les quita el veneno`,
    robaesc: (v) => `Roba ${v} de escudo al rival`,
    quitaesc: (v) => `Rompe ${v} de escudo del rival`,
  };
const cif = (k, v) =>
    ['quita', 'esquiva', 'veneno', 'muerde', 'sacri', 'manto'].includes(k) ? '' : k === 'doble' ? '×2' : k === 'poder' ? `+${v}` : v,
  fila_ = ([k, v]) => `<div class="ef k-${k}"><b>${cif(k, v)}${ic(k)}</b><span>${DICE[k](v)}</span></div>`;
const extra_ = (d) =>
  `<div class="com">${ic(d.b)}${CASAS[d.b].n}: ${Object.entries(d.extra)
    .map(([k, v]) => `<b>${k === 'poder' ? '' : '+'}${cif(k, v)}${ic(k)}</b>`)
    .join('')}</div>`;
function texto(id) {
  const d = D[id];
  if (d.fx.mald)
    return `${d.fx.imp ? `<div class="efs n1 con">${fila_(['imp', d.fx.imp])}</div>` : ''}<div class="mtx ${d.fx.imp ? 'min' : ''}"><small>En su próximo turno</small>${MALES[d.fx.mald].txt}</div>${id === 'retornos' ? '<div class="tz">O guárdala para devolver uno</div>' : ''}${d.extra ? extra_(d) : ''}${dibujada(id) ? '<div class="tz">Se dibuja</div>' : ''}`;
  const q = d.fx.elige,
    e = q ? q.flatMap((o) => Object.entries(o)) : Object.entries(d.fx);
  const gu = d.guardia ? `<div class="gua_">${ic('guardia')}<span><b>Guardia</b> Recibe los golpes que van a tus otras mascotas</span></div>` : '';
  if (d.guardia && !e.length) return gu + '<div class="cada">mientras siga en pie</div>';
  return `${gu}<div class="efs n${e.length + (gu ? 1 : 0)}">${q ? e.map(fila_).join('<div class="oo">o</div>') : e.map(fila_).join('')}</div>${d.extra ? extra_(d) : ''}${dibujada(id) ? '<div class="tz">Se dibuja</div>' : ''}${d.k === 'ali' ? `<div class="cada">${d.dura ? `y lo repite ${d.dura} turnos más` : 'y lo repite cada turno'}</div>` : ''}`;
}
/* los hechizos élite de ataque los dibujas tú */
const dibujada = (id) => D[id].k === 'hec' && 'el'.includes(D[id].r);
