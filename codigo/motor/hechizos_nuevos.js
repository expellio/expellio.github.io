/* ═════════════ LOS 28 HECHIZOS ═════════════
   Cada uno tiene su pose, su figura y su efecto. En GESTO: [pose, segundos, 1 = golpe seco, hechizo que empieza ahí, figura que traza la varita, 1 = la mueve sin dejar dibujo] */
Object.assign(POSE, {
  esg0: { c: [-58, 60], t: [-8, -6, 4], D: [128, -24, -6], I: [212, 268, 290], pD: [680, 1163, -3], pI: [355, 1163, -4] },
  esg1: { c: [128, 118], t: [16, 12, -14], D: [-4, -1, 0], I: [188, 182, 186], pD: [945, 1165, 0], pI: [322, 1160, 22] },
  lat0: { c: [-40, 46], t: [-10, -12, 0], D: [-150, -196, -232], I: [60, 14, 0], pD: [680, 1163, -3], pI: [365, 1161, -2] },
  lat1: { c: [84, 128], t: [24, 16, -16], D: [34, 30, 26], I: [190, 214, 224], pD: [890, 1165, 0], pI: [330, 1160, 17] },
  tir: { c: [-76, 70], t: [-14, -10, 0], D: [112, -34, -48], I: [96, 18, -4], pD: [690, 1160, -8], pI: [350, 1163, -3] },
  emp0: { c: [-60, 92], t: [-4, 4, 2], D: [128, -6, -66], I: [118, -8, -58], pD: [690, 1163, -3], pI: [350, 1162, -3] },
  emp1: { c: [112, 104], t: [15, 12, -14], D: [-4, -6, -64], I: [4, -6, -40], pD: [915, 1165, 0], pI: [328, 1160, 18] },
  dia0: { c: [-30, 20], t: [-12, -14, -4], D: [-118, -168, -204], I: [70, 20, 0], pD: [680, 1160, -4], pI: [385, 1157, 2] },
  dia1: { c: [70, 116], t: [22, 18, -12], D: [58, 66, 74], I: [206, 250, 262], pD: [870, 1165, 0], pI: [336, 1160, 16] },
  pun: { c: [10, 50], t: [3, 2, -6], D: [64, 20, -10], I: [-8, -50, -76], pD: [740, 1165, 0], pI: [375, 1158, 4] },
  sel1: { c: [30, 150], t: [26, 18, 6], D: [58, 84, 96], I: [160, 120, 110], pD: [800, 1165, 0], pI: [350, 1160, 8] },
  sel2: { c: [4, 24], t: [-5, -6, -10], D: [-36, -66, -82], I: [140, 116, 108], pD: [730, 1165, 0], pI: [385, 1157, 3] },
  ele0: { c: [-30, 30], t: [-8, -8, -10], D: [-82, -96, -92], I: [96, 30, -20], pD: [690, 1165, 0], pI: [375, 1158, 2] },
  ele1: { c: [70, 90], t: [10, 8, -10], D: [2, -4, -2], I: [24, -16, -8], pD: [850, 1165, 0], pI: [340, 1160, 12] },
  ele2: { c: [60, 96], t: [8, 10, -6], D: [-5, 3, 7], I: [20, -10, 0], pD: [850, 1165, 0], pI: [340, 1160, 12] },
  abr: { c: [-10, 20], t: [-7, -9, -10], D: [-34, -62, -84], I: [206, 242, 262], pD: [700, 1165, 0], pI: [385, 1156, 2] },
  cie: { c: [40, 84], t: [14, 12, 4], D: [34, -58, -84], I: [26, -62, -88], pD: [790, 1165, 0], pI: [360, 1160, 6] },
  gri2: { c: [-24, 70], t: [-8, -10, -8], D: [-26, -14, -10], I: [176, 186, 190], pD: [740, 1165, 0], pI: [330, 1160, 8] },
  dan0: { c: [-30, 40], t: [-6, -8, -12], D: [-60, -110, -140], I: [24, -30, -60], pD: [690, 1165, 0], pI: [380, 1158, 2] },
  dan1: { c: [34, 50], t: [8, 8, 10], D: [30, -20, 20], I: [196, 230, 250], pD: [760, 1165, 0], pI: [380, 1158, 4] },
  dan2: { c: [-14, 30], t: [-4, -6, -8], D: [-10, -60, -30], I: [150, 110, 60], pD: [720, 1165, 0], pI: [385, 1157, 2] },
  inv: { c: [-14, -14], t: [-12, -14, -20], D: [-84, -92, -90], I: [-68, -84, -88], pD: [690, 1165, 0], pI: [395, 1150, 0] },
  jui0: { c: [0, 6], t: [-7, -9, -14], D: [-76, -92, -100], I: [196, 230, 250], pD: [720, 1165, 0], pI: [385, 1155, 2] },
  jui1: { c: [54, 110], t: [20, 16, -6], D: [34, 46, 54], I: [176, 204, 216], pD: [820, 1165, 0], pI: [345, 1160, 10] },
  hor0: { c: [-50, 60], t: [-12, -20, 2], D: [168, 196, 206], I: [56, 10, 0], pD: [690, 1160, -6], pI: [350, 1163, -4] },
  hor1: { c: [76, 88], t: [10, 14, -10], D: [-2, 6, 10], I: [190, 200, 206], pD: [860, 1165, 0], pI: [338, 1160, 14] },
  apn0: { c: [-30, 88], t: [-2, 2, 6], D: [0, -4, 0], I: [14, -14, -6], pD: [780, 1165, 0], pI: [330, 1160, 6] },
  apn1: { c: [-84, 70], t: [-16, -12, 2], D: [-30, -40, -46], I: [40, -10, -30], pD: [760, 1158, -6], pI: [322, 1163, -4] },
  eje0: { c: [56, 110], t: [10, 8, -8], D: [-6, -8, -10], I: [168, 196, 210], pD: [870, 1165, 0], pI: [326, 1160, 16] },
  eje1: { c: [34, 104], t: [4, 4, -4], D: [-18, 10, 16], I: [176, 206, 222], pD: [870, 1165, 0], pI: [326, 1160, 16] },
  lev0: { c: [16, 90], t: [12, 10, -4], D: [48, 30, 20], I: [60, 24, 10], pD: [780, 1165, 0], pI: [355, 1160, 6] },
  lev1: { c: [-8, -2], t: [-8, -9, -16], D: [-40, -66, -78], I: [-26, -60, -84], pD: [700, 1165, 0], pI: [390, 1153, 0] },
  sue: { c: [66, 150], t: [30, 20, -4], D: [56, 70, 78], I: [64, 82, 88], pD: [850, 1165, 0], pI: [336, 1160, 14] },
  sol0: { c: [-26, 6], t: [-10, -12, -20], D: [-100, -92, -88], I: [-74, -84, -86], pD: [690, 1162, -2], pI: [385, 1155, 2] },
  car0: { c: [-80, 120], t: [4, 14, -6], D: [150, 60, 20], I: [112, 38, 10], pD: [720, 1165, 0], pI: [330, 1160, 0] },
  car1: { c: [-94, 134], t: [0, 12, -6], D: [157, 68, 26], I: [117, 45, 15], pD: [720, 1165, 0], pI: [325, 1161, -1] },
  fue1: { c: [110, 116], t: [12, 10, -12], D: [0, -2, -1], I: [8, -4, -2], pD: [920, 1165, 0], pI: [324, 1160, 20] },
  fue2: { c: [98, 122], t: [9, 8, -9], D: [-4, 2, 2], I: [12, -8, 2], pD: [920, 1165, 0], pI: [324, 1160, 20] },
  ser0: { c: [-60, 50], t: [-14, -16, 6], D: [-128, -186, -236], I: [-10, -40, -60], pD: [675, 1160, -5], pI: [358, 1162, -4] },
  ser1: { c: [100, 140], t: [26, 18, -20], D: [16, 10, 4], I: [206, 248, 262], pD: [910, 1165, 0], pI: [324, 1160, 20] },
  sol1: { c: [-34, 46], t: [-8, -9, -14], D: [-26, -44, -34], I: [-14, -50, -66], pD: [745, 1165, 0], pI: [345, 1160, 4] },
  sol2: { c: [-22, 20], t: [-9, -11, -16], D: [-46, -62, -58], I: [198, 232, 254], pD: [735, 1165, 0], pI: [355, 1159, 3] },
  orb: { c: [-6, 34], t: [-3, -3, 2], D: [64, -22, -54], I: [92, -18, -62], pD: [735, 1165, 0], pI: [365, 1158, 2] },
  ora: { c: [-10, 14], t: [-5, -6, -4], D: [46, -52, -80], I: [70, -28, -62], pD: [735, 1165, 0], pI: [365, 1158, 2] },
  /* lo que le pasa a quien lo recibe */
  empu1: { c: [-140, 92], t: [-20, -4, 14], D: [-10, -30, -40], I: [14, -10, -20], pD: [590, 1160, -12], pI: [230, 1163, -6] },
  atad1: { c: [14, 62], t: [18, 10, 14], D: [20, -30, -40], I: [170, 220, 240], pD: [590, 1165, 0], pI: [498, 1160, 0] },
  atad2: { c: [-24, 42], t: [-16, -10, -10], D: [-30, -60, -70], I: [140, 190, 210], pD: [590, 1165, 0], pI: [503, 1160, 0] },
  suj1: { c: [0, 10], t: [-4, -6, -16], D: [-26, -18, -10], I: [206, 198, 190], pD: [700, 1165, 0], pI: [385, 1155, 0] },
  suj2: { c: [6, 24], t: [5, 7, 12], D: [-14, -27, -20], I: [194, 207, 200], pD: [700, 1165, 0], pI: [385, 1155, 0] },
  apr1: { c: [2, 38], t: [7, 9, 14], D: [98, 92, 88], I: [84, 88, 92], pD: [615, 1165, 0], pI: [465, 1158, 0] },
  apr2: { c: [-12, 20], t: [-9, -11, -20], D: [94, 98, 96], I: [88, 84, 86], pD: [615, 1165, 0], pI: [465, 1158, 0] },
  flota1: { c: [0, -190], t: [-10, -14, -20], D: [-30, -10, 30], I: [210, 186, 160], pD: [640, 1000, 30], pI: [470, 980, 40] },
  flota2: { c: [14, -230], t: [8, 10, 16], D: [-50, -70, -40], I: [232, 250, 230], pD: [660, 955, 40], pI: [440, 945, 20] },
  suelo1: { c: [-60, 330], t: [-68, -16, -14], D: [12, 30, 40], I: [176, 170, 168], pD: [820, 1150, -20], pI: [640, 1165, -10] },
});
/* figuras nuevas de varita */
{
  const w = (p) => [...p, -46 + (p[0] - 1050) * 0.1 + (p[1] - 300) * 0.08],
    L = (P) => {
      const l = linea(P);
      return (u) => w(l(u));
    },
    po = (n, r, a0 = -Math.PI / 2) =>
      Array.from({ length: n + 1 }, (_, k) => {
        const a = a0 + (k / n) * PI2;
        return [1050 + Math.cos(a) * r, 300 + Math.sin(a) * r];
      });
  Object.assign(TRAZO, {
    raya: (u) => w([mez(815, 1275, u), 300 - 46 * Math.sin(Math.PI * u)]),
    tajada: (u) => w([mez(1210, 890, u), mez(90, 510, u) - 40 * Math.sin(Math.PI * u)]),
    triang: L(po(3, 190)),
    hexa: L([...po(6, 180), [1050, 300]]),
    ese: (u) => w([1050 + 150 * Math.sin(u * PI2 * 1.25 + 0.4), mez(60, 540, u)]),
    runa: L([
      [930, 500],
      [930, 90],
      [1185, 215],
      [930, 325],
      [1200, 510],
    ]),
    garra: L([
      [880, 110],
      [985, 490],
      [1030, 110],
      [1110, 490],
      [1165, 110],
      [1235, 470],
    ]),
    nudo: (u) => {
      const q = u * PI2 - 0.6;
      return w([1050 + (Math.sin(q) + 2 * Math.sin(2 * q)) * 62, 300 - (Math.cos(q) - 2 * Math.cos(2 * q)) * 62]);
    },
    flor: (u) => {
      const q = u * Math.PI,
        r = 185 * Math.cos(3 * q);
      return w([1050 + Math.cos(q - 1.57) * r, 300 + Math.sin(q - 1.57) * r]);
    },
    diana: (u) => {
      const q = -1.57 + u * PI2 * 2,
        r = mez(165, 72, suav(0.46, 0.6, u));
      return w([1050 + Math.cos(q) * r, 300 + Math.sin(q) * r]);
    },
  });
}
Object.assign(GESTO, {
  arcano: [
    ['flo', 0.16],
    ['flo', 0.46, 0, 0, 'lazo'],
    ['esg0', 0.22],
    ['esg0', 0.06],
    ['esg1', 0.14, 1],
    ['esg1', 0.62, 0, 'arcano'],
    ['guardia', 0.55],
  ],
  atadura: [
    ['flo', 0.14],
    ['flo', 0.42, 0, 0, 'bucle'],
    ['lat0', 0.22],
    ['lat1', 0.16, 1, 'atadura'],
    ['lat1', 0.42],
    ['tir', 0.18, 1],
    ['tir', 0.5],
    ['guardia', 0.55],
  ],
  empuje: [
    ['flob', 0.16],
    ['flob', 0.4, 0, 0, 'aro'],
    ['emp0', 0.24],
    ['emp0', 0.08],
    ['emp1', 0.12, 1],
    ['emp1', 0.6, 0, 'empuje'],
    ['guardia', 0.55],
  ],
  espectral: [
    ['dia0', 0.32],
    ['dia0', 0.2],
    ['dia1', 0.15, 1, 'espectral'],
    ['dia1', 0.26],
    ['pun', 0.26],
    ['pun', 0.5],
    ['guardia', 0.55],
  ],
  sello: [
    ['flob', 0.16],
    ['flob', 0.62, 0, 0, 'triang'],
    ['sel1', 0.24, 1, 'sello'],
    ['sel1', 0.34],
    ['sel2', 0.3],
    ['sel2', 0.55],
    ['guardia', 0.55],
  ],
  electro: [
    ['flo', 0.16],
    ['flo', 0.4, 0, 0, 'rayo'],
    ['ele0', 0.22],
    ['ele1', 0.12, 1],
    ['ele1', 0.06],
    ['ele2', 0.1, 0, 'electro'],
    ['ele1', 0.1],
    ['ele2', 0.1],
    ['ele1', 0.1],
    ['ele2', 0.1],
    ['guardia', 0.55],
  ],
  prision: [
    ['flo', 0.16],
    ['flo', 0.56, 0, 0, 'cristal'],
    ['abr', 0.3, 0, 'prision'],
    ['abr', 0.28],
    ['cie', 0.22, 1],
    ['cie', 0.14],
    ['abr', 0.1, 1],
    ['abr', 0.4],
    ['guardia', 0.55],
  ],
  grilletes: [
    ['flo', 0.16],
    ['flo', 0.5, 0, 0, 'ocho'],
    ['lat0', 0.2],
    ['atq1', 0.13, 1, 'grilletes'],
    ['atq1', 0.22],
    ['gri2', 0.26],
    ['gri2', 0.34],
    ['guardia', 0.55],
  ],
  lazo: [
    ['taj0', 0.2],
    ['taj0', 0.72, 0, 0, 'molinete'],
    ['lat1', 0.13, 1, 'lazo'],
    ['lat1', 0.42],
    ['tir', 0.16, 1],
    ['tir', 0.5],
    ['guardia', 0.55],
  ],
  danza: [
    ['flo', 0.16],
    ['flo', 0.56, 0, 0, 'flor'],
    ['dan0', 0.24, 0, 'danza'],
    ['dan1', 0.24],
    ['dan2', 0.24],
    ['dan0', 0.08],
    ['cie', 0.14, 1],
    ['cie', 0.4],
    ['guardia', 0.55],
  ],
  energia: [
    ['flo', 0.16],
    ['flo', 0.5, 0, 0, 'corona'],
    ['ora', 0.34, 0, 'energia'],
    ['ora', 0.4],
    ['esg1', 0.13, 1],
    ['esg1', 0.65],
    ['guardia', 0.6],
  ],
  juicio: [
    ['flob', 0.16],
    ['flob', 0.6, 0, 0, 'rayo'],
    ['jui0', 0.34, 0, 'juicio'],
    ['jui0', 0.16],
    ['jui1', 0.1, 1],
    ['jui0', 0.16],
    ['jui1', 0.1, 1],
    ['jui0', 0.16],
    ['jui1', 0.1, 1],
    ['jui1', 0.5],
    ['guardia', 0.6],
  ],
  ruptura: [
    ['flo', 0.16],
    ['flo', 0.55, 0, 0, 'raya'],
    ['hor0', 0.26],
    ['hor0', 0.06],
    ['hor1', 0.13, 1],
    ['hor1', 0.7, 0, 'ruptura'],
    ['guardia', 0.6],
  ],
  trampa: [
    ['flo', 0.16],
    ['flo', 0.7, 0, 0, 'nudo'],
    ['abr', 0.26, 0, 'trampa'],
    ['abr', 0.3],
    ['cie', 0.24],
    ['cie', 0.42],
    ['abr', 0.1, 1],
    ['abr', 0.4],
    ['guardia', 0.6],
  ],
  perforante: [
    ['flob', 0.16],
    ['flob', 0.66, 0, 0, 'diana'],
    ['apn0', 0.3, 0, 'perforante'],
    ['apn0', 0.32],
    ['apn1', 0.1, 1],
    ['apn1', 0.35],
    ['apn0', 0.3],
    ['guardia', 0.55],
  ],
  cortes: [
    ['flo', 0.14],
    ['flo', 0.5, 0, 0, 'zeta'],
    ['taj0', 0.16],
    ['taj1', 0.1, 1, 'cortes'],
    ['rev0', 0.1],
    ['rev1', 0.1, 1],
    ['dia0', 0.12],
    ['dia1', 0.1, 1],
    ['dia1', 0.5],
    ['guardia', 0.55],
  ],
  espiral: [
    ['flob', 0.18],
    ['flob', 0.8, 0, 0, 'caracol'],
    ['flo', 0.16, 0, 'espiral'],
    ['flo', 1.0, 0, 0, 'remolino', 1],
    ['cf3', 0.12, 1],
    ['cf3', 0.35],
    ['guardia', 0.6],
  ],
  simbolos: [
    ['flob', 0.18],
    ['flob', 0.8, 0, 0, 'astro'],
    ['sel2', 0.3, 0, 'simbolos'],
    ['lev1', 0.5],
    ['lev1', 0.3],
    ['cie', 0.2, 1],
    ['abr', 0.1, 1],
    ['abr', 0.4],
    ['guardia', 0.6],
  ],
  ejecucion: [
    ['flob', 0.18],
    ['flob', 0.7, 0, 0, 'corona'],
    ['eje0', 0.12, 1, 'ejecucion'],
    ['eje1', 0.1],
    ['eje0', 0.1],
    ['eje1', 0.1],
    ['eje0', 0.1],
    ['eje1', 0.1],
    ['eje0', 0.1],
    ['eje1', 0.1],
    ['eje0', 0.1],
    ['fue1', 0.1, 1],
    ['fue1', 0.55],
    ['guardia', 0.6],
  ],
  carmesi: [
    ['flo', 0.14],
    ['flo', 0.62, 0, 0, 'garra'],
    ['taj0', 0.12],
    ['taj1', 0.1, 1],
    ['rev0', 0.12],
    ['rev1', 0.1, 1],
    ['inv', 0.3, 0, 'carmesi'],
    ['inv', 0.38],
    ['dia1', 0.1, 1],
    ['hor1', 0.3],
    ['hor1', 0.5],
    ['guardia', 0.6],
  ],
  carcel: [
    ['flob', 0.18],
    ['flob', 0.7, 0, 0, 'aro'],
    ['lev0', 0.22, 0, 'carcel'],
    ['lev1', 0.5],
    ['lev1', 0.64],
    ['sue', 0.12, 1],
    ['sue', 0.55],
    ['guardia', 0.6],
  ],
  fuegosol: [
    ['flob', 0.18],
    ['flob', 0.62, 0, 0, 'llama'],
    ['sol1', 0.34, 0, 'fuegosol'],
    ['sol1', 0.42],
    ['esg1', 0.13, 1],
    ['esg1', 0.8],
    ['guardia', 0.6],
  ],
  impacto: [
    ['flob', 0.18],
    ['flob', 0.7, 0, 0, 'remolino'],
    ['car0', 0.3, 0, 'impacto'],
    ['car1', 0.58],
    ['fue1', 0.12, 1],
    ['fue2', 0.12],
    ['fue1', 0.12],
    ['fue2', 0.12],
    ['fue1', 0.4],
    ['guardia', 0.7],
  ],
  aniquila: [
    ['flo', 0.2],
    ['flo', 0.95, 0, 0, 'runa'],
    ['sol2', 0.3, 0, 'aniquila'],
    ['sol2', 0.3],
    ['fue1', 0.13, 1],
    ['fue2', 0.2],
    ['fue1', 0.2],
    ['fue2', 0.2],
    ['fue1', 0.2],
    ['fue2', 0.2],
    ['fue1', 0.7],
    ['guardia', 0.8],
  ],
  serpentia: [
    ['flo', 0.2],
    ['flo', 0.8, 0, 0, 'ese'],
    ['ser0', 0.24],
    ['ser0', 0.05],
    ['ser1', 0.12, 1, 'serpentia'],
    ['ser1', 0.8],
    ['pun', 0.3],
    ['cie', 0.36],
    ['abr', 0.1, 1],
    ['abr', 0.6],
    ['guardia', 0.7],
  ],
  condena: [
    ['flob', 0.2],
    ['flob', 0.9, 0, 0, 'hexa'],
    ['sel1', 0.24, 1, 'condena'],
    ['sel1', 0.24],
    ['lev1', 0.4],
    ['lev1', 0.35],
    ['esg0', 0.22],
    ['esg1', 0.1, 1],
    ['esg1', 0.8],
    ['guardia', 0.7],
  ],
  furia: [
    ['flo', 0.2],
    ['flo', 0.85, 0, 0, 'subida'],
    ['sol2', 0.34, 0, 'furia'],
    ['sol2', 0.66],
    ['fue1', 0.1, 1],
    ['apn1', 0.12],
    ['fue1', 0.1, 1],
    ['apn1', 0.16],
    ['fue1', 0.1, 1],
    ['fue1', 0.8],
    ['guardia', 0.8],
  ],
  empujado: [
    ['empu1', 0.1, 1],
    ['empu1', 0.5],
    ['guardia', 0.7],
  ],
  arrastrado: [
    ['empu1', 0.1, 1],
    ['empu1', 0.95],
    ['dolor', 0.2],
    ['guardia', 0.7],
  ],
  atado: [
    ['atad1', 0.14, 1],
    ['atad2', 0.2],
    ['atad1', 0.2],
    ['dolor', 0.14, 1],
    ['dolor', 0.2],
    ['guardia', 0.6],
  ],
  calambre: [
    ['tor1', 0.1, 1],
    ['tor2', 0.13],
    ['tor1', 0.13],
    ['tor2', 0.13],
    ['tor1', 0.13],
    ['maldito', 0.25],
    ['guardia', 0.6],
  ],
  sujeto: [
    ['suj1', 0.16, 1],
    ['suj2', 0.2],
    ['suj1', 0.2],
    ['dolor', 0.1, 1],
    ['dolor', 0.3],
    ['guardia', 0.6],
  ],
  preso: [
    ['suj1', 0.16, 1],
    ['suj2', 0.24],
    ['suj1', 0.24],
    ['suj2', 0.24],
    ['suj1', 0.3],
    ['guardia', 0.6],
  ],
  apretado: [
    ['apr1', 0.12, 1],
    ['apr2', 0.25],
    ['apr1', 0.2],
    ['guardia', 0.6],
  ],
  flotar: [
    ['flota1', 0.45],
    ['flota2', 0.4],
    ['flota1', 0.3],
    ['suelo1', 0.12, 1],
    ['suelo1', 0.6],
    ['guardia', 0.8],
  ],
});
/* color de cada uno, cuánto dura y cuándo pega (i) */
const NUEVOS = {
  arcano: { n: 'Vexaris', c: ['#5a1fd0', '#e6c0ff', '#8f4bff', '#c79bff', '#fbf2ff'], l: ['#a45cff', '#f6e8ff'], d: 1.6, i: 0.15 },
  atadura: { n: 'Vinculum', c: ['#d8260c', '#ffe98a', '#ff6a12', '#ffb52e', '#fff6d0'], l: ['#ff9a1e', '#fff3b0'], d: 2.0, i: 0.8 },
  empuje: { n: 'Repulsio', c: ['#5f8fe0', '#ffffff', '#a9ceff', '#dcefff', '#ffffff'], l: ['#9fd0ff', '#ffffff'], d: 1.6, i: 0.27 },
  espectral: { n: 'Sectaris', c: ['#3a0f86', '#d9a6ff', '#6a24d0', '#a066ff', '#f3e6ff'], l: ['#9a3cff', '#ecd2ff'], d: 2.1, i: 0.9 },
  sello: { n: 'Ignis Sigillum', c: ['#d8480a', '#ffe0a0', '#ff7a1a', '#ffae4a', '#fff4d8'], l: ['#ff7a14', '#ffe6a8'], d: 2.2, i: 0.98 },
  electro: { n: 'Fulminis', c: ['#e0a400', '#ffffd8', '#ffd21e', '#ffec7a', '#fffff0'], l: ['#ffdc1e', '#ffffe4'], d: 1.7, i: 0.16 },
  prision: { n: 'Crystallum', c: ['#1c6fd0', '#e8fbff', '#5ab8ff', '#b0ecff', '#ffffff'], l: ['#66ccff', '#ffffff'], d: 2.2, i: 0.98 },
  grilletes: { n: 'Catena Obscura', c: ['#5a0f4c', '#ffb0e0', '#a02484', '#e85cbc', '#ffe8f7'], l: ['#ff4fc0', '#ffd8f2'], d: 2.0, i: 0.95 },
  lazo: { n: 'Serpentis Vincula', c: ['#0a9a98', '#d8fff6', '#22d0c4', '#86f7e6', '#f4fffc'], l: ['#2ef0dc', '#e4fffa'], d: 1.8, i: 0.9 },
  danza: { n: 'Spinae', c: ['#0a8a42', '#d4ffc0', '#1fc466', '#7df0a0', '#f2ffec'], l: ['#34f07c', '#e2ffd8'], d: 2.1, i: 0.98 },
  energia: { n: 'Fulmen Arcanum', c: ['#1a4dff', '#d4eaff', '#3f86ff', '#8fd0ff', '#f4fbff'], l: ['#4a9cff', '#eef8ff'], d: 2.1, i: 0.92 },
  juicio: { n: 'Tempestas Fulminis', c: ['#4a3df0', '#fff6b0', '#8f8bff', '#d8e0ff', '#ffffff'], l: ['#ffe45a', '#fffef0'], d: 2.6, i: 1.38 },
  ruptura: { n: 'Fractura Arcana', c: ['#4a18c8', '#a0f8ff', '#7a3cff', '#5ad0ff', '#f0fbff'], l: ['#4ae8ff', '#f2ffff'], d: 1.9, i: 0.32 },
  trampa: { n: 'Vincula Mortis', c: ['#8a2f08', '#ffdca8', '#d8641c', '#ffab5a', '#fff2e0'], l: ['#ff8a2a', '#fff0d0'], d: 2.5, i: 1.28 },
  perforante: { n: 'Lux Perforans', c: ['#d89410', '#fffbe0', '#ffc83a', '#ffe99a', '#ffffff'], l: ['#ffd65a', '#ffffff'], d: 2.1, i: 0.74 },
  cortes: { n: 'Sectum Furor', c: ['#6a7fa8', '#ffffff', '#b4c8e8', '#e4eeff', '#ffffff'], l: ['#a8d4ff', '#ffffff'], d: 2.2, i: 1.06 },
  espiral: { n: 'Turbinis', c: ['#8a1fc8', '#ffc0ec', '#e23cc0', '#ff86dc', '#ffeefb'], l: ['#ff4fd0', '#ffe2f8'], d: 2.3, i: 1.3 },
  simbolos: { n: 'Sigillum Arcanum', c: ['#5a1a9a', '#ffe28a', '#9a3ce0', '#e0a0ff', '#fff6dc'], l: ['#ffc93a', '#fffbe6'], d: 2.7, i: 1.42 },
  ejecucion: { n: 'Astralis Ruina', c: ['#7a4bff', '#ffffff', '#b79aff', '#e4d8ff', '#ffffff'], l: ['#c4a4ff', '#ffffff'], d: 2.5, i: 1.2 },
  carmesi: { n: 'Tempestas Rubra', c: ['#7a0410', '#ff9a8a', '#d01020', '#ff4a4a', '#ffe0dc'], l: ['#ff1a2a', '#ffd0c8'], d: 2.6, i: 1.32 },
  carcel: { n: 'Stasis Aeterna', c: ['#1c4fd0', '#ffe9a0', '#4a8cff', '#a8d4ff', '#fffbe8'], l: ['#ffc93a', '#fff8dc'], d: 3.0, i: 1.64 },
  fuegosol: { n: 'Sol Ignis', c: ['#d82a08', '#fff0a0', '#ff6a12', '#ffb02e', '#fffbe0'], l: ['#ff8a14', '#fff2b8'], d: 3.0, i: 1.04 },
  impacto: { n: 'Impetus Maximus', c: ['#d01616', '#fff0d0', '#ff5426', '#ffb48c', '#ffffff'], l: ['#ffb070', '#ffffff'], d: 2.7, i: 1.08 },
  aniquila: { n: 'Annihilatio', c: ['#067a2c', '#e0ffb0', '#14c04a', '#7dffa0', '#f4fff0'], l: ['#2cff62', '#eaffe2'], d: 3.9, i: 2.02 },
  serpentia: { n: 'Serpentia', c: ['#2f0a80', '#ffb4f0', '#6a22dc', '#b878ff', '#fbe8ff'], l: ['#ff3f9a', '#ffe0f2'], d: 3.6, i: 1.84 },
  condena: { n: 'Damnatio Aeterna', c: ['#045048', '#d0fff2', '#0a9a88', '#46e8cc', '#f0fffb'], l: ['#1ef0c8', '#e6fffa'], d: 3.6, i: 1.72 },
  furia: { n: 'Furia Arcana', c: ['#ff9414', '#fffce4', '#ffc648', '#9fdcff', '#ffffff'], l: ['#bfe8ff', '#ffffff'], d: 3.8, i: 1.98 },
};
for (const k in NUEVOS) {
  const { i, ...h } = NUEVOS[k];
  HECHIZOS[k] = { r: 1, m: 5, ...h };
  DUR[k] = h.d;
  IMPACTO[k] = i;
  let s = 0;
  for (const c of GESTO[k]) {
    if (c[3]) break;
    s += c[2] ? Math.max(c[1], 0.24) : c[1];
  }
  SALE[k] = s;
  LLEGA[k] = (s + i) * 1000;
}
/* el pinocho se queda, en violeta oscuro */
Object.assign(HECHIZOS.marioneta, { n: 'Marionettum', c: ['#2c0a6a', '#e4b8ff', '#5a1cb8', '#9a5cf0', '#f4e6ff'], l: ['#a04cff', '#f0dcff'], m: 5 });
const at = (t, a, d) => c01((t - a) / d);
HECHIZOS.muestra = { h: 1, d: 2.0 };
DUR.muestra = 2.0;
IMPACTO.muestra = 0.5;
GESTO.muestra = [
  ['ora', 0.34, 0, 'muestra'],
  ['guardia', 0.7],
];
SALE.muestra = 0;
/* para que no acaben todos igual: r sin aros, e sin estrella, p sin púas */
for (const [k, z] of Object.entries({
  empuje: 'e',
  espectral: 'e',
  sello: 'er',
  electro: 'r',
  prision: 'pe',
  grilletes: 'rp',
  danza: 'e',
  juicio: 'r',
  ruptura: 'r',
  trampa: 'p',
  cortes: 'rp',
  espiral: 'e',
  simbolos: 'p',
  ejecucion: 'r',
  carmesi: 're',
  carcel: 'e',
  fuegosol: 'e',
}))
  HECHIZOS[k].z = z;
/* letras inventadas: trazos en un cuadro de −1 a 1 */
const GLIFO = (() => {
  const s = (...p) => p.slice(1).map((q, i) => [p[i], q]),
    ar = (x, y, r, a, b, n = 7) =>
      s(
        ...Array.from({ length: n + 1 }, (_, i) => {
          const t = (a + ((b - a) * i) / n) * Math.PI;
          return [x + Math.cos(t) * r, y + Math.sin(t) * r];
        }),
      );
  return [
    [...ar(0, -0.35, 0.55, 0, 2, 9), ...s([0, 0.2], [0, 1]), ...s([-0.45, 0.62], [0.45, 0.62]), ...ar(0, -1.05, 0.42, 0.15, 0.85, 4)],
    [...s([0, -1], [0.92, 0.7], [-0.92, 0.7], [0, -1]), ...ar(0, 0.18, 0.28, 0, 2, 7)],
    [...ar(-0.15, 0, 0.9, 0.35, 1.65), ...ar(0.25, 0, 0.62, 0.55, 1.45, 6), ...s([0.55, -0.12], [0.55, 0.12])],
    [...s([0, -1], [0, 1]), ...ar(0, -0.55, 0.5, 0, 1, 5), ...ar(0, 0.55, 0.5, 1, 2, 5), ...s([-0.7, 0], [0.7, 0])],
    [...s([-0.9, 0], [-0.3, -0.62], [0.3, -0.62], [0.9, 0], [0.3, 0.62], [-0.3, 0.62], [-0.9, 0]), ...ar(0, 0, 0.24, 0, 2, 7)],
    [...s([-0.75, -0.85], [0.75, -0.85], [-0.75, 0.85], [0.75, 0.85], [-0.75, -0.85])],
    [...ar(0, 0.25, 0.7, 1.05, 1.95), ...s([0, 0.95], [0, -0.95]), ...s([-0.35, -0.6], [0, -0.95], [0.35, -0.6]), ...s([-0.4, 0.95], [0.4, 0.95])],
    [...ar(0, 0, 0.95, 0, 2, 12), ...s([-0.67, -0.67], [0.67, 0.67]), ...ar(0.28, -0.28, 0.2, 0, 2, 6), ...ar(-0.28, 0.28, 0.2, 0, 2, 6)],
  ];
})();
Object.assign(Magia.prototype, {
  /* ── piezas sueltas ── */
  /* reacción del rival: si lo para o lo esquiva, no le pasa nada */
  toca(f, g, n) {
    this.golpe = Math.max(this.golpe || 0, f.falla ? n * 0.4 : n);
    if (f.falla) return;
    f.riv.sufre(g);
    f.riv.fl = Math.max(f.riv.fl || 0, n > 10 ? 1.2 : 0.9);
  },
  /* sitio y tamaño del rival; e = 1 con el mago normal, menos si el blanco es un aliado */
  cu(f) {
    const r = f.riv,
      p = this.pa(r, [r.p.c[0] + 555, 1246]),
      o = this.O(r),
      e = o.s / 0.392;
    return { x: p.x, y: o.y + 4, e, dx: o.x - 95 * o.s, dy: o.y - 640 * o.s, dr: 585 * o.s, pa: f.falla === 'para' };
  },
  real(f, k) {
    const p = this.pa(f.riv, f.riv.hu[k]);
    return [p.x, p.y];
  },
  /* si hay escudo, lo que iba al cuerpo se queda en el borde */
  lim(f, c, p, a) {
    if (!c.pa) return p;
    const g = Math.atan2(a[1] - c.dy, a[0] - c.dx);
    return [c.dx + Math.cos(g) * c.dr, c.dy + Math.sin(g) * c.dr];
  },
  /* chorro de energía: cuerpo, alma y filamentos */
  chorro(A, B, { g = 1, c = 0, w = 20, t = 0, di = 0, se = 1, am = 7, fil = 2, fa = 2.6, osc = 0 } = {}) {
    if (g <= c + 0.02 || di >= 1) return;
    const dx = B[0] - A[0],
      dy = B[1] - A[1],
      h = Math.hypot(dx, dy) || 1,
      nx = -dy / h,
      ny = dx / h,
      L = (m, q, fi = 0) => {
        const P = [];
        for (let i = 0; i <= 44; i++) {
          const u = mez(c, g, i / 44),
            z = Math.sin(u * q - t * 26 + fi) * m * Math.sin(Math.PI * c01(u * 0.96 + 0.02));
          P.push([A[0] + dx * u + nx * z, A[1] + dy * u + ny * z]);
        }
        return P;
      },
      en = (u) => Math.min(1, u * 8 + 0.22) * Math.min(1, (1 - u) * 12 + 0.45);
    this.cinta(L(am, 9), (u) => w * en(u) * (0.84 + 0.16 * Math.sin(u * 24 - t * 40)), { l: osc ? 0.04 : 0.42, se, di, uo: -t * 1500 });
    this.cinta(L(am * 0.6, 13), (u) => w * 0.56 * en(u) * (0.9 + 0.1 * Math.sin(u * 31 - t * 52)), {
      l: 0.95,
      se: se + 2,
      nu: osc ? 1 : 0,
      he: 0.35,
      di,
      uo: -t * 1900,
    });
    this.cinta(L(am * 0.4, 20), (u) => w * 0.26 * en(u) + 0.6, { l: 1.4, se: se + 4, nu: 1, he: 1, di });
    for (let k = 0; k < fil; k++)
      this.cinta(L(w * fa * (k % 2 ? -1 : 1) * (1 - 0.18 * k), 10 + k * 3, k), (u) => (2.5 + w * 0.1) * en(u), {
        l: 0.85,
        se: se + 6 + k,
        nu: k % 2,
        he: (k % 2) * 0.5,
        di,
        uo: -t * 900,
      });
  },
  /* rayo eléctrico con alma blanca y ramas */
  zig(A, B, z, { w = 12, am = 34, di = 0, n = 15, ra = 2, l = 0.5 } = {}) {
    if (di >= 1) return [];
    const P = this.rayo(A, B, z, am, w, { l, di }, n);
    this.rayo(A, B, z, am, w * 0.36 + 1, { l: 1.4, nu: 1, he: 1, di }, n);
    for (let k = 0; k < ra; k++) {
      const j = 2 + Math.floor(az(z + k * 7) * (n - 4)),
        p = P[j],
        q = P[j + 1],
        a = Math.atan2(q[1] - p[1], q[0] - p[0]) + (k % 2 ? 1 : -1) * (0.5 + az(z + k) * 0.5),
        L = 45 + 110 * az(z * 2 + k);
      this.rayo(p, [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L], z + k * 3, L * 0.16, w * 0.42, { l: 0.9, nu: k % 2, he: (k % 2) * 0.7, di }, 6);
    }
    return P;
  },
  /* cadena de eslabones a lo largo de un camino, con sombra debajo para que se lea sobre el mago */
  cadena(P, { tam = 11, di = 0, g = 1, l = 0.85, se = 1, nu = 0, he = 0 } = {}) {
    let T = 0;
    for (let i = 1; i < P.length; i++) T += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    const F = T * g,
      paso = tam * 1.42;
    if (F < paso) return;
    {
      let a = 0;
      const Q = [P[0]];
      for (let i = 1; i < P.length && a < F; i++) {
        a += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        if (a <= F) Q.push(P[i]);
      }
      this.cinta(Q, () => tam * 0.95, { l: 0.02, se, di });
    }
    let a = 0,
      sg = paso * 0.5,
      k = 0;
    for (let i = 1; i < P.length; i++) {
      const p = P[i - 1],
        q = P[i],
        h = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1,
        an = Math.atan2(q[1] - p[1], q[0] - p[0]);
      while (sg <= a + h && sg < F) {
        const u = (sg - a) / h,
          x = mez(p[0], q[0], u),
          y = mez(p[1], q[1], u);
        k % 2
          ? this.cinta(
              [
                [x - Math.cos(an) * tam, y - Math.sin(an) * tam],
                [x, y],
                [x + Math.cos(an) * tam, y + Math.sin(an) * tam],
              ],
              () => tam * 0.26,
              { l: 1.1, se: k, di, nu, he },
            )
          : this.aro(x, y, tam * 0.98, tam * 0.56, 0, 6.283, () => tam * 0.21, { l, se: k, di, nu, he }, 11, an);
        sg += paso;
        k++;
      }
      a += h;
    }
  },
  /* camino con comba y vibración entre dos puntos */
  comba(A, B, am, t, n = 22, fa = 0) {
    const dx = B[0] - A[0],
      dy = B[1] - A[1],
      h = Math.hypot(dx, dy) || 1;
    return Array.from({ length: n + 1 }, (_, i) => {
      const u = i / n,
        z = Math.sin(u * 9 - t * 16 + fa) * am * Math.sin(Math.PI * u);
      return [A[0] + dx * u - (dy / h) * z, A[1] + dy * u + (dx / h) * z + am * 0.5 * Math.sin(Math.PI * u)];
    });
  },
  glifo(x, y, r, k, g, o = {}, ap = 1, w = 3.4) {
    const C = Math.cos(g),
      S = Math.sin(g),
      m = (p) => [x + (p[0] * C - p[1] * S) * r, y + (p[0] * S + p[1] * C) * r * ap];
    for (const [a, b] of GLIFO[k % 8]) {
      const p = m(a),
        q = m(b);
      this.cinta(
        [-0.04, 0.5, 1.04].map((u) => [mez(p[0], q[0], u), mez(p[1], q[1], u)]),
        () => w * 0.82,
        { l: 1.2, se: k, ...o },
      );
    }
  },
  /* círculo mágico; ap lo tumba en el suelo, v lo va dibujando */
  circ(x, y, R, ap, gi, v, o = {}, pun = 5, sal_ = 2) {
    if (v <= 0) return;
    const w = R / 46;
    this.aro(x, y, R, R * ap, gi, gi + 6.283 * v, () => w * 1.05, { l: 0.95, se: 2, nu: 1, he: 0.5, ...o }, 76);
    this.aro(x, y, R * 0.8, R * 0.8 * ap, -gi, -gi - 6.283 * v, () => w * 0.6, { l: 1, se: 3, ...o }, 64);
    this.aro(x, y, R * 1.08, R * 1.08 * ap, gi * 2, gi * 2 + 4.4 * v, () => w * 0.45, { l: 0.8, se: 4, ...o }, 56);
    const V = (i) => {
      const a = gi - 1.5708 + ((i * sal_) / pun) * 6.283;
      return [x + Math.cos(a) * R * 0.8, y + Math.sin(a) * R * 0.8 * ap];
    };
    for (let i = 0; i < pun * v; i++) {
      const p = V(i),
        q = V(i + 1);
      this.cinta(
        [0, 0.5, 1].map((u) => [mez(p[0], q[0], u), mez(p[1], q[1], u)]),
        () => w * 0.62,
        { l: 1.1, se: i, nu: i % 2, he: (i % 2) * 0.4, ...o },
      );
    }
    for (let k = 0; k < 10 * v; k++) {
      const a = -gi * 0.6 + (k / 10) * 6.283;
      this.glifo(x + Math.cos(a) * R * 0.9, y + Math.sin(a) * R * 0.9 * ap, R * 0.062, k, a + 1.57, { nu: 1, he: 0.6, ...o }, ap, w * 0.42);
    }
  },
  /* estela corta: solo el último movimiento de la varita */
  latigo(f, w, fin, d = 0.17) {
    const t = f.t,
      R = (f.la ??= []);
    if (t < fin) R.push([...this.tip(f), t]);
    while (R.length && t - R[0][2] > d) R.shift();
    if (R.length < 3) return;
    this.cinta(R, (u) => w * u ** 1.3 * Math.min(1, (1 - u) * 6 + 0.3) + 0.2, { l: 0.6, se: 2, di: at(t, fin, d) });
    this.cinta(R, (u) => w * 0.3 * u + 0.2, { l: 1.4, se: 3, nu: 1, he: 1, di: at(t, fin, d) });
  },
  /* cristal tallado, centrado en x,y: media cara oscura, media clara y arista de luz */
  cristal(x, y, a, L, w, o = {}) {
    if (L < 3) return;
    const c = Math.cos(a),
      s = Math.sin(a),
      p = (u, v = 0) => [x + c * L * u - s * v, y + s * L * u + c * v],
      W = [0, 1, 0.8, 0],
      U = [-0.5, -0.2, 0.24, 0.5];
    for (const z of [-1, 1])
      this.cinta(
        U.map((u, i) => p(u, z * w * W[i] * 0.5)),
        (u) => w * W[Math.round(u * 3)] * 0.5 + 0.4,
        { l: z < 0 ? 0.1 : 0.46, li: 1, ...o, nu: 0 },
      );
    this.cinta(
      U.map((u, i) => p(u, -w * W[i] * 0.05)),
      (u) => (u > 0.1 && u < 0.9 ? 1.8 : 0.4),
      { l: 1.4, nu: 1, he: 0.8, li: 1, di: o.di || 0 },
    );
    this.cinta(
      U.map((u, i) => p(u, w * W[i])),
      () => 1.3,
      { l: 1.2, nu: 1, he: 0.5, li: 1, di: o.di || 0 },
    );
  },
  /* tajo: arco afilado con filo blanco */
  corte(x, y, a, L, w, cu, o = {}) {
    if (L < 4) return;
    const c = Math.cos(a),
      s = Math.sin(a),
      P = (k) =>
        Array.from({ length: 25 }, (_, i) => {
          const u = i / 12 - 1,
            n = cu * (1 - u * u) * k;
          return [x + c * L * u - s * n, y + s * L * u + c * n];
        }),
      f = (u) => 1 - Math.abs(u * 2 - 1) ** 1.6;
    this.cinta(P(1), (u) => w * f(u) + 0.2, { l: 0.5, se: 3, ...o });
    this.cinta(P(1), (u) => w * 0.36 * f(u) + 0.3, { l: 1.4, se: 4, nu: 1, he: 1, ...o });
  },
  onda(x, y, R, T, d, ap = 1, w = 10, o = {}) {
    if (T <= 0 || T >= d) return;
    const r = R * sal(T / d),
      q = T / d;
    this.aro(
      x,
      y,
      r,
      r * ap,
      T * 2,
      T * 2 + 6.283,
      () => w * (1 - q) + 0.3,
      { l: 0.95, se: 7, di: c01((q - 0.45) / 0.5), ...o },
      Math.max(40, Math.min(100, Math.round(R / 6))),
    );
  },
  /* golpe pequeño y barato */
  pop(x, y, i, k = 1, se = 1) {
    if (i <= 0 || i > 0.8) return;
    const h = sal(i / 0.16),
      d = at(i, 0.22, 0.4);
    for (let q = 0; q < 8; q++) {
      const a = (q / 8) * 6.283 + az(q + se) * 0.5;
      this.pua(x + Math.cos(a) * 6, y + Math.sin(a) * 6, a, (45 + 70 * az(q + se * 3)) * h * k, 8 * k, az(q) - 0.5, {
        l: 0.7,
        se: q + se,
        di: d,
        nu: q % 2,
        he: (q % 2) * 0.5,
      });
    }
    this.estrella(x, y, 96 * k * sal(i / 0.08) * (1 - at(i, 0.12, 0.4)), se, { l: 1.4, se, nu: 1, he: 1 });
    this.onda(x, y, 110 * k, i, 0.5, 1, 7 * k);
    this.gotas(x, y, 8, i, 460 * k, { a: 0, ab: 6.28, g: 240, se });
  },
  /* vueltas alrededor de un cuerpo: lo de detrás, más oscuro. rx puede cambiar con la altura */
  espira(cx, y0, y1, rx, ry, vu, fa, v, w, { di = 0, se = 1, l = 0.62, nu = 0, he = 0, filo = 1, cola = 0, uo = 0 } = {}) {
    if (v <= cola || di >= 1) return;
    const n = Math.max(12, Math.round(vu * 24));
    let W = [],
      an = null;
    const R = typeof rx === 'function' ? rx : () => rx,
      X = typeof cx === 'function' ? cx : () => cx,
      echa = () => {
        if (W.length > 2) {
          const a = W[0][2],
            b = W[W.length - 1][2],
            f = (u) => {
              const q = mez(a, b, u);
              return w * Math.min(1, (v - q) * 9 + 0.12) * Math.min(1, (q - cola) * 9 + 0.25) * (0.4 + 0.6 * Math.sin(Math.PI * c01(u)) ** 0.45);
            };
          this.cinta(W, (u) => f(u) * (an ? 1 : 0.72), {
            l: an ? l : l * 0.28,
            se: se + (an ? 1 : 0),
            nu,
            he,
            di: Math.max(di, an ? 0 : 0.1),
            uo: a * 1500 + uo,
          });
          if (filo && an) this.cinta(W, (u) => f(u) * 0.27 + 0.2, { l: 1.4, se: se + 3, nu: 1, he: 0.85, di });
        }
        W = W.slice(-1);
      };
    for (let i = Math.floor(n * cola); i <= n * v; i++) {
      const u = i / n,
        q = fa + u * vu * 6.283,
        s = Math.sin(q),
        z = s >= 0 ? 1 : 0;
      W.push([X(u) + Math.cos(q) * R(u), mez(y0, y1, u) + s * ry, u]);
      if (an !== null && z !== an) echa();
      an = z;
    }
    echa();
  },
  /* explosión de definitivo: llena buena parte de la pantalla */
  cataclismo(X, Y, Y0, i, k, se) {
    if (i <= 0) return;
    const d = at(i, 0.75, 1.0),
      h = sal(i / 0.2);
    for (let q = 0; q < 30; q++) {
      const a = (q / 30) * 6.283 + az(q + se) * 0.2,
        L = (260 + 430 * az(q + se + 3)) * k * h * (1 + 0.12 * i);
      this.pua(X + Math.cos(a) * 20, Y + Math.sin(a) * 20, a, L, L * 0.026 + 5, (az(q + 2) - 0.5) * 0.7, {
        lf: (u) => 1.15 - 1.1 * u,
        se: q + se,
        di: d,
        nu: q % 3 ? 0 : 1,
        he: q % 3 ? 0 : 0.6,
      });
    }
    this.estallido(X, Y, i, 1.7 * k, se);
    for (let q = 0; q < 4; q++)
      this.onda(X, Y, (420 + 260 * q) * k, i - q * 0.09, 1.15, 1, (13 - 2 * q) * k, { se: q + se, nu: q % 2, he: (q % 2) * 0.6 });
    for (let q = 0; q < 3; q++) this.onda(X, Y0, (380 + 220 * q) * k, i - q * 0.12, 1.2, 0.17, 13, { se: q + 50 });
    this.estrella(X, Y, 400 * k * sal(i / 0.09) * (1 - at(i, 0.25, 0.9)), 0, { l: 1.4, se: 9, nu: 1, he: 1 });
    this.estrella(X, Y, 250 * k * sal(i / 0.12) * (1 - at(i, 0.2, 0.8)), 0.785, { l: 1.4, se: 10, nu: 1, he: 1 });
    this.gotas(X, Y, 46, i, 1250 * k, { a: 0, ab: 6.28, g: 220, se });
  },
  /* fuego que prende al rival desde el suelo */
  fuego(x, Y, e, b, t, di) {
    if (b <= 0 || di >= 1) return;
    for (let k = 0; k < 17; k++) {
      const u = (k / 16) * 2 - 1,
        h = (150 + 190 * (1 - u * u)) * (0.55 + 0.6 * az(k + 3)) * (0.82 + 0.18 * Math.sin(t * 11 + k * 2.3)) * b * e;
      this.llama(x + (u * 112 + az(k) * 16) * e, Y + 6 - (k % 3) * 46 * b * e, -1.5708 + u * 0.32, h, h * 0.135, k + 70, t + k, di);
    }
    for (let k = 0; k < 22; k++) {
      const T = (t * 0.9 + az(k)) % 1;
      this.cinta(
        [0, 1, 2].map((i) => [x + ((az(k + 4) - 0.5) * 230 + Math.sin(T * 7 + k) * 18) * e, Y - 20 - T * 470 * e - i * 5]),
        (u) => (u === 0.5 ? 2.6 * (1 - T) * b + 0.2 : 0.2),
        { l: 1, se: k, nu: 1, he: 0.8, di },
      );
    }
  },

  /* ═══ COMUNES ═══ */
  pinta_arcano(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      g = sal(t / 0.15),
      c = sal((t - 0.42) / 0.3),
      di = at(t, 0.55, 0.3);
    this.una(f, 'g', t > 0.14, () => this.toca(f, 'golpeado', 8));
    this.chorro(A, C, { g, c, w: 19, t, di, fil: 2, fa: 1.7 });
    for (let k = 0; k < 5; k++) {
      const u = (t * 2.4 + k * 0.2) % 1;
      if (u > c && u < g * 0.97)
        this.estrella(mez(A[0], C[0], u), mez(A[1], C[1], u) + Math.sin(u * 17 + k * 2) * 26, 20, t * 9 + k, { l: 1.3, se: k, nu: 1, he: 0.6, di });
    }
    this.estrella(A[0], A[1], (78 + 12 * Math.sin(t * 44)) * g * (1 - at(t, 0.5, 0.3)), t * 3, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.estallido(C[0], C[1], t - 0.13, 0.9, 31);
    this.luz(f.mago, t < 0.15 ? A[0] : C[0], C[1], 9 * (1 - di));
  },
  pinta_atadura(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : c.x,
      y = c.y - 42 * e,
      T = at(t, 0, 0.3),
      q = at(t, 0.66, 0.16),
      rx = c.pa ? mez(250, 232, q) : mez(128, 58, q * q),
      ro = at(t, 0.98, 0.22),
      E = [X - rx * e, y];
    this.una(f, 'g', t > 0.28, () => this.toca(f, 'atado', 4));
    this.una(f, 'b', t > 0.8, () => {
      this.golpe = 6;
      if (!f.falla) f.riv.fl = 1;
    });
    /* látigo de luz que baja a los tobillos */ if (ro < 1) {
      const K = [(A[0] + E[0]) / 2, Math.max(A[1], E[1]) - 20],
        P = [];
      for (let i = 0; i <= 34; i++) {
        const u = mez(t < 0.3 ? Math.max(0, T - 0.7) : 0, T, i / 34),
          p = bez(A, K, E, u);
        p[1] += Math.sin(u * 13 - t * 24) * (16 * (1 - q) + 2) * Math.sin(Math.PI * u);
        P.push(p);
      }
      const d = Math.max(ro, at(t, 0.88, 0.2));
      this.cinta(P, (u) => 11 * Math.min(1, u * 6 + 0.3), { l: 0.5, se: 2, di: d, uo: -t * 900 });
      this.cinta(P, (u) => 3.6, { l: 1.4, se: 3, nu: 1, he: 0.9, di: d });
      if (T < 1) {
        const p = P[34];
        this.estrella(p[0], p[1], 56, t * 14, { l: 1.4, se: 4, nu: 1, he: 1 });
      }
    }
    this.espira(
      X,
      y + 30 * e,
      y - 62 * e,
      (rx + (q > 0 && q < 1 ? Math.sin(t * 90) * 4 : 0)) * e,
      19 * e,
      3.3,
      3.1416 + t * 3,
      sal((t - 0.26) / 0.36),
      12 * e,
      { di: ro, se: 20, l: 0.68 },
    );
    if (q > 0 && ro < 1)
      for (let k = 0; k < 5; k++)
        this.estrella(X + Math.cos(k * 1.3 + t * 9) * rx * e, y + Math.sin(k * 2 + t * 5) * 34 * e, 20 * q * (1 - ro), t * 8 + k, {
          l: 1.4,
          se: k,
          nu: 1,
          he: 0.8,
        });
    const i = t - 0.98;
    if (i > 0) {
      for (let k = 0; k < 9; k++) {
        const a = (k / 9) * 6.283,
          r = (70 + 230 * sal(i / 0.6)) * e;
        this.aro(
          X + Math.cos(a) * r,
          y + Math.sin(a) * r * 0.45 - 90 * i,
          24,
          24,
          a + i * 7,
          a + i * 7 + 1.5,
          (u) => 6 * Math.sin(Math.PI * u) + 0.2,
          { l: 0.9, se: k, di: at(i, 0.15, 0.45) },
          12,
        );
      }
      this.gotas(X, y, 30, i, 560 * e, { a: -1.57, ab: 4, g: 300, se: 5, suelo: c.y + 6 });
      this.onda(X, y + 20 * e, 230 * e, i, 0.6, 0.22, 8);
    }
    this.estrella(A[0], A[1], 110 * sal(t / 0.08) * (1 - at(t, 0.12, 0.35)), t * 2, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, t < 0.2 ? A[0] : X, t < 0.2 ? A[1] : y, 8 * (1 - ro));
  },
  pinta_empuje(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f);
    if (t < 0.1) f.o = [...A];
    const a = f.o;
    this.una(f, 'g', t > 0.26, () => this.toca(f, 'empujado', 13));
    for (let k = 5; k >= 0; k--) {
      const T = (t - k * 0.042) / 0.28;
      if (T <= 0 || T >= 1.02) continue;
      const x = mez(a[0], C[0], T),
        y = mez(a[1], C[1], T),
        r = (30 + 165 * T) * (1 - 0.06 * k);
      this.aro(
        x,
        y,
        r * 0.36,
        r,
        0,
        6.283,
        (u) => (k ? 8 - k : 17) * (0.7 + 0.3 * Math.sin(u * 19 + t * 30)),
        { l: k ? 0.45 : 1.05, se: k + 1, di: k * 0.09, nu: k ? 0 : 1, he: k ? 0 : 0.5 },
        56,
      );
    }
    if (t < 0.34)
      for (let k = 0; k < 12; k++) {
        const T = c01(t / 0.28 - az(k) * 0.25),
          y = mez(a[1], C[1], T) + (az(k + 3) - 0.5) * 300 * T,
          x = mez(a[0], C[0], T);
        this.cinta(
          [
            [x - 90 - 80 * az(k), y],
            [x - 30, y],
            [x, y],
          ],
          (u) => (u === 0.5 ? 3 : 0.2),
          { l: 1.2, se: k, di: 0.1 },
        );
      }
    const i = t - 0.26;
    if (i > 0) {
      for (let k = 0; k < 3; k++) {
        const T = i - k * 0.07;
        if (T > 0) {
          const r = 60 + 250 * sal(T / 0.5);
          this.aro(
            C[0] + 90 * sal(T / 0.5),
            C[1],
            r * 0.34,
            r,
            0,
            6.283,
            () => 15 * (1 - at(T, 0, 0.6)) + 0.2,
            { l: 1, se: k + 9, nu: k % 2, he: 0.4, di: at(T, 0.2, 0.4) },
            60,
          );
        }
      }
      this.estallido(C[0], C[1], i, 0.95, 41, 0, 2.4);
      this.gotas(c.x + 20, c.y - 6, 30, i, 640, { a: -0.35, ab: 1.1, g: 260, se: 3, suelo: c.y + 4 });
      for (let k = 0; k < 5; k++)
        this.cinta(
          [
            [c.x - 120 - k * 14, c.y - 2 + k * 3],
            [c.x - 30, c.y - 2 + k * 3],
            [c.x + 60 * sal(i / 0.3), c.y - 2 + k * 3],
          ],
          (u) => (u === 0.5 ? 3 : 0.2),
          { l: 0.8, se: k, di: at(i, 0.3, 0.4) },
        );
    }
    this.estrella(A[0], A[1], 100 * sal(t / 0.06) * (1 - at(t, 0.1, 0.3)), 0, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, t < 0.26 ? A[0] : C[0], C[1], 11 * (1 - at(t, 0.4, 0.5)));
  },
  pinta_espectral(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : c.x,
      q = at(t, 0.34, 0.5) ** 2,
      rx = c.pa ? mez(300, 236, q) : mez(210, 64, q),
      di = at(t, 0.92, 0.18);
    if (t < 0.12) f.o = [...A];
    this.latigo(f, 34, 0.22, 0.2);
    this.una(f, 'z', t > 0.4, () => this.toca(f, 'maldito', 2));
    this.una(f, 'g', t > 0.88, () => this.toca(f, 'golpeado', 10));
    /* jirones de sombra que cruzan y lo rodean */ for (let k = 0; k < 7; k++) {
      const T = (t - 0.04 - k * 0.025) / 0.36;
      if (T <= 0 || T >= 1.3) continue;
      const E = [X + (k % 2 ? 1 : -1) * rx * e * 0.7, c.y - (60 + k * 60) * e],
        K = [(f.o[0] + E[0]) / 2, f.o[1] + (k - 3) * 110],
        P = [];
      for (let i = 0; i <= 20; i++) P.push(bez(f.o, K, E, c01(T - 0.5 * (1 - i / 20))));
      this.cinta(P, (u) => 17 * Math.sin(Math.PI * u) ** 0.7 + 0.3, { l: 0.03, se: k + 1, di: at(T, 1, 0.3) });
      this.cinta(P, (u) => 3 * Math.sin(Math.PI * u) + 0.2, { l: 1.3, se: k + 9, nu: 1, he: 0.5, di: at(T, 1, 0.3) });
    }
    if (t > 0.24)
      for (let k = 0; k < 3; k++)
        this.espira(
          X,
          c.y - 10 * e,
          c.y - 440 * e,
          (u) => rx * e * (1 - 0.3 * Math.abs(u * 2 - 1)),
          30 * e,
          1.9,
          k * 2.094 + t * (7 + 6 * q),
          at(t, 0.24 + k * 0.04, 0.35),
          (k ? 22 : 28) * e,
          { l: 0.07, se: k * 7 + 20, di },
        );
    const i = t - 0.88;
    if (i > 0) {
      const [x, y] = C;
      for (let k = 0; k < 11; k++) {
        const a = (k / 11) * 6.283 + 0.2,
          l = (130 + 150 * az(k + 5)) * sal(i / 0.16) * e;
        this.pua(x + Math.cos(a) * 14, y + Math.sin(a) * 14, a, l, l * 0.14, 0.6 * (k % 2 ? 1 : -1), { l: 0.04, se: k + 60, di: at(i, 0.3, 0.5) });
      }
      this.corte(x, y, 1.0, 330 * sal(i / 0.07) * e, 24 * (1 - at(i, 0.2, 0.4)), 26, { di: at(i, 0.25, 0.4) });
      this.estallido(x, y, i - 0.03, 0.95 * Math.max(0.6, e), 52);
      this.onda(x, y, 260 * e, i, 0.6, 1, 9);
    }
    this.luz(f.mago, t < 0.4 ? A[0] : C[0], C[1], i > 0 ? 10 * (1 - at(i, 0, 0.6)) : 4);
  },
  pinta_sello(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      C = this.en(f, 'pec'),
      X = c.pa ? C[0] : c.x,
      Y = c.y,
      v = sal((t - 0.24) / 0.42),
      ca = at(t, 0.55, 0.42),
      di = at(t, 1.12, 0.35),
      T = at(t, 0, 0.27);
    if (t < 0.1) f.o = [...A];
    this.una(f, 'g', t > 0.96, () => this.toca(f, 'quemado', 10));
    if (T < 1) {
      const K = [(f.o[0] + X) / 2, Math.min(f.o[1], Y) - 60],
        P = [];
      for (let i = 0; i <= 16; i++) P.push(bez(f.o, K, [X, Y], Math.max(0, T - 0.4 * (1 - i / 16))));
      this.cinta(P, (u) => 9 * u + 0.3, { l: 0.6, se: 2 });
      const p = P[16];
      this.estrella(p[0], p[1], 50, t * 15, { l: 1.4, se: 3, nu: 1, he: 1 });
    }
    if (t > 0.22 && di < 1) {
      this.circ(X, Y, 190 * e * (1 + 0.05 * Math.sin(t * 22) * ca), 0.24, t * (1 + 2.5 * ca), v, { di }, 3, 1);
      this.glifo(X, Y, 62 * e * v, 1, 0, { nu: 1, he: 0.6 + 0.4 * ca, di }, 0.3, 6 * e);
      for (let k = 0; k < 18; k++) {
        const a = (k / 18) * 6.283 + t,
          h = (24 + 110 * ca * az(k + Math.floor(t * 12))) * e * v;
        this.pua(X + Math.cos(a) * 188 * e, Y + Math.sin(a) * 45 * e, -1.5708, h, 5 * e, 0.2, {
          lf: (u) => 1.2 - 1.1 * u,
          se: k,
          di,
          nu: k % 2,
          he: 0.4,
        });
      }
      this.estrella(X, Y, 70 * ca * e, t * 2, { l: 1.4, se: 5, nu: 1, he: 1, di });
    }
    const i = t - 0.96;
    if (i > 0) {
      this.fuego(X, Y, e * 0.95, sal(i / 0.16) * (1 - 0.4 * at(i, 0.3, 0.4)), t, at(i, 0.35, 0.55));
      this.estallido(X, Y - 110 * e, i, 1.05 * e, 61, -1.57, 3.6);
      this.onda(X, Y, 330 * e, i, 0.7, 0.2, 14);
      this.onda(X, Y, 230 * e, i - 0.08, 0.6, 0.2, 9);
    }
    this.luz(f.mago, X, Y - 60, 3 + 4 * ca + (i > 0 ? 9 * (1 - at(i, 0, 0.7)) : 0));
  },
  pinta_electro(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      z = Math.floor(t * 24),
      g = sal(t / 0.1),
      di = at(t, 0.72, 0.28),
      B = [mez(A[0], C[0], g), mez(A[1], C[1], g)];
    this.una(f, 'g', t > 0.12, () => this.toca(f, 'calambre', 8));
    if (t > 0.12 && t < 0.7) this.golpe = Math.max(this.golpe || 0, 2.4);
    if (di < 1) {
      this.zig(A, B, z + 3, { w: 15, am: 40, di, ra: 4 });
      this.zig(A, B, z * 1.7 + 31, { w: 8, am: 70, di, ra: 2, l: 0.7 });
      if (z % 2) this.zig(A, B, z * 2.3 + 77, { w: 5, am: 100, di, ra: 1, l: 0.8 });
      if (t > 0.12 && !c.pa)
        for (let k = 0; k < 6; k++) {
          const p = [c.x + (az(z + k * 5) - 0.5) * 170 * e, c.y - (40 + 400 * az(z + k * 9)) * e],
            q = [c.x + (az(z + k * 7 + 2) - 0.5) * 200 * e, p[1] + (az(z + k) - 0.5) * 170 * e];
          this.zig(p, q, z + k, { w: 5, am: 18, di, n: 7, ra: 0 });
        }
      for (let k = 0; k < 4; k++)
        this.estrella(C[0] + (az(z + k) - 0.5) * 180 * e, C[1] + (az(z + k + 9) - 0.4) * 320 * e, 26, k, { l: 1.4, se: k, nu: 1, he: 1, di });
    }
    this.estallido(C[0], C[1], t - 0.11, 0.8 * Math.max(0.6, e), 71);
    this.estrella(A[0], A[1], (70 + 34 * az(z)) * (1 - di), z, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, C[0], C[1], (9 + 5 * az(z)) * (1 - di));
  },

  /* ═══ RAROS ═══ */
  pinta_prision(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      C = this.viva(f, 'pec'),
      X = c.pa ? c.dx : c.x,
      Y = c.y - 225 * e,
      q = at(t, 0.6, 0.34) ** 2.4,
      R = (c.pa ? mez(330, 248, q) : mez(270, 54, q)) * e;
    if (t < 0.1) f.o = [...A];
    this.una(f, 'z', t > 0.62, () => this.toca(f, 'congelado', 2));
    this.una(f, 'g', t > 0.95, () => {
      this.toca(f, 'golpeado', 11);
    });
    const N = 12,
      i = t - 0.95;
    if (i < 0) {
      const L = [];
      for (let k = 0; k < N; k++) {
        const T = t - k * 0.028,
          an = (k / N) * 6.283 + 0.3 + t * 0.7,
          s = Math.sin(an),
          x = X + Math.cos(an) * R,
          y = Y + s * R * 0.24 + (((k * 5) % N) / N - 0.5) * 300 * e * (1 - 0.45 * q);
        if (T < 0.22) {
          if (T > 0) {
            const u = T / 0.22,
              p = bez(f.o, [(f.o[0] + x) / 2, Math.min(f.o[1], y) - 80], [x, y], u),
              h = bez(f.o, [(f.o[0] + x) / 2, Math.min(f.o[1], y) - 80], [x, y], Math.max(0, u - 0.25));
            this.cinta([h, p], (v) => 5 * v + 0.2, { l: 1, se: k, nu: 1, he: 0.4 });
            this.estrella(p[0], p[1], 22, t * 9 + k, { l: 1.4, se: k, nu: 1, he: 0.8 });
          }
          continue;
        }
        L.push([s, k, x, y, reb((T - 0.22) / 0.24)]);
      }
      L.sort((a, b) => a[0] - b[0]);
      for (const [s, k, x, y, g] of L) {
        const a = Math.atan2((C[1] + 40 * e - y) * 0.5, (c.pa ? c.dx : c.x) - x + 0.01),
          l = (170 + 60 * az(k)) * g * e * (0.86 + 0.14 * s);
        this.cristal(x, y, a, l, l * 0.15, { se: k + 3, di: s < -0.3 && !c.pa ? 0.12 : 0 });
      }
      for (let k = 0; k < 14; k++)
        this.estrella(
          X + (az(k) - 0.5) * 430 * e,
          Y + (az(k + 5) - 0.5) * 400 * e + Math.sin(t * 3 + k) * 8,
          (9 + 8 * Math.sin(t * 9 + k * 2)) * at(t, 0.25, 0.3),
          k,
          { l: 1.3, se: k, nu: k % 2, he: 0.4 },
        );
      this.aro(X, c.y, R * 1.05, R * 0.2, 0, 6.283, () => 3, { l: 0.9, se: 9, nu: 1, he: 0.4, di: 1 - at(t, 0.25, 0.2) }, 50);
    } else {
      for (let k = 0; k < 30; k++) {
        const a = (k / 30) * 6.283 + az(k),
          v = (260 + 520 * az(k + 4)) * e,
          d = (1 - Math.exp(-i * 3.4)) / 3.4,
          x = X + Math.cos(a) * (40 * e + v * d),
          y = Y + Math.sin(a) * v * d * 0.9 + 240 * i * i,
          l = (26 + 54 * az(k + 7)) * e * (1 - at(i, 0.5, 0.5));
        this.cristal(x, y, a + i * (k % 2 ? 7 : -6), l * 1.25, l * 0.22, { se: k, di: at(i, 0.55, 0.4) });
      }
      this.estallido(C[0], C[1], i, 1.0 * Math.max(0.6, e), 44);
      this.onda(X, Y, 300 * e, i, 0.6, 1, 10);
    }
    this.estrella(A[0], A[1], 70 * (1 - at(t, 0.4, 0.3)), t * 3, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, X, Y, 4 + (i > 0 ? 10 * (1 - at(i, 0, 0.6)) : 3 * q));
  },
  pinta_grilletes(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      g = sal(t / 0.26),
      te = at(t, 0.4, 0.25),
      ro = at(t, 0.95, 0.22),
      C = this.viva(f, 'pec'),
      /* un grillete en cada mano, siempre; si hay escudo, lo que las rompe es el escudo */ W = ['muD', 'muI'].map((k) => this.real(f, k));
    this.una(f, 'g', t > 0.25, () => this.toca(f, 'sujeto', 5));
    this.una(f, 'b', t > 0.95, () => {
      this.golpe = 9;
      if (!f.falla) f.riv.fl = 1.1;
    });
    if (ro < 1)
      W.forEach((w, k) => {
        const P = this.comba(A, w, (k ? -1 : 1) * mez(58, 5, te) + Math.sin(t * 70) * 2 * te, t * (1 - te), 24, k * 2);
        this.cadena(P, { tam: 12, g, di: ro, se: k * 30, nu: k, he: 0.2 + 0.3 * te });
        if (g > 0.95) {
          for (let q = 0; q < 2; q++)
            this.aro(
              w[0],
              w[1],
              (30 + 5 * q) * e,
              (15 + 3 * q) * e,
              0,
              6.283,
              () => 5.5 * e,
              { l: 0.9, se: q + k, nu: q, he: q * 0.6, di: ro },
              26,
              0.2 + q * 0.5,
            );
          this.estrella(w[0], w[1], (30 + 8 * Math.sin(t * 30)) * e, t * 3, { l: 1.4, se: k, nu: 1, he: 1, di: ro });
          if (!c.pa) for (let q = 0; q < 3; q++) this.pua(w[0], w[1], q * 2.1 + t * 2, 34 * te * e, 5, 0.8, { l: 0.05, se: q, di: ro });
        }
      });
    const i = t - 0.95;
    if (i > 0) {
      W.forEach((w, k) => {
        this.pop(w[0], w[1], i, 1.15 * Math.max(0.6, e), k * 9 + 3);
        for (let q = 0; q < 9; q++) {
          const u = (q + 0.5) / 9,
            a = az(q + k * 9) * 6.283 + i * 8,
            x = mez(A[0], w[0], u) + (az(q) - 0.5) * 160 * i,
            y = mez(A[1], w[1], u) + (az(q + 3) - 0.6) * 220 * i + 420 * i * i;
          this.aro(x, y, 12, 7, 0, 6.283, () => 2.6, { l: 0.8, se: q, di: at(i, 0.25, 0.45) }, 10, a);
        }
      });
      this.estallido(C[0], C[1], i, 0.75 * Math.max(0.6, e), 33);
    }
    this.estrella(A[0], A[1], (66 + 9 * Math.sin(t * 30)) * g * (1 - ro), t * 2, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, C[0], C[1], (5 + 4 * te) * (1 - at(t, 1.1, 0.5)));
  },
  pinta_lazo(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : mez(c.x, this.real(f, 'pec')[0], 0.8),
      y = c.pa ? c.dy : this.real(f, 'pec')[1] + 34 * e,
      q = at(t, 0.68, 0.18) ** 1.5,
      rx = (c.pa ? mez(262, 238, q) : mez(168, 62, q)) * e,
      ry = (c.pa ? 46 : mez(40, 17, q)) * e,
      v = at(t, 0.24, 0.42),
      g = at(t, 0, 0.24),
      di = at(t, 1.0, 0.28),
      E = [X - rx, y];
    this.una(f, 'g', t > 0.72, () => this.toca(f, 'apretado', 7));
    this.una(f, 'b', t > 0.9, () => {
      this.golpe = 5;
      if (!f.falla) f.riv.fl = 1;
    });
    if (di < 1) {
      for (let k = 0; k < 3; k++) {
        const P = [];
        for (let i = 0; i <= 40; i++) {
          const u = (i / 40) * g,
            p = [mez(A[0], E[0], u), mez(A[1], E[1], u) - (1 - q) * 70 * Math.sin(Math.PI * u)];
          p[1] += Math.sin(u * 22 + k * 2.09 - t * 18) * (k === 2 ? 2 : 9) * Math.sin(Math.PI * u) ** 0.4;
          P.push(p);
        }
        this.cinta(P, () => [7, 5, 2.6][k], {
          l: [0.45, 0.8, 1.4][k],
          se: k + 1,
          di: Math.max(di, at(t, 0.92, 0.15)),
          nu: k === 2 ? 1 : 0,
          he: k === 2 ? 0.9 : 0,
          uo: -t * 600,
        });
      }
      for (let k = 0; k < 2; k++)
        this.espira(X, y + (6 + k * 15) * e, y - (10 - k * 15) * e, rx * (1 + 0.03 * k), ry, 1.08, 3.1416 + (k ? 0.1 : 0), v, (k ? 8 : 13) * e, {
          se: 30 + k * 9,
          di,
          l: k ? 0.95 : 0.66,
          nu: k,
          he: k * 0.4,
          uo: -t * 700,
        });
      if (v > 0 && v < 1) {
        const a = 3.1416 + v * 6.783;
        this.estrella(X + Math.cos(a) * rx, y + Math.sin(a) * ry, 54 * e, t * 12, { l: 1.4, se: 4, nu: 1, he: 1 });
      }
      if (v >= 1)
        for (let k = 0; k < 7; k++) {
          const a = k * 0.9 + t * 6;
          this.estrella(X + Math.cos(a) * rx, y + Math.sin(a) * ry, (14 + 7 * Math.sin(t * 11 + k)) * e, t * 3 + k, {
            l: 1.3,
            se: k,
            nu: 1,
            he: 0.8,
            di,
          });
        }
    }
    const i = t - 0.9;
    if (i > 0) {
      this.onda(X, y, 230 * e, i, 0.6, 0.3, 10, { nu: 1, he: 0.5 });
      this.onda(X, y, 170 * e, i - 0.06, 0.5, 1, 6);
      this.estrella(X, y, 170 * e * sal(i / 0.08) * (1 - at(i, 0.12, 0.4)), 0.3, { l: 1.4, se: 6, nu: 1, he: 1 });
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * 6.283,
          r = (70 + 190 * sal(i / 0.7)) * e;
        this.estrella(X + Math.cos(a) * r, y + Math.sin(a) * r * 0.7 - 60 * i, (20 - ((1 * k) % 7)) * (1 - at(i, 0.2, 0.6)), a + t * 4, {
          l: 1.3,
          se: k,
          nu: k % 2,
          he: (k % 2) * 0.7,
        });
      }
    }
    this.estrella(A[0], A[1], 60 * g * (1 - at(t, 0.9, 0.2)), t * 3, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, X, y, 6 * (1 - di));
  },
  pinta_danza(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      C = this.viva(f, 'pec'),
      X = c.pa ? c.dx : c.x,
      Y = c.y - 240 * e,
      q = at(t, 0.78, 0.18) ** 2,
      R = (c.pa ? mez(330, 250, q) : mez(250, 8, q)) * e,
      N = 16,
      gi = t * 3.4 + t * t * 8;
    this.una(f, 'g', t > 0.96, () => this.toca(f, 'golpeado', 13));
    if (t < 0.98) {
      const L = [];
      for (let k = 0; k < N; k++) {
        const g = reb((t - 0.02 - k * 0.018) / 0.26);
        if (t < 0.02 + k * 0.018) continue;
        const a = (k / N) * 6.283 + gi,
          s = Math.sin(a);
        L.push([s, k, a, g]);
      }
      L.sort((a, b) => a[0] - b[0]);
      for (const [s, k, a, g] of L) {
        const al = (((k * 7) % N) / N - 0.5) * 270 * e * (1 - q),
          x = X + Math.cos(a) * R,
          y = mez(Y + s * R * 0.26 + al, c.pa ? Y + s * 60 : C[1], q),
          an = Math.atan2((C[1] - y) * 0.6, X - x + 0.01),
          l = (128 + 44 * az(k)) * g * e * (0.84 + 0.16 * s);
        const cu = (k % 2 ? 1 : -1) * 26 * e,
          ca = Math.cos(an),
          sa = Math.sin(an),
          Q = Array.from({ length: 13 }, (_, i) => {
            const u = i / 12 - 0.55,
              b = cu * (1 - (i / 6 - 1) ** 2);
            return [x + ca * l * 1.25 * u - sa * b, y + sa * l * 1.25 * u + ca * b];
          });
        this.cinta(Q, (u) => l * 0.1 * Math.min(1, u * 4.5) * (1 - u) ** 0.75 + 0.3, { l: 0.16 + (0.34 * (s + 1)) / 2, se: k + 2, li: 1 });
        this.cinta(Q, (u) => 2.6 * (1 - u * 0.7), { l: 1.4, se: k, nu: 1, he: 0.8, li: 1 });
        for (const w of [3, 6])
          this.pua(Q[w][0], Q[w][1], an + (w === 3 ? 2.4 : -2.4), l * 0.26, l * 0.045, 0.4, { l: 0.9, li: 1, se: k, nu: 1, he: 0.4 });
        if (k % 4 === 0)
          this.aro(X, Y + al, R, R * 0.26, a - 0.85 * (1 - q) - 0.05, a - 0.06, (u) => 6 * u + 0.2, { l: 0.7, se: k + 30, di: 0.15 }, 14);
      }
      for (let k = 0; k < 10; k++) {
        const T = (t * 1.5 + az(k)) % 1,
          a = k * 2 + t * 8;
        this.pua(X + Math.cos(a) * R * 1.1, c.y - T * 430 * e, a, 16, 5, 1.5, { l: 0.9, se: k, di: 0.1 });
      }
    }
    const i = t - 0.95;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.2 * Math.max(0.6, e), 24);
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * 6.283 + 0.3,
          l = 250 * sal(i / 0.12) * e;
        this.pua(C[0], C[1], a, l, l * 0.07 + 3, 0.5, { l: 0.45, se: k + 40, di: at(i, 0.25, 0.45) });
      }
      this.onda(C[0], C[1], 300 * e, i, 0.6, 1, 9, { nu: 1, he: 0.6 });
    }
    const V = at(t, 0, 0.3);
    if (t < 0.5) {
      const P = [];
      for (let i = 0; i <= 26; i++) {
        const u = (i / 26) * V;
        P.push([mez(A[0], X - R * 0.7, u), mez(A[1], Y, u) + Math.sin(u * 10 - t * 14) * 30 * Math.sin(Math.PI * u)]);
      }
      this.cinta(P, (u) => 7 * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.5, { l: 0.7, se: 3, di: at(t, 0.3, 0.2) });
    }
    this.estrella(A[0], A[1], 54 * (1 - at(t, 0.9, 0.2)), t * 4, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, X, Y, 5 + (i > 0 ? 9 * (1 - at(i, 0, 0.6)) : 0));
  },
  /* reúne la energía en la punta: chispas que entran en espiral */
  junta(A, t, v, R = 170, n = 16) {
    for (let k = 0; k < n; k++) {
      const T = (t * 1.7 + k / n) % 1,
        r = R * (1 - T) ** 1.2,
        P = [0, 1, 2, 3].map((i) => {
          const T2 = Math.max(0, T - 0.05 * (3 - i)),
            r2 = R * (1 - T2) ** 1.2,
            b = k * 2.4 + T2 * 3.2;
          return [A[0] + Math.cos(b) * r2, A[1] + Math.sin(b) * r2];
        });
      if (r > 6) this.cinta(P, (u) => (1 + 4.5 * u) * v, { l: 1, se: k, nu: k % 2, he: (k % 2) * 0.7, di: at(1 - T, 0.75, 0.25) });
    }
  },
  pinta_energia(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      v = sal(t / 0.35),
      ap = at(t, 0.74, 0.1),
      g = sal((t - 0.8) / 0.11),
      c = sal((t - 1.28) / 0.26),
      di = at(t, 1.38, 0.3),
      z = Math.floor(t * 22);
    this.una(f, 'g', t > 0.91, () => this.toca(f, 'golpeado', 13));
    if (ap < 1) {
      this.junta(A, t, v, 210);
      this.circ(A[0], A[1], 118 * v * (1 - 0.5 * ap), 1, t * 2.2, v, { di: ap }, 6, 2);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * 6.283 - t * 2.6,
          r = 168 * v * (1 - 0.7 * at(t, 0.5, 0.28));
        this.glifo(A[0] + Math.cos(a) * r, A[1] + Math.sin(a) * r, 20 * v, k, 0, { nu: 1, he: 0.7, di: ap }, 1, 3);
      }
      for (let k = 0; k < 2; k++)
        this.zig(A, [A[0] + (az(z + k) - 0.5) * 260, A[1] - 60 - 150 * az(z + k * 3)], z + k, { w: 5, am: 18, n: 8, ra: 0, di: ap });
    }
    this.chorro(A, C, { g: t > 0.8 ? g : 0, c, w: 33, t, di, fil: 3, fa: 1.5 });
    if (t > 0.8 && di < 1) {
      this.zig(A, [mez(A[0], C[0], g), mez(A[1], C[1], g)], z, { w: 6, am: 52, di: Math.max(di, c), ra: 3, l: 0.8 });
    }
    this.estrella(A[0], A[1], (50 + 90 * at(t, 0.1, 0.7) + 12 * Math.sin(t * 40)) * (1 - di), t * 2, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.estallido(C[0], C[1], t - 0.9, 1.2, 81);
    this.luz(f.mago, t < 0.85 ? A[0] : C[0], t < 0.85 ? A[1] : C[1], t < 0.85 ? 4 + 4 * v : 13 * (1 - di));
  },

  /* ═══ ÉPICOS ═══ */
  pinta_juicio(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : c.x,
      z = Math.floor(t * 22),
      v = sal(t / 0.4),
      fi = at(t, 1.75, 0.5),
      I = [0.58, 0.98, 1.38];
    if (t < 0.55) this.zig(A, [mez(A[0], X, 0.25 * v), -40], z, { w: 9, am: 30, ra: 2, di: at(t, 0.38, 0.15) });
    this.estrella(A[0], A[1], 70 * v * (1 - at(t, 1.5, 0.3)), t * 4, { l: 1.4, se: 3, nu: 1, he: 1 });
    /* la tormenta se abre encima del rival */ for (let k = 0; k < 5; k++)
      this.aro(
        X,
        28 + k * 13,
        (330 - 46 * k) * v,
        (46 - 6 * k) * v,
        t * (1.6 + k * 0.4) + k,
        t * (1.6 + k * 0.4) + k + 5.2,
        (u) => (17 - 2 * k) * Math.sin(Math.PI * u) ** 0.5 * (0.7 + 0.3 * Math.sin(u * 21 + k)),
        { l: k % 2 ? 0.55 : 0.08, se: k + 1, di: fi },
        46,
      );
    for (let k = 0; k < 3; k++)
      if (az(z + k) > 0.45 && t > 0.2)
        this.zig([X + (az(z + k * 3) - 0.5) * 480, 20 + k * 12], [X + (az(z + k * 5) - 0.5) * 480, 60 + 50 * az(z)], z + k, {
          w: 4,
          am: 14,
          n: 7,
          ra: 0,
          di: fi,
        });
    I.forEach((h, k) => {
      const i = t - h,
        u = k < 2;
      if (i < -0.02 || i > 0.75) return;
      this.una(f, 'g' + k, true, () => {
        this.toca(f, u ? 'golpeado' : 'calambre', u ? 9 : 15);
      });
      const F = c.pa ? [c.dx + (k - 1) * 110, c.dy - c.dr * (k === 1 ? 1 : 0.86)] : [c.x + [-54, 58, 0][k] * e, c.y - 8],
        S = [X + [-190, 200, 0][k], -40],
        d = at(i, 0.16, 0.3),
        w = [17, 18, 30][k] * (1 - 0.4 * d);
      this.zig(S, F, z * 1.3 + k * 17, { w, am: [52, 52, 40][k], ra: 5, di: d });
      if (!u) this.zig(S, F, z * 2.1 + 5, { w: 11, am: 86, ra: 2, di: d, l: 0.8 });
      this.pop(F[0], F[1] - 20, i, (u ? 1.3 : 2) * Math.max(0.6, e), k * 5 + 2);
      if (!c.pa) {
        for (let q = 0; q < 9; q++)
          this.pua(F[0] + (q - 4) * 15 * e, c.y, -1.5708 + (q - 4) * 0.26, (60 + 130 * az(z + q)) * (1 - d) * e, 9, 0, {
            l: 0.8,
            se: q,
            di: d,
            nu: q % 3 ? 0 : 1,
            he: 0.4,
          });
        this.onda(F[0], c.y, (u ? 230 : 360) * e, i, 0.6, 0.18, u ? 8 : 14);
      }
      this.luz(f.mago, F[0], F[1] - 90, 16 * (1 - at(i, 0, 0.4)));
    });
    this.estallido(C[0], C[1], t - 1.38, 1.15 * Math.max(0.6, e), 12);
  },
  pinta_ruptura(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec');
    if (t < 0.12) f.o = [...A];
    const o = f.o,
      T = (t - 0.04) / 0.28;
    this.latigo(f, 30, 0.12);
    this.una(f, 'g', T > 1, () => this.toca(f, 'golpeado', 14));
    /* hoja de energía tumbada, que se ensancha al volar */ if (T > 0 && T < 1.04)
      for (let k = 5; k >= 0; k--) {
        const u = T - k * 0.075;
        if (u <= 0) continue;
        const x = mez(o[0] - 30, C[0], u),
          y = mez(o[1], C[1], u),
          r = 70 + 170 * u,
          w = k ? 15 - 2 * k : 32;
        this.aro(
          x - r * 0.6,
          y,
          r * 1.15,
          r * 0.42,
          -1.45,
          1.45,
          (q) => w * Math.sin(Math.PI * q) ** 0.8 + 0.2,
          { l: k ? 0.4 : 0.62, se: k + 2, di: k * 0.12 },
          40,
          -0.06,
        );
        if (!k) {
          this.aro(
            x - r * 0.6 + 6,
            y,
            r * 1.15,
            r * 0.42,
            -1.3,
            1.3,
            (q) => 8 * Math.sin(Math.PI * q) ** 0.7 + 0.2,
            { l: 1.4, se: 9, nu: 1, he: 1 },
            40,
            -0.06,
          );
          for (let q = 0; q < 5; q++)
            this.cinta(
              [
                [x - 190 - 90 * az(q), y + (q - 2) * r * 0.17],
                [x - 70, y + (q - 2) * r * 0.17],
                [x - 20, y + (q - 2) * r * 0.17],
              ],
              (v) => (v === 0.5 ? 3 : 0.2),
              { l: 1.2, se: q },
            );
        }
      }
    const i = t - 0.32;
    if (i > 0) {
      const [x, y] = C,
        d = at(i, 0.45, 0.5);
      /* la herida: una línea que se agrieta */ this.corte(x, y, -0.05, 300 + 430 * sal(i / 0.1), 20 * (1 - at(i, 0.1, 0.5)) + 4, -10, {
        di: at(i, 0.35, 0.45),
      });
      for (let k = 0; k < 12; k++) {
        const a = (k % 2 ? 0 : Math.PI) + (az(k) - 0.5) * 1.7,
          L = (110 + 240 * az(k + 3)) * sal((i - 0.02) / 0.12);
        if (L > 6) {
          const E = [x + Math.cos(a) * L, y + Math.sin(a) * L * 0.8];
          this.rayo([x + (az(k + 8) - 0.5) * 180, y], E, k * 7, 24, 10, { l: 0.05, di: d }, 9);
          this.rayo([x + (az(k + 8) - 0.5) * 180, y], E, k * 7, 24, 3, { l: 1.4, nu: 1, he: 1, di: d }, 9);
        }
      }
      for (let k = 0; k < 14; k++) {
        const a = az(k + 20) * 6.283,
          r = 40 + 330 * az(k) * sal(i / 0.7),
          l = 16 + 24 * az(k + 2);
        this.cristal(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6, a + i * 5, l * 1.3, l * 0.3, { se: k, di: d });
      }
      this.estallido(x, y, i, 1.05, 92);
    }
    this.estrella(A[0], A[1], 100 * (1 - at(t, 0.2, 0.3)), 0, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, t < 0.2 ? A[0] : C[0], C[1], 12 * (1 - at(t, 0.5, 0.7)));
  },
  pinta_trampa(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      X = c.x,
      g = sal((t - 0.06) / 0.34),
      te = at(t, 0.55, 0.28),
      ex = at(t, 1.24, 0.1),
      i = t - 1.26,
      C = this.viva(f, 'pec');
    this.una(f, 'g', t > 0.36, () => this.toca(f, 'preso', 6));
    this.una(f, 'b', t > 1.26, () => this.toca(f, 'golpeado', 15));
    const D = [
      ['muD', [X - 720, -70]],
      ['muI', [X + 760, -40]],
      ['roD', [X - 560, c.y + 560]],
      ['roI', [X + 780, c.y + 190]],
    ];
    if (i < 0.05)
      D.forEach(([k, s], n) => {
        let p = this.real(f, k);
        if (n > 1) p = [p[0], p[1] + 110 * e];
        p = this.lim(f, c, p, s);
        this.cadena(this.comba(s, p, mez(70, 3, te) + Math.sin(t * 80 + n) * 2.5 * te, t * (1 - te), 30, n), {
          tam: 16,
          g,
          di: ex,
          se: n * 40,
          nu: n % 2,
          he: 0.15 + 0.5 * te,
        });
        if (g > 0.96) {
          if (!c.pa)
            this.espira(p[0], p[1] + 30 * e, p[1] - 34 * e, 30 * e, 11 * e, 2.6, t * 2, at(t, 0.38, 0.28), 7 * e, { se: n * 5 + 9, di: ex, l: 0.8 });
          this.estrella(p[0], p[1], (38 + 16 * te + 8 * Math.sin(t * 34 + n)) * e, t * 2, { l: 1.4, se: n, nu: 1, he: 1, di: ex });
        }
      });
    if (te > 0 && i < 0 && !c.pa) {
      /* y se cruzan en el pecho */ const [x, y] = this.real(f, 'pec');
      for (const s of [-1, 1])
        this.cadena(this.comba([x - 105 * e * s, y - 95 * e], [x + 100 * e * s, y + 125 * e], 0, 0, 8), {
          tam: 10 * e,
          g: te,
          se: s + 3,
          nu: 1,
          he: 0.3,
        });
    }
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.35 * Math.max(0.6, e), 17);
      D.forEach(([k, s], n) => {
        const p = this.lim(f, c, this.real(f, k), s);
        this.pop(p[0], p[1], i - 0.03 * n, 1.1 * Math.max(0.6, e), n * 7 + 1);
        for (let q = 0; q < 10; q++) {
          const u = (q / 10) * 0.55,
            x = mez(p[0], s[0], u) + (az(q + n) - 0.5) * 240 * i,
            y = mez(p[1], s[1], u) + (az(q + n + 4) - 0.6) * 260 * i + 460 * i * i;
          this.aro(x, y, 15, 8, 0, 6.283, () => 3.2, { l: 0.8, se: q, di: at(i, 0.25, 0.5) }, 10, az(q) * 6 + i * 9);
        }
      });
      this.gotas(C[0], C[1], 50, i, 900 * e, { a: 0, ab: 6.28, g: 260, se: 8, suelo: c.y + 10 });
      this.onda(C[0], C[1], 360 * e, i, 0.7, 1, 14);
    }
    this.estrella(A[0], A[1], 60 * (1 - at(t, 1.2, 0.3)), t * 3, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, C[0], C[1], i > 0 ? 15 * (1 - at(i, 0, 0.7)) : 5 * te + 2);
  },
  pinta_perforante(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      an = Math.atan2(C[1] - (t < 0.64 ? A : f.o || A)[1], C[0] - (t < 0.64 ? A : f.o || A)[0]),
      v = at(t, 0.05, 0.5),
      di = at(t, 1.12, 0.32),
      B = c.pa ? C : [C[0] + Math.cos(an) * 760, C[1] + Math.sin(an) * 760],
      i = t - 0.72,
      g = sal((t - 0.64) / 0.13);
    this.una(f, 'g', i > 0, () => this.toca(f, 'golpeado', 14));
    if (t < 0.64) f.o = null;
    else f.o ??= [...A];
    const O = f.o || A;
    if (t < 0.66) this.junta(A, t, v, 130, 14);
    /* anillos concéntricos delante de la punta */ for (let k = 0; k < 5; k++) {
      const h = reb((t - 0.1 - k * 0.085) / 0.2);
      if (t < 0.1 + k * 0.085) continue;
      const r = (84 - 13 * k) * h * (1 + 0.9 * at(t, 0.64, 0.35)),
        d = 44 + k * 46 + 260 * at(t, 0.64, 0.6) * (k + 1) * 0.3;
      for (let q = 0; q < 2; q++)
        this.aro(
          O[0] + Math.cos(an) * d,
          O[1] + Math.sin(an) * d,
          r * (0.26 - 0.05 * q),
          r * (1 - 0.2 * q),
          t * (k % 2 ? 3 : -3),
          t * (k % 2 ? 3 : -3) + (q ? 6.283 : 5.4),
          () => (q ? 1.6 : 4.6),
          { l: 1.1, se: k * 2 + q, nu: q ? 0 : 1, he: 0.7, di: at(t, 0.72 + k * 0.04, 0.3) },
          34,
          an,
        );
    }
    if (t > 0.64 && di < 1) {
      this.chorro(O, B, { g, c: sal((t - 1.05) / 0.28), w: 17, t, di, fil: 0, am: 2 });
      for (let k = 0; k < 9; k++) {
        const u = (t * 1.6 + k / 9) % 1;
        if (u < g) {
          const x = mez(O[0], B[0], u),
            y = mez(O[1], B[1], u),
            r = 20 + 34 * Math.sin(u * 12 + t * 9) ** 2;
          this.aro(x, y, r * 0.28, r, 0, 6.283, () => 2.6, { l: 1.2, se: k, nu: k % 2, he: 0.6, di }, 22, an);
        }
      }
    }
    if (i > 0) {
      const s = sal(i / 0.09) * (1 - at(i, 0.3, 0.6));
      this.estallido(C[0], C[1], i, 0.85, 14, an, 2.2);
      /* destello en forma de estrella */ this.estrella(C[0], C[1], 430 * s, 0, { l: 1.4, se: 20, nu: 1, he: 1 });
      this.estrella(C[0], C[1], 290 * s, 0.785, { l: 1.4, se: 21, nu: 1, he: 1 });
      this.estrella(C[0], C[1], 190 * s, 0.39, { l: 1.3, se: 22 });
      this.onda(C[0], C[1], 270, i, 0.6, 1, 8, { nu: 1, he: 0.7 });
    }
    this.estrella(A[0], A[1], (40 + 130 * v + 16 * Math.sin(t * 46)) * (1 - at(t, 0.66, 0.4)), t * 1.5, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, i > 0 ? C[0] : A[0], i > 0 ? C[1] : A[1], i > 0 ? 14 * (1 - di) : 3 + 6 * v);
  },
  pinta_cortes(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      L = [0.12, 0.47, 0.84],
      G = [0.55, -0.6, 0.1],
      B = [1.05, -1.05, 0.15];
    this.latigo(f, 24, 1.0);
    L.forEach((l, k) => {
      const T = (t - l) / 0.21,
        u = k === 2;
      if (T <= 0) return;
      f['o' + k] ??= [...A];
      const o = f['o' + k];
      if (T < 1.05)
        for (let q = 4; q >= 0; q--) {
          const s = T - q * 0.09;
          if (s <= 0) continue;
          const x = mez(o[0], C[0] + 10, c01(s)),
            y = mez(o[1], C[1] + [-30, 40, 0][k], c01(s)),
            r = (u ? 150 : 105) * (0.75 + 0.5 * c01(s));
          this.hoja(x, y, r, G[k], q ? 14 - 2 * q : u ? 40 : 30, { l: q ? 0.35 : 0.7, se: q + k, di: q * 0.15 });
          if (!q) this.hoja(x + 6, y, r * 0.95, G[k], 7, { l: 1.4, se: 9, nu: 1, he: 1 });
        }
      const i = t - l - 0.21;
      if (i > 0) {
        this.una(f, 'g' + k, true, () => {
          this.toca(f, 'golpeado', u ? 15 : 9);
        });
        this.corte(
          C[0],
          C[1] + [-20, 24, 0][k],
          B[k],
          (u ? 420 : 270) * sal(i / 0.06),
          (u ? 30 : 20) * (1 - at(i, 0.12, 0.4)),
          (k % 2 ? -1 : 1) * 30,
          { di: at(i, 0.22, 0.35) },
        );
        this.pop(C[0], C[1], i, u ? 1.3 : 0.9, k * 4 + 1);
        this.gotas(C[0], C[1], 16, i, 820, { a: B[k], ab: 1.0, g: 200, se: k });
      }
    });
    const i = t - 1.05;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.1, 25);
      for (const s of [-1, 1]) this.corte(C[0], C[1], s * 0.95, 360 * sal(i / 0.1), 13 * (1 - at(i, 0.3, 0.4)), 0, { di: at(i, 0.35, 0.35) });
    }
    this.luz(f.mago, C[0], C[1], i > 0 ? 12 * (1 - at(i, 0, 0.6)) : 4);
  },
  pinta_espiral(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : c.x,
      Y = c.y + 6,
      n = at(t, 0.1, 1.12),
      rr = (c.pa ? mez(1.9, 1.45, n) : mez(1.55, 0.4, n ** 1.4)) * (1 - 0.8 * at(t, 1.24, 0.12) * (c.pa ? 0 : 1)),
      di = at(t, 1.3, 0.22),
      H = 510 * sal((t - 0.08) / 0.38) * e,
      gi = 9 * t + 9 * t * t,
      C = this.viva(f, 'pec');
    this.una(f, 'z', t > 0.32, () => this.toca(f, 'mareado', 4));
    this.una(f, 'g', t > 1.28, () => this.toca(f, 'golpeado', 13));
    if (t > 0.35 && t < 1.28) this.golpe = Math.max(this.golpe || 0, 1 + 2 * n);
    /* hilo que va de la varita al remolino */ if (t < 1.25) {
      const P = [];
      for (let i = 0; i <= 40; i++) {
        const u = (i / 40) * sal(t / 0.22);
        P.push([mez(A[0], X - 60 * rr * e, u), mez(A[1], Y - H * 0.55, u) + Math.sin(u * 15 - t * 20) * 26 * Math.sin(Math.PI * u)]);
      }
      this.cinta(P, (u) => 7 * Math.sin(Math.PI * c01(u * 0.95 + 0.04)) ** 0.4, { l: 0.6, se: 3, di: at(t, 1.1, 0.15), uo: -t * 900 });
      this.cinta(P, (u) => 2.4, { l: 1.4, se: 4, nu: 1, he: 0.8, di: at(t, 1.1, 0.15) });
    }
    if (di < 1 && H > 10) {
      for (const z of [-1, 1])
        for (let k = 0; k < 17; k++) {
          const u = k / 16,
            r = (48 + 118 * u ** 1.1) * rr * e * (1 + 0.08 * Math.sin(gi + k)),
            x = X + Math.sin(gi * 0.4 + u * 4) * 20 * u * rr * e,
            a = z > 0 ? 0 : Math.PI;
          this.aro(
            x,
            Y - u * H,
            r,
            r * 0.22,
            a + 0.04,
            a + 3.1,
            (v) => (7 + 9 * u) * e * Math.sin(Math.PI * v) ** 0.6 * (0.55 + 0.45 * Math.sin(v * 6 + gi + k * 0.9)) + 0.2,
            {
              l: (z > 0 ? 0.62 : 0.1) + 0.25 * Math.sin(gi + k * 0.9),
              se: k + 3,
              uo: -gi * 90 - k * 200,
              di: Math.max(di, z > 0 ? 0 : 0.05),
              nu: k % 4 === 3 ? 1 : 0,
              he: k % 4 === 3 ? 0.45 : 0,
            },
            24,
          );
        }
      /* dos espirales brillantes que suben */ for (let b = 0; b < 2; b++)
        this.espira(X, Y, Y - H * 1.02, (u) => (60 + 122 * u) * rr * e, 30 * rr * e, 3.4, gi + b * 3.14, 1, 7 * e, {
          se: b * 9 + 50,
          di,
          l: 0.9,
          nu: b,
          he: 0.4,
        });
      for (let k = 0; k < 20; k++) {
        const T = (t * 1.7 + az(k)) % 1,
          q = gi + k * 2,
          r = (70 + 150 * T) * rr * e;
        this.pua(X + Math.cos(q) * r, Y - T * H, q + 1.6, 24, 5, 1, { l: 0.9, se: k + 60, di });
      }
    }
    const i = t - 1.28;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.15 * Math.max(0.6, e), 35);
      this.onda(X, Y - H * 0.5, 330 * e, i, 0.7, 1, 14);
      this.onda(X, Y, 380 * e, i, 0.7, 0.18, 10);
      for (let k = 0; k < 3; k++)
        this.aro(
          X,
          Y - (120 + 130 * k) * e,
          (60 + 260 * sal(i / 0.5)) * e,
          (14 + 50 * sal(i / 0.5)) * e,
          k * 2 + i * 9,
          k * 2 + i * 9 + 4,
          (u) => 9 * Math.sin(Math.PI * u) + 0.2,
          { l: 0.8, se: k, di: at(i, 0.15, 0.4) },
          40,
        );
    }
    this.estrella(A[0], A[1], 64 * (1 - at(t, 1.2, 0.2)), t * 9, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, X, Y - H * 0.5, 4 + 5 * n * (1 - di) + (i > 0 ? 8 * (1 - at(i, 0, 0.5)) : 0));
  },

  /* ═══ LEGENDARIOS ═══ */
  pinta_simbolos(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : c.x,
      Y = c.pa ? c.dy : c.y - 245 * e,
      C = this.viva(f, 'pec'),
      N = 8,
      q = at(t, 0.8, 0.22),
      ce = c.pa ? 1.18 : 1;
    if (t < 0.08) f.o = [...A];
    this.una(f, 'z', t > 0.55, () => this.toca(f, 'maldito', 2));
    this.una(f, 'g', t > 1.4, () => this.toca(f, 'golpeado', 18));
    const pos = (k) => {
        const a = (k / N) * 6.283 - 1.5708 + t * 0.9 + t * t * 0.35,
          r = (mez(250, c.pa ? 232 : 158, q) * ce + 7 * Math.sin(t * 9 + k)) * e;
        return [X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.96];
      },
      bo = (k) => 0.94 + k * 0.058;
    for (let k = 0; k < N; k++) {
      const T = t - 0.03 - k * 0.065;
      if (T <= 0) continue;
      const p = pos(k),
        b = t - bo(k);
      if (T < 0.2) {
        const u = T / 0.2,
          z = bez(f.o, [(f.o[0] + p[0]) / 2, Math.min(f.o[1], p[1]) - 110], p, u);
        this.estrella(z[0], z[1], 40, t * 12, { l: 1.4, se: k, nu: 1, he: 1 });
        this.cinta(
          [0, 1, 2, 3].map((i) => bez(f.o, [(f.o[0] + p[0]) / 2, Math.min(f.o[1], p[1]) - 110], p, Math.max(0, u - 0.12 * (3 - i)))),
          (v) => 6 * v + 0.2,
          { l: 0.8, se: k },
        );
        continue;
      }
      if (b < 0) {
        const g = reb((T - 0.2) / 0.25),
          pu = 1 + 0.14 * Math.sin(t * (10 + 14 * q) + k);
        /* fondo oscuro para que se lean */ this.cinta(
          [
            [p[0] - 34 * g * e, p[1]],
            [p[0], p[1]],
            [p[0] + 34 * g * e, p[1]],
          ],
          (u) => (u === 0.5 ? 52 * g * e : 30 * g * e),
          { l: 0.01, se: k + 3, di: 0.06 },
        );
        this.glifo(p[0], p[1], 38 * g * pu * e, k, Math.sin(t * 2 + k) * 0.18, { nu: 1, he: 0.45 + 0.5 * q, l: 1.4 }, 1, 7 * e);
        this.aro(
          p[0],
          p[1],
          58 * g * e,
          58 * g * e,
          t * (k % 2 ? 3 : -3),
          t * (k % 2 ? 3 : -3) + 5.3,
          () => 3.4 * e,
          { l: 0.9, se: k, nu: k % 2, he: 0.3 },
          34,
        );
        const n = pos((k + 1) % N);
        if (t > 0.03 + N * 0.065 + 0.3 && t < bo(0))
          this.cinta(
            [0, 0.5, 1].map((u) => [mez(p[0], n[0], mez(0.27, 0.73, u)), mez(p[1], n[1], mez(0.27, 0.73, u))]),
            () => 2,
            { l: 1.1, se: k, nu: 1, he: 0.5 },
          );
      } else {
        f['p' + k] ??= p;
        this.una(f, 'x' + k, true, () => {
          this.golpe = Math.max(this.golpe || 0, 6);
          if (!f.falla) f.riv.fl = 0.8;
        });
        this.pop(...f['p' + k], b, 1.35 * Math.max(0.6, e), k * 3 + 1);
      }
    }
    const i = t - 1.4;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.55 * Math.max(0.6, e), 65);
      this.onda(C[0], C[1], 470 * e, i, 0.8, 1, 18);
      this.onda(X, c.y, 430 * e, i, 0.8, 0.18, 12);
      this.circ(C[0], C[1], (170 + 150 * sal(i / 0.5)) * e, 1, t * 2, 1, { di: at(i, 0.15, 0.45) }, 8, 3);
      this.estrella(C[0], C[1], 360 * e * sal(i / 0.08) * (1 - at(i, 0.2, 0.6)), 0, { l: 1.4, se: 6, nu: 1, he: 1 });
    }
    this.estrella(A[0], A[1], 64 * (1 - at(t, 1.2, 0.2)), t * 2, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, C[0], C[1], 4 + 5 * q + (i > 0 ? 12 * (1 - at(i, 0, 0.7)) : 0));
  },
  pinta_ejecucion(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      N = 13;
    for (const [k, h] of [
      [0, 0.16],
      [1, 0.62],
    ])
      this.una(f, 'g' + k, t > h, () => this.toca(f, 'golpeado', 8));
    this.una(f, 'g2', t > 1.18, () => this.toca(f, 'golpeado', 19));
    /* ráfaga de rayos curvos */ for (let k = 0; k < N; k++) {
      const T = (t - 0.02 - k * 0.078) / 0.17;
      if (T <= 0 || T > 3.6) continue;
      const a = (f.av[k] ??= [...A]),
        E = c.pa
          ? this.lim(f, c, 0, [c.dx - 300, c.dy + (az(k) - 0.5) * 560])
          : [C[0] + (az(k + 3) - 0.5) * 130 * e, C[1] + (az(k + 7) - 0.38) * 300 * e],
        K = [(a[0] + E[0]) / 2, (a[1] + E[1]) / 2 + (k % 2 ? 1 : -1) * (90 + 190 * az(k + 1))],
        g = c01(T),
        cc = c01(T - 0.55),
        d = at(T, 1.2, 0.9),
        P = [];
      if (d < 1 && cc < g) {
        for (let i = 0; i <= 26; i++) P.push(bez(a, K, E, mez(cc * 0.9, g, i / 26)));
        this.cinta(P, (u) => 13 * Math.min(1, u * 3) * Math.min(1, (1 - u) * 9 + 0.4), { l: 0.55, se: k + 1, di: d });
        this.cinta(P, (u) => 4.6 * Math.min(1, u * 3) + 0.3, { l: 1.4, se: k + 20, nu: 1, he: 1, di: d });
        if (g < 1) this.estrella(...P[26], 44, t * 9, { l: 1.4, se: k, nu: 1, he: 1 });
      }
      this.pop(E[0], E[1], (T - 1) * 0.17, 0.8 * Math.max(0.6, e), k);
    }
    const g = sal((t - 1.08) / 0.11);
    if (t > 1.08) this.chorro(A, C, { g, c: sal((t - 1.55) / 0.3), w: 46, t, di: at(t, 1.62, 0.35), fil: 4, fa: 1.5, se: 60 });
    const i = t - 1.18;
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.6 * Math.max(0.6, e), 85);
      for (let k = 0; k < 18; k++) {
        const a = (k / 18) * 6.283,
          L = (k % 2 ? 230 : 390) * sal(i / 0.12) * e;
        this.pua(C[0], C[1], a, L, L * 0.022 + 3, 0, { lf: (u) => 1.3 - 1.2 * u, se: k, nu: 1, he: 0.7, di: at(i, 0.3, 0.5) });
      }
      this.onda(C[0], C[1], 480 * e, i, 0.8, 1, 16);
      this.estrella(C[0], C[1], 290 * e * sal(i / 0.08) * (1 - at(i, 0.2, 0.6)), 0.2, { l: 1.4, se: 6, nu: 1, he: 1 });
    }
    this.estrella(A[0], A[1], (78 + 40 * Math.abs(Math.sin(t * 20))) * (1 - at(t, 1.6, 0.3)), t * 5, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, C[0], C[1], (7 + 4 * Math.sin(t * 40)) * (1 - at(t, 1.7, 0.5)) + (i > 0 ? 6 * (1 - at(i, 0, 0.5)) : 0));
  },
  pinta_carmesi(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      o = this.O(f.mago),
      z = Math.floor(t * 19),
      N = 5,
      sa = (k) => 0.78 + k * 0.115,
      vu = 0.1;
    for (let k = 0; k < N; k++) this.una(f, 'g' + k, t > sa(k) + vu, () => this.toca(f, k === 4 ? 'calambre' : 'golpeado', k === 4 ? 18 : 8));
    /* cielo rojo y negro detrás de él */ const v = sal(t / 0.4),
      fi = at(t, 1.35, 0.4);
    for (let k = 0; k < 4; k++)
      this.aro(
        o.x - 20,
        o.y - 548,
        (250 - 34 * k) * v,
        (66 - 9 * k) * v,
        -t * (1.5 + k * 0.5) + k,
        -t * (1.5 + k * 0.5) + k + 4.9,
        (u) => (22 - 4 * k) * Math.sin(Math.PI * u) ** 0.5,
        { l: k % 2 ? 0.45 : 0.02, se: k + 1, di: fi },
        44,
      );
    for (let k = 0; k < N; k++) {
      const h = reb((t - 0.05 - k * 0.09) / 0.26);
      if (t < 0.05 + k * 0.09) continue;
      const x = o.x - 190 + k * 95,
        y = o.y - 548 - 22 * Math.sin((k / 4) * Math.PI) + Math.sin(t * 6 + k) * 7,
        T = (t - sa(k)) / vu,
        an0 = Math.PI / 2,
        E = c.pa
          ? this.lim(f, c, 0, [c.dx - 300, c.dy + (k - 2) * 120])
          : [C[0] + (k === 4 ? 0 : (az(k + 2) - 0.5) * 110 * e), C[1] + (k === 4 ? 0 : (az(k + 6) - 0.4) * 230 * e)],
        an1 = Math.atan2(E[1] - y, E[0] - x),
        an = mez(an0, an1, at(t, 0.5, 0.24)),
        L = 66 * h;
      const b = (p, q, w, am, d) => {
        this.rayo(p, q, z * 1.7 + k * 9, am, w * 1.55, { l: 0.01, di: d }, 12);
        this.rayo(p, q, z * 1.7 + k * 9, am, w, { l: 0.42, di: d }, 12);
        this.rayo(p, q, z * 1.7 + k * 9, am, w * 0.42, { l: 1.4, nu: 1, he: 0.85, di: d }, 12);
      };
      if (T < 0) {
        b([x - Math.cos(an) * L, y - Math.sin(an) * L], [x + Math.cos(an) * L, y + Math.sin(an) * L], 15 * h, 26, 0);
        if ((z + k) % 3 === 0) this.zig([x, y], [x + (az(z + k) - 0.5) * 170, y + (az(z + k * 3) - 0.5) * 170], z + k, { w: 4, am: 16, n: 7, ra: 0 });
        this.estrella(x + Math.cos(an) * L, y + Math.sin(an) * L, (26 + 22 * at(t, 0.55, 0.2)) * h, t * 5, { l: 1.4, se: k, nu: 1, he: 1 });
      } else {
        const d = at(T, 1.3, 2.6);
        if (d < 1)
          b(
            [mez(x, E[0], c01(T - 0.9) * 0.8), mez(y, E[1], c01(T - 0.9) * 0.8)],
            [mez(x, E[0], c01(T)), mez(y, E[1], c01(T))],
            k === 4 ? 27 : 20,
            40,
            d,
          );
        const i = t - sa(k) - vu;
        this.pop(E[0], E[1], i, (k === 4 ? 1.9 : 1.2) * Math.max(0.6, e), k * 3 + 2);
      }
    }
    const i = t - sa(4) - vu;
    if (i > 0) {
      for (let k = 0; k < 13; k++) {
        const a = (k / 13) * 6.283 + 0.2,
          l = (150 + 220 * az(k)) * sal(i / 0.15) * e;
        this.pua(C[0], C[1], a, l, l * 0.1, 0.5, { l: 0.02, se: k + 70, di: at(i, 0.35, 0.5) });
      }
      this.estallido(C[0], C[1], i, 1.55 * Math.max(0.6, e), 95);
      this.onda(C[0], C[1], 440 * e, i, 0.8, 1, 18);
      this.onda(c.x, c.y, 400 * e, i, 0.8, 0.18, 12);
    }
    this.estrella(A[0], A[1], 74 * (1 - at(t, 1.4, 0.3)), t * 4, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, t < 0.8 ? o.x : C[0], t < 0.8 ? o.y - 520 : C[1], 7 * v * (1 - fi) + (i > 0 ? 10 * (1 - at(i, 0, 0.6)) : 0));
  },
  pinta_carcel(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      X = (f.X0 ??= c.pa ? c.dx : c.x),
      v = sal((t - 0.1) / 0.45),
      sl = at(t, 1.46, 0.14) ** 2,
      Y = mez(c.y - 355 * e, c.y - 120 * e, c.pa ? 0 : sl),
      R = (c.pa ? 262 : 245) * e,
      di = at(t, 1.6, 0.28);
    this.una(f, 'z', t > 0.2, () => this.toca(f, 'flotar', 3));
    this.una(f, 'g', t > 1.6, () => {
      this.golpe = f.falla ? 6 : 20;
      if (!f.falla) {
        f.riv.fl = 1.2;
        f.riv.agita = 2;
      }
    });
    /* reloj mágico que lo encierra */ if (di < 1) {
      const gi = t * 0.5;
      this.aro(X, Y, R, R, -1.57, -1.57 + 6.283 * v, () => 6 * e, { l: 0.7, se: 1, di }, 90);
      this.aro(X, Y, R * 0.9, R * 0.9, 1.57, 1.57 - 6.283 * v, () => 2.4 * e, { l: 1.2, se: 2, nu: 1, he: 0.6, di }, 84);
      this.aro(X, Y, R * 1.09, R * 1.09, gi, gi + 4.8 * v, () => 2, { l: 0.9, se: 3, di }, 70);
      for (let k = 0; k < 12 * v; k++) {
        const a = (k / 12) * 6.283 - 1.57,
          p = k % 3 === 0;
        this.cinta(
          [
            [X + Math.cos(a) * R * (p ? 0.7 : 0.79), Y + Math.sin(a) * R * (p ? 0.7 : 0.79)],
            [X + Math.cos(a) * R * 0.88, Y + Math.sin(a) * R * 0.88],
          ],
          () => (p ? 5 : 2.4) * e,
          { l: 1.3, se: k, nu: 1, he: 0.7, di },
        );
        if (p) this.glifo(X + Math.cos(a) * R * 0.995, Y + Math.sin(a) * R * 0.995, 17 * e, k / 3, 0, { nu: 1, he: 0.6, di }, 1, 3.4 * e);
      }
      const ma = (a, l, w) => {
        this.cinta(
          [
            [X - Math.cos(a) * l * 0.2, Y - Math.sin(a) * l * 0.2],
            [X, Y],
            [X + Math.cos(a) * l * 0.7, Y + Math.sin(a) * l * 0.7],
            [X + Math.cos(a) * l, Y + Math.sin(a) * l],
          ],
          (u) => (u > 0.95 ? 0.2 : w * (u < 0.1 ? 0.4 : 1)),
          { l: 1.3, se: w, nu: 1, he: 0.75, di: Math.max(di, 1 - v) },
        );
      };
      const w = t < 1.3 ? t * 2.2 + t * t * 3 : 8 + Math.sin(t * 50) * 0.04;
      ma(w - 1.57, R * 0.78, 6 * e);
      ma(w / 6 - 1.2, R * 0.52, 9 * e);
      for (let k = 0; k < 16; k++) {
        const T = (t * 0.5 + az(k)) % 1;
        this.estrella(X + (az(k + 2) - 0.5) * R * 1.7, Y + R * 0.9 - T * R * 1.9, (7 + 7 * az(k)) * Math.sin(Math.PI * T) * v, t * 2 + k, {
          l: 1.3,
          se: k,
          nu: k % 2,
          he: 0.5,
          di,
        });
      }
      const P = [],
        E = [X - R, Y];
      for (let i = 0; i <= 36; i++) {
        const u = (i / 36) * sal(t / 0.2);
        P.push([mez(A[0], E[0], u), mez(A[1], E[1], u) + Math.sin(u * 11 - t * 13) * 16 * Math.sin(Math.PI * u)]);
      }
      this.cinta(P, () => 5, { l: 0.6, se: 5, di: Math.max(di, at(t, 1.5, 0.1)), uo: -t * 700 });
      this.cinta(P, () => 2, { l: 1.4, se: 6, nu: 1, he: 0.9, di: Math.max(di, at(t, 1.5, 0.1)) });
      if (!c.pa && t < 1.5)
        this.aro(X, c.y, (80 + 30 * Math.sin(t * 5)) * e, (15 + 5 * Math.sin(t * 5)) * e, 0, 6.283, () => 3, { l: 0.8, se: 7, di: 1 - v }, 40);
    }
    const i = t - 1.62;
    if (i > 0) {
      const y = c.pa ? c.dy : c.y;
      if (!c.pa) {
        for (let k = 0; k < 3; k++) this.onda(X, y, (330 + 150 * k) * e, i - k * 0.09, 0.95, 0.17, 18 - 4 * k, { nu: k % 2, he: 0.4 });
        for (let k = 0; k < 17; k++) {
          const u = k / 8 - 1,
            h = (120 + 210 * (1 - u * u) * (0.5 + 0.7 * az(k))) * sal(i / 0.13) * e;
          this.pua(X + u * 190 * e, y + 8, -1.5708 + u * 0.75, h, h * 0.11 + 4, (az(k) - 0.5) * 0.8, {
            l: k % 2 ? 0.35 : 0.8,
            se: k + 30,
            di: at(i, 0.3, 0.55),
            nu: k % 4 === 0 ? 1 : 0,
            he: 0.4,
          });
        }
        for (let k = 0; k < 8; k++) {
          const a = (k % 2 ? 0 : Math.PI) + (az(k) - 0.5) * 0.5,
            L = (130 + 230 * az(k + 3)) * sal(i / 0.12) * e;
          this.rayo(
            [X, y + 4],
            [X + Math.cos(a) * L, y + 8 + (az(k + 5) - 0.3) * 26],
            k * 5,
            9,
            5,
            { l: 1.3, nu: 1, he: 0.8, di: at(i, 0.5, 0.5) },
            8,
          );
        }
        this.gotas(X, y - 10, 46, i, 980 * e, { a: -1.57, ab: 2.6, g: 420, se: 6, suelo: y + 8 });
        this.estrella(X, y - 40 * e, 330 * e * sal(i / 0.07) * (1 - at(i, 0.12, 0.5)), 0, { l: 1.4, se: 9, nu: 1, he: 1 });
      } else this.estallido(...this.en(f, 'pec'), i, 1.2, 55);
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * 6.283,
          r = R * (1 + 0.9 * sal(i / 0.8));
        this.aro(
          X + Math.cos(a) * r * 0.6,
          Y + Math.sin(a) * r * 0.6 + 240 * i * i,
          R * 0.35,
          R * 0.35,
          a + i * 3,
          a + i * 3 + 0.55,
          () => 5 * e,
          { l: 0.8, se: k, di: at(i, 0.2, 0.55) },
          8,
        );
      }
    }
    this.estrella(A[0], A[1], 70 * (1 - at(t, 1.6, 0.2)), t * 2, { l: 1.4, se: 3, nu: 1, he: 0.9 });
    this.luz(f.mago, X, i > 0 ? c.y - 60 : Y, 5 * v + (i > 0 ? 12 * (1 - at(i, 0, 0.6)) : 0));
  },
  pinta_fuegosol(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      n = reb(t / 0.62),
      T = at(t, 0.8, 0.23);
    if (t < 0.8) f.o = [A[0] + 20, Math.max(A[1] - 78 * n, 112)];
    const S0 = f.o,
      S = bez(S0, [(S0[0] + C[0]) / 2, Math.min(S0[1], C[1]) - 90], C, T ** 1.3),
      i = t - 1.02;
    this.una(f, 'g', i > 0, () => this.toca(f, 'quemado', 18));
    if (i < 0.03) {
      const R = 74 * n * (1 + 0.05 * Math.sin(t * 21)) * (1 + 0.35 * T);
      if (t < 0.75) this.junta(S, t, n, 240, 18);
      /* cola */ if (T > 0)
        for (let k = 0; k < 9; k++) {
          const u = Math.max(0, T - 0.07 * (k + 1)),
            p = bez(S0, [(S0[0] + C[0]) / 2, Math.min(S0[1], C[1]) - 90], C, u ** 1.3);
          this.llama(p[0], p[1] + (az(k) - 0.5) * 70, 3.1 + (az(k) - 0.5), 110, 30 - 2 * k, k, t, 0.1 + 0.06 * k);
        }
      for (let q = 0; q < 26; q++) {
        const a = (q / 26) * 6.283 + t * 1.7,
          L = (q % 2 ? 52 : 104) * (0.8 + 0.35 * Math.sin(t * 9 + q * 2.1)) * n;
        this.pua(S[0] + Math.cos(a) * R * 0.9, S[1] + Math.sin(a) * R * 0.9, a, L, L * 0.1 + 4, 0.7, {
          lf: (u) => 1.15 - 1.1 * u,
          se: q,
          nu: q % 3 ? 0 : 1,
          he: q % 3 ? 0 : 0.6,
        });
      }
      /* bola: aros apretados de luz */ for (let q = 0; q < 6; q++)
        this.aro(
          S[0],
          S[1],
          R * (0.12 + 0.16 * q),
          R * (0.12 + 0.16 * q),
          t * (q % 2 ? -3 : 3) + q,
          t * (q % 2 ? -3 : 3) + q + 6.283,
          () => R * 0.115,
          { l: q > 3 ? 0.75 : 1.4, se: q + 40, nu: q > 3 ? 0 : 1, he: q > 3 ? 0.2 : 1 },
          44,
        );
      this.estrella(S[0], S[1], 210 * n, t, { l: 1.4, se: 44, nu: 1, he: 1 });
    }
    if (i > 0) {
      this.fuego(c.pa ? C[0] : c.x, c.y, e * 1.12, sal(i / 0.3), t, at(i, 1.05, 0.7));
      this.estallido(C[0], C[1], i, 1.6 * Math.max(0.6, e), 75);
      for (let q = 0; q < 20; q++) {
        const a = (q / 20) * 6.283,
          L = (q % 2 ? 210 : 360) * sal(i / 0.14) * e;
        this.pua(C[0], C[1], a, L, L * 0.06 + 5, 0.4, { lf: (u) => 1.2 - 1.15 * u, se: q, di: at(i, 0.35, 0.55), nu: q % 2, he: 0.5 });
      }
      for (let k = 0; k < 3; k++) this.onda(C[0], C[1], (330 + 130 * k) * e, i - k * 0.09, 0.9, 1, 18 - 4 * k, { nu: k % 2, he: 0.5 });
      this.onda(c.x, c.y, 420 * e, i, 0.9, 0.18, 14);
      this.estrella(C[0], C[1], 420 * e * sal(i / 0.08) * (1 - at(i, 0.2, 0.6)), 0, { l: 1.4, se: 9, nu: 1, he: 1 });
    }
    this.luz(f.mago, i > 0 ? C[0] : S[0], i > 0 ? C[1] : S[1], i > 0 ? 17 * (1 - at(i, 0.2, 1.2)) : 4 + 8 * n);
  },
  pinta_impacto(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      v = at(t, 0, 0.92),
      z = Math.floor(t * 22),
      g = sal((t - 0.97) / 0.11),
      co = sal((t - 1.72) / 0.28),
      di = at(t, 1.8, 0.35),
      i = t - 1.06;
    this.una(f, 'g', i > 0, () => this.toca(f, 'arrastrado', 20));
    if (i > 0 && t < 1.7) this.golpe = Math.max(this.golpe || 0, 4);
    if (t < 1.0) {
      this.junta(A, t, 0.7 + 1.1 * v, 300, 26);
      const R = (16 + 58 * v * v) * (1 + 0.08 * Math.sin(t * 40));
      for (let q = 0; q < 5; q++)
        this.aro(
          A[0],
          A[1],
          R * (0.15 + 0.19 * q),
          R * (0.15 + 0.19 * q),
          t * (q % 2 ? -6 : 6),
          t * (q % 2 ? -6 : 6) + 6.283,
          () => R * 0.13,
          { l: q > 2 ? 0.7 : 1.4, se: q, nu: q > 2 ? 0 : 1, he: q > 2 ? 0.2 : 1 },
          36,
        );
      for (let k = 0; k < 4; k++)
        this.aro(
          A[0],
          A[1],
          R * (1.5 + 0.35 * k),
          R * (0.45 + 0.14 * k),
          t * 7 + k * 1.5,
          t * 7 + k * 1.5 + 3.4,
          (u) => 5 * Math.sin(Math.PI * u) + 0.2,
          { l: 0.9, se: k + 9, nu: k % 2, he: 0.4 },
          30,
          k * 0.8,
        );
      for (let k = 0; k < 2 + 3 * v; k++)
        this.zig(A, [A[0] + (az(z + k) - 0.5) * 360 * v, A[1] + (az(z + k * 3) - 0.5) * 360 * v], z + k, { w: 5, am: 18, n: 8, ra: 0 });
    }
    if (t > 0.97 && di < 1) {
      const w = 66 * (1 + 0.1 * Math.sin(t * 38));
      this.chorro(A, C, { g, c: co, w, t, di, fil: 4, fa: 1.25, am: 5 });
      for (let k = 0; k < 7; k++) {
        const u = (t * 2.3 + k / 7) % 1;
        if (u < g && u > co)
          this.aro(
            mez(A[0], C[0], u),
            mez(A[1], C[1], u),
            24,
            92 + 18 * Math.sin(t * 20 + k),
            -2.3,
            2.3,
            (q) => 9 * Math.sin(Math.PI * q) + 0.2,
            { l: 0.9, se: k + 12, nu: k % 2, he: 0.4, di },
            30,
          );
      }
      this.zig(A, [mez(A[0], C[0], g), mez(A[1], C[1], g)], z, { w: 7, am: 96, ra: 4, di: Math.max(di, co), l: 0.8 });
    }
    if (i > 0) {
      this.estallido(C[0], C[1], i, 1.75 * Math.max(0.6, e), 115);
      if (t < 1.75)
        for (let k = 0; k < 11; k++) {
          const a = (k / 10 - 0.5) * 3.6,
            L = (130 + 260 * az(z + k)) * e;
          this.pua(C[0], C[1], a, L, L * 0.07 + 5, (az(k) - 0.5) * 0.8, { lf: (u) => 1.3 - 1.2 * u, se: k + z, nu: k % 2, he: 0.6 });
        }
      this.estrella(C[0], C[1], (400 * (1 - at(i, 0.12, 0.5)) + 130 * (1 - at(i, 0.6, 0.4))) * sal(i / 0.07) * e, 0, { l: 1.4, se: 9, nu: 1, he: 1 });
      this.estrella(C[0], C[1], 340 * sal(i / 0.09) * (1 - at(i, 0.2, 0.6)) * e, 0.785, { l: 1.4, se: 10, nu: 1, he: 1 });
      for (let k = 0; k < 4; k++) this.onda(C[0], C[1], (300 + 120 * k) * e, i - k * 0.12, 0.85, 1, 19 - 3 * k, { nu: k % 2, he: 0.5 });
      this.onda(c.x, c.y, 460 * e, i, 0.9, 0.18, 14);
    }
    this.estrella(A[0], A[1], (80 + 90 * v) * (1 - at(t, 1.7, 0.3)), t * 2, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, i > 0 ? C[0] : A[0], i > 0 ? C[1] : A[1], i > 0 ? 19 * (1 - di) : 3 + 9 * v);
  },

  /* para probar en el creador: un símbolo de luz en la varita, con tus colores */
  pinta_muestra(f) {
    const t = f.t,
      A = this.tip(f),
      v = reb(t / 0.5),
      di = at(t, 1.25, 0.55),
      k = (f.g ??= Math.floor(Math.random() * 8));
    this.circ(A[0], A[1], 98 * v, 1, t * 1.5, sal(t / 0.5), { di }, [5, 6, 7][k % 3], 2);
    this.glifo(A[0], A[1], 38 * v, k, Math.sin(t * 3) * 0.12, { nu: 1, he: 0.6, di }, 1, 6);
    for (let q = 0; q < 6; q++) {
      const a = (q / 6) * 6.283 - t * 2.1,
        r = 150 * v * (1 + 0.35 * di);
      this.glifo(
        A[0] + Math.cos(a) * r,
        A[1] + Math.sin(a) * r,
        14 * v,
        k + q + 1,
        a + 1.57,
        { nu: q % 2, he: 0.5, di: Math.max(di, 1 - at(t, 0.15 + q * 0.05, 0.2)) },
        1,
        2.6,
      );
    }
    for (let q = 0; q < 14; q++) {
      const T = (t * 0.8 + az(q)) % 1,
        a = q * 2.4 + t * 0.8,
        r = 40 + 170 * T;
      this.estrella(A[0] + Math.cos(a) * r, A[1] + Math.sin(a) * r * 0.9 - 40 * T, (16 - 9 * T) * v * Math.sin(Math.PI * T), t * 3 + q, {
        l: 1.4,
        se: q,
        nu: q % 2,
        he: 0.7,
        di,
      });
    }
    this.estrella(A[0], A[1], (64 + 10 * Math.sin(t * 9)) * v * (1 - di), t * 0.8, { l: 1.4, se: 4, nu: 1, he: 1 });
    if (t > 1.25) {
      const i = t - 1.25;
      this.onda(A[0], A[1], 210, i, 0.7, 1, 8);
      this.gotas(A[0], A[1], 26, i, 420, { a: -1.57, ab: 5, g: 170, se: 3 });
    }
    this.luz(f.mago, A[0], A[1], 7 * v * (1 - di));
  },

  /* ═══ DEFINITIVOS ═══ */
  pinta_aniquila(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      o = this.O(f.mago),
      z = Math.floor(t * 21),
      v = sal(t / 0.5),
      cr = at(t, 0.8, 1.15),
      g = sal((t - 0.74) / 0.13),
      co = sal((t - 2.02) / 0.25),
      di = at(t, 2.1, 0.4),
      i = t - 2.0;
    this.una(f, 'z', t > 0.86, () => this.toca(f, 'arrastrado', 12));
    this.una(f, 'g', i > 0, () => {
      this.toca(f, 'golpeado', 26);
      f.riv.fl = 1.5;
    });
    if (t > 0.86 && t < 2) this.golpe = Math.max(this.golpe || 0, 2.5 + 5 * cr);
    /* rayitos verdes por todo el cuerpo y alrededor */ const fr = 1 - at(t, 2.0, 0.3);
    if (fr > 0) {
      for (let k = 0; k < (t < 0.75 ? 9 : 5); k++) {
        const a = az(z + k * 3) * 6.283,
          r = (120 + 230 * az(z + k)) * v,
          q = [o.x + Math.cos(a) * 70, o.y - 300 + Math.sin(a) * 190];
        this.zig(q, [q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r], z + k * 5, { w: 6, am: 22, n: 9, ra: 1 });
      }
      for (let k = 0; k < 2; k++)
        this.aro(
          o.x,
          o.y + 2,
          (130 + 60 * k) * v,
          (24 + 11 * k) * v,
          t * 3 + k,
          t * 3 + k + 5.2,
          () => 4,
          { l: 0.9, se: k, nu: k, he: 0.4, di: 1 - fr },
          50,
        );
    }
    if (t < 0.8) this.junta(A, t, v * 1.3, 250, 22);
    if (t > 0.74 && di < 1) {
      const w = 24 + 64 * cr * cr + 4 * Math.sin(t * 44);
      this.chorro(A, C, { g, c: co, w, t, di, fil: 5, fa: 1.45, am: 6 });
      for (let k = 0; k < 3; k++)
        this.zig(A, [mez(A[0], C[0], g), mez(A[1], C[1], g)], z * 1.3 + k * 19, {
          w: 5 + 5 * cr,
          am: 60 + 70 * cr * (k + 1) * 0.6,
          ra: 3,
          di: Math.max(di, co),
          l: 0.75,
        });
      for (let k = 0; k < 8; k++) {
        const u = (t * 2.6 + k / 8) % 1;
        if (u < g && u > co)
          this.aro(
            mez(A[0], C[0], u),
            mez(A[1], C[1], u),
            16 + 16 * cr,
            w * 1.5,
            -2.4,
            2.4,
            (q) => (5 + 6 * cr) * Math.sin(Math.PI * q) + 0.2,
            { l: 0.9, se: k, nu: k % 2, he: 0.5, di },
            28,
          );
      }
      if (t > 0.86 && i < 0)
        for (let k = 0; k < 15; k++) {
          const a = (k / 14 - 0.5) * 4.2,
            L = (90 + 210 * az(z + k)) * (0.6 + 0.9 * cr);
          this.pua(C[0], C[1], a, L, L * 0.08 + 4, (az(k) - 0.5) * 0.9, { lf: (u) => 1.2 - 1.1 * u, se: k + z, nu: k % 2, he: 0.5 });
        }
      this.estrella(C[0], C[1], (120 + 240 * cr + 30 * Math.sin(t * 41)) * at(t, 0.84, 0.08) * (1 - at(i, 0, 0.2)), t, {
        l: 1.4,
        se: 9,
        nu: 1,
        he: 1,
      });
    }
    this.cataclismo(C[0], C[1], c.y, i, 1.75, 140);
    if (i > 0) {
      for (let k = 0; k < 9; k++) {
        const a = az(z + k) * 6.283;
        this.zig(C, [C[0] + Math.cos(a) * 700, C[1] + Math.sin(a) * 520], z + k * 7, { w: 11, am: 50, ra: 2, di: at(i, 0.35, 0.6) });
      }
      for (let k = 0; k < 4; k++)
        this.aro(
          C[0],
          C[1],
          620 * sal(i / 0.5) * (1 - 0.16 * k),
          620 * sal(i / 0.5) * (1 - 0.16 * k),
          k + t,
          k + t + 6.283,
          () => 9 - 1.5 * k,
          { l: 0.95, nu: k % 2, he: 0.5, se: k + 30, di: at(i, 0.4, 0.6) },
          90,
        );
    }
    this.estrella(A[0], A[1], (90 + 70 * v + 40 * cr) * (1 - at(t, 2.05, 0.3)), t * 2, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, t < 0.8 ? A[0] : C[0], t < 0.8 ? A[1] : C[1], i > 0 ? 24 * (1 - at(i, 0.2, 1.1)) : 5 + 9 * cr);
  },
  /* cabeza de serpiente mirando hacia a */
  testa(x, y, a, e, ab, di, t) {
    const p = (u, v) => [x + Math.cos(a) * u * e - Math.sin(a) * v * e, y + Math.sin(a) * u * e + Math.cos(a) * v * e],
      sg = Math.cos(a) < 0 ? -1 : 1;
    this.cinta([p(-44, 0), p(-8, 0), p(18, 0)], (u) => [30, 40, 20][Math.round(u * 2)] * e, { l: 0.34, se: 3, di });
    for (const s of [-1, 1]) this.pua(...p(-26, s * 24), a + Math.PI - s * 0.55, 54 * e, 12 * e, s * 0.6, { l: 0.75, se: s + 5, di });
    const up = -sg;
    this.pua(...p(4, up * 13), a + up * (0.1 + ab * 0.32), 92 * e, 27 * e, -up * 0.42, { l: 0.62, se: 7, di });
    this.pua(...p(2, -up * 13), a - up * (0.16 + ab * 0.62), 76 * e, 19 * e, up * 0.38, { l: 0.44, se: 8, di });
    const f = a + up * (0.1 + ab * 0.32);
    for (const d of [46, 66])
      this.pua(
        x + Math.cos(f) * d * e + Math.sin(f) * up * -4 * e,
        y + Math.sin(f) * d * e + Math.cos(f) * -up * -4 * e,
        f - up * 1.75,
        30 * e * ab,
        5 * e,
        up * -0.3,
        { l: 1.4, se: d, nu: 0, he: 0.3, di },
      );
    const L = 70 * e * (0.6 + 0.4 * Math.sin(t * 22));
    this.pua(...p(34, 0), a + Math.sin(t * 18) * 0.15, L, 3.4 * e, 0, { l: 1.4, se: 11, nu: 1, he: 0.6, di });
    this.estrella(...p(14, up * 22), 22 * e, a, { l: 1.4, se: 12, nu: 1, he: 1, di });
    this.estrella(...p(14, up * 22), 11 * e, a + 0.785, { l: 1.4, se: 13, nu: 1, he: 1, di });
  },
  pinta_serpentia(f) {
    const t = f.t,
      A = this.tip(f),
      c = this.cu(f),
      e = c.e,
      C = this.viva(f, 'pec'),
      H = c.pa ? C : this.real(f, 'cab');
    if (t < 0.62) f.o = [...A];
    const O = f.o,
      X = c.pa ? c.dx : c.x,
      ap = at(t, 1.16, 0.45),
      rx = (c.pa ? 250 : mez(132, 78, ap * ap)) * e,
      N1 = 64,
      N2 = 110,
      N3 = 26,
      N = N1 + N2 + N3,
      i = t - 1.82,
      di = at(i, 0, 0.16);
    this.una(f, 'z', t > 0.72, () => this.toca(f, 'preso', 7));
    this.una(f, 'm', t > 1.62, () => {
      this.golpe = 9;
      if (!f.falla) f.riv.fl = 1;
    });
    this.una(f, 'g', i > 0, () => {
      this.toca(f, 'golpeado', 25);
      f.riv.fl = 1.5;
    });
    if (t < 0.3) this.zig(A, [A[0] + 150, A[1] + 30], Math.floor(t * 20), { w: 7, am: 26, ra: 1, di: at(t, 0.15, 0.12) });
    if (di < 1) {
      const y0 = c.y - 34 * e,
        y1 = c.y - (c.pa ? 430 : 392) * e,
        vu = 2.7,
        W = [];
      for (let k = 0; k <= N; k++) {
        if (k <= N1) {
          const u = k / N1,
            E = [X - rx, y0];
          W.push([mez(O[0], E[0], u), mez(O[1], E[1], u ** 1.3) + Math.sin(u * 10 - t * 9) * 64 * Math.sin(Math.PI * u) ** 0.8, 1]);
        } else if (k <= N1 + N2) {
          const u = (k - N1) / N2,
            q = 3.1416 + u * vu * 6.283;
          W.push([X + Math.cos(q) * rx * (1 - 0.12 * u), mez(y0, y1, u) + Math.sin(q) * 24 * e, Math.sin(q)]);
        } else {
          const u = (k - N1 - N2) / N3,
            b = W[N1 + N2],
            mo = at(t, 1.52, 0.13) ** 2,
            F = [mez(X - 205 * e, H[0] - 50 * e, mo), mez(Math.max(120, H[1] - 105 * e + Math.sin(t * 7) * 9), H[1] - 14 * e, mo)],
            K = [b[0] - 70 * e, b[1] - 210 * e];
          W.push([...bez(b, K, F, u), 1]);
        }
      }
      const hd = N * mez(at(t, 0.02, 1.12), 1, at(t, 1.0, 0.2)),
        tl = N1 * 0.98 * at(t, 0.62, 0.55),
        fi = Math.min(N, Math.floor(hd)),
        w0 = 30 * e,
        wf = (k) => w0 * Math.min(1, (k - tl) / 34 + 0.06) * (0.78 + 0.22 * Math.min(1, (fi - k) / 10)) * (1 + 0.1 * Math.sin(k * 0.55 - t * 16));
      let R = [],
        an = null;
      const S = [];
      const echa = () => {
        if (R.length > 2) S.push([an, R]);
        R = R.slice(-1);
      };
      for (let k = Math.ceil(tl); k <= fi; k++) {
        const z = W[k][2] >= -0.05 ? 1 : 0;
        R.push(k);
        if (an !== null && z !== an) echa();
        an = z;
      }
      echa();
      S.sort((a, b) => a[0] - b[0]);
      for (const [z, K] of S) {
        const P = K.map((k) => W[k]),
          a = K[0],
          b = K[K.length - 1],
          wu = (u) => wf(mez(a, b, u));
        this.cinta(P, (u) => wu(u) * 1.13 + 2, { l: 0.02, se: 60, di: Math.max(di, z ? 0 : 0.1) });
        this.cinta(P, wu, { l: z ? 0.46 : 0.14, se: 61, di: Math.max(di, z ? 0 : 0.1), uo: a * 14 });
        if (z) {
          /* escamas: medias lunas a lo largo del lomo */ for (let k = a + 2; k < b - 1; k += 2) {
            const p = W[k],
              q = W[k + 1],
              g = Math.atan2(q[1] - p[1], q[0] - p[0]),
              r = wf(k) * 0.72;
            this.aro(
              p[0],
              p[1],
              r * 0.5,
              r,
              1.75,
              4.53,
              (v) => 2.1 * Math.sin(Math.PI * v) + 0.2,
              { l: k % 4 ? 0.95 : 1.3, se: k, nu: k % 4 ? 0 : 1, he: k % 4 ? 0 : 0.5, di },
              7,
              g,
            );
          }
          for (let k = a + 3; k < b; k += 6) {
            const p = W[k],
              q = W[k + 1] || p,
              g = Math.atan2(q[1] - p[1], q[0] - p[0]),
              r = wf(k);
            this.pua(p[0] + Math.sin(g) * r * 0.85, p[1] - Math.cos(g) * r * 0.85, g - 2.2, r * 0.95, r * 0.22, 0.5, { l: 0.8, se: k, di });
          }
        }
      }
      const h = W[fi],
        b = W[Math.max(0, fi - 5)],
        a = Math.atan2(h[1] - b[1], h[0] - b[0]);
      this.testa(
        h[0],
        h[1],
        t > 1.15 ? mez(a, Math.atan2(H[1] - h[1], H[0] - h[0] + 0.01), at(t, 1.15, 0.3) * (1 - at(t, 1.52, 0.1))) : a,
        1.12 * e,
        0.35 + 0.65 * at(t, 1.2, 0.25) * (1 - 0.6 * at(t, 1.62, 0.06)),
        di,
        t,
      );
    }
    this.pop(H[0], H[1], t - 1.62, 1.2, 4);
    if (i > 0) {
      this.cataclismo(C[0], C[1], c.y, i, 1.4 * Math.max(0.7, e), 160);
      /* trozos de serpiente que salen despedidos */ for (let k = 0; k < 16; k++) {
        const a = (k / 16) * 6.283 + az(k),
          r = 60 + 520 * az(k + 3) * sal(i / 0.8),
          P = [];
        for (let q = 0; q <= 10; q++) {
          const u = q / 10 - 0.5;
          P.push([
            C[0] + Math.cos(a) * r + Math.cos(a + 1.4 + i * 4) * u * 120,
            C[1] + Math.sin(a) * r * 0.8 + Math.sin(a + 1.4 + i * 4) * u * 120 + Math.sin(u * 9 + t * 9) * 14 + 200 * i * i,
          ]);
        }
        this.cinta(P, (u) => 13 * Math.sin(Math.PI * u), { l: 0.5, se: k, di: at(i, 0.3, 0.6) });
      }
    }
    this.estrella(A[0], A[1], 90 * (1 - at(t, 0.4, 0.4)), t * 3, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, t < 0.4 ? A[0] : X, c.y - 220 * e, i > 0 ? 20 * (1 - at(i, 0.2, 1)) : 7);
  },
  pinta_condena(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      e = c.e,
      X = c.pa ? c.dx : c.x,
      Y = c.y,
      v = sal((t - 0.06) / 0.5),
      i = t - 1.7,
      di = at(t, 1.72, 0.35),
      te = at(t, 0.95, 0.3),
      ex = at(i, 0, 0.14),
      z = Math.floor(t * 20);
    this.una(f, 'z', t > 0.62, () => this.toca(f, 'preso', 9));
    this.una(f, 'g', i > 0, () => {
      this.toca(f, 'golpeado', 26);
      f.riv.fl = 1.5;
    });
    if (t < 0.3) {
      const T = at(t, 0, 0.22),
        P = [];
      if (t < 0.1) f.o = [...A];
      for (let q = 0; q <= 18; q++) P.push(bez(f.o, [(f.o[0] + X) / 2, Y + 30], [X, Y], Math.max(0, T - 0.5 * (1 - q / 18))));
      this.cinta(P, (u) => 12 * u + 0.3, { l: 0.6, se: 2, di: at(t, 0.22, 0.08) });
      this.cinta(P, (u) => 4 * u + 0.3, { l: 1.4, se: 3, nu: 1, he: 1, di: at(t, 0.22, 0.08) });
    }
    if (di < 1) {
      const R = 310 * e;
      this.circ(X, Y, R * (1 + 0.02 * Math.sin(t * 18)), 0.22, t * 0.9, v, { di }, 6, 2);
      this.circ(X, Y, R * 0.55, 0.22, -t * 1.6, at(t, 0.25, 0.4), { di }, 4, 1);
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * 6.283 + t * 0.6,
          h = (40 + 170 * az(k + (z % 4)) * (0.4 + 0.6 * te)) * v * e;
        this.pua(X + Math.cos(a) * R, Y + Math.sin(a) * R * 0.22, -1.5708, h, 6 * e, 0.15, {
          lf: (u) => 1.1 - 1.1 * u,
          se: k,
          nu: k % 2,
          he: 0.4,
          di,
        });
      }
    }
    /* cadenas que salen del suelo */ const D = [
      ['muD', -1.0, 0.34],
      ['muI', 1.0, 0.4],
      ['pec', -0.62, 0.46],
      ['cue', 0.66, 0.52],
      ['roD', -0.34, 0.38],
      ['roI', 0.36, 0.42],
    ];
    if (ex < 1)
      D.forEach(([k, u, h], n) => {
        if (t < h) return;
        const S = [X + u * 285 * e, Y + (n % 2 ? 20 : 34) * e],
          p = this.lim(f, c, this.real(f, k), [c.dx + u * 420, c.dy + c.dr * 0.7]),
          g = sal((t - h) / 0.24),
          P = this.comba(S, p, mez(46, 2, te) * (n % 2 ? -1 : 1) + Math.sin(t * 76 + n) * 2 * te, t * (1 - te), 20, n);
        this.cadena(P, { tam: 14 * e, g, di: ex, se: n * 30, nu: n % 2, he: 0.2 + 0.4 * te });
        if (g > 0.95) {
          this.estrella(p[0], p[1], (30 + 14 * te) * e, t * 2 + n, { l: 1.4, se: n, nu: 1, he: 1, di: ex });
          if (!c.pa) this.aro(p[0], p[1], 32 * e, 14 * e, 0, 6.283, () => 6 * e, { l: 0.9, se: n, nu: 1, he: 0.5, di: ex }, 22, n * 0.5);
        }
        this.estrella(S[0], S[1], 52 * e * (1 - at(t, h + 0.1, 0.3)), 0, { l: 1.4, se: n, nu: 1, he: 1 });
      });
    /* el rayo que lo cruza */ if (t > 1.54) {
      const an = Math.atan2(C[1] - A[1], C[0] - A[0]),
        B = c.pa ? C : [C[0] + Math.cos(an) * 800, C[1] + Math.sin(an) * 800],
        g = sal((t - 1.54) / 0.15),
        d = at(t, 2.05, 0.4);
      this.chorro(A, B, { g, c: sal((t - 1.98) / 0.3), w: 50, t, di: d, fil: 4, fa: 1.3 });
      this.zig(A, [mez(A[0], B[0], g), mez(A[1], B[1], g)], z, { w: 8, am: 80, ra: 5, di: d, l: 0.8 });
    } else if (t > 1.2) this.junta(A, t, 1.4 * at(t, 1.2, 0.2), 190, 18);
    this.cataclismo(C[0], C[1], Y, i, 1.5 * Math.max(0.7, e), 180);
    if (i > 0 && !c.pa)
      for (let k = 0; k < 13; k++) {
        const u = k / 6 - 1,
          h = (430 + 360 * (1 - u * u)) * sal((i - Math.abs(u) * 0.1) / 0.2) * e;
        if (h > 4)
          this.pua(X + u * 280 * e, Y + 10, -1.5708 + u * 0.12, h, 12 - 4 * Math.abs(u), 0, {
            lf: (q) => 1.2 - 1.15 * q,
            se: k + 70,
            nu: k % 2,
            he: (k % 2) * 0.7,
            di: at(i, 0.6, 0.7),
          });
      }
    this.estrella(A[0], A[1], (60 + 90 * at(t, 1.2, 0.35)) * (1 - at(t, 2.0, 0.3)), t * 2, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.luz(f.mago, X, i > 0 ? C[1] : Y - 60, i > 0 ? 22 * (1 - at(i, 0.2, 1)) : 5 * v + 4 * te);
  },
  pinta_furia(f) {
    const t = f.t,
      A = this.tip(f),
      C = this.viva(f, 'pec'),
      c = this.cu(f),
      o = this.O(f.mago),
      z = Math.floor(t * 23),
      v = at(t, 0, 1.0),
      I = [1.1, 1.46, 1.88],
      i = t - 1.96;
    I.forEach((h, k) =>
      this.una(f, 'g' + k, t > h + 0.08, () => {
        this.toca(f, k === 2 ? 'golpeado' : 'dolor_', k === 2 ? 30 : 15);
        if (k === 2) f.riv.fl = 1.6;
      }),
    );
    if (t < 1.05) this.golpe = Math.max(this.golpe || 0, 3 * v);
    /* tormenta alrededor de él mientras carga */ const fr = 1 - at(t, 1.95, 0.3);
    if (fr > 0) {
      for (let k = 0; k < 4 + 7 * v * (t < 1.05 ? 1 : 0.5); k++) {
        const s = az(z + k * 3) > 0.5 ? 1 : -1,
          x = o.x + s * (70 + 150 * az(z + k)),
          y = o.y - (40 + 520 * az(z + k * 7));
        this.zig([x, y], [x + s * (60 + 170 * az(z + k * 2)), y - (az(z + k) - 0.4) * 260], z + k * 5, { w: 5 + 5 * v, am: 26, n: 9, ra: 1 });
      }
      for (let k = 0; k < 3; k++)
        this.espira(
          o.x,
          o.y,
          o.y - 560,
          (u) => (190 - 40 * u) * (1 + 0.05 * Math.sin(t * 20)),
          34,
          1.3,
          k * 2.09 + t * 9,
          at(t, 0.05 + k * 0.05, 0.6),
          6,
          { se: k * 8 + 20, di: 1 - fr, l: 0.9, nu: k % 2, he: 0.5 },
        );
      for (let k = 0; k < 3; k++)
        this.aro(
          o.x,
          o.y + 2,
          (110 + 75 * k) * sal(t / 0.5),
          (20 + 13 * k) * sal(t / 0.5),
          t * (k % 2 ? -4 : 4),
          t * (k % 2 ? -4 : 4) + 5.4,
          () => 5,
          { l: 0.95, se: k, nu: 1, he: 0.4, di: 1 - fr },
          54,
        );
      if (t < 1.05) {
        this.zig([A[0] + (az(z) - 0.5) * 200, -60], A, z, { w: 8 + 10 * v, am: 46, ra: 3 });
        this.junta(A, t, 1 + v, 330, 26);
      }
    }
    /* la punta se vuelve blanca */ const B = (60 + 150 * v * v + 18 * Math.sin(t * 50)) * (1 - at(t, 2.2, 0.3));
    this.estrella(A[0], A[1], B * 1.4, t * 2, { l: 1.4, se: 3, nu: 1, he: 1 });
    this.estrella(A[0], A[1], B, t * 2 + 0.785, { l: 1.4, se: 4, nu: 1, he: 1 });
    if (t < 2.2)
      for (let q = 0; q < 3; q++)
        this.aro(A[0], A[1], (8 + 12 * q) * (0.4 + v), (8 + 12 * q) * (0.4 + v), 0, 6.283, () => 7 * (0.4 + v), { l: 1.4, se: q, nu: 1, he: 1 }, 24);
    I.forEach((h, k) => {
      const T = t - h;
      if (T < 0) return;
      const u = k === 2,
        d = at(T, u ? 0.42 : 0.2, u ? 0.4 : 0.16),
        w = [42, 50, 92][k];
      if (d < 1) {
        const E = u ? C : [C[0], C[1] + (k ? 50 : -40)];
        f['o' + k] ??= 0;
        this.chorro(A, E, {
          g: sal(T / 0.09),
          c: sal((T - (u ? 0.4 : 0.18)) / 0.16),
          w: w * (1 + 0.1 * Math.sin(t * 50)),
          t,
          di: d,
          fil: 4,
          fa: 1.3,
          se: k * 20 + 1,
        });
        for (let q = 0; q < (u ? 4 : 2); q++)
          this.zig(A, [mez(A[0], E[0], sal(T / 0.09)), mez(A[1], E[1], sal(T / 0.09))], z * 1.3 + q * 13 + k, {
            w: u ? 12 : 8,
            am: 70 + q * 40,
            ra: 4,
            di: d,
            l: 0.8,
          });
      }
      if (!u) {
        this.estallido(C[0], C[1], T - 0.08, 1.35, k * 20 + 200);
        this.onda(C[0], C[1], 380, T - 0.08, 0.6, 1, 15);
      }
    });
    if (i > 0) {
      this.cataclismo(C[0], C[1], c.y, i, 1.85, 220);
      /* onda expansiva */ for (let k = 0; k < 3; k++)
        this.onda(C[0], C[1], 1250 + 260 * k, i - k * 0.1, 1.2, 1, 20 - 5 * k, { nu: k % 2, he: 0.7, l: 1.2 });
      for (let k = 0; k < 10; k++) {
        const a = az(z + k) * 6.283;
        this.zig(C, [C[0] + Math.cos(a) * 760, C[1] + Math.sin(a) * 560], z + k * 7, { w: 12, am: 56, ra: 2, di: at(i, 0.4, 0.6) });
      }
    }
    this.luz(f.mago, t < 1.1 ? A[0] : C[0], t < 1.1 ? A[1] : C[1], i > 0 ? 26 * (1 - at(i, 0.2, 1.1)) : 5 + 12 * v);
  },
});
GESTO.dolor_ = [
  ['dolor', 0.1, 1],
  ['dolor', 0.25],
  ['guardia', 0.7],
];
GESTO.maldito = [
  ['maldito', 0.16],
  ['maldito', 0.7],
  ['guardia', 0.6],
];
