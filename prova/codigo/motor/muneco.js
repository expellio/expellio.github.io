/* ═════════════ MUÑECO DE TINTA ═════════════
   Coordenadas = píxeles del dibujo montado (1407×1287). El sitio de cada pieza está en PIEZAS_META. */
const CAPAS = [
  'capa',
  'pieD',
  'musloD',
  'rodillaD',
  'escoba',
  'pieI',
  'musloI',
  'rodillaI',
  'varita',
  'manoD',
  'brazoD',
  'hombroD',
  'torso',
  'manoI',
  'brazoI',
  'hombroI',
  'broche',
  'bufanda',
  'cabeza',
  'gafas',
  'sombrero',
];
/* cuánto oscurece cada pieza lo que tapa: sin esto lo blanco de detrás se come el dibujo de delante */
const TAPA = {
  varita: 0,
  escoba: 0.75,
  manoD: 0.3,
  manoI: 0.6,
  brazoI: 0.6,
  hombroI: 0.6,
  pieD: 0.2,
  musloD: 0.35,
  rodillaD: 0.55,
  pieI: 0.6,
  musloI: 0.65,
  rodillaI: 0.65,
  torso: 0.75,
  brazoD: 0.55,
  hombroD: 0.6,
  broche: 0.88,
  capa: 0.9,
  bufanda: 0.9,
  cabeza: 0.8,
  gafas: 0.5,
  sombrero: 0.92,
};
const J = {
  pel: [555, 650],
  cin: [555, 500],
  cue: [534, 186],
  nuc: [545, 250],
  bro: [425, 318],
  hoD: [640, 325],
  coD: [722, 478],
  muD: [968, 573],
  hoI: [425, 330],
  coI: [335, 480],
  muI: [322, 682],
  caD: [628, 672],
  roD: [660, 850],
  toD: [655, 1165],
  caI: [500, 672],
  roI: [482, 838],
  toI: [405, 1152],
};
/* eje y radios: lo que queda lejos del hueso ondea como tela */
const EJE = {
  hombroD: ['hoD', 'coD', 52, 120],
  hombroI: ['hoI', 'coI', 50, 115],
  brazoD: ['coD', 'muD', 36, 120],
  brazoI: ['coI', 'muI', 42, 110],
  musloD: ['caD', 'roD', 62, 150],
  musloI: ['caI', 'roI', 62, 150],
  rodillaD: ['roD', 'toD', 48, 105],
  rodillaI: ['roI', 'toI', 48, 105],
  pieD: ['roD', 'toD', 44, 95],
  pieI: ['roI', 'toI', 44, 95],
};
const gr = Math.PI / 180,
  ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]),
  dis = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]),
  suav = (a, b, x) => {
    x = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return x * x * (3 - 2 * x);
  },
  mez = (a, b, t) => a + (b - a) * t;
const gira = (p, c, a) => {
  const C = Math.cos(a),
    S = Math.sin(a),
    x = p[0] - c[0],
    y = p[1] - c[1];
  return [c[0] + x * C - y * S, c[1] + x * S + y * C];
};
/* peso de tela de los accesorios, en px de la pieza original */
const TELA = {
  bufanda: [
    (x, y) => Math.max(suav(660, 60, x) * suav(480, 330, y), suav(330, 700, y) * 0.95),
    (x, y) => Math.max(suav(660, 40, x), suav(215, 520, y) * 0.95),
    (x, y) => suav(900, 60, x) ** 0.8,
    (x, y) => Math.max(suav(860, 60, x) ** 0.8, 0.7 * suav(230, 400, y) * suav(900, 960, x)),
    (x, y) => suav(930, 60, x) ** 0.8,
  ],
  broche: [(x, y) => suav(230, 820, y) * 0.95, (x, y) => suav(150, 640, y) * 0.95, (x, y) => suav(170, 680, y) * 0.95],
  sombrero: [
    (x, y) => 0.55 * suav(250, 60, x) * suav(200, 60, y),
    (x, y) => 0.6 * suav(230, 40, x) * suav(190, 70, y),
    (x, y) => 0.65 * suav(250, 10, x) * suav(220, 90, y),
    (x, y) => 0.4 * suav(170, 10, x),
    (x, y) => 0.8 * Math.max(suav(150, 10, x), suav(215, 380, y) * suav(200, 150, x)),
    (x, y) => 0.6 * Math.max(suav(250, 100, x) * suav(170, 60, y), suav(150, 60, x) * suav(300, 410, y)),
  ],
  cabeza: [
    () => 0,
    () => 0,
    () => 0,
    () => 0,
    () => 0,
    (x, y) => 0.62 * suav(215, 20, x),
    (x, y) => 0.5 * suav(130, 10, x),
    (x, y) => 0.5 * suav(125, 30, x),
    (x, y) => 0.62 * suav(205, 50, x),
  ],
  gafas: [() => 0],
  escoba: Array(5).fill((x, y) => 0.3 * suav(1050, 60, x)),
  capa: [(x, y) => suav(260, 1500, Math.hypot(1800 - x, (y - 150) * 0.9)) ** 0.9],
};
const RA = {
  sD: ang(J.hoD, J.coD),
  fD: ang(J.coD, J.muD),
  vD: -3 * gr,
  sI: ang(J.hoI, J.coI),
  fI: ang(J.coI, J.muI),
  mD: ang(J.caD, J.roD),
  eD: ang(J.roD, J.toD),
  mI: ang(J.caI, J.roI),
  eI: ang(J.roI, J.toI),
};
const LO = {
  sD: dis(J.hoD, J.coD),
  fD: dis(J.coD, J.muD),
  sI: dis(J.hoI, J.coI),
  fI: dis(J.coI, J.muI),
  mD: dis(J.caD, J.roD),
  eD: dis(J.roD, J.toD),
  mI: dis(J.caI, J.roI),
  eI: dis(J.roI, J.toI),
};
/* c cadera · t [inclina, dobla pecho, cabeza] · D [hombro, codo, varita] · I [hombro, codo, mano] · pD/pI tobillo [x,y,giro]. Grados: 0 delante, 90 abajo, -90 arriba */
const POSE = {
  guardia: { c: [0, 26], t: [3, 2, 0], D: [74, -14, -30], I: [126, 104, 96], pD: [690, 1165, 0], pI: [395, 1158, 2] },
  guardia2: { c: [-10, 36], t: [5, 4, -3], D: [79, -27, -46], I: [134, 94, 84], pD: [690, 1165, 0], pI: [395, 1158, 2] },
  serena: { c: [8, 50], t: [2, 1, -4], D: [40, -56, -32], I: [206, 264, 292], pD: [785, 1165, 0], pI: [358, 1160, 4] },
  serena2: { c: [-6, 60], t: [4, 3, -6], D: [46, -48, -22], I: [202, 256, 282], pD: [785, 1165, 0], pI: [358, 1160, 4] },
  alto: { c: [-10, 70], t: [-4, -3, -2], D: [-100, -40, -6], I: [14, -20, -44], pD: [800, 1165, 0], pI: [340, 1160, 5] },
  alto2: { c: [-20, 82], t: [-6, -4, 0], D: [-105, -45, -11], I: [19, -26, -52], pD: [800, 1165, 0], pI: [340, 1160, 5] },
  apunta: { c: [8, 46], t: [2, 1, -5], D: [4, -3, 1], I: [128, 86, 80], pD: [800, 1165, 0], pI: [352, 1160, 6] },
  apunta2: { c: [0, 56], t: [3, 2, -7], D: [9, -7, -3], I: [124, 80, 74], pD: [800, 1165, 0], pI: [352, 1160, 6] },
  fiero: { c: [34, 92], t: [14, 11, -13], D: [28, -4, -6], I: [204, 262, 286], pD: [812, 1165, 0], pI: [326, 1160, 10] },
  fiero2: { c: [44, 104], t: [17, 12, -15], D: [34, -12, -16], I: [198, 250, 270], pD: [812, 1165, 0], pI: [326, 1160, 10] },
  flo: { c: [4, 40], t: [4, 3, -3], D: [30, -40, -50], I: [104, 20, 6], pD: [712, 1165, 0], pI: [378, 1159, 3] },
  flob: { c: [-10, 72], t: [9, 8, 2], D: [70, 30, 40], I: [112, 48, 30], pD: [712, 1165, 0], pI: [368, 1160, 3] },
  cansado: { c: [-34, 112], t: [19, 17, 19], D: [100, 50, 44], I: [92, 30, 44], pD: [708, 1165, 0], pI: [368, 1160, 3] },
  cansado2: { c: [-28, 128], t: [23, 20, 25], D: [104, 60, 56], I: [96, 36, 52], pD: [708, 1165, 0], pI: [368, 1160, 3] },
  cayendo: { c: [-120, 60], t: [-84, -20, -28], D: [-60, -112, -128], I: [238, 286, 300], pD: [905, 820, -60], pI: [840, 1010, -40] },
  atq0: { c: [-66, 54], t: [-9, -10, 5], D: [-70, -128, -165], I: [48, 8, -8], pD: [665, 1158, -5], pI: [365, 1163, -6] },
  atq1: { c: [118, 112], t: [15, 11, -14], D: [6, -2, -3], I: [196, 236, 250], pD: [925, 1165, 0], pI: [325, 1160, 20] },
  lun0: { c: [-22, 70], t: [9, 8, -4], D: [122, 104, 118], I: [120, 96, 90], pD: [700, 1165, 0], pI: [360, 1160, 4] },
  lun1: { c: [-34, 20], t: [-8, -8, -2], D: [-88, -104, -120], I: [104, 60, 40], pD: [690, 1165, 0], pI: [365, 1160, 2] },
  lun2: { c: [30, 74], t: [7, 5, -6], D: [4, -14, -26], I: [24, -22, -46], pD: [800, 1165, 0], pI: [330, 1160, 10] },
  con0: { c: [6, 104], t: [15, 14, 12], D: [104, 84, 104], I: [108, 74, 86], pD: [712, 1165, 0], pI: [372, 1160, 4] },
  con1: { c: [-6, -4], t: [-6, -8, -3], D: [-44, -62, -54], I: [208, 232, 238], pD: [680, 1165, 0], pI: [400, 1152, 0] },
  con2: { c: [44, 22], t: [4, 1, -8], D: [-14, -22, -12], I: [190, 214, 222], pD: [770, 1165, 0], pI: [392, 1152, 4] },
  zar0: { c: [-26, -8], t: [-10, -12, -8], D: [-84, -104, -122], I: [-62, -92, -96], pD: [690, 1158, -6], pI: [380, 1150, 4] },
  cf0: { c: [-34, 54], t: [-2, -2, 2], D: [98, 60, 50], I: [128, 100, 90], pD: [690, 1165, 0], pI: [375, 1158, 2] },
  cf1: { c: [12, 48], t: [4, 3, -4], D: [14, -62, -96], I: [118, 80, 64], pD: [740, 1165, 0], pI: [365, 1158, 4] },
  cf2: { c: [24, 56], t: [7, 5, -4], D: [44, 16, 38], I: [124, 84, 70], pD: [740, 1165, 0], pI: [365, 1158, 4] },
  cf3: { c: [52, 66], t: [8, 6, -6], D: [2, -12, -10], I: [152, 130, 124], pD: [790, 1165, 0], pI: [350, 1160, 8] },
  inc0: { c: [-62, 96], t: [6, 8, -6], D: [134, 112, 126], I: [74, 20, 0], pD: [690, 1165, 0], pI: [350, 1160, 2] },
  inc1: { c: [92, 96], t: [13, 9, -12], D: [8, -8, -10], I: [154, 186, 196], pD: [890, 1165, 0], pI: [330, 1160, 17] },
  inc2: { c: [98, 104], t: [15, 10, -13], D: [14, 8, 9], I: [160, 194, 204], pD: [890, 1165, 0], pI: [330, 1160, 17] },
  imp0: { c: [-14, 56], t: [6, 5, -2], D: [82, -12, -34], I: [96, 30, 20], pD: [700, 1165, 0], pI: [385, 1158, 2] },
  imp1: { c: [14, 10], t: [-4, -5, -10], D: [-34, -62, -28], I: [-14, -62, -84], pD: [740, 1165, 0], pI: [380, 1156, 4] },
  imp2: { c: [26, 24], t: [1, 0, -10], D: [-16, -34, 2], I: [8, -34, -50], pD: [740, 1165, 0], pI: [380, 1156, 4] },
  cru0: { c: [-74, 64], t: [-6, -6, 4], D: [142, -8, -6], I: [34, -8, -26], pD: [680, 1163, -3], pI: [355, 1163, -4] },
  cru1: { c: [108, 86], t: [15, 12, -14], D: [-3, 5, 8], I: [206, 250, 262], pD: [905, 1165, 0], pI: [330, 1160, 19] },
  ava0: { c: [-86, 38], t: [-15, -13, 9], D: [-84, -150, -196], I: [-24, -62, -74], pD: [655, 1158, -8], pI: [355, 1163, -8] },
  ava1: { c: [134, 136], t: [18, 13, -17], D: [4, -2, -2], I: [200, 238, 252], pD: [950, 1165, 0], pI: [318, 1160, 24] },
  taj0: { c: [-42, 40], t: [-10, -10, 4], D: [-96, -132, -168], I: [62, 20, 4], pD: [680, 1163, -3], pI: [375, 1161, -2] },
  taj1: { c: [86, 104], t: [18, 12, -12], D: [50, 40, 42], I: [192, 228, 236], pD: [875, 1165, 0], pI: [335, 1160, 17] },
  rev0: { c: [-26, 92], t: [14, 12, -8], D: [128, 146, 166], I: [78, 24, 6], pD: [710, 1165, 0], pI: [365, 1160, 3] },
  rev1: { c: [54, 16], t: [-9, -8, -2], D: [-48, -54, -42], I: [126, 158, 168], pD: [800, 1165, 0], pI: [360, 1156, 10] },
  luz0: { c: [-6, 34], t: [5, 4, 4], D: [76, -46, -74], I: [120, 86, 76], pD: [690, 1165, 0], pI: [395, 1158, 2] },
  luz1: { c: [4, 8], t: [-3, -4, -10], D: [-10, -62, -78], I: [140, 122, 116], pD: [694, 1165, 0], pI: [398, 1155, 2] },
  her0: { c: [-26, 128], t: [21, 17, 20], D: [104, 72, 88], I: [80, -32, -26], pD: [725, 1165, 0], pI: [362, 1160, 3] },
  cur0: { c: [-4, 70], t: [9, 8, 6], D: [46, -34, -56], I: [82, -34, -28], pD: [715, 1165, 0], pI: [372, 1160, 3] },
  cur1: { c: [8, 44], t: [4, 4, -6], D: [22, -42, -64], I: [92, -22, -26], pD: [715, 1165, 0], pI: [378, 1159, 3] },
  cur2: { c: [-8, 56], t: [7, 6, 12], D: [62, -95, -230], I: [86, -30, -22], pD: [700, 1165, 0], pI: [385, 1158, 2] },
  cur3: { c: [0, -6], t: [-7, -9, -13], D: [-34, -54, -58], I: [214, 238, 244], pD: [690, 1165, 0], pI: [395, 1153, 0] },
  /* escoba: agacharse, saltar y sentarse */ vsal0: {
    c: [-14, 104],
    t: [13, 9, -10],
    D: [60, 10, -10],
    I: [150, 120, 112],
    pD: [690, 1165, 0],
    pI: [395, 1158, 2],
  },
  vsal1: { c: [10, -6], t: [4, 2, -6], D: [20, -34, -40], I: [196, 214, 222], pD: [668, 1130, 24], pI: [402, 1128, 28] },
  vue: { c: [0, 6], t: [27, 15, -30], D: [34, 2, -12], I: [70, 60, 64], pD: [668, 1000, 26], pI: [452, 985, 44] },
  dolor: { c: [-96, 52], t: [-20, -15, -16], D: [-12, -64, -84], I: [208, 250, 262], pD: [690, 1150, -14], pI: [330, 1163, -4] },
  maldito: { c: [-8, 96], t: [24, 20, 22], D: [98, 62, 80], I: [78, 60, 70], pD: [720, 1165, 0], pI: [370, 1160, 4] },
  cae: { c: [-120, 150], t: [-46, -20, -20], D: [-46, -84, -120], I: [214, 262, 270], pD: [700, 1130, -30], pI: [430, 1165, -10] },
  mar1: { c: [44, 44], t: [15, 9, 20], D: [104, 84, 98], I: [78, 92, 100], pD: [760, 1165, 0], pI: [395, 1158, 2] },
  mar2: { c: [-70, 46], t: [-14, -10, -22], D: [78, 102, 110], I: [116, 80, 74], pD: [690, 1165, 0], pI: [330, 1160, 2] },
  que: { c: [-64, 70], t: [12, 12, 16], D: [28, -62, -84], I: [22, -72, -96], pD: [700, 1160, 0], pI: [340, 1160, 2] },
  tit1: { c: [-10, -16], t: [3, -3, 18], D: [-8, -80, 52], I: [190, 262, 112], pD: [690, 1140, 22], pI: [415, 1112, 34] },
  tit2: { c: [26, -4], t: [-6, 5, -18], D: [14, -58, 74], I: [166, 246, 96], pD: [735, 1106, 28], pI: [400, 1146, 10] },
  tor1: { c: [-46, 50], t: [-24, -22, -28], D: [26, 72, 96], I: [166, 128, 104], pD: [705, 1163, 0], pI: [350, 1162, 0] },
  tor2: { c: [-26, 78], t: [-10, -28, -20], D: [8, 52, 60], I: [182, 146, 130], pD: [705, 1163, 0], pI: [350, 1162, 0] },
  zar1: { c: [84, 196], t: [27, 20, -14], D: [50, 62, 66], I: [166, 204, 214], pD: [900, 1165, 0], pI: [330, 1160, 26] },
};
/* cómo espera cada mago */
const ESPERA = [
  { n: 'Firme', t: 'En guardia, sin tonterías', p: ['guardia', 'guardia2'] },
  { n: 'Esgrima', t: 'De lado, con el brazo atrás', p: ['serena', 'serena2'] },
  { n: 'Amenazante', t: 'Agachado y apuntándote', p: ['fiero', 'fiero2'] },
  { n: 'Varita en alto', t: 'Sobre la cabeza y apuntando', p: ['alto', 'alto2'] },
  { n: 'Apuntando', t: 'Brazo recto hacia el rival', p: ['apunta', 'apunta2'] },
];
/* [pose, segundos, tipo de avance(1 = golpe seco), qué pasa al empezar] */
const GESTO = {
  guardia: [['guardia', 0.45]],
  arrebata: [
    ['flo', 0.2],
    ['flo', 0.66, 0, 0, 'lazo'],
    ['atq0', 0.24],
    ['atq0', 0.05],
    ['atq1', 0.13, 1],
    ['atq1', 1.05, 0, 'arrebata'],
    ['guardia', 0.62],
  ],
  egida: [
    ['flob', 0.18],
    ['flo', 0.62, 0, 0, 'aro'],
    ['lun2', 0.16, 0, 'egida'],
    ['lun2', 1.95],
    ['guardia', 0.7],
  ],
  vahido: [
    ['flo', 0.2],
    ['flo', 0.82, 0, 0, 'caracol'],
    ['cf0', 0.2],
    ['cf3', 0.16, 1, 'vahido'],
    ['cf3', 1.45],
    ['guardia', 0.6],
  ],
  llamarada: [
    ['flob', 0.2],
    ['flob', 0.62, 0, 0, 'llama'],
    ['inc0', 0.28],
    ['inc1', 0.18, 1],
    ['inc1', 0.12, 0, 'llamarada'],
    ['inc2', 0.55],
    ['inc1', 0.55],
    ['guardia', 0.65],
  ],
  marioneta: [
    ['flo', 0.2],
    ['flo', 0.8, 0, 0, 'corona'],
    ['imp1', 0.3, 0, 'marioneta'],
    ['imp2', 0.42],
    ['imp1', 0.42],
    ['imp2', 0.42],
    ['imp1', 0.42],
    ['guardia', 0.7],
  ],
  zarzal: [
    ['flo', 0.18],
    ['flo', 0.58, 0, 0, 'zeta'],
    ['cru0', 0.26],
    ['cru0', 0.05],
    ['cru1', 0.13, 1],
    ['cru1', 1.45, 0, 'zarzal'],
    ['guardia', 0.65],
  ],
  amanecer: [
    ['flob', 0.22],
    ['flo', 1.05, 0, 0, 'caracol'],
    ['luz1', 0.45],
    ['ava0', 0.32],
    ['ava0', 0.1],
    ['ava1', 0.18, 1],
    ['ava1', 2.1, 0, 'amanecer'],
    ['guardia', 0.8],
  ],
  eclipse: [
    ['flo', 0.22],
    ['flo', 1.05, 0, 0, 'astro'],
    ['imp1', 0.45],
    ['ava0', 0.32],
    ['ava0', 0.1],
    ['ava1', 0.18, 1],
    ['ava1', 2.1, 0, 'eclipse'],
    ['guardia', 0.8],
  ],
  ocaso: [
    ['flo', 0.26],
    ['flo', 0.95, 0, 0, 'astro'],
    ['ava0', 0.4],
    ['ava0', 0.14],
    ['ava1', 0.15, 1],
    ['ava1', 1.3, 0, 'ocaso'],
    ['guardia', 0.8],
  ],
  tajo: [
    ['taj0', 0.2],
    ['taj0', 0.46, 0, 0, 'molinete'],
    ['taj0', 0.12],
    ['taj1', 0.16, 1, 'tajo'],
    ['taj1', 0.45],
    ['guardia', 0.5],
  ],
  reves: [
    ['flob', 0.18],
    ['flob', 0.46, 0, 0, 'bucle'],
    ['rev0', 0.14],
    ['rev1', 0.17, 1, 'reves'],
    ['rev1', 0.55],
    ['guardia', 0.5],
  ],
  alba: [
    ['flob', 0.22],
    ['flob', 0.82, 0, 0, 'subida'],
    ['luz1', 0.4, 0, 'alba'],
    ['luz1', 2.1],
    ['guardia', 0.7],
  ],
  escarchas: [
    ['flo', 0.2],
    ['flo', 0.62, 0, 0, 'cristal'],
    ['cf0', 0.18],
    ['atq1', 0.13, 1],
    ['atq1', 0.9, 0, 'escarchas'],
    ['guardia', 0.55],
  ],
  fulgor: [
    ['flo', 0.18],
    ['flo', 0.52, 0, 0, 'rayo'],
    ['zar0', 0.22],
    ['zar0', 0.05],
    ['taj1', 0.12, 1, 'fulgor'],
    ['taj1', 0.75],
    ['guardia', 0.55],
  ],
  torbellino: [
    ['flob', 0.2],
    ['flob', 0.7, 0, 0, 'remolino'],
    ['rev0', 0.18],
    ['cf3', 0.15, 1],
    ['cf3', 0.95, 0, 'torbellino'],
    ['guardia', 0.55],
  ],
  escudo: [
    ['lun2', 0.1, 1, 'escudo'],
    ['lun2', 0.85],
    ['guardia', 0.35],
  ],
  rebote: [
    ['lun2', 0.05, 1],
    ['cf3', 0.1, 1],
    ['cf3', 0.5],
    ['guardia', 0.4],
  ],
  choque: [
    ['atq1', 0.12, 1],
    ['atq1', 30],
  ],
  congelado: [
    ['maldito', 0.12, 1],
    ['maldito', 1.3],
    ['guardia', 0.5],
  ],
  cura: [
    ['her0', 0.36],
    ['her0', 0.3],
    ['cur0', 0.34, 0, 'cura'],
    ['cur1', 1.35, 0, 0, 'corazon'],
    ['cur2', 0.42],
    ['cur2', 0.4],
    ['cur3', 0.32, 1],
    ['cur3', 1.15],
    ['guardia', 0.75],
  ],
  /* lo que le pasa al rival */
  golpeado: [
    ['dolor', 0.11, 1],
    ['dolor', 0.45],
    ['guardia', 0.7],
  ],
  ataca: [
    ['atq0', 0.42],
    ['atq0', 0.05],
    ['atq1', 0.13, 1],
    ['atq1', 0.55],
    ['guardia', 0.55],
  ],
  mareado: [
    ['mar1', 0.36],
    ['mar2', 0.42],
    ['mar1', 0.42],
    ['mar2', 0.42],
    ['guardia', 0.6],
  ],
  quemado: [
    ['dolor', 0.18, 1],
    ['que', 0.28],
    ['dolor', 0.28],
    ['que', 0.28],
    ['maldito', 0.3],
    ['guardia', 0.7],
  ],
  titere: [
    ['tit1', 0.34],
    ['tit2', 0.36],
    ['tit1', 0.36],
    ['tit2', 0.36],
    ['tit1', 0.36],
    ['maldito', 0.22],
    ['guardia', 0.7],
  ],
  tortura: [
    ['tor1', 0.1, 1],
    ['tor2', 0.17],
    ['tor1', 0.17],
    ['tor2', 0.17],
    ['tor1', 0.17],
    ['tor2', 0.17],
    ['tor1', 0.17],
    ['maldito', 0.32],
    ['maldito', 0.25],
    ['guardia', 0.7],
  ],
  muerte: [
    ['dolor', 0.12, 1],
    ['cae', 0.6],
    ['cae', 3],
  ],
  carga: [
    ['ava0', 0.95],
    ['ava0', 9],
  ],
  lanza: [
    ['atq0', 0.46],
    ['atq0', 0.1],
    ['atq1', 0.13, 1],
    ['atq1', 1.0, 0, 'lanza'],
    ['guardia', 0.62],
  ],
  luna: [
    ['lun0', 0.4],
    ['lun1', 0.3, 0, 'luna'],
    ['lun2', 0.26, 1],
    ['lun2', 1.65],
    ['guardia', 0.7],
  ],
  bandada: [
    ['con0', 0.5],
    ['con0', 0.1],
    ['con1', 0.24, 1, 'bandada'],
    ['con1', 0.35],
    ['con2', 0.9],
    ['guardia', 0.7],
  ],
  zarzas: [
    ['zar0', 0.48],
    ['zar0', 0.12],
    ['zar1', 0.15, 1],
    ['zar1', 1.35, 0, 'zarzas'],
    ['guardia', 0.75],
  ],
};
/* ── floreos ── la punta de la varita sigue una figura y el brazo se resuelve hacia atrás: mano, codo, hombro.
   Cada trazo devuelve [x, y, ángulo de la varita] en px del dibujo; u va de 0 a 1 */
const PI2 = Math.PI * 2,
  linea = (P) => (u) => {
    const n = P.length - 1,
      k = Math.min(n - 1, Math.floor(u * n)),
      t = u * n - k,
      e = t * t * (3 - 2 * t);
    return [0, 1].map((i) => mez(P[k][i], P[k + 1][i], e));
  };
const TRAZO = {
  lazo: (u) => {
    const q = -1.9 + u * PI2 * 1.75,
      r = mez(140, 46, u);
    return [1050 + Math.cos(q) * r, 300 + Math.sin(q) * r, -44 + 26 * Math.cos(q)];
  },
  aro: (u) => {
    const q = 1.4 - u * PI2 * 1.12;
    return [1075 + Math.cos(q) * 140, 310 + Math.sin(q) * 150, -46 + 24 * Math.cos(q)];
  },
  caracol: (u) => {
    const q = -1.2 + u * PI2 * 2.6,
      r = mez(18, 165, u);
    return [1045 + Math.cos(q) * r, 285 + Math.sin(q) * r, -42 + 30 * Math.cos(q)];
  },
  llama: (u) => [1030 + 120 * Math.sin(u * Math.PI * 3.2) * (1 - 0.45 * u), 600 - 470 * u, 8 - 78 * u + 20 * Math.cos(u * Math.PI * 3.2)],
  corona: (u) => [mez(850, 1235, u), 300 - 150 * Math.sin(u * Math.PI * 3) ** 2, -62 + 34 * u + 16 * Math.sin(u * Math.PI * 6)],
  zeta: ((L) => (u) => {
    const p = L(u);
    return [...p, -34 + (p[0] - 1040) * 0.09 + (p[1] - 300) * 0.1];
  })(
    linea([
      [880, 140],
      [1200, 170],
      [905, 400],
      [1235, 440],
    ]),
  ),
  rayo: ((L) => (u) => {
    const p = L(u);
    return [...p, -50 + (p[0] - 1000) * 0.06 + (p[1] - 260) * 0.13];
  })(
    linea([
      [1050, -40],
      [880, 235],
      [1130, 215],
      [935, 560],
    ]),
  ),
  molinete: (u) => {
    const q = 2.4 + u * PI2 * 1.6;
    return [800 + Math.cos(q) * 155, 45 + Math.sin(q) * 105, -100 + 58 * Math.cos(q)];
  },
  bucle: (u) => {
    const q = -2.4 - u * PI2 * 1.5;
    return [900 + Math.cos(q) * 145, 600 + Math.sin(q) * 100, 52 - 38 * Math.cos(q)];
  },
  subida: (u) => {
    const q = u * PI2 * 2.4;
    return [990 + Math.cos(q) * mez(125, 34, u), 600 - 520 * u + Math.sin(q) * mez(42, 14, u), -20 - 62 * u + 18 * Math.cos(q)];
  },
  corazon: (u) => {
    const q = u * PI2,
      S = Math.sin(q);
    return [1055 + S ** 3 * 142, 300 - (13 * Math.cos(q) - 5 * Math.cos(2 * q) - 2 * Math.cos(3 * q) - Math.cos(4 * q)) * 8.8, -50 + 26 * S];
  },
  cristal: ((L) => (u) => {
    const p = L(u);
    return [...p, -46 + (p[0] - 1060) * 0.12 + (p[1] - 300) * 0.06];
  })(
    linea([
      [1060, 120],
      [1190, 300],
      [1060, 480],
      [930, 300],
      [1060, 120],
    ]),
  ),
  astro: ((L) => (u) => {
    const p = L(u);
    return [...p, -46 + (p[0] - 1050) * 0.1 + (p[1] - 300) * 0.08];
  })(
    linea(
      [0, 1, 2, 3, 4, 5].map((k) => {
        const a = -Math.PI / 2 + k * Math.PI * 0.8;
        return [1050 + Math.cos(a) * 165, 300 + Math.sin(a) * 175];
      }),
    ),
  ),
  remolino: (u) => {
    const q = u * PI2 * 3.1;
    return [1040 + Math.cos(q) * mez(34, 165, u), 520 - 370 * u + Math.sin(q) * mez(12, 38, u), -34 - 26 * u + 16 * Math.cos(q)];
  },
  ocho: (u) => {
    const q = u * Math.PI * 4 + Math.PI / 2;
    return [1035 + 205 * Math.cos(q), 250 + 108 * Math.sin(q * 2), -58 + 30 * Math.cos(q) + 16 * Math.sin(q * 2)];
  },
};
function floreo(tr, B, O, u0, m) {
  const u = u0 * u0 * (3 - 2 * u0) * 0.35 + u0 * 0.65,
    [x, y, wd] = TRAZO[tr](u),
    w = wd * gr,
    l = dis(J.muD, m.pv),
    h = m.hoL || J.hoD,
    hx = x - Math.cos(w) * l - h[0],
    hy = y - Math.sin(w) * l - h[1],
    d = Math.max(120, Math.min(LO.sD + LO.fD - 4, Math.hypot(hx, hy))),
    b = Math.atan2(hy, hx),
    c = Math.acos((LO.sD ** 2 + d * d - LO.fD ** 2) / (2 * LO.sD * d)),
    a1 = b + c,
    ex = Math.cos(a1) * LO.sD,
    ey = Math.sin(a1) * LO.sD,
    e = suav(0, 0.3, u0);
  let A = [a1 / gr, Math.atan2(Math.sin(b) * d - ey, Math.cos(b) * d - ex) / gr, wd];
  A = A.map((a, k) => {
    const z = u0 > 0.02 ? O.D[k] : B.D[k];
    while (a - z > 180) a -= 360;
    while (a - z < -180) a += 360;
    return a;
  });
  O.D.forEach((_, k) => (O.D[k] = mez(B.D[k], A[k], e)));
  /* la cabeza mira la punta, el cuerpo se mece y la otra mano acompaña */ const X = (x - 1000) / 250,
    Y = (y - 300) / 250;
  O.t[0] = B.t[0] + X * 3 * e;
  O.t[2] = B.t[2] + Y * 7 * e;
  O.c[0] = B.c[0] + X * 17 * e;
  O.c[1] = B.c[1] + Y * 13 * e;
  if (tr !== 'corazon') {
    O.I[0] = B.I[0] + (X * 15 - Y * 9) * e;
    O.I[1] = B.I[1] + (-X * 24 + Y * 20) * e;
    O.I[2] = B.I[2] + (-X * 34 + Y * 30) * e;
  }
}
const CP = ['c', 't', 'D', 'I', 'pD', 'pI'],
  cop = (p) => Object.fromEntries(CP.map((k) => [k, [...p[k]]])),
  cero = () => Object.fromEntries(CP.map((k) => [k, POSE.guardia[k].map(() => 0)]));
/* muelles del cuerpo [rapidez, freno]: el brazo se pasa un poco y vuelve; los pies no */
const MUE = { c: [13, 0.86], t: [12, 0.72], D: [19, 0.74], I: [12, 0.62], pD: [24, 1], pI: [24, 1] };
const NU = 10,
  NV = 14;
class Tinta {
  constructor(i) {
    this.i = i;
    this.ob = cop(POSE.guardia);
    this.p = cop(this.ob);
    this.ve = cero();
    this.de = cop(this.ob);
    this.cola = [];
    this.t = 0;
    this.f = Math.random() * 9;
    this.brillo = 1;
    this.fl = 0;
    this.dis = 1;
    this.disO = 0;
    this.agita = 0;
    this.punta = [0, 0];
    this.obj = { x: 0, y: 572, s: 0.36 };
    this.ver = false;
    this.col = [];
    this.nuc = ['#fff', '#fff'];
    this.vi = [0, 0];
    this.gesto = 'guardia';
    this.mal = 0;
    this.mo = 0;
    this.fr = 0;
    this.an = 0;
    this.vel = 1;
    this.cae = null;
  }
  /* la guardia se va encogiendo con el daño */
  po(n, k, i, b) {
    return n === 'guardia'
      ? mez(POSE[ESPERA[this.est || 0].p[b ? 1 : 0]][k][i], POSE[b ? 'cansado2' : 'cansado'][k][i], this.mo * 0.9)
      : POSE[n][k][i];
  }
  tropieza() {
    this.cae = { v: -560, y: 0, t: 0 };
    this.cola = [
      ['dolor', 0.1, 1],
      ['cayendo', 0.42],
      ['cayendo', 9],
    ];
    this.de = cop(this.ob);
    this.t = 0;
    this.agita = 2.4;
  }
  levanta() {
    this.cae = null;
    this.fuera = 0;
    this.pica = 0;
    this.prisa = 1;
    this.vu = null;
    this.esb = this.sig = 0;
    this.alt = this.alv = this.ti = this.mt = this.ag = 0;
    this.mallas = (this.mallas || []).filter((m) => m.k !== 'escoba');
    this.mal = this.mo = 0;
    this.cola = [];
    this.ob = cop(POSE.guardia);
    this.p = cop(this.ob);
    this.ve = cero();
    this.dis = 1;
    this.disO = 0;
    this.suelta = null;
    this.o = null;
    for (const m of this.mallas || []) m.nuevo = true;
  }
  /* m = {cabeza,torso,varita,sombrero,bufanda,broche,tinta,nucleo}; en los accesorios 0 = ninguno */
  viste(m) {
    this.sel = m;
    this.est = m.pose || 0;
    this.col = TINTAS[m.tinta].c;
    const n = NUC[m.nucleo];
    this.nuc = [n.a, n.b];
    const ant = Object.fromEntries((this.mallas || []).map((a) => [a.id, a]));
    this.mallas = [];
    for (const k of CAPAS) {
      const acc = k === 'sombrero' || k === 'bufanda' || k === 'broche' || k === 'gafas' || k === 'capa',
        es = k === 'escoba' ? this.esb || 0 : -1;
      if ((acc && !m[k]) || !es || (k === 'varita' && m.sinv)) continue;
      const v = es > 0 ? es - 1 : acc ? m[k] - 1 : k in m ? m[k] : 0,
        id = (es > 0 ? 'escoba' : k) + '_' + (v + 1),
        oj = k === 'gafas' ? PIEZAS_META['cabeza_' + (m.cabeza + 1)].ojo : null;
      if (!oj && ant[id]?.k === k) {
        this.mallas.push(ant[id]);
        continue;
      }
      const im = ATLAS.r[id],
        me = PIEZAS_META[id],
        pr = [],
        W = [],
        e = EJE[k];
      for (let j = 0; j <= NV; j++)
        for (let q = 0; q <= NU; q++) {
          let x = me.x + (me.w * q) / NU + (oj ? oj[0] : 0),
            y = me.y + (me.h * j) / NV + (oj ? oj[1] : 0);
          let d = 0;
          if (e) {
            const a = J[e[0]],
              b = J[e[1]],
              X = b[0] - a[0],
              Y = b[1] - a[1],
              u = Math.min(1.05, Math.max(-0.1, ((x - a[0]) * X + (y - a[1]) * Y) / (X * X + Y * Y)));
            d = suav(e[2], e[3], Math.hypot(x - a[0] - X * u, y - a[1] - Y * u));
          }
          if (k === 'torso') d = y > 560 ? suav(70, 170, Math.hypot((x - 560) * 0.9, Math.max(0, y - 640))) : 0;
          if (k === 'musloD' || k === 'musloI') d = Math.max(d, suav(930, 1060, y));
          if ((k === 'pieD' || k === 'pieI') && y > 1130) d = 0;
          if (k === 'brazoI') d *= 1 - suav(600, 670, y);
          if (es > 0) d = TELA.escoba[v]((me.tw * q) / NU, (me.th * j) / NV);
          if (TELA[k] && es < 0) d = TELA[k][v]((me.tw * q) / NU, (me.th * j) / NV);
          if (me.rot) {
            const g = gira([x, y], [me.rot[1], me.rot[2]], me.rot[0] * gr);
            x = g[0];
            y = g[1];
          }
          pr.push([x, y]);
          W.push(d);
        }
      this.mallas.push({ k, id, im, pr, W, q: pr.map((a) => [...a]), v: pr.map(() => [0, 0]), nuevo: true });
    }
    const mv = PIEZAS_META['varita_' + (m.varita + 1)];
    this.pv = gira(mv.punta, [mv.rot[1], mv.rot[2]], mv.rot[0] * gr);
    /* el sombrero esconde el pelo de arriba; la bandana lo deja a la vista */ this.gorro =
      m.sombrero && m.sombrero !== 5 ? PIEZAS_META['sombrero_' + m.sombrero].ala : 0;
  }
  /* ── escoba ── monta(n): la escoba n (1-5) llega volando por detrás, el mago salta encima y se queda flotando. Si ya vuela, baja, la suelta y se sube a la otra. baja(): vuelve al suelo.
    al = altura, ti = inclinación, mt = cuánto va sentado, ag = cuánto agarra el palo. avisa(q) suena con 'llega','salta','sienta','cambia','suelo' */
  monta(n) {
    if (!ATLAS.r['escoba_' + n] || this.cae) return;
    const u = this.vu;
    if (!u) {
      this.sube_(n);
      return;
    }
    this.sig = u.f !== 'baja' && this.esb === n ? 0 : n;
  }
  baja() {
    this.sig = 0;
    if (this.vu && this.vu.f !== 'baja') this.deja_();
  }
  sube_(n) {
    this.sig = 0;
    this.esb = n;
    this.vu = { f: 'sube', t: 0, q: 0 };
    this.alt ??= 0;
    this.alv ??= 0;
    this.cola = [
      ['guardia', 0.42],
      ['vsal0', 0.34],
      ['vsal1', 0.2, 1],
      ['guardia', 0.5],
    ];
    this.gesto = 'guardia';
    this.de = cop(this.ob);
    this.t = 0;
    this.agita = Math.max(this.agita, 1.3);
    this.viste(this.sel);
    this.avisa?.('llega');
  }
  deja_() {
    const u = this.vu,
      pronto = u.f === 'sube' && u.t < 0.8;
    this.vu = { f: 'baja', t: pronto ? 0.2 : 0, q: pronto ? 1 : 0, p: pronto, o: this.seat || [0, 0, 0], h: this.alt };
    if (!pronto) {
      this.cola = [
        ['guardia', 0.3],
        ['vsal0', 0.17],
        ['guardia', 0.45],
      ];
      this.gesto = 'guardia';
      this.de = cop(this.ob);
      this.t = 0;
    }
    this.agita = Math.max(this.agita, 1.2);
    this.avisa?.('cambia');
  }
  vuela_(dt, f) {
    let u = this.vu;
    this.alt ??= 0;
    this.alv ??= 0;
    this.ti ??= 0;
    this.mt ??= 0;
    this.ag ??= 0;
    if (!u) {
      if (this.alt || this.mt) {
        this.alt = this.alv = this.mt = this.ag = this.ti = 0;
      }
      return;
    }
    dt *= this.prisa || 1;
    u.t += dt;
    /* para cambiar de escoba primero baja, la suelta y luego llega la otra: nunca hay dos a la vez */ if (
      this.sig &&
      (u.f === 'aire' || (u.f === 'sube' && (u.t < 0.5 || u.t > 1.55)))
    )
      this.deja_();
    else if (this.sig && u.f === 'baja' && u.t > 0.74) this.sube_(this.sig);
    u = this.vu;
    const t = u.t,
      su = (a, b) => suav(a, b, t),
      E = 1 - (1 - Math.min(1, t / 0.62)) ** 3;
    let sube = 0,
      k = 1,
      fr = null,
      mt = 1,
      ag = 1,
      w = 5.6;
    if (u.f === 'sube') {
      sube = t > 0.8 ? 1 : 0;
      k = su(0.82, 1.04);
      mt = su(0.84, 1.12);
      ag = su(0.98, 1.25);
      fr = [mez(-1500, 0, E) + Math.sin(E * Math.PI) * 26, mez(330, 196, E) - 14 * Math.sin(t * 7), mez(-15, -2, E)];
      if (!u.q && t > 0.8) {
        u.q = 1;
        this.alv = 520;
        this.avisa?.('salta');
      }
      if (u.q === 1 && t > 1.1) {
        u.q = 2;
        this.alv -= 420;
        this.fl = 0.32;
        this.brillo = 2.4;
        this.agita = Math.max(this.agita, 1.5);
        this.avisa?.('sienta');
      }
      if (t > 1.9) this.vu = { f: 'aire', t: 0 };
    } else if (u.f === 'aire') sube = 1;
    else {
      k = u.p ? 0 : 1 - su(0.14, 0.28);
      mt = u.p ? 0 : 1 - su(0.08, 0.4);
      ag = u.p ? 0 : 1 - su(0, 0.14);
      w = 9;
      const z = Math.max(0, t - 0.18);
      fr = [(u.p ? u.o[0] : 0) + 4600 * z * z + 420 * z, (u.p ? u.o[1] : 60 - u.h) - 420 * z * z, -8 * su(0.2, 0.6)];
      if (!u.q && t > 0.4) {
        u.q = 1;
        this.agita = Math.max(this.agita, 1.2);
        this.avisa?.('suelo');
      }
      if (t > 1.1) {
        this.vu = null;
        this.esb = 0;
        this.alt = this.alv = this.mt = this.ag = 0;
        this.viste(this.sel);
      }
    }
    /* flota: sube y baja despacio, y el peso se nota en un muelle */ const quiere = sube
        ? 178 + Math.sin(f * 1.45) * 15 + Math.sin(f * 0.83) * 8
        : 0,
      n = Math.max(1, Math.ceil(dt / 0.012)),
      h = dt / n,
      ze = u.f === 'baja' ? 1 : 0.42;
    for (let i = 0; i < n; i++) {
      this.alv += ((quiere - this.alt) * w * w - this.alv * 2 * ze * w) * h;
      this.alt += this.alv * h;
    }
    if (this.alt < 0) {
      this.alt = 0;
      this.alv = Math.max(0, this.alv);
    }
    this.mt = mt;
    this.ag = ag;
    this.ti = (-5 + Math.sin(f * 1.45 + 1.1) * 2.1 - Math.max(-7, Math.min(7, this.alv * 0.016))) * mt + (this.pica || 0);
    this.eB = { k, fr };
  }
  sufre(n) {
    this.fl = Math.max(this.fl, 0.75);
    this.agita = Math.max(this.agita, 1.6);
    if (this.ocupado || this.esc || this.fuera) return;
    this.vel = 1;
    this.haz(n);
  }
  haz(n) {
    if (this.cae || this.fuera) return;
    this.gesto = n;
    this.suelta = null;
    if (this.disO < 1) this.disO = n === 'cura' && !this.andar ? 0.43 : 0;
    if (HECHIZOS[n]) this.nucV = HECHIZOS[n].l || null;
    this.cola = GESTO[n].map((a) => [...a]);
    this.de = cop(this.ob);
    this.t = 0;
    this.agita = Math.max(this.agita, 0.5);
  }
  efecto(e) {
    if (this.fuera) return;
    this.al?.(e);
    if (this.vel2) this.vel = this.vel2;
    this.brillo = 3.6;
    const [a, x, y] = {
      arrebata: [1.7, -50, -8],
      egida: [1.2, -26, -20],
      vahido: [1, -18, -14],
      llamarada: [1.8, -54, -14],
      marioneta: [1.2, -10, -34],
      zarzal: [1.8, -52, -10],
      ocaso: [2.6, -74, -20],
      tajo: [1.5, -40, -34],
      reves: [1.5, -30, 38],
      alba: [1, -6, -40],
      cura: [0.8, -8, -10],
      escarchas: [1.6, -46, -10],
      fulgor: [2, -20, -50],
      torbellino: [1.8, -60, -20],
      escudo: [1, -24, -14],
      lanza: [1.7, -50, -8],
      luna: [1.2, -26, -20],
      bandada: [2.2, -14, -62],
      zarzas: [2, -20, -54],
    }[e] || [1, -20, -20];
    this.agita = a;
    this.vi = [x, y];
  }
  paso(dt, T) {
    this.mo += (this.mal - this.mo) * (1 - Math.exp(-dt * 2.2));
    this.fr += dt * (1 + 0.8 * this.mo);
    const f = this.f + T,
      O = this.ob,
      P = this.p;
    this.vuela_(dt, f);
    if (this.cola.length) {
      const c = this.cola[0],
        [n, d, g] = c;
      if (c[3]) {
        this.efecto(c[3]);
        c[3] = 0;
      }
      this.t += dt * this.vel;
      const dd = g ? Math.max(d, 0.24) : d,
        u = Math.min(1, this.t / dd),
        s3 = u * u * (3 - 2 * u),
        e = g ? mez(s3, 1 - (1 - u) ** 2, 0.55) : mez(u, s3, 0.7);
      for (const k of CP) O[k].forEach((_, i) => (O[k][i] = mez(this.de[k][i], this.po(n, k, i), e)));
      if (c[4]) {
        floreo(c[4], POSE[n], O, u, this);
        if (c[4] !== 'corazon' && !c[5]) {
          if (!this.tz || this.tz.c !== c) this.tz = { c, P: [], t: 0, fin: 0, g: this.gesto };
        }
      }
      if (u >= 1) {
        this.cola.shift();
        this.de = cop(O);
        this.t = 0;
        if (!this.cola.length) this.gesto = 'guardia';
      }
    } else {
      const w = 0.5 - 0.5 * Math.cos(f * 0.55),
        z = 1 - Math.exp(-dt * 2.4);
      for (const k of CP) O[k].forEach((_, i) => (O[k][i] = mez(O[k][i], mez(this.po('guardia', k, i), this.po('guardia', k, i, 'guardia2'), w), z)));
    }
    const sub = Math.max(1, Math.ceil(dt / 0.017)),
      h = dt / sub;
    for (const k of CP) {
      const [w, z] = MUE[k];
      O[k].forEach((o, i) => {
        for (let s = 0; s < sub; s++) {
          this.ve[k][i] += ((o - P[k][i]) * w * w - this.ve[k][i] * 2 * z * w) * h;
          P[k][i] += this.ve[k][i] * h;
        }
      });
    }
    const e9 = 1 - Math.exp(-dt * 9);
    this.o ??= { ...this.obj };
    for (const k of ['x', 'y', 's']) if (k !== 'x' || !this.andar) this.o[k] = mez(this.o[k], this.obj[k], e9);
    /* retrocede dando pasos */ let pv = 0;
    if (this.andar) {
      const d = this.obj.x - this.o.x,
        st = Math.sign(d) * Math.min(Math.abs(d), (Math.abs(d) * (this.cae ? 3.4 : 2.6) + (this.cae ? 170 : 45)) * dt);
      this.o.x += st;
      pv = dt ? Math.min(1, Math.abs(st / dt) / 70) : 0;
      this.an -= ((this.i ? -1 : 1) * st) / this.o.s / 62;
      if (!this.cae) this.o.y = this.obj.y = this.andar(this.o.x);
    }
    this.mv = mez(this.mv || 0, pv, 1 - Math.exp(-dt * 12));
    /* paseo en el sitio */ this.pa = mez(this.pa || 0, this.camina ? 1 : 0, 1 - Math.exp(-dt * 4));
    if (this.camina) this.an -= dt * this.camina;
    const pa_ = this.pa < 0.003 ? 0 : this.pa;
    if (this.cae) {
      const c = this.cae;
      c.t += dt;
      if (c.t > 0.22) {
        c.v += 1500 * dt;
        c.y += c.v * dt;
      }
      this.o.y = this.obj.y + Math.max(-260, c.y);
      if (c.y > 150) this.disO = 1;
    }
    this.brillo = mez(this.brillo, 1 + Math.min(6, this.carga || 0) * 0.26, 1 - Math.exp(-dt * 2.6));
    this.fl *= Math.exp(-dt * 7);
    this.agita *= Math.exp(-dt * 1.6);
    this.dis = mez(this.dis, this.disO >= 1 ? 1 : Math.max(this.disO, this.mo ** 1.4 * 0.36), 1 - Math.exp(-dt * (this.disO ? 2.2 : 4)));
    this.vi = this.vi.map((v) => v * Math.exp(-dt * 1.9));
    /* huesos */ const re = Math.sin((this.f + this.fr) * 1.8) * (1 + 1.3 * this.mo),
      mas = (p, d) => [p[0] + d[0], p[1] + d[1]],
      pol = (p, a, l) => [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l];
    /* sentado en la escoba mandan las piernas y el cuerpo de volar; el brazo de la varita sigue libre para lanzar */ const mt = this.mt || 0,
      V = POSE.vue,
      cu = mt * (this.cola.length && this.gesto !== 'guardia' ? 0.72 : 1),
      sen = (k, i, q = 0) => mez(P[k][i], V[k][i] + q, k === 'D' ? this.sd : cu);
    this.sd = mez(this.sd || 0, this.gesto === 'guardia' ? mt : 0, 1 - Math.exp(-dt * 7));
    const cad = [
        sen('c', 0, Math.sin(f * 0.83) * 4) * (1 - pa_) + 4 * pa_,
        sen('c', 1) + re * 4 * (1 - 0.5 * mt) + pa_ * (6 + 9 * Math.cos(this.an * 2)),
      ],
      inc = (sen('t', 0, Math.sin(f * 1.45) * 1.5) + Math.sin(f * 0.9) * 0.8 + pa_ * 2.5) * gr,
      pec = (sen('t', 1) + re * 1.2 + pa_ * 1.6 * Math.sin(this.an)) * gr,
      cab = (sen('t', 2) + Math.sin(f * 0.7) * 2) * gr;
    const deP = (p, w) => mas(gira(w ? gira(p, J.cin, pec * w) : p, J.pel, inc), cad),
      wp = (y) => suav(590, 410, y);
    const cue = deP(J.cue, 1),
      nuc = deP(J.nuc, 1),
      bro = deP(J.bro, 1),
      hoD = deP(J.hoD, 1),
      hoI = deP(J.hoI, 1),
      caD = mas(gira(J.caD, J.pel, inc * 0.4), cad),
      caI = mas(gira(J.caI, J.pel, inc * 0.4), cad);
    const tm = (ESPERA[this.est || 0].tem && !this.cola.length ? 1 : 0) * (Math.sin(f * 41) * 1.3 + Math.sin(f * 57) * 0.9),
      aD = [
        sen('D', 0) + re * 1.5 + pa_ * 7 * Math.cos(this.an),
        sen('D', 1) + Math.sin(f * 1.4) * 2.2 + tm + pa_ * 9 * Math.cos(this.an - 0.5),
        sen('D', 2) + Math.sin(f * 1.9) * 1.8 + tm * 2,
      ].map((a) => a * gr),
      aI = [
        mez(P.I[0], 98 - 26 * Math.cos(this.an), pa_) + re * 1.5,
        mez(P.I[1], 78 - 30 * Math.cos(this.an - 0.45), pa_) + Math.sin(f * 1.2 + 1) * 3,
        mez(P.I[2], 72 - 34 * Math.cos(this.an - 0.8), pa_) + Math.sin(f * 1.2 + 0.4) * 4,
      ].map((a) => a * gr);
    /* la otra mano agarra el palo */ const ag = this.ag || 0;
    if (ag > 0) {
      const A = PIEZAS_META['escoba_' + this.esb]?.asa || [770, 712],
        q = 64 * gr,
        G = [A[0] + cad[0] - Math.cos(q) * 72, A[1] + cad[1] - Math.sin(q) * 72],
        d = Math.min(dis(hoI, G), LO.sI + LO.fI - 2),
        b = ang(hoI, G),
        c = Math.acos(Math.max(-1, Math.min(1, (LO.sI ** 2 + d * d - LO.fI ** 2) / (2 * LO.sI * d)))),
        e = pol(hoI, b + c, LO.sI),
        g = [b + c, ang(e, pol(hoI, b, d)), q];
      for (let i = 0; i < 3; i++) aI[i] = mez(aI[i], g[i], ag);
    }
    const coD = pol(hoD, aD[0], LO.sD),
      muD = pol(coD, aD[1], LO.fD),
      coI = pol(hoI, aI[0], LO.sI),
      muI = pol(coI, aI[1], LO.fI);
    /* al dar el paso el pie se levanta, no patina */ const sig = this.i ? -1 : 1,
      alza = (k) => {
        const a = this.an + (k === 'pI' ? Math.PI : 0),
          x = P[k][0] + Math.cos(a) * 46 * this.mv;
        let y = P[k][1] - Math.min(46, Math.abs(this.ve[k][0]) * 0.035) - Math.max(0, Math.sin(a)) * 52 * this.mv;
        if (this.andar && !this.cae) y += Math.max(-70, Math.min(70, (this.andar(this.o.x + sig * (x - 555) * this.o.s) - this.o.y) / this.o.s));
        return [mez(x, 556 + Math.cos(a) * 122, pa_), mez(y, 1165 - Math.max(0, Math.sin(a)) * 66, pa_)];
      },
      cue_ = (k, p, z) => [mez(p[0], V[k][0] + cad[0] + Math.sin(f * 1.45 + z) * 9, mt), mez(p[1], V[k][1] + cad[1] + Math.sin(f * 1.1 + z) * 7, mt)],
      pD = cue_('pD', alza('pD'), 0),
      pI = cue_('pI', alza('pI'), 1.3),
      gp = (k) => {
        const a = this.an + (k === 'pI' ? Math.PI : 0),
          c = Math.cos(a);
        return mez(mez(P[k][2], V[k][2], mt), (c > 0 ? -15 * c : -34 * c) * (Math.sin(a) > 0.2 && c > 0 ? 0.5 : 1), pa_);
      };
    const pierna = (h, t, L1, L2) => {
      const d = Math.min(dis(h, t), L1 + L2 - 0.5),
        b = ang(h, t),
        c = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))),
        k = pol(h, b - c, L1),
        e = pol(h, b, d);
      return [k, e, ang(h, k), ang(k, e)];
    };
    const [roD, toD, mD, eD] = pierna(caD, pD, LO.mD, LO.eD),
      [roI, toI, mI, eI] = pierna(caI, pI, LO.mI, LO.eI);
    const hue = (c, a, d) => (p) => {
      const q = gira(p, c, a);
      return [q[0] + d[0] - c[0], q[1] + d[1] - c[1]];
    };
    const pie = (c, a, d, tob, tn, g) => {
      const base = hue(c, a, d);
      return (p) => {
        const q = base(p),
          w = suav(tob[1] - 46, tob[1] + 6, p[1]);
        if (w <= 0) return q;
        const z = hue(tob, g * gr, tn)(p);
        return [mez(q[0], z[0], w), mez(q[1], z[1], w)];
      };
    };
    const cabF = hue(J.cue, inc + pec + cab, cue),
      dI = aI[0] - RA.sI;
    const F = {
      torso: (p) => deP(p, wp(p[1])),
      cabeza: cabF,
      sombrero: cabF,
      gafas: cabF,
      capa: (p) => hue(J.nuc, (inc + pec) * mez(0.95, 0.3, suav(260, 900, p[1])), nuc)(p),
      bufanda: (p) => hue(J.nuc, (inc + pec) * mez(0.9, 0.35, suav(300, 560, p[1])) + cab * 0.25 * suav(300, 180, p[1]), nuc)(p),
      broche: (p) => hue(J.bro, (inc + pec) * 0.6 + Math.max(-0.5, Math.min(0.5, dI * 0.3)), bro)(p),
      hombroD: hue(J.hoD, aD[0] - RA.sD, hoD),
      brazoD: hue(J.coD, aD[1] - RA.fD, coD),
      manoD: hue(J.muD, aD[2] - RA.vD, muD),
      varita: hue(J.muD, aD[2] - RA.vD, muD),
      hombroI: hue(J.hoI, dI, hoI),
      brazoI: hue(J.coI, aI[1] - RA.fI, coI),
      manoI: hue(J.muI, aI[2] - RA.fI, muI),
      musloD: hue(J.caD, mD - RA.mD, caD),
      musloI: hue(J.caI, mI - RA.mI, caI),
      rodillaD: hue(J.roD, eD - RA.eD, roD),
      rodillaI: hue(J.roI, eI - RA.eI, roI),
      pieD: pie(J.roD, eD - RA.eD, roD, J.toD, toD, gp('pD')),
      pieI: pie(J.roI, eI - RA.eI, roI, J.toI, toI, gp('pI')),
    };
    /* varita que se escapa de la mano */ if (this.suelta != null) {
      this.suelta += dt;
      const t = this.suelta,
        g = F.varita;
      if (t <= dt + 1e-6 || !this.vo) this.vo = g([1140, 599]);
      const s = this.vo[1] - 1060 * t + 1000 * t * t,
        x = this.vo[0] - 250 * t,
        su = 1236,
        a = s > su && t > 0.5 ? (this.va ??= aD[2] + t * 13) : aD[2] + t * 13;
      if (s <= su) this.va = null;
      const c = [s > su && t > 0.5 ? (this.vx ??= x) : x, Math.min(su, s)];
      if (s <= su) this.vx = null;
      this.vaC = c;
      const an = s > su && t > 0.5 ? Math.round(a / Math.PI) * Math.PI : a;
      F.varita = hue([1140, 599], an - RA.vD, c);
    }
    /* todo el cuerpo sube y se inclina alrededor del asiento */ const al = this.alt || 0,
      SE = [545, 712],
      Q = [SE[0] + cad[0], SE[1] + cad[1]],
      aire = al > 0.01 || mt > 0.001,
      ele = aire
        ? (p) => {
            const q = gira(p, Q, (this.ti || 0) * gr);
            return [q[0], q[1] - al];
          }
        : (p) => p;
    if (aire)
      for (const k in F) {
        const g = F[k];
        F[k] = (p) => ele(g(p));
      }
    if (this.esb) {
      const B = this.eB || { k: 1 },
        m0 = [Q[0], Q[1] - al, this.ti || 0],
        s0 = B.fr ? [SE[0] + B.fr[0], SE[1] + B.fr[1], B.fr[2]].map((v, i) => mez(v, m0[i], B.k)) : m0;
      this.seat = [s0[0] - SE[0], s0[1] - SE[1], s0[2]];
      const va = (s) => (p) => {
        const q = gira(p, SE, s[2] * gr);
        return [q[0] + s[0] - SE[0], q[1] + s[1] - SE[1]];
      };
      F.escoba = va(s0);
    }
    this.hoL = hoD;
    const jo = (p, w = 1) => ele(deP(p, w));
    this.hu = {
      pec: jo([575, 390]),
      cab: F.cabeza([560, 120]),
      cue: F.cabeza([545, 60]),
      muD: ele(muD),
      muI: ele(muI),
      roD: ele(roD),
      roI: ele(roI),
    };
    /* tela: cada punto persigue a su hueso; los flecos llegan tarde y el viento los empuja */
    const X = (this.o.x / this.o.s) * (this.i ? -1 : 1),
      [vx, vy] = this.vi;
    /* al acercarse o alejarse la tela no se entera: solo nota lo que se mueve */ if (this.sA && this.sA !== this.o.s) {
      const k = (this.o.x / this.o.s - this.o.x / this.sA) * (this.i ? -1 : 1);
      for (const m of this.mallas) for (const q of m.q) q[0] += k;
    }
    this.sA = this.o.s;
    for (const m of this.mallas) {
      const g = F[m.k],
        am = m.k === 'bufanda' ? 1.7 : m.k === 'capa' ? 1.35 : m.k === 'broche' ? 1.1 : 1;
      for (let n = 0; n < m.pr.length; n++) {
        const p = m.pr[n],
          t = g(p),
          w = m.W[n],
          q = m.q[n];
        const tx = t[0] + X + w * (am * (Math.sin(f * 1.7 + p[1] * 0.014) * 13 + Math.sin(f * 2.9 + p[0] * 0.03) * 5) + vx * am),
          ty = t[1] + w * ((m.k === 'bufanda' ? Math.sin(f * 2.3 + p[0] * 0.011) * 20 : Math.sin(f * 2.1 + p[0] * 0.02) * 7) + vy * am);
        if (m.nuevo || w < 0.004) {
          q[0] = tx;
          q[1] = ty;
          m.v[n][0] = m.v[n][1] = 0;
        } else {
          const v = m.v[n],
            r = Math.sqrt(w),
            K = mez(1500, 95, r),
            D = mez(70, 9.5, r);
          for (let s = 0; s < sub; s++) {
            v[0] += ((tx - q[0]) * K - v[0] * D) * h;
            v[1] += ((ty - q[1]) * K - v[1] * D + w * 60) * h;
            q[0] += v[0] * h;
            q[1] += v[1] * h;
          }
          const dx = q[0] - tx,
            dy = q[1] - ty,
            l = Math.hypot(dx, dy),
            M = 150 * w + 4;
          if (l > M) {
            q[0] = tx + (dx / l) * M;
            q[1] = ty + (dy / l) * M;
          }
        }
      }
      m.nuevo = false;
    }
    this.X = X;
    this.punta = F.varita(this.pv);
    /* rastro del trazo, guardado respecto al cuerpo */ const z = this.tz;
    if (z) {
      z.t += dt * this.vel;
      if (this.cola[0] === z.c && this.t / z.c[1] > 0.13) {
        const p = this.punta,
          u = z.P[z.P.length - 1];
        if (!u || dis(u, p) > 9) z.P.push([p[0], p[1]]);
      } else if (this.cola[0] !== z.c) {
        z.fin += dt * this.vel;
        if (z.fin > 0.55) this.tz = null;
      }
    }
  }
}
const NUC = [
  ['Fénix', '#ff8a2e', '#ffe2a0'],
  ['Unicornio', '#bcd2ff', '#ffffff'],
  ['Dragón', '#36e070', '#dcffb4'],
  ['Sirena', '#29b8ff', '#c0f4ff'],
  ['Sombra', '#b45cff', '#f3c8ff'],
].map(([n, a, b]) => ({ n, a, b }));
