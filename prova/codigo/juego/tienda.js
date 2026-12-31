/* ═════════════ TIENDAS POR DENTRO ═════════════ ropa y escobas. Se ve al mago con lo que tocas puesto; nada es tuyo hasta que lo compras */
/* [pieza, nombre, precio]. Lo que no sale aquí (cara, túnica sencilla, pose, voz, tinta…) es de todos desde el principio */
const VENTA={
 ropa:[
  {k:'sombrero',t:'Sombreros',L:[['sombrero_1','Luna Colgante',180],['sombrero_2','Gran Hebilla',150],['sombrero_3','Viento Viejo',120],['sombrero_4','Calabaza',90],['sombrero_5','Bandana',60],['sombrero_6','Dos Puntas',160]]},
  {k:'acc',t:'Cuello y hombro',L:[['bufanda_1','Bufanda Tormenta',140],['bufanda_2','Bufanda Cometa',120],['bufanda_3','Pañuelo Estrella',90],['bufanda_4','Pañuelo Anillo',90],['bufanda_5','Cinta Ligera',50],['broche_1','Broche Aguja',130],['broche_2','Broche Brújula',160],['broche_3','Broche Creciente',140],['capa_1','Capa de Jirones',260]]},
  {k:'torso',t:'Túnicas',L:[['torso_2','Túnica Cruzada',200]]},
  {k:'gafas',t:'Gafas',L:[['gafas_1','Gafas Redondas',70]]}],
 escobas:[{k:'escoba',t:'Escobas',L:[['escoba_1','Caracola',250],['escoba_5','Horquilla',300],['escoba_2','Cornamenta',400],['escoba_4','Enredadera',500],['escoba_3','Media Luna',650]]}]};
const NVENTA=Object.fromEntries(Object.values(VENTA).flat().flatMap(g=>g.L.map(([id,n,p])=>[id,{n,p}])));
const mon_=n=>`${ic('luz')}<b>${n}</b>`, CANDADO='<svg class="cand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.500v2.500"/></svg>';
/* poner o quitar una pieza en un traje */
const llevas=(m,id)=>{ const [k,i]=id.split('_'); return k==='torso'?m.torso===i-1:(m[k]||0)===+i; };
function ponte(m,id,si=true){ const [k,i]=id.split('_'); if(k==='torso')m.torso=si?i-1:0; else { if(k==='bufanda'||k==='broche'||k==='capa')m.bufanda=m.broche=m.capa=0; m[k]=si?+i:0; } }
/* sonidos */
const SONT={ compra:()=>{ [0,.07,.13,.2].forEach((e,i)=>tono(1650+i*210+Math.random()*60,.16,{v:.05,tipo:'triangle',en:e})); campanas([784,988,1319,1568],.07,{en:.24,d:1,v:.055}); }, gana:()=>campanas([1319,1568,2093],.06,{d:.7,v:.045}),
 vuelo:{ llega:()=>{ soplo(300,2100,.62,{v:.16,q:1.2,a:.3}); soplo(1800,500,.4,{v:.07,q:2,en:.45}); }, salta:()=>{ soplo(500,1500,.2,{v:.12,q:1.4}); tono(150,.1,{f2:85,v:.13,tipo:'triangle'}); }, sienta:()=>{ tono(190,.12,{f2:105,v:.16,tipo:'triangle'}); tono(420,.07,{f2:330,v:.03,tipo:'sawtooth',vib:[27,22]}); campanas([1047,1319,1760],.06,{en:.05,d:.9,v:.035}); }, cambia:()=>{ soplo(700,2600,.42,{v:.15,q:1.3,a:.06}); soplo(300,1900,.45,{v:.10,q:1.2,en:.1,a:.25}); }, suelo:()=>{ tono(110,.13,{f2:55,v:.22,tipo:'triangle'}); soplo(700,200,.14,{v:.14,tipo:'lowpass'}); } } };
function tienda(cual){ limpia(); const vest=vestuario(); MUSICA.pon('crear'); escenario(false); const s=document.createElement('div'); s.className='scr tie'; s.id='crea'; $('#stage').append(s); $('#tools').classList.add('arr'); const p=sel.p[0],yo=p.mago,M=S3.magos[0],V=VENTA[cual],es=cual==='escobas'; let pes=V[0].k, toca=null, pr={...yo};
  const TI=TINTAS[yo.tinta].c; TI.forEach((c,i)=>s.style.setProperty('--c'+i,c)); vest.tinta(TI).catch(()=>{});
  S3.pon(1,{x:2600,ver:false}); M.dis=1; M.viste(pr); { const x=es?440:480; S3.base={x:x-370,y:688,w:740,h:149}; S3.pon(0,{x,y:746,s:1.46}); } S3.salta(0); M.avisa=q=>{ if(s.isConnected)SONT.vuelo[q]?.(); }; const guarda=()=>mem.set('mago2.0',JSON.stringify(p));
  s.innerHTML=`<button class="btn vol_" data-v>Volver al mercado</button><h2 class="tit">${es?'Escobas':'Ropa'}</h2><div class="bol_" role="status" aria-label="Tus monedas">${mon_(BOL.m)}</div><div id="panel">${V.length>1?'<div class="pest_ tpe_" role="tablist"></div>':''}<div id="ops"></div><div class="caja_" aria-live="polite"></div></div>`; const q=x=>s.querySelector(x);
  const pinta=()=>{ if(V.length>1)q('.tpe_').innerHTML=V.map(g=>`<button role="tab" aria-selected="${g.k===pes}" data-p="${g.k}">${g.t}</button>`).join(''); const g=V.find(x=>x.k===pes);
    q('#ops').innerHTML=`<div class="art_ ${es?'esc4':''}">${g.L.map(([id,n,pre])=>{ const mio=tengoO(id),pu=mio&&(es?yo.escoba===+id.split('_')[1]:llevas(yo,id)); return `<button class="op ar_ ${mio?'mia':''}" data-id="${id}" aria-pressed="${toca===id}"><img alt="" src="${mini(id,yo.tinta)}"><b>${n}</b><span class="pre ${!mio&&BOL.m<pre?'no':''}">${mio?(pu?(es?'La tuya':'Puesto'):'Lo tienes'):mon_(pre)}</span></button>`; }).join('')}</div>`; caja(); };
  const caja=()=>{ const c=q('.caja_'); if(!toca){ c.innerHTML=`<p>${es?'Toca una escoba para probarla':'Toca algo para probártelo'}</p>`; return; } const {n,p:pre}=NVENTA[toca],mio=tengoO(toca),pu=mio&&(es?yo.escoba===+toca.split('_')[1]:llevas(yo,toca)),f=pre-BOL.m;
    c.innerHTML=`<h3>${n}</h3>${mio?`<button class="btn ${pu?'':'pri'}" data-u ${pu&&es?'disabled':''}>${pu?(es?'Es tu escoba':'Quitar'):es?'Elegir esta escoba':'Ponértelo'}</button>`:f>0?`<div class="falta">Te faltan ${mon_(f)}</div>`:`<button class="btn pri" data-c>Comprar ${mon_(pre)}</button>`}`; };
  /* se va probando sobre lo que ya llevas */ const prueba=id=>{ toca=id; if(es){ M.monta(+id.split('_')[1]); } else { pr={...yo}; ponte(pr,id); M.viste(pr); M.agita=1.6; } };
  const cuenta_=de=>{ const e=q('.bol_ b'),a=BOL.m,t0=performance.now(),id=juego; q('.bol_').animate([{scale:1},{scale:1.14},{scale:1}],{duration:380}); const paso=()=>{ if(id!==juego)return; const u=Math.min(1,(performance.now()-t0)/600); e.textContent=Math.round(de+(a-de)*(1-(1-u)**3)); if(u<1)setTimeout(paso,30); }; paso(); };
  s.onclick=e=>{ const b=e.target.closest('button'); if(!b)return; const d=b.dataset; if('v' in d){ S.carta(); M.avisa=null; mercado(); return; }
    if(d.p){ pes=d.p; toca=null; pr={...yo}; M.viste(pr); S.carta(); pinta(); q(`[data-p=${pes}]`)?.focus({preventScroll:true}); return; }
    if(d.id){ if(toca!==d.id||es&&!M.vu)prueba(d.id); S.carta(); }
    else if('c' in d){ const {p:pre}=NVENTA[toca],de=BOL.m; if(tengoO(toca)||de<pre)return; BOL.m-=pre; BOL.c[toca]=1; es?yo.escoba=+toca.split('_')[1]:ponte(yo,toca); guardaBol(); guarda(); SONT.compra(); M.fl=.6; M.brillo=4; M.agita=2; cuenta_(de); }
    else if('u' in d){ if(es)yo.escoba=+toca.split('_')[1]; else { const pu=llevas(yo,toca); ponte(yo,toca,!pu); pr={...yo}; M.viste(pr); M.agita=1.6; if(pu)toca=null; } guarda(); S.turno(); }
    const f=d.id?`[data-id=${d.id}]`:null; pinta(); (f?q(f):q('.caja_ button:not(:disabled)'))?.focus({preventScroll:true}); }; pinta(); }
