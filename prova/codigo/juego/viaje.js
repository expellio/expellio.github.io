/* ═════════════ DEL MENÚ AL MERCADO ═════════════
   La cámara baja por el hueco entre las dos montañas, pasa por debajo de las raíces y sigue hacia el pueblo iluminado del fondo, entre nubes, hasta que la calle se abre delante.
   Es una cámara de verdad: cada capa tiene su distancia (las montañas están a 1) y crece y se aparta según lo cerca que pasas. z = lo que has avanzado; y = lo que has bajado */
const VIAJA_=(()=>{ let quita=[]; const T=3.1, FIN=1.9, BAJA=290, CALLE=3.5, X0=800, Y0=450;
  const io=x=>x<.5?.5*(2*x)**2.3:1-.5*(2-2*x)**2.3, tr=(t,a,d)=>Math.max(0,Math.min(1,(t-a)/d)), su=x=>x*x*(3-2*x);
  function corta(){ ANTES_=null; S3.pan=0; for(const f of quita)f(); quita=[]; }
  function va(s){ corta(); juego++; const id=juego,A=$('#stage'),[M,R]=S3.magos;
    /* se acaba el baile: ni hechizos en el aire ni a medio lanzar */ S3.mags.forEach(a=>{ a.fx.forEach(f=>f.corta=1); a.golpe=0; }); for(const m of [M,R]){ m.cola=[]; m.tz=null; m.suelta=null; m.ocupado=false; m.esc=0; m.para=false; m.gesto='guardia'; m.de=cop(m.ob); m.t=0; m.vel=1; m.vel2=0; m.fuera=1; } CALLA=false; CINE.limpia();
    s.classList.add('vuela'); A.classList.add('viaja'); MUSICA.pon('mercado'); const J=mercado(true); J.style.opacity=0; const noche=document.createElement('div'); noche.className='nocv_'; J.before(noche); quita.push(()=>noche.remove());
    /* nubes que se cruzan por el camino */ const nubes=[[1.85,-170,.62],[2.35,140,.66],[2.8,-60,.60]].map(([d,x,o],i)=>{ const e=document.createElement('img'); e.src=window.FONDO.nubes; e.alt=''; e.className='nub_'; if(i%2)e.style.transform='scaleX(-1)'; A.append(e); quita.push(()=>e.remove()); return {e,d,x,o}; });
    const capas=[['#tres',1],['#title',1],['#fx',1],['#arboles',1.45],['#pueblo',3.3],['#nubes',7],['#auro',12],['#estr',20]].map(([q,d])=>[q==='#title'?s:$(q),d]).filter(x=>x[0]);
    for(const [e] of capas){ const st=e.style, a=[st.transformOrigin,st.transition]; st.transition=e.classList.contains('capa')?'opacity .8s':'none'; st.transformOrigin=e.id==='tres'||e.id==='fx'?'50% 50%':`${X0-e.offsetLeft}px ${Y0-e.offsetTop}px`; quita.push(()=>{ st.translate=st.scale=st.visibility=''; [st.transformOrigin,st.transition]=a; }); }
    quita.push(()=>{ A.classList.remove('viaja'); M.fuera=R.fuera=0; J.style.opacity=J.style.scale=J.style.willChange=''; });
    /* si no quieres esperar, un toque te lleva */ const salta=()=>{ if(id===juego&&ANTES_)mercado(); }, tecla=e=>{ if(e.key==='Escape'||e.key==='Enter'||e.key===' '){ e.preventDefault(); salta(); } }, h=setTimeout(()=>{ A.addEventListener('pointerdown',salta); addEventListener('keydown',tecla); },300); quita.push(()=>{ clearTimeout(h); A.removeEventListener('pointerdown',salta); removeEventListener('keydown',tecla); });
    soplo(220,900,2.6,{v:.15,q:.7,a:1.3}); soplo(700,2200,1.1,{v:.07,q:1.1,en:.55,a:.5}); let t=0,paso=0;
    ANTES_=dt=>{ t+=Math.min(dt,.05); const z=FIN*io(tr(t,0,T)), y=BAJA*su(tr(t,.05,1.35));
      const pon=(e,d,x=0)=>{ const k=d/(d-z); e.style.translate=`${(x*k).toFixed(2)}px ${(-y*k/d).toFixed(2)}px`; e.style.scale=k.toFixed(4); return k; };
      for(const [e,d] of capas){ /* lo que ya queda detrás se deja de pintar */ if(d-z<d/5.2){ if(e.style.visibility!=='hidden'){ e.style.visibility='hidden'; if(e.id==='tres'){ M.ver=R.ver=false; S3.pan=3000; } } } else pon(e,d); }
      for(const n of nubes){ const q=n.d-z; if(q<.12){ n.e.style.opacity=0; continue; } const k=n.d/q; n.e.style.translate=`${(n.x*k*.4).toFixed(1)}px ${(-y*k/n.d*.5).toFixed(1)}px`; n.e.style.scale=(k*.62).toFixed(3); n.e.style.opacity=(n.o*su(tr(z,n.d-1.25,.6))*su(tr(q,.14,.5))*(1-su(tr(t,T-.95,.8)))).toFixed(3); }
      /* la calle ya venía creciendo con el pueblo; al llegar está a su tamaño */ const c=(CALLE-FIN)/(CALLE-z); J.style.scale=c.toFixed(4); J.style.opacity=su(tr(c,.70,.17)).toFixed(3); /* arriba se funde con el cielo y la noche se cierra alrededor, para que no se note ningún borde */ J.style.setProperty('--b',Math.round(700*(1-c))+'px'); noche.style.opacity=su(tr(c,.74,.22)).toFixed(3);
      if(paso<1&&z>1.05){ paso=1; campanas([784,988,1175,1568],.12,{d:1.4,v:.03}); }
      if(t>=T){ s.remove(); J.classList.add('llego'); corta(); escenario(false); AURORA.pon(false); LOGO.quita(); } }; }
  return { va, corta, puede:()=>!quieto&&S3.monte&&!!S3.magos[0].o }; })();
