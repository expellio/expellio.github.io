/* ═════════════ CUENTA Y PERFIL ═════════════
   Todo lo que un jugador consigue sale por CUENTA.progreso() en un solo paquete y vuelve a entrar por CUENTA.aplica().
   Hoy el invitado se guarda en este navegador; cuando haya sesión, ese mismo paquete irá a la base de datos. */
const EST=(()=>{ let e={}; try{e=JSON.parse(mem.get('est')||'{}');}catch{} return {duelos:0,victorias:0,racha:0,mejor:0,amigo:0,usos:{},...e}; })();
const CUENTA={ tipo:null, get dentro(){ return !!this.tipo; },
  entra(t){ this.tipo=t; }, sale(){ this.tipo=null; },
  progreso(){ return {v:1,magos:sel.p,mazos:COL.maz,cartas:COL.c,sobres:COL.sob,estadisticas:EST}; },
  aplica(p){ if(p?.v!==1)return false; const c=JSON.parse(JSON.stringify(p)); (c.magos||[]).forEach((m,i)=>{ if(sel.p[i])Object.assign(sel.p[i],m); }); Object.assign(COL,{maz:c.mazos||COL.maz,c:c.cartas||COL.c,sob:c.sobres??COL.sob}); Object.assign(EST,c.estadisticas||{}); this.guarda(); return true; },
  guarda(){ mem.set('est',JSON.stringify(EST)); guardaCol(); sel.p.forEach((p,i)=>mem.set('mago2.'+i,JSON.stringify(p))); },
  usa(id){ EST.usos[id]=(EST.usos[id]||0)+1; },
  acaba(gana,amigo){ if(amigo)EST.amigo++; else { EST.duelos++; if(gana){ EST.victorias++; EST.racha++; EST.mejor=Math.max(EST.mejor,EST.racha); } else EST.racha=0; } this.guarda(); } };
function verPerfil(){ limpia(); MUSICA.pon('crear'); escenario(false); const s=document.createElement('div'); s.className='scr'; s.id='perfil'; $('#stage').append(s); $('#tools').classList.add('arr'); const p=sel.p[0],M=S3.magos[0];
  S3.pon(1,{x:2600,ver:false}); M.dis=1; M.viste(p.mago); S3.pon(0,{x:430,y:800,s:1.6}); S3.salta(0); const n=COLECC.filter(tengo).length, pc=EST.duelos?Math.round(EST.victorias/EST.duelos*100)+' %':'–', fav=Object.entries(EST.usos).filter(([k])=>D[k]&&!D[k].ini).sort((a,b)=>b[1]-a[1])[0];
  s.innerHTML=`<button class="btn vol_" data-v>Volver</button><div class="ficha"><div class="quien_"><h2>${limpio(p.nom)}</h2><span>Invitado</span></div><p>Tu progreso se guarda solo en este navegador.</p>
    <div class="cifras">${[[EST.duelos,'duelos'],[EST.victorias,'victorias'],[pc,'ganados'],[EST.mejor,'mejor racha']].map(([a,b])=>`<div><b>${a}</b><small>${b}</small></div>`).join('')}</div>
    <div class="datos"><div class="dato" style="--c:${CASAS[p.casa].c}">${escudo(p.casa)}<span><small>Bando</small><b>${CASAS[p.casa].n}</b></span></div><div class="dato" style="--c:${TIPO.ali.c}"><i>${art(p.fam)}</i><span><small>Mascota</small><b>${D[p.fam].n}</b></span></div><button class="dato" data-c style="--c:#6a5fb5">${ic('roba')}<span><small>Cartas</small><b>${n} de ${COLECC.length}</b></span></button><div class="dato" style="--c:${fav?colorDe(fav[0]):'#39324f'}">${fav?`<i>${dibujo(fav[0])}</i>`:ic('varita')}<span><small>Tu carta favorita</small><b>${fav?D[fav[0]].n:'Aún no tienes'}</b></span></div></div>
    <div class="opts"><button class="btn pri" data-m>Cambiar mi mago</button><button class="btn" data-s>Salir</button></div></div>`;
  s.onclick=e=>{ const b=e.target.closest('button'); if(!b)return; const d=b.dataset; S.carta(); if('v' in d)titulo(); else if('c' in d)coleccion(); else if('m' in d){ sel.amigo=false; crea(0,verPerfil); } else if('s' in d){ CUENTA.sale(); titulo(); } }; }
