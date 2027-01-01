/* ═════════════ BANDOS Y CARTAS ═════════════
   k = tipo: atq ataque · def defensa · obj objeto · ali aliado (pv = lo que aguanta) · mal maleficio
   fx = lo que hace: imp empuja · vida · escudo · luz monedas · roba cartas · mal maleficio al rival · hurta monedas · quita destierra una carta tuya · elige [una, otra]
   b = bando de la carta · extra = efecto de más si eres de ese bando o tienes un aliado suyo */
const CASAS={
  clar:{n:'Luz',txt:'Te curas, te proteges y aprendes más',c:'#3a9cc4',c2:'#dbf7ff',o:'#0a3346',defs:[{n:'Furia Arcana',h:'furia',t:'Tres rayos enormes'},{n:'Annihilatio',h:'aniquila',t:'Un rayo verde que no para'}],def:{txt:'Quita 6 de vida y recuperas 2',fx:{imp:6,vida:2}}},
  oscu:{n:'Oscuridad',txt:'Maldiciones, robos y golpes fuertes',c:'#6a2bb8',c2:'#e0b8ff',o:'#1d0838',defs:[{n:'Serpentia',h:'serpentia',t:'Una serpiente gigante'},{n:'Damnatio Aeterna',h:'condena',t:'Cadenas que salen del suelo'}],def:{txt:'Quita 6 de vida y echa 2 maldiciones',fx:{imp:6,mal:2}}}
};
/* los símbolos de las dos órdenes */
const INSIG={clar:'M219.35,10.81C86.21-37.9-37.9,86.21,10.81,219.35c15.2,41.55,48.07,74.43,89.63,89.63,133.14,48.71,257.25-75.4,208.54-208.54C293.78,58.89,260.91,26.01,219.35,10.81ZM193.39,35.85c20.52,37.34-17.56,75.42-54.9,54.9-5.09-2.8-9.29-7-12.09-12.09-20.53-37.34,17.56-75.42,54.9-54.9C186.39,26.56,190.59,30.76,193.39,35.85ZM193.39,132.36c20.52,37.34-17.56,75.42-54.9,54.9-5.09-2.8-9.29-7-12.09-12.09-20.53-37.34,17.55-75.42,54.9-54.9C186.39,123.07,190.59,127.27,193.39,132.36ZM246.94,168.89c-4.52,44.05-41.83,78.51-87.05,78.51s-82.53-34.46-87.05-78.51h31.84c6.65,24.25,28.88,42.13,55.21,42.13s48.56-17.88,55.22-42.13H246.94ZM18,159.89c0-61.32,39.1-113.67,93.68-133.45-5.71,8.9-9.04,19.48-9.04,30.82,0,20.25,10.58,38.07,26.5,48.25-15.16,9.7-25.48,26.32-26.43,45.38h-47.95c-4.93,59.14,39.24,109.3,96.13,114.13v36.47C76.83,296.83,18,235.11,18,159.89ZM168.89,301.49v-36.47c56.9-4.83,101.07-54.99,96.14-114.13h-47.95c-.95-19.06-11.27-35.68-26.43-45.38,15.92-10.18,26.5-28,26.5-48.25,0-11.34-3.33-21.92-9.04-30.82,54.58,19.78,93.68,72.13,93.68,133.45C301.79,235.11,242.96,296.83,168.89,301.49Z',oscu:'M159.89,0C71.73,0,0,71.73,0,159.89s71.73,159.9,159.89,159.9,159.9-71.73,159.9-159.9S248.06,0,159.89,0ZM159.89,301.79c-21.64,0-39.25-17.61-39.25-39.26s17.61-39.25,39.25-39.25,39.26,17.61,39.26,39.25S181.54,301.79,159.89,301.79ZM72.84,150.89c4.52-44.04,41.84-78.51,87.05-78.51s82.53,34.47,87.05,78.51H72.84ZM18,159.89c0-75.21,58.83-136.94,132.89-141.6v36.48c-56.89,4.83-101.06,54.99-96.13,114.12h96.13v37.1c-27.31,4.33-48.25,28.03-48.25,56.54,0,11.34,3.33,21.91,9.04,30.82C57.1,273.57,18,221.21,18,159.89ZM208.11,293.35c5.71-8.91,9.04-19.48,9.04-30.82,0-28.51-20.95-52.21-48.26-56.54v-37.1h96.14c4.93-59.13-39.24-109.29-96.14-114.12V18.29c74.07,4.66,132.9,66.39,132.9,141.6C301.79,221.21,262.69,273.57,208.11,293.35Z'};
/* el don de cada orden (n = cuánto suma; equilibrado con clanes.py) */
const DON={clar:{n:2,t:'Cada turno, tu primera carta de cura o escudo da 2 más',y:'+2 a tu primera cura o escudo'},oscu:{n:1,t:'Cada turno, tu primer hechizo quita 1 más',y:'+1 a tu primer hechizo'}};
const claro=k=>({clar:'#a6ecff',oscu:'#c99bff'})[k], otro=k=>k==='clar'?'oscu':'clar';
/* cada rareza pega lo suyo: común 1, rara 2, élite 3, legendaria 4 */
const RAR={c:{n:'Común',copias:3},r:{n:'Rara',copias:2},e:{n:'Élite',copias:2},l:{n:'Legendaria',copias:2}};
const TIPO={hec:{n:'Hechizo',s:'Hechizos',c:'#d63d3d',i:'varita',t:'Sale de tu varita, cada uno con su magia'},sab:{n:'Sabiduría',s:'Sabiduría',c:'#2f74d8',i:'libro',t:'Tu próximo hechizo hace más daño'},tra:{n:'Trabajo',s:'Trabajos',c:'#b9790f',i:'luz',t:'Te da monedas para la tienda'},ali:{n:'Aliado',s:'Aliados',c:'#7d4fdc',i:'pata',t:'Se queda contigo y repite su efecto cada turno. El corazón es su vida: si se la quitan, se va'},poc:{n:'Poción',s:'Pociones',c:'#1f9a5a',i:'frasco',t:'Te cura'},esc:{n:'Escudo',s:'Escudos',c:'#6f7fa8',i:'escudo',t:'Para golpes y dura hasta que se gasta'},mal:{n:'Maldición',s:'Maldiciones',c:'#a3237f',i:'ojo',t:'Fastidia el próximo turno del rival'}};
const VIDA=20, TOPE=8, ESMAX=8;
/* lo que hace cada maldición en el siguiente turno de quien la recibe */
const MALES={tropiezo:{n:'Tropiezo',s:'−3 de vida',txt:'Pierde 3 de vida al empezar',y:'Pierdes 3 de vida'},niebla:{n:'Niebla',s:'Primer hechizo −2',txt:'Su primer hechizo pega 2 menos',y:'Tu primer hechizo pega 2 menos'},helada:{n:'Helada',s:'No puede curarse',txt:'No se puede curar',y:'No te puedes curar'},eco:{n:'Aliados Dormidos',s:'Aliados no ayudan',txt:'Sus aliados no le ayudan',y:'Tus aliados no te ayudan'},titere:{n:'Inmovilizado',s:'Solo 2 cartas',txt:'Solo puede usar 2 cartas',y:'Solo puedes usar 2 cartas'},ojo:{n:'Mal de Ojo',s:'Hechizo: −1 vida',txt:'Cada hechizo que lance le quita 1 de vida',y:'Cada hechizo que lances te quita 1 de vida'}};
/* cada varita tiene un poder fijo: se carga con tus hechizos y al lanzar el número n salta solo. Nada de suerte */
const VARITAS=[
  {n:'Roble Firme',e:'fuerza',c:3,v:1,t:'uno quita 1 más',i:'imp'},
  {n:'Garfio Ladrón',e:'hurta',c:2,v:3,t:'ganas 3 monedas',i:'luz'},
  {n:'Ojo Atento',e:'carta',c:7,v:1,t:'robas 1 carta y la puedes usar',i:'roba'},
  {n:'Runas de Vida',e:'vida',c:3,v:1,t:'recuperas 1 de vida',i:'vida'},
  {n:'La Guardiana',e:'escudo',c:3,v:1,t:'ganas 1 de escudo',i:'escudo'},
  {n:'Espina Negra',e:'mal',c:5,v:1,t:'echas una maldición al rival',i:'mal'},
  {n:'Aguja de Plata',e:'atra',c:4,v:1,t:'uno quita 1 más y atraviesa escudos',i:'imp'},
  {n:'Raíz Viva',e:'esquiva',c:7,v:1,t:'esquivas el próximo hechizo',i:'esquiva'},
  {n:'La Duelista',e:'doble',c:5,v:1,t:'uno quita el doble',i:'varita'},
  /* la que te elige al empezar */ {n:'Primera Chispa',e:'fuerza',c:5,v:1,t:'uno quita 1 más',i:'imp'}], CADA=v=>`Cada ${v.c} hechizos,`;
const D={
  /* las de empezar */
  guardia:{n:'Escudo Espejo',k:'esc',ini:1,fx:{escudo:3}},
  fregar:{n:'Repartir Cartas',k:'tra',ini:1,a:'caldero',fx:{luz:2}},
  apuntes:{n:'Página Arrancada',k:'sab',ini:1,a:'pluma',fx:{poder:2}},
  infusion:{n:'Mesa de Pociones',k:'poc',ini:1,a:'tetera',fx:{vida:3}},
  gato:{n:'Gato',k:'ali',ini:1,pv:3,fx:{imp:1}},
  rata:{n:'Rata',k:'ali',ini:1,pv:3,fx:{vida:1}},
  lechuza:{n:'Lechuza',k:'ali',ini:1,pv:3,fx:{luz:1}},
  /* ── hechizos: 6 de cada rareza, cada jugador elige 3 ── */
  /* comunes, quitan 1 */
  arcano:{n:'Vexaris',k:'hec',coste:1,r:'c',fx:{imp:1,luz:1}},
  atadura:{n:'Vinculum',k:'hec',coste:1,r:'c',fx:{imp:1,hurta:1}},
  empuje:{n:'Repulsio',k:'hec',coste:1,r:'c',fx:{elige:[{imp:1},{escudo:3}]}},
  espectral:{n:'Sectaris',k:'hec',coste:1,r:'c',fx:{imp:1,roba:1}},
  sello:{n:'Ignis Sigillum',k:'hec',coste:1,r:'c',fx:{imp:1,escudo:1}},
  electro:{n:'Fulminis',k:'hec',coste:1,r:'c',fx:{imp:1,poder:1}},
  /* raros, quitan 2 */
  marioneta:{n:'Marionettum',k:'hec',coste:2,r:'r',fx:{imp:2,mald:'niebla'}},
  prision:{n:'Crystallum',k:'hec',b:'clar',coste:2,r:'r',fx:{imp:2},extra:{escudo:3}},
  grilletes:{n:'Catena Obscura',k:'hec',b:'oscu',coste:2,r:'r',fx:{imp:2},extra:{hurta:1,roba:1}},
  lazo:{n:'Serpentis Vincula',k:'hec',coste:2,r:'r',fx:{imp:2,luz:1}},
  danza:{n:'Spinae',k:'hec',coste:2,r:'r',fx:{imp:2,roba:1}},
  energia:{n:'Fulmen Arcanum',k:'hec',b:'clar',coste:2,r:'r',fx:{imp:2},extra:{vida:2}},
  /* élite, quitan 3 y se dibujan */
  juicio:{n:'Tempestas Fulminis',k:'hec',coste:3,r:'e',fx:{imp:3,roba:1}},
  ruptura:{n:'Fractura Arcana',k:'hec',b:'oscu',coste:3,r:'e',fx:{imp:3},extra:{mal:1,hurta:1}},
  trampa:{n:'Vincula Mortis',k:'hec',coste:3,r:'e',fx:{imp:3,mald:'eco'}},
  perforante:{n:'Lux Perforans',k:'hec',b:'clar',coste:3,r:'e',fx:{imp:3},extra:{vida:3}},
  cortes:{n:'Sectum Furor',k:'hec',coste:3,r:'e',fx:{imp:3,escudo:2}},
  espiral:{n:'Turbinis',k:'hec',coste:3,r:'e',fx:{imp:3,poder:1}},
  /* legendarios, quitan 4 y se dibujan */
  simbolos:{n:'Sigillum Arcanum',k:'hec',b:'oscu',coste:4,r:'l',fx:{imp:4},extra:{mal:2}},
  ejecucion:{n:'Astralis Ruina',k:'hec',b:'clar',coste:4,r:'l',fx:{imp:4},extra:{vida:3}},
  carmesi:{n:'Tempestas Rubra',k:'hec',coste:4,r:'l',fx:{imp:4,roba:2}},
  carcel:{n:'Stasis Aeterna',k:'hec',coste:4,r:'l',fx:{imp:4,mald:'titere'}},
  fuegosol:{n:'Sol Ignis',k:'hec',coste:4,r:'l',fx:{imp:4,mald:'tropiezo'}},
  impacto:{n:'Impetus Maximus',k:'hec',coste:4,r:'l',fx:{imp:4,mald:'helada'}},
  /* escudos */
  velo:{n:'Velo de Humo',k:'esc',coste:3,r:'c',fx:{esquiva:1}},
  muralla:{n:'Muralla Mágica',k:'esc',coste:3,r:'c',fx:{escudo:7}},
  sombra_:{n:'Paso de Sombra',k:'esc',b:'oscu',coste:3,r:'r',fx:{esquiva:1},extra:{hurta:1}},
  halo:{n:'Halo de Luz',k:'esc',b:'clar',coste:3,r:'r',fx:{esquiva:1},extra:{vida:2}},
  /* sabiduría */
  grimorios:{n:'Biblioteca Mágica',k:'sab',coste:3,r:'c',arch:1,a:'grimorio',fx:{poder:3}},
  mapaest:{n:'Mapa Estelar',k:'sab',coste:2,r:'c',fx:{roba:2}},
  codice:{n:'Códice Solar',k:'sab',b:'clar',coste:3,r:'r',a:'destello',fx:{poder:3},extra:{escudo:2}},
  prohibido:{n:'Libro Prohibido',k:'sab',b:'oscu',coste:3,r:'r',a:'dama',fx:{poder:3},extra:{mal:1}},
  maestro:{n:'Libro Maestro',k:'sab',coste:5,r:'l',a:'constelacion',fx:{doble:1,poder:2}},
  /* trabajos */
  varitas:{n:'Tallar Varitas',k:'tra',coste:3,r:'c',a:'varilla',fx:{luz:4}},
  clases:{n:'Dar Clases',k:'tra',b:'clar',coste:3,r:'r',a:'astronomo',fx:{luz:4},extra:{poder:2}},
  encargo:{n:'Encargo Real',k:'tra',coste:4,r:'e',a:'espada',fx:{luz:4,roba:1}},
  /* pociones */
  oleada:{n:'Agua de Luna',k:'poc',b:'clar',coste:2,r:'c',a:'ola',fx:{vida:4},extra:{escudo:2}},
  turbia:{n:'Poción Descontrolada',k:'poc',b:'oscu',coste:2,r:'c',a:'tinta',fx:{vida:4},extra:{hurta:2}},
  estanque:{n:'Manantial',k:'poc',coste:4,r:'e',fx:{vida:7,escudo:2}},
  /* aliados */
  cuervo:{n:'Cuervo Ladrón',k:'ali',b:'oscu',coste:3,r:'c',a:'cuervo',pv:3,fx:{hurta:1}},
  carnero:{n:'Carnero Furioso',k:'ali',coste:3,r:'c',pv:3,dura:2,fx:{imp:2}},
  estatua:{n:'Gólem',k:'ali',coste:3,r:'r',a:'golem',pv:4,fx:{escudo:1}},
  susurros:{n:'Fantasma',k:'ali',coste:4,r:'e',a:'susurro',pv:2,fx:{roba:1}},
  fenix:{n:'Fénix',k:'ali',b:'clar',coste:5,r:'l',pv:3,fx:{imp:1,vida:2}},
  lago:{n:'Sombra',k:'ali',b:'oscu',coste:5,r:'l',a:'leviatan',pv:4,fx:{imp:2}},
  /* maldiciones */
  tropiezos:{n:'Tropiezo',k:'mal',coste:2,r:'c',a:'espina',fx:{mald:'tropiezo'}},
  nieblas:{n:'Niebla',k:'mal',coste:1,r:'c',a:'niebla',fx:{mald:'niebla'}},
  heladas:{n:'Helada',k:'mal',coste:2,r:'c',a:'escarcha',fx:{mald:'helada'}},
  titeres:{n:'Inmovilizadora',k:'mal',coste:3,r:'e',a:'marioneta',fx:{mald:'titere'}},
  ojos:{n:'Mal de Ojo',k:'mal',b:'oscu',coste:3,r:'e',a:'eclipse',fx:{mald:'ojo'},extra:{roba:1}}
};
const ICO={
  varita:'<path d="M4 21 16.500 7.500" stroke="#e3ccff" stroke-width="3.200" stroke-linecap="round"/><path d="M18 1.500 19.300 4.700 22.500 6 19.300 7.300 18 10.500 16.700 7.300 13.500 6 16.700 4.700Z" fill="#fff"/><circle cx="9" cy="6" r="1.400" fill="#fff"/>',
  libro:'<path d="M12 6C9 4 5.500 3.800 2 4.800V19c3.500-1 7-.8 10 1.200 3-2 6.500-2.200 10-1.200V4.800C18.500 3.800 15 4 12 6Z" fill="#fff"/><path d="M12 6v14M5 9c1.700-.3 3.200-.2 4.600.4M5 12.500c1.700-.3 3.200-.2 4.600.4M19 9c-1.700-.3-3.200-.2-4.600.4M19 12.500c-1.700-.3-3.200-.2-4.600.4" stroke="#2f74d8" stroke-width="1.400" fill="none"/>',
  frasco:'<path d="M9 2h6v2l-1 1v4l5.500 9.500A2.400 2.400 0 0 1 17.400 22H6.600a2.400 2.400 0 0 1-2.100-3.500L10 9V5L9 4Z" fill="#eafff2"/><path d="M8.300 14h7.400l2.600 4.600a1.200 1.200 0 0 1-1 1.900H6.700a1.200 1.200 0 0 1-1-1.900Z" fill="#2fd07c"/>',
  ojo:'<path d="M1.500 12C5 6.500 8.500 4.500 12 4.500S19 6.500 22.500 12C19 17.500 15.500 19.500 12 19.500S5 17.500 1.500 12Z" fill="#fff"/><circle cx="12" cy="12" r="5" fill="#a3237f"/><ellipse cx="12" cy="12" rx="1.500" ry="4" fill="#12040f"/>',
  doble:'<path d="M7 1.500 13 8.500H9.800V13H4.200V8.500H1ZM17 9 23 16h-3.200v5.500h-5.600V16H11Z" fill="#7fc0ff"/>',
  esquiva:'<path d="M2 8c4-4 7 3 11-1 2-2 5-2 8 0M2 13c4-4 7 3 11-1 2-2 5-2 8 0M2 18c4-4 7 3 11-1 2-2 5-2 8 0" fill="none" stroke="#c9b2ff" stroke-width="2.600" stroke-linecap="round"/>',
  poder:'<path d="M12 1.500 20 10h-4.500v5h-7v-5H4Z" fill="#7fc0ff"/><path d="M8.500 17.500h7M8.500 21h7" stroke="#7fc0ff" stroke-width="2.600" stroke-linecap="round"/>',
  luz:'<circle cx="12" cy="12" r="10.500" fill="#b78bf0"/><circle cx="12" cy="12" r="8.600" fill="#ffe6fa"/><path d="M12 5.500 13.700 10.300 18.500 12 13.700 13.700 12 18.500 10.300 13.700 5.500 12 10.300 10.300Z" fill="#8a4fc4"/>',
  imp:'<path d="M14.500 1 4 13.600h6.300L8.600 23 20 9.600h-6.700Z" fill="#ff7a6b"/>',
  vida:'<path d="M12 21.600C4 16 1.600 11.700 1.600 8.100 1.600 4.900 4 2.900 6.700 2.900c2.200 0 4 1.200 5.300 3.300 1.300-2.100 3.100-3.300 5.300-3.300 2.700 0 5.100 2 5.100 5.200 0 3.600-2.400 7.900-10.400 13.500Z" fill="#6fe39a"/>',
  roba:'<rect x="3" y="5" width="11" height="16" rx="2" fill="#6085ff"/><rect x="9" y="2.500" width="11.500" height="16.500" rx="2" fill="#dfe8ff"/><path d="M14.700 7v7.500M11 10.800h7.500" stroke="#3a49a8" stroke-width="2.200"/>',
  escudo:'<path d="M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11C7 21 2.500 17.500 2.500 12V5Z" fill="#7fd4ff"/><path d="M12 4.500v15.300C8 18 5 15.500 5 12V7Z" fill="#fff" opacity=".55"/>',
  lia:'<rect x="4" y="2" width="13" height="18" rx="2.200" fill="#d9b3ff"/><path d="M7 11h7" stroke="#4a1d78" stroke-width="2.600" stroke-linecap="round"/><circle cx="18" cy="18" r="5" fill="#ff5f7a"/><path d="M15.500 18h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  pata:'<g fill="#fff"><ellipse cx="12" cy="16.500" rx="5.600" ry="4.800"/><circle cx="5" cy="10.500" r="2.300"/><circle cx="9.400" cy="6.200" r="2.500"/><circle cx="14.600" cy="6.200" r="2.500"/><circle cx="19" cy="10.500" r="2.300"/></g>',
  mal:'<path d="M12 2c5.600 0 8.500 3.800 8.500 8.600V22l-2.900-2.300L14.900 22 12 19.700 9.100 22l-2.700-2.300L3.500 22V10.600C3.500 5.800 6.400 2 12 2Z" fill="#d9a8ff"/><circle cx="8.700" cy="10.500" r="1.900" fill="#1a1030"/><circle cx="15.300" cy="10.500" r="1.900" fill="#1a1030"/>',
  hurta:'<circle cx="9" cy="13" r="8" fill="#b78bf0"/><circle cx="9" cy="13" r="6" fill="#ffe6fa"/><path d="M14 5h7m0 0-3-3m3 3-3 3" fill="none" stroke="#ff7d9a" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
  sombra:'<path d="M12 2c5.600 0 8.500 3.800 8.500 8.600V22l-2.900-2.300L14.900 22 12 19.700 9.100 22l-2.700-2.300L3.500 22V10.600C3.500 5.800 6.400 2 12 2Z" fill="#c79bff"/><circle cx="8.700" cy="10.500" r="1.900" fill="#1a1030"/><circle cx="15.300" cy="10.500" r="1.900" fill="#1a1030"/>',
  destierra:'<path d="M12 2c1 4 5.500 5.600 5.500 11.200A5.600 5.600 0 0 1 12 19a5.600 5.600 0 0 1-5.500-5.800C6.500 10 9 9.500 12 2Z" fill="#ffb35c"/><path d="M4 21.500h16" stroke="#ffb35c" stroke-width="2.400" stroke-linecap="round"/>',
  descarta:'<rect x="5" y="2.500" width="14" height="19" rx="2.400" fill="none" stroke="#cfc8f2" stroke-width="2"/><path d="M12 7v9m-3.600-3.500L12 16l3.600-3.500" fill="none" stroke="#cfc8f2" stroke-width="2.200" stroke-linecap="round"/>',
  quita:'<path d="M12 2c1 4 5.500 5.600 5.500 11.200A5.600 5.600 0 0 1 12 19a5.600 5.600 0 0 1-5.500-5.800C6.500 10 9 9.500 12 2Z" fill="#ffb35c"/><path d="M4 21.500h16" stroke="#ffb35c" stroke-width="2.400" stroke-linecap="round"/>',
  clar:'<g stroke="#a6ecff" stroke-width="2.600" stroke-linecap="round"><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2.100 2.100M17.300 17.300l2.100 2.100M19.400 4.600l-2.100 2.100M6.700 17.300l-2.100 2.100"/></g><circle cx="12" cy="12" r="5.400" fill="#ffffff"/>',
  oscu:'<path d="M15.500 2.200A10 10 0 1 0 21.800 15.500 8.300 8.300 0 0 1 15.500 2.200Z" fill="#c99bff"/><path d="M18 4.500l.9 2.300 2.300.9-2.300.9-.9 2.300-.9-2.300-2.300-.9 2.300-.9Z" fill="#fff"/>'
};
const NOMB={luz:'monedas',imp:'ataque',vida:'vida',roba:'cartas',escudo:'escudo',mal:'maleficio',hurta:'robar monedas',quita:'desterrar',poder:'más daño',doble:'doble daño',esquiva:'esquivar',varita:'hechizo',libro:'sabiduría',frasco:'poción',ojo:'maldición',pata:'aliado'};
const ic=(k,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" role="img" aria-label="${NOMB[k]||CASAS[k]?.n||k}">${ICO[k]}</svg>`;
/* cada efecto, con número, dibujo y una frase que dice lo que hace */
const pl=(v,a)=>v>1?`${v} ${a}s`:`1 ${a}`, DICE={imp:v=>`Quita ${v} de vida`,vida:v=>`Recuperas ${v} de vida`,escudo:v=>`Escudo: para ${v} de daño`,luz:v=>`Ganas ${pl(v,'moneda')}`,roba:v=>v>1?`Robas ${v} cartas y las puedes usar`:'Robas 1 carta y la puedes usar',mal:v=>v>1?`${v} maldiciones al rival`:'Una maldición al rival',hurta:v=>`Robas ${pl(v,'moneda')} al rival`,quita:()=>'Quitas de tu mazo una carta floja',poder:()=>'de daño en tu próximo hechizo',doble:()=>'Tu próximo hechizo quita el doble',esquiva:()=>'Esquivas el próximo hechizo que te lancen'};
const cif=(k,v)=>k==='quita'?'':k==='esquiva'?'':k==='doble'?'×2':k==='poder'?`+${v}`:v, fila_=([k,v])=>`<div class="ef k-${k}"><b>${cif(k,v)}${ic(k)}</b><span>${DICE[k](v)}</span></div>`;
const extra_=d=>`<div class="com">${ic(d.b)}${CASAS[d.b].n}: ${Object.entries(d.extra).map(([k,v])=>`<b>${k==='poder'?'':'+'}${cif(k,v)}${ic(k)}</b>`).join('')}</div>`;
function texto(id){ const d=D[id]; if(d.fx.mald) return `${d.fx.imp?`<div class="efs n1 con">${fila_(['imp',d.fx.imp])}</div>`:''}<div class="mtx ${d.fx.imp?'min':''}"><small>En su próximo turno</small>${MALES[d.fx.mald].txt}</div>${d.extra?extra_(d):''}${dibujada(id)?'<div class="tz">Se dibuja en el aire</div>':''}`; const q=d.fx.elige, e=q?q.flatMap(o=>Object.entries(o)):Object.entries(d.fx); return `<div class="efs n${e.length}">${q?e.map(fila_).join('<div class="oo">o</div>'):e.map(fila_).join('')}</div>${d.extra?extra_(d):''}${dibujada(id)?'<div class="tz">Se dibuja en el aire</div>':''}${d.k==='ali'?`<div class="cada">${d.dura?`y lo repite ${d.dura} turnos más`:'y lo repite cada turno'}</div>`:''}`; }
/* los hechizos élite de ataque los dibujas tú */
const dibujada=id=>D[id].k==='hec'&&'el'.includes(D[id].r);
const TONO={esc:['#6f7fa8','#eaf2ff','#080d1a'],hec:['#d63d3d','#ffd0a8','#1d0508'],sab:['#2f74d8','#d3e8ff','#040d1f'],tra:['#c0851c','#fff0b8','#191003'],ali:['#7d4fdc','#e6dcff','#0e0722'],poc:['#1f9a62','#d6ffd9','#04160f'],mal:['#a3237f','#ffc4ec','#16040f']};
const P=(d,f='url(#G)',x='')=>`<path d="${d}" fill="${f}" ${x}/>`, C=(x,y,r,f='url(#G)',e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f='url(#G)',e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`, L=(d,w=3,c='W',x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const ST=(x,y,r,f='W',k=.28)=>{let s='';for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?r*k:r;s+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1);}return P(s+'Z',f);};
const ojos=(x,y,d=10,r=3.2,c='W')=>C(x-d,y,r,c)+C(x+d,y,r,c);
const capa=(x='')=>P('M100 30C80 30 73 46 72 64C62 74 46 104 40 150H160C154 104 138 74 128 64C127 46 120 30 100 30Z')+P('M100 40C87 40 82 52 82 64C82 78 90 86 100 86S118 78 118 64C118 52 113 40 100 40Z','K')+L('M100 88V150M72 66C80 90 74 120 66 150M128 66C120 90 126 120 134 150',1.6,'W','opacity=".5"')+x;
const ART={
  destello:()=>C(100,76,40,'W','opacity=".14"')+ST(100,76,56,'url(#G)',.2)+ST(100,76,30,'W',.25)+ST(150,42,13)+ST(52,108,10)+ST(146,112,7),
  varilla:()=>L('M46 122 132 48',9,'url(#G)')+L('M46 122 74 98',14,'A')+L('M60 112l7 8M68 104l7 8',3)+L('M84 88c10-2 14-10 10-18',3,'B')+C(138,42,20,'W','opacity=".2"')+ST(138,42,28)+ST(168,64,8)+ST(116,22,7),
  tetera:()=>L('M88 42c-10-10 8-16 0-28M106 40c-8-10 10-18 2-30',3.5,'B','opacity=".8"')+L('M140 74c26-6 26 34-4 34',8,'url(#G)')+P('M62 78 34 62l-6 6 30 38Z')+E(100,92,44,34)+P('M72 64c4-14 52-14 56 0Z','B')+C(100,48,6,'W')+L('M84 84l16 22 16-22M88 100h24',3,'K')+E(100,130,34,5,'K','opacity=".5"'),
  zorro:()=>P('M54 24 78 52h44L146 24 152 78 128 108 100 134 72 108 48 78Z')+P('M60 38 72 56 58 68ZM140 38 128 56 142 68Z','K')+P('M48 78 84 86 100 134 72 108ZM152 78 116 86 100 134 128 108Z','W')+P('M92 122h16l-8 11Z','K')+P('M70 76l18 6-14 5ZM130 76l-18 6 14 5Z','K')+ST(100,54,11),
  polilla:()=>P('M98 70C80 26 30 24 26 52C24 78 60 84 97 82ZM102 70C120 26 170 24 174 52C176 78 140 84 103 82Z')+P('M97 84C66 84 48 108 58 126C74 138 94 116 98 92ZM103 84C134 84 152 108 142 126C126 138 106 116 102 92Z','A')+[[58,54],[142,54]].map(p=>C(...p,13,'K')+C(p[0],p[1],8,'B')+C(p[0]+3,p[1]-2,7,'K')).join('')+E(100,84,6,28,'W')+L('M98 56C94 40 86 34 78 34M102 56C106 40 114 34 122 34',2.500),
  cuervo:()=>P('M150 52 178 60 152 68C150 96 128 116 96 118L40 140 62 112 22 118 66 86C74 60 92 34 122 32C138 32 148 40 150 52Z')+P('M66 86C90 78 116 84 124 104C104 114 82 112 62 112Z','A')+C(134,52,5,'W')+C(135,52,2.200,'K')+L('M104 118l-4 20M118 112l2 24',3.500,'B')+C(40,60,4,'B')+C(28,78,2.500,'B')+C(52,42,3,'B'),
  grimorio:()=>P('M100 58C78 44 48 44 28 52V126C50 118 80 120 100 132C120 120 150 118 172 126V52C152 44 122 44 100 58Z')+P('M100 64C80 52 54 52 36 58V116C56 110 82 112 100 122Z','W','opacity=".82"')+P('M100 64C120 52 146 52 164 58V116C144 110 118 112 100 122Z','W','opacity=".62"')+L('M48 72c14-3 28-1 40 5M48 86c14-3 28-1 40 5M48 100c14-3 28-1 40 5',2.500,'A')+ST(134,86,18,'A')+L('M100 48V18M78 42 64 20M122 42l14-22',3,'B'),
  chispa:()=>L('M20 126C60 130 70 80 98 92S130 80 124 60',10,'url(#G)','opacity=".45"')+L('M34 124C66 122 72 84 98 92S130 80 128 56',4)+C(132,48,28,'W','opacity=".18"')+C(132,48,16)+ST(132,48,24)+C(66,60,3,'B')+C(84,132,3,'B')+C(160,90,4,'B'),
  balsamo:()=>P('M84 30h32v26l24 44c8 18-4 34-20 34H80c-16 0-28-16-20-34l24-44Z')+P('M72 92h56l10 18c4 12-4 18-16 18H78c-12 0-20-6-16-18Z','B')+P('M80 20h40v12H80Z','A')+P('M100 78C108 92 112 98 112 105a12 12 0 0 1-24 0C88 98 92 92 100 78Z','W')+C(150,50,5,'B')+C(162,72,3,'B'),
  cerrojo:()=>L('M72 74V54a28 28 0 0 1 56 0v20',10,'url(#G)')+P('M56 70h88a8 8 0 0 1 8 8v44a14 14 0 0 1-14 14H62a14 14 0 0 1-14-14V78a8 8 0 0 1 8-8Z')+C(100,96,11,'K')+P('M95 100h10l5 22H90Z','K')+ST(100,96,30,'W',.1)+L('M30 60 14 50M170 60l16-10M26 104H8M174 104h18',3,'B'),
  cristal:()=>P('M100 14 122 60 100 138 78 60Z')+P('M100 14 100 138 78 60Z','W','opacity=".55"')+P('M52 50 68 82 50 132 34 84Z','A')+P('M52 50 50 132 34 84Z','W','opacity=".35"')+P('M148 44 166 80 150 128 132 78Z','A')+P('M148 44 150 128 132 78Z','W','opacity=".35"')+ST(122,34,14),
  brujula:()=>C(100,78,54)+C(100,78,44,'K')+L('M100 38v8M100 110v8M60 78h8M132 78h8',3,'B')+P('M120 46 108 86 100 78ZM120 46 92 70 100 78Z','W')+P('M80 110 92 70 100 78ZM80 110 108 86 100 78Z','A')+C(100,78,5,'B')+C(100,20,7,'B'),
  espejo:()=>P('M94 108h12l6 36H88Z','A')+E(100,66,42,50)+E(100,66,33,41,'K')+P('M100 26 88 58 104 70 90 106C74 98 67 82 67 66C67 44 82 26 100 26Z','W','opacity=".7"')+P('M106 27C122 32 133 48 133 66C133 86 118 104 98 107L112 70 97 56Z','B','opacity=".55"')+ST(144,24,12),
  rafaga:()=>L('M18 58H118c26 0 26-34 4-34-14 0-18 12-10 20',9,'url(#G)')+L('M34 82H152c24 0 26 34 4 34-14 0-18-10-12-18',9,'url(#G)')+L('M20 106h72c18 0 20 26 4 26-8 0-12-6-10-12',7,'B')+L('M50 40h34M60 96h60',3,'W','opacity=".7"')+P('M160 52l14-10-2 16ZM40 128l12 4-10 8Z','W'),
  reloj:()=>P('M58 16h84v12H58ZM58 124h84v12H58Z','B')+P('M66 28h68c0 26-18 34-26 48 8 14 26 22 26 48H66c0-26 18-34 26-48-8-14-26-22-26-48Z','A','opacity=".55"')+P('M74 36h52c-4 16-18 22-26 36-8-14-22-20-26-36Z')+P('M84 124c2-14 10-20 16-20s14 6 16 20Z','W')+[82,90,97].map(y=>C(100,y,2.200,'W')).join('')+L('M150 50a50 50 0 0 1 0 54l-8-6M50 104a50 50 0 0 1 0-54l8 6',3,'B'),
  tormenta:()=>P('M44 74a24 24 0 0 1 8-46C62 8 98 4 112 22c22-8 44 6 44 24 16 4 16 28-2 28Z')+P('M44 74a24 24 0 0 1 2-44c-4 22 40 30 110 22 6 8 4 22-2 22Z','A','opacity=".6"')+P('M84 70 62 108h16l-10 34 36-46H86l14-26ZM128 70l-14 28h12l-8 26 30-38h-16l10-16Z','W')+P('M52 78 42 98h9l-6 20 20-26H54l8-14Z','B'),
  nilda:()=>capa(ojos(100,64,8,3,'B'))+P('M56 108l44 10 44-10v26l-44 10-44-10Z','B')+L('M100 118v26',2,'A')+L('M66 116l26 6M66 124l26 6M108 122l26-6',2,'A')+ST(100,20,12),
  golem:()=>P('M66 42 100 22 136 40 146 70 172 82 168 124 144 128 142 140H60L56 128 30 122 30 82 56 70Z')+P('M66 42 100 22 136 40 128 52C110 40 96 60 80 50Z','#5fe0a4')+P('M30 82 56 70 58 84 38 96ZM146 70l26 12-8 14-20-12Z','#5fe0a4')+ojos(101,66,16,6)+L('M88 92l12 8 14-8M70 104l10 14M128 108l-8 14',3,'K')+ST(100,120,10,'B'),
  lengua:()=>P('M100 10C108 46 150 62 146 100C144 128 124 142 100 142S56 128 54 100C52 76 72 66 74 44C86 50 90 60 90 70C102 58 106 34 100 10Z')+P('M102 66C106 86 126 94 124 112C122 128 112 136 100 136S78 128 78 112C78 98 90 94 90 80C98 82 102 76 102 66Z','B')+P('M100 100C104 110 110 114 109 122a9 9 0 0 1-18 0C91 114 98 110 100 100Z','W')+C(156,48,4,'B')+C(44,60,3,'B')+C(164,80,2.500,'B'),
  farol:()=>L('M80 28a20 16 0 0 1 40 0',5,'B')+P('M66 44 80 28h40l14 16ZM62 122h76l6 14H56Z','A')+P('M68 44h64l6 78H62Z','url(#G)','opacity=".45"')+L('M70 44 64 122M130 44l6 78M100 44v14',4,'B')+C(100,90,30,'W','opacity=".2"')+P('M100 58C104 76 120 82 118 98a18 18 0 0 1-36 0C82 86 96 78 100 58Z')+P('M100 82C103 90 109 94 108 102a8 8 0 0 1-16 0C92 96 98 92 100 82Z','W'),
  meteoro:()=>P('M190 6 112 60 84 74 76 100 96 122 122 116 134 92Z','A','opacity=".75"')+P('M176 34 116 74 92 86 92 108 112 112 128 94Z','B')+C(78,104,32)+C(68,96,8,'K','opacity=".35"')+C(88,118,6,'K','opacity=".35"')+C(90,96,4,'K','opacity=".35"')+L('M20 60 44 76M30 134l14-8M12 98h24',3,'B'),
  salamandra:()=>L('M40 122C70 140 96 120 88 94S104 44 140 52',22,'url(#G)')+L('M40 122C30 116 24 104 30 92',9,'url(#G)')+E(148,50,20,15,'url(#G)')+L('M94 78l-22-8-8 8M96 104l22 8 4 12M118 60l-4-22 8-8M74 126l-6 14',6,'A')+C(154,45,3.500,'K')+[[60,124],[84,112],[89,92],[98,72],[116,58]].map(p=>C(...p,4,'B')).join('')+P('M150 34l6-14 5 14 8-10 0 16Z','B'),
  vesna:()=>L('M154 144V22',5,'B')+P('M154 4 164 30H144Z','W')+capa(ojos(100,66,8,3,'B'))+P('M72 60C70 34 84 22 100 14C116 22 130 34 128 60L112 50 100 54 88 50Z','B')+P('M100 14C96 4 108 0 120 6C112 8 108 12 100 14Z','A')+ST(100,108,16,'B'),
  ola:()=>P('M10 126C26 66 66 26 116 30C152 34 168 60 162 80C158 94 140 98 130 88C134 74 118 66 106 76C88 92 104 122 190 126V150H10Z')+P('M30 132C46 84 74 54 110 50C90 66 82 90 98 112C70 104 48 112 30 132Z','W','opacity=".5"')+C(168,44,5,'B')+C(152,22,3.500,'B')+C(182,66,3,'B')+L('M20 140h50M110 138h60',3,'W','opacity=".6"'),
  concha:()=>P('M100 130C60 116 32 88 40 54C50 26 78 20 100 20S150 26 160 54C168 88 140 116 100 130Z')+L('M100 128V24M96 126 70 28M104 126l26-98M92 124 46 46M108 124l46-78',3,'A')+P('M84 124h32l6 16H78Z','B')+C(100,96,11,'W')+L('M172 40c10 14 10 30 2 44M28 40c-10 14-10 30-2 44',3,'B'),
  estanque:()=>E(100,108,78,26)+E(100,108,56,17,'A')+E(100,108,34,10,'B')+E(100,108,14,4,'W')+P('M100 18C112 44 122 54 122 70a22 22 0 0 1-44 0C78 54 88 44 100 18Z')+P('M94 48c-6 10-9 15-8 24','none','stroke="W" stroke-width="4" stroke-linecap="round"')+ST(150,52,10),
  nutria:()=>P('M56 74C56 42 76 26 100 26S144 42 144 74C144 108 126 126 100 126S56 108 56 74Z')+C(62,42,11,'A')+C(138,42,11,'A')+E(100,96,28,20,'W','opacity=".85"')+E(100,86,9,6,'K')+ojos(100,68,20,5,'K')+L('M100 92v8M84 100l-24-4M84 106l-22 6M116 100l24-4M116 106l22 6',2.500,'K')+P('M88 128h24l4 20H84Z','B')+C(100,138,6,'W'),
  leviatan:()=>P('M126 90C118 40 150 18 170 30C184 40 180 58 164 58C152 56 150 66 154 90Z')+P('M22 96C24 50 74 50 76 96ZM74 98C78 64 114 64 118 98Z')+P('M22 96 6 70 30 78Z','A')+C(166,42,4,'K')+P('M158 28 166 10 172 28ZM42 60l6-14 8 13ZM90 70l6-12 7 12Z','B')+P('M0 96H200V150H0Z','A','opacity=".8"')+L('M14 108h60M92 116h80M30 130h70',3,'B'),
  susurro:()=>P('M44 150C30 90 60 26 108 24C150 24 164 70 142 98C130 112 142 130 162 134C128 146 104 134 100 116C94 132 100 142 110 150Z')+E(92,66,8,12,'K')+E(122,66,8,12,'K')+E(108,94,7,9,'K')+C(94,62,2.500,'B')+C(124,62,2.500,'B')+L('M22 60c14-6 14 10 28 4M18 92c10-4 12 6 22 2M160 46c10-6 14 4 24-2',3,'B'),
  tinta:()=>P('M64 84h72l12 40a14 14 0 0 1-14 16H66a14 14 0 0 1-14-16Z')+P('M76 68h48v18H76Z','B')+L('M88 70C84 40 52 48 56 26M100 70C102 44 92 36 104 14M112 70C120 48 150 54 142 28',9,'A')+C(56,24,6,'B')+C(105,14,6,'B')+C(141,26,6,'B')+P('M66 104h68l6 20c2 6-2 10-8 10H68c-6 0-10-4-8-10Z','K','opacity=".55"')+ST(100,116,10,'B'),
  eclipse:()=>C(100,75,58,'B','opacity=".18"')+C(100,75,50)+C(100,75,42,'K')+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return L(`M${100+58*Math.cos(a)} ${75+58*Math.sin(a)}L${100+(i%2?66:76)*Math.cos(a)} ${75+(i%2?66:76)*Math.sin(a)}`,3,'B');}).join('')+ST(136,42,20)+P('M78 75c10-14 34-14 44 0-10 14-34 14-44 0Z','A')+C(100,75,7,'W'),
  marioneta:()=>L('M60 8h80M70 8v22M130 8v18M100 8v12',3,'B')+L('M70 40v10M130 38v12M100 26v6',3,'B','stroke-dasharray="3 5"')+C(100,52,20)+ojos(100,50,8,3.500,'K')+L('M92 60h16',2.500,'K')+P('M84 74h32l8 36H76Z','A')+L('M84 80 58 64 54 48M116 80l28 12 4 18M88 110l-6 32M112 110l10 30',8,'url(#G)')+[[58,64],[144,92],[85,126],[117,126]].map(p=>C(...p,4,'W')).join('')+P('M80 38l20-20 20 20Z','B'),
  dama:()=>P('M100 58C86 58 82 72 84 84C64 104 50 130 44 150H156C150 130 136 104 116 84C118 72 114 58 100 58Z')+C(100,44,19,'B')+P('M78 46C76 18 124 18 122 46C130 66 128 80 122 90C118 70 116 50 104 34C96 46 82 52 80 90C72 80 70 64 78 46Z','A')+L('M80 18a20 20 0 0 0 40 0',5)+ojos(100,46,7,2,'K')+ST(100,104,12)+ST(70,132,7)+ST(128,128,8)+C(30,40,3,'B')+C(168,54,3,'B'),
  mapaest:()=>P('M36 30H152a12 12 0 0 1 12 12v70H52Z')+P('M36 30a12 12 0 0 0-12 12v12h24V42a12 12 0 0 0-12-12ZM52 112H176v8a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14Z','A')+L('M66 96 84 60 112 78 144 50',3,'K','stroke-dasharray="5 6"')+ST(66,96,9,'K')+ST(84,60,9,'K')+ST(112,78,9,'K')+ST(144,50,15,'K'),
  constelacion:()=>L('M34 110 62 58 104 76 132 30 170 52M104 76 124 122 74 126',3,'B')+[[34,110,12],[62,58,17],[104,76,22],[132,30,15],[170,52,12],[124,122,15],[74,126,10]].map(p=>C(p[0],p[1],p[2]*.8,'W','opacity=".15"')+ST(...p)).join(''),
  cometa:()=>P('M182 10 60 78 84 116Z')+P('M190 44 76 88 88 118Z','A','opacity=".7"')+P('M150 6 58 82 72 104Z','B','opacity=".6"')+C(64,100,28)+C(64,100,18,'W')+ST(64,100,42,'W',.12)+ST(150,112,9)+ST(34,40,8),
  carnero:()=>P('M76 50h48l10 38-18 44H84L66 88Z')+L('M78 54C50 30 20 50 30 80C38 100 66 94 60 76C56 66 46 70 48 76',11,'B')+L('M122 54C150 30 180 50 170 80C162 100 134 94 140 76C144 66 154 70 152 76',11,'B')+ojos(100,80,16,4.500,'K')+P('M90 118h20l-6 10h-8Z','K')+ST(100,58,14),
  astronomo:()=>capa(L('M84 62h32',7,'B'))+L('M112 108 170 44',12,'B')+L('M160 56 176 38',18,'A')+L('M124 98l-10 40M124 98l18 38',4,'A')+ST(182,20,12)+ST(100,20,8)+C(40,40,3,'B'),
  niebla:()=>[40,66,92,118].map((y,i)=>L(`M${14+i*8} ${y}c24-14 40 12 66 0s46 12 70 0 24 4 32 0`,11,i%2?'A':'url(#G)','opacity=".75"')).join('')+P('M56 78c20-28 68-28 88 0-20 28-68 28-88 0Z','K')+C(100,78,14,'B')+E(100,78,4,12,'K'),
  plomo:()=>L('M66 84a24 24 0 1 1 6 20',13,'url(#G)')+L('M118 104a24 24 0 1 1 20 14',13,'url(#G)')+[[92,100],[104,108]].map(p=>E(...p,11,7,'none','stroke="B" stroke-width="5" transform="rotate(30 100 104)"')).join('')+C(76,140,6,'A')+C(128,140,8,'A')+L('M70 40l-6-16M96 34l4-18M52 54 34 46',3,'B'),
  sed:()=>ST(100,76,62,'url(#G)',.34)+P('M100 14 92 58 110 72 94 96 102 138 114 98 128 74 108 58Z','K')+L('M150 118v16M164 104v20M42 120v14',4,'B')+C(150,140,3,'B'),
  espina:()=>L('M20 132C60 128 60 70 96 74S140 40 180 22',9,'url(#G)')+P('M52 116 34 92 64 104ZM74 88 60 56 86 78ZM104 76 112 110 118 68ZM138 52 126 22 150 44ZM150 44 172 66 160 36Z','B')+P('M112 116C116 124 120 128 119 133a7 7 0 0 1-14 0C105 128 109 124 112 116Z','B'),
  eco:()=>P('M100 20C70 20 66 60 62 88L46 112H154L138 88C134 60 130 20 100 20Z')+P('M108 18 96 52 114 68 98 112H116L128 72 112 54 120 26Z','K')+C(84,126,11,'B')+C(100,16,7,'A')+L('M30 44 14 34M28 70H8M170 44l16-10M172 70h20',4,'A'),
  escarcha:()=>Array.from({length:6},(_,i)=>`<g transform="rotate(${i*60} 100 76)">${L('M100 76V16M100 40 86 28M100 40l14-12M100 56l-10-9M100 56l10-9',5,'url(#G)')}</g>`).join('')+C(100,76,9,'B')
};
Object.assign(ART,{
  caldero:()=>L('M70 22c-8 10 8 16 0 26M100 14c-8 12 8 18 0 30M130 22c-8 10 8 16 0 26',4,'B','opacity=".7"')+P('M42 66C30 110 56 134 100 134S170 110 158 66Z')+E(100,66,60,14,'B')+E(100,66,48,9,'A')+C(82,64,5,'W')+C(110,67,7,'W','opacity=".7"')+C(124,62,3,'W')+L('M40 82a16 16 0 0 0-4 24M160 82a16 16 0 0 1 4 24',5,'B')+L('M66 130l-8 14M134 130l8 14',8,'A')+P('M60 88c4 20 16 32 32 36-24 0-38-14-32-36Z','W','opacity=".35"'),
  gato:()=>P('M60 146C48 100 62 84 78 78L68 30 92 46h18l24-16-8 50c18 10 26 34 18 66Z')+P('M74 40l6 20 10-10ZM128 40l-6 20-10-10Z','A')+E(86,68,6,8,'K')+E(116,68,6,8,'K')+C(88,66,2,'W')+C(118,66,2,'W')+P('M97 78h8l-4 5Z','K')+L('M101 83v4M80 80l-22-4M80 85l-20 4M122 80l22-4M122 85l20 4',2,'W')+L('M144 140c30 0 34-34 18-46',10,'url(#G)')+P('M88 100c4 20 20 20 24 0-6 6-18 6-24 0Z','W','opacity=".6"'),
  rata:()=>L('M150 118c30 4 40-20 24-34-10-8-24 0-18 12',7,'A')+P('M36 118C30 84 62 62 104 66 140 70 160 92 156 122Z')+P('M22 108C22 88 44 74 66 78L78 118C60 124 30 122 22 108Z')+C(66,72,15)+C(66,72,8,'A')+C(88,68,12)+C(46,96,4.5,'K')+C(47.500,94.500,1.600,'W')+C(22,107,4,'A')+L('M30 108L8 100M30 112L8 114M32 116L14 126',2,'W')+P('M60 118h18l-4 12H56ZM124 120h20l-2 12h-20Z','A')+E(110,96,26,14,'W','opacity=".22"'),
  lechuza:()=>P('M100 24C60 24 54 60 56 90 58 122 78 138 100 138S142 122 144 90C146 60 140 24 100 24Z')+P('M60 40 56 14 84 30ZM140 40l4-26-28 16Z')+P('M100 62C84 40 62 50 66 70 70 88 92 88 100 74 108 88 130 88 134 70 138 50 116 40 100 62Z','W')+C(82,66,10,'K')+C(118,66,10,'K')+C(85,63,3.500,'W')+C(121,63,3.500,'W')+P('M94 74h12l-6 12Z','B')+P('M56 84C44 104 52 126 68 132 60 116 62 100 56 84ZM144 84c12 20 4 42-12 48 8-16 6-32 12-48Z','A')+L('M84 100l6 6 6-6M104 100l6 6 6-6M92 114l8 7 8-7',3,'W'),
  pluma:()=>P('M158 18C96 20 58 60 60 112L46 136l6 4 14-22C120 120 154 84 158 18Z')+P('M158 18C120 40 84 76 66 118 120 120 154 84 158 18Z','W','opacity=".45"')+L('M62 120C84 82 110 54 142 34',3.500,'A')+L('M30 124c8-6 8-14 2-20M170 120c-8-6-8-14-2-20M100 142c6-6 4-12 0-16',3,'B')+ST(40,60,10)+ST(166,76,7),
  jarra:()=>P('M52 50h80v78a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14Z')+L('M132 70h16a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12h-16',9,'url(#G)')+P('M44 54c-6-16 10-26 22-20 6-14 30-14 36 0 12-8 32 0 38 12 6 14-8 20-16 14-6 10-20 10-26 0-8 8-20 8-26 0-10 10-26 6-28-6Z','W')+L('M70 74v50M92 74v50M114 74v50',6,'A','opacity=".6"')+C(150,30,4,'B')+C(34,34,3,'B'),
  escoba:()=>L('M182 24 84 92',8,'B')+P('M92 78 104 96 60 138C40 144 22 132 16 122 26 120 40 100 60 92Z')+L('M88 92 34 124M96 98 50 134M80 86 26 118',3,'A')+L('M90 80l14 18',7,'W')+L('M120 30h30M104 50h22M150 90h30',3,'W','opacity=".7"'),
  espada:()=>P('M94 8h12l6 82h-24Z','W')+P('M100 4 112 90H100Z','B')+P('M60 88h80v12H60Z')+C(58,94,9)+C(142,94,9)+P('M92 100h16v30H92Z','A')+C(100,138,10)+P('M100 86l8 8-8 10-8-10Z','#e2213c')+L('M60 30 44 18M140 30l16-12M56 60H36M144 60h20',3,'B'),
  escudo:()=>P('M100 12 154 32V74C154 108 130 128 100 142 70 128 46 108 46 74V32Z','url(#G)','opacity=".55"')+P('M100 12V142C70 128 46 108 46 74V32Z','W','opacity=".25"')+`<path d="M100 12 154 32V74C154 108 130 128 100 142 70 128 46 108 46 74V32Z" fill="none" stroke="W" stroke-width="5"/>`+ST(100,74,36)+L('M22 50l12 6M20 92l14-4M178 50l-12 6M180 92l-14-4',4,'B'),
  serpiente:()=>L('M40 134C90 146 150 134 142 108S70 104 72 80 128 70 124 44',20,'url(#G)')+E(122,40,22,16)+C(116,35,4,'K')+C(132,36,4,'K')+L('M124 54v12M124 66l-6 8M124 66l6 8',3,'#ff5f86')+L('M60 130c30 6 60 2 70-8M86 94c14 4 30 6 44 8',3,'W','opacity=".55"'),
  fenix:()=>P('M100 60C70 10 26 20 10 44 40 42 52 58 62 74 46 72 36 80 32 92 60 86 80 96 92 104L70 146 100 124 130 146 108 104C120 96 140 86 168 92 164 80 154 72 138 74 148 58 160 42 190 44 174 20 130 10 100 60Z')+P('M100 40a14 14 0 0 1 14 14c0 20-6 40-14 60-8-20-14-40-14-60a14 14 0 0 1 14-14Z','B')+C(105,52,2.800,'K')+P('M113 52l12 4-12 4Z','A')+L('M96 40l-6-14M100 38V20M104 40l8-13',3,'B'),
  bola:()=>C(100,68,50,'url(#G)','opacity=".8"')+C(100,68,50,'W','opacity=".15"')+P('M62 74C74 54 92 84 108 66S134 58 140 70C136 96 118 108 100 108S66 96 62 74Z','B','opacity=".6"')+ST(104,56,18)+ST(82,84,8)+L('M70 44c6-10 14-14 22-16',5)+P('M62 116h76l12 24H50Z','A')+P('M70 110h60v10H70Z','B')
});
let artN=0;
function art(id){ const d=D[id],[A,B,K]=TONO[d.k], g='g'+(artN++); let s=[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7); const R=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
  let bg=''; for(let i=0;i<16;i++) bg+=C((R()*200).toFixed(),(R()*110).toFixed(),(R()*1.300+.4).toFixed(1),'#fff',`opacity="${(R()*.6+.2).toFixed(2)}"`);
  const y=36+R()*24; for(let i=0;i<3;i++){ const q=y+i*17,k=R()*26-13; bg+=`<path d="M-10 ${q}C40 ${q-24+k} 80 ${q+26} 120 ${q-6}S190 ${q-20-k} 210 ${q+8}V${q+44}C170 ${q+24} 140 ${q+58} 100 ${q+36}S20 ${q+58} -10 ${q+40}Z" fill="url(#${g}v)" opacity="${.5-i*.12}"/>`; }
  bg+=P(`M-5 150V${118+R()*10}C30 ${98+R()*16} 60 ${124} 96 ${112+R()*8}S160 ${100+R()*16} 205 ${120}V150Z`,K,'opacity=".9"');
  const glyph=ART[d.a||id]().replaceAll('url(#G)',`url(#${g}f)`).replace(/"(A|B|K|W)"/g,(_,k)=>`"${{A,B,K,W:'#fff'}[k]}"`);
  return `<svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K}"/><stop offset="1" stop-color="${A}" stop-opacity=".75"/></linearGradient><linearGradient id="${g}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${B}" stop-opacity="0"/><stop offset=".6" stop-color="${A}"/><stop offset="1" stop-color="${B}" stop-opacity=".5"/></linearGradient><linearGradient id="${g}f" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${B}"/><stop offset="1" stop-color="${A}"/></linearGradient><radialGradient id="${g}h"><stop offset="0" stop-color="${B}" stop-opacity=".55"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></radialGradient></defs><rect width="200" height="150" fill="#05040c"/><rect width="200" height="150" fill="url(#${g}s)"/>${bg}<circle cx="100" cy="76" r="84" fill="url(#${g}h)"/>${glyph}</svg>`; }
