/* ═════════════ SONIDO ═════════════ todo sintetizado: ruido filtrado, campanas y un poco de eco */
let AC=null, SAL=null, RUI=null, son=mem.get('son')!=='0';
let CALLA=false, RS=1; /* RS = a qué ritmo va el hechizo, para que el sonido caiga con el golpe */
function audio(){ if(!son||SIM||CALLA)return null; try{ if(!AC){ /* un poco de colchón: si el ordenador se entretiene dibujando, el sonido no se corta (eran los chasquidos) */ AC=new AudioContext({latencyHint:.07}); const c=AC.createDynamicsCompressor(),g=AC.createGain(),w=AC.createGain(),v=AC.createConvolver(),n=AC.sampleRate*1.2|0,b=AC.createBuffer(2,n,AC.sampleRate); for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2.5;} v.buffer=b; g.gain.value=.85; w.gain.value=.30; g.connect(c); g.connect(v).connect(w).connect(c); c.connect(AC.destination); SAL=g; RUI=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate); const r=RUI.getChannelData(0); for(let i=0;i<r.length;i++)r[i]=Math.random()*2-1; } /* dormido: se despierta, pero sin acumular sonidos que luego saldrían todos de golpe */ if(AC.state!=='running'){ AC.resume()?.catch?.(()=>{}); const n=performance.now(); AC.zz??=n; if(n-AC.zz>250&&!AC.startRendering)return null; } else AC.zz=undefined; return AC; }catch{return null;} }
/* siempre se programa un instante por delante: si empezara en el pasado, entraría de golpe */ const AHORA=(c,en)=>c.currentTime+.02+en/RS;
const env=(g,t,v,a,d)=>{ a=Math.max(.003,a); g.gain.value=0; g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(Math.max(.0002,v),t+a); g.gain.exponentialRampToValueAtTime(.0001,t+a+d); };
function tono(f,d=.2,{tipo='sine',v=.12,en=0,f2,a=.008,vib}={}){ const c=audio(); if(!c)return; const o=c.createOscillator(),g=c.createGain(),t=AHORA(c,en); o.type=tipo; o.frequency.setValueAtTime(f,t); if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d); if(vib){const l=c.createOscillator(),q=c.createGain();l.frequency.value=vib[0];q.gain.value=vib[1];l.connect(q).connect(o.frequency);l.start(t);l.stop(t+d+.1);} env(g,t,v,a,d); o.connect(g).connect(SAL); o.start(t); o.stop(t+a+d+.05); }
function soplo(f,f2,d=.3,{v=.25,en=0,q=1.2,a=.02,tipo='bandpass'}={}){ const c=audio(); if(!c)return; const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),t=AHORA(c,en); s.buffer=RUI; s.loop=true; b.type=tipo; b.Q.value=q; b.frequency.setValueAtTime(f,t); b.frequency.exponentialRampToValueAtTime(f2,t+a+d); env(g,t,v,a,d); s.connect(b).connect(g).connect(SAL); s.start(t,Math.random()); s.stop(t+a+d+.05); }
const campanas=(L,p=.06,o={})=>L.forEach((f,i)=>{tono(f,o.d||.5,{v:o.v||.07,en:(o.en||0)+i*p,tipo:'triangle'});tono(f*2.01,(o.d||.5)*.6,{v:(o.v||.07)*.4,en:(o.en||0)+i*p});});
const nota=(f,t=.18,tipo='sine',v=.12,d=0,f2)=>tono(f,t,{tipo,v,en:d,f2});
const S={ carta:()=>soplo(2600,900,.07,{v:.12}), luz:()=>campanas([1180,1570],.05,{d:.22,v:.06}), mal:()=>{tono(150,.12,{tipo:'square',v:.045});tono(120,.14,{tipo:'square',v:.045,en:.07});},
 /* la varita dibujando: un hilo de notas que sube, distinto para cada hechizo */
 traza:(id,d)=>{ const k=Object.keys(HECHIZOS).indexOf(id),E=[0,3,5,7,10,12,15,17],b=330*2**((k*5%12)/12),n=Math.max(4,Math.round(d*14)); for(let i=0;i<n;i++)tono(b*2**(E[(i*(1+k%3)+k)%8]/12)*(1+i/n*.5),.16,{v:.028+.03*i/n,en:i*d/n,tipo:'triangle'}); soplo(900,5200,d,{v:.05,q:3,a:d*.8}); },
 imp:n=>{ tono(170,.22,{f2:42,v:.30,tipo:'triangle'}); soplo(900,160,.18+n*.05,{v:.26}); if(n>2)soplo(300,60,.5,{v:.34,tipo:'lowpass'}); },
 vida:()=>campanas([523,659,784],.08,{v:.06}), sombra:()=>{tono(180,.5,{tipo:'sawtooth',v:.05,f2:90});tono(190,.5,{f2:85});}, turno:()=>campanas([392,587],.10,{d:.4,v:.07}),
 escudo:()=>{ tono(330,.7,{v:.11}); tono(495,.6,{v:.07,tipo:'triangle'}); soplo(500,3200,.22,{v:.10,q:2}); }, bloqueo:()=>{ campanas([1180,1570],.02,{d:.5,v:.11}); tono(220,.3,{f2:140,v:.16,tipo:'triangle'}); soplo(4200,1500,.12,{v:.16}); },
 /* el logo: aire que crece, un golpe grave y una cola suave. Sin notas, para no chocar con la música */
 sube:()=>{ soplo(180,2600,.16,{v:.34,q:.7,a:1.1}); soplo(3000,8500,.12,{v:.10,q:.8,a:1.15}); tono(38,.2,{f2:60,v:.22,a:1.05}); },
 logo:()=>{ tono(78,2.4,{f2:31,v:.62,a:.012}); tono(52,3,{f2:29,v:.34,a:.05}); soplo(420,70,1.5,{v:.5,q:.5,a:.01,tipo:'lowpass'}); soplo(5200,1100,2.6,{v:.13,q:.5,a:.12}); soplo(9000,5200,3.2,{v:.05,q:.9,a:.5}); },
 perfecto:()=>{ campanas([784,1175,1568,2349],.035,{d:.8,v:.12}); soplo(700,7200,.3,{v:.16,q:2}); tono(110,.4,{f2:330,v:.14,tipo:'sawtooth'}); }, combo:()=>campanas([523,784,1047,1568],.045,{d:.6,v:.10}),
 stun:()=>{ tono(900,1.1,{f2:90,v:.10}); soplo(1500,120,1.2,{v:.20,a:.1}); tono(70,.6,{f2:30,v:.34,en:1.15,tipo:'triangle'}); soplo(240,60,.7,{v:.4,en:1.15,tipo:'lowpass'}); }, fin:()=>campanas([523,659,784,1047,1319],.12,{d:1.1,v:.11}),
 sobre:()=>{ soplo(5200,900,.5,{v:.22,q:.7}); campanas([523,784,1047,1568],.07,{en:.25,d:.9,v:.08}); }, rara:r=>({c:()=>tono(520,.2,{v:.08,tipo:'triangle'}),r:()=>campanas([659,988],.06,{d:.6}),e:()=>campanas([587,880,1175,1760],.06,{d:.9,v:.09}),l:()=>{campanas([523,784,1047,1319,1568,2093],.07,{d:1.4,v:.11});soplo(400,6000,.9,{v:.14,a:.5});}})[r]?.() };
/* al soltarlo, cada hechizo suena a lo suyo */
const VOZ={
 tajo:()=>{ soplo(1300,7600,.13,{v:.34,q:2.4}); tono(2100,.35,{f2:1500,v:.06,tipo:'triangle'}); },
 reves:()=>[0,.10,.20].forEach((e,i)=>{ tono(700*1.33**i,.2,{f2:1500*1.33**i,v:.10,en:e,tipo:'triangle'}); soplo(2200,6200,.09,{v:.15,en:e}); }),
 arrebata:()=>{ tono(1500,.34,{f2:190,v:.13,tipo:'sawtooth'}); tono(2300,.22,{f2:420,v:.08,tipo:'square'}); soplo(5200,700,.26,{v:.26}); },
 llamarada:()=>{ soplo(260,1500,1.15,{v:.46,q:.7,a:.10}); soplo(120,420,1.1,{v:.4,tipo:'lowpass',a:.08}); for(let i=0;i<16;i++)soplo(3200,2200,.02,{v:.16*Math.random(),en:.1+Math.random()*1.1,q:5}); },
 cura:()=>{ campanas([392,494,587,784,988,1175],.13,{d:1.2,v:.075,en:.2}); tono(196,1.7,{v:.09,a:.4}); },
 escarchas:()=>{ for(let i=0;i<13;i++)tono(1700+Math.random()*3000,.4,{v:.035,en:i*.032,tipo:'triangle'}); soplo(7600,3000,.5,{v:.13,q:3}); tono(95,.28,{f2:50,v:.2,en:.28,tipo:'triangle'}); },
 vahido:()=>{ tono(620,1.1,{f2:230,v:.12,vib:[7,90]}); tono(930,1.0,{f2:330,v:.06,vib:[9,130],tipo:'triangle'}); },
 alba:()=>{ campanas([523,659,784,1047,1319,1568],.05,{d:1.5,v:.085}); soplo(1800,8200,.8,{v:.07,q:2,a:.3}); },
 torbellino:()=>{ soplo(240,1700,.65,{v:.42,q:2.6,a:.25}); soplo(1700,260,.8,{v:.36,q:2.6,en:.5}); tono(85,1.2,{f2:150,v:.12,vib:[6,20]}); },
 fulgor:()=>{ soplo(7000,900,.10,{v:.62,q:.5}); soplo(2200,80,1.4,{v:.6,tipo:'lowpass',en:.05}); tono(62,1.1,{f2:32,v:.3,tipo:'triangle',en:.04}); },
 marioneta:()=>{ for(const f of [220,277.2,329.6,440])tono(f,1.6,{v:.055,a:.25,tipo:'triangle',vib:[5,4]}); for(let i=0;i<5;i++)tono(300-i*14,.08,{v:.05,en:.35+i*.22,tipo:'square'}); },
 zarzal:()=>{ tono(58,1.25,{v:.17,tipo:'sawtooth',vib:[29,34]}); tono(233,1.2,{v:.06,tipo:'sawtooth',vib:[37,70]}); for(let i=0;i<12;i++)soplo(2600,5200,.03,{v:.28*Math.random()+.05,en:i*.1,q:2}); },
 ocaso:()=>{ tono(220,1.5,{f2:36,v:.32,tipo:'sawtooth'}); tono(311,1.3,{f2:52,v:.16,tipo:'square'}); soplo(6200,140,1.6,{v:.62,q:.5}); tono(1244,.9,{f2:932,v:.08,vib:[11,60]}); tono(46,1.8,{f2:26,v:.42,tipo:'triangle',en:.08}); } };

/* ── sonidos de los 28 hechizos ── piezas sueltas y luego cada uno, con los tiempos de su dibujo */
const SO={
 pum:(e,k=1)=>{ tono(150,.35+.2*k,{f2:34,v:Math.min(.5,.22+.12*k),tipo:'triangle',en:e}); soplo(1400,90,.35+.35*k,{v:Math.min(.6,.24+.16*k),tipo:'lowpass',en:e,a:.006}); soplo(5200,1200,.12,{v:.12+.08*k,en:e,a:.004}); },
 trueno:(e,k=1)=>{ soplo(7200,1100,.09,{v:.34+.16*k,q:.5,en:e,a:.003}); soplo(2100,70,.7+.5*k,{v:.32+.16*k,tipo:'lowpass',en:e+.03}); tono(66,.6+.4*k,{f2:30,v:.24,tipo:'triangle',en:e+.03}); },
 chis:(e,d,n=14)=>{ for(let i=0;i<n;i++)soplo(2600+Math.random()*3600,5200,.025,{v:.05+.17*Math.random(),en:e+Math.random()*d,q:2,a:.002}); },
 rayo:(e,d,f=220,v=.14)=>{ tono(f,d,{f2:f*.45,v,tipo:'sawtooth',en:e,a:.01}); tono(f*2.02,d*.8,{f2:f*1.1,v:v*.5,tipo:'square',en:e,a:.01}); soplo(5200,700,d,{v:v*1.7,q:.8,en:e,a:.01}); },
 carga:(e,d,f=120)=>{ tono(f,.12,{f2:f*3.6,v:.11,tipo:'sawtooth',en:e,a:d}); soplo(300,5200,.08,{v:.15,q:2.2,en:e,a:d}); },
 cadena:(e,d,n=11)=>{ for(let i=0;i<n;i++){const t=e+d*i/n+Math.random()*.02;tono(1500+Math.random()*1900,.05,{v:.035,tipo:'square',en:t,a:.002});soplo(4200,2600,.03,{v:.10,en:t,q:4,a:.002});} },
 rompe:(e,n=16)=>{ for(let i=0;i<n;i++)tono(1900+Math.random()*3800,.12+Math.random()*.3,{v:.035,en:e+Math.random()*.22,tipo:'triangle',a:.002}); soplo(8200,2600,.35,{v:.24,q:1.4,en:e,a:.004}); },
 zas:(e,v=.3)=>{ soplo(1200,7400,.12,{v,q:2.2,en:e,a:.02}); tono(1900,.2,{f2:900,v:.05,tipo:'triangle',en:e}); },
 fuego:(e,d)=>{ soplo(240,1500,d,{v:.42,q:.7,a:.10,en:e}); soplo(110,420,d,{v:.36,tipo:'lowpass',a:.08,en:e}); SO.chis(e+.05,d*.9,12); },
 aire:(e,d,v=.32)=>{ soplo(240,1800,d*.5,{v,q:2.4,a:d*.4,en:e}); },
 runa:(e,k)=>{ const f=[392,466,523,622,698,784,932,1047][k%8]; tono(f,.5,{v:.06,tipo:'triangle',en:e}); tono(f*1.5,.35,{v:.03,en:e}); } };
Object.assign(VOZ,{
 arcano:()=>{ SO.rayo(0,.45,420,.12); SO.pum(.14,.4); }, atadura:()=>{ SO.zas(0,.26); SO.aire(.24,.5,.2); tono(300,.22,{f2:900,v:.10,en:.66,tipo:'sawtooth'}); SO.rompe(.98,9); SO.pum(.80,.3); },
 empuje:()=>{ soplo(300,1800,.24,{v:.4,q:.8}); SO.pum(.26,1.1); }, espectral:()=>{ SO.zas(0,.2); tono(110,.9,{v:.13,tipo:'sawtooth',vib:[6,16]}); SO.aire(.2,.7,.3); SO.zas(.86,.34); SO.pum(.90,.9); },
 sello:()=>{ for(let i=0;i<4;i++)SO.runa(.24+i*.1,i*2); SO.carga(.5,.44,90); SO.fuego(.96,.6); SO.pum(.97,1); }, electro:()=>{ SO.trueno(0,.5); SO.chis(.1,.65,24); tono(120,.6,{v:.10,tipo:'sawtooth',vib:[34,60],en:.1}); },
 prision:()=>{ for(let i=0;i<12;i++)tono(1300+i*150,.35,{v:.035,en:.2+i*.028,tipo:'triangle'}); SO.aire(.58,.36,.22); SO.rompe(.96,26); SO.pum(.96,.9); },
 grilletes:()=>{ SO.cadena(0,.3,14); SO.pum(.27,.4); SO.cadena(.42,.4,7); tono(140,.5,{f2:320,v:.09,tipo:'sawtooth',en:.42}); SO.rompe(.95,12); SO.pum(.95,.7); },
 lazo:()=>{ SO.zas(0,.24); tono(420,.5,{f2:1200,v:.08,en:.24,tipo:'triangle',vib:[8,40]}); tono(1200,.25,{f2:400,v:.09,en:.68,tipo:'triangle'}); campanas([1175,1568,2093],.05,{en:.9,d:.6,v:.05}); },
 danza:()=>{ for(let i=0;i<9;i++)SO.zas(.06+i*.09-(i*i)*.002,.10+.02*i); SO.zas(.86,.36); SO.pum(.97,1.1); }, energia:()=>{ for(let i=0;i<6;i++)SO.runa(.05+i*.1,i); SO.carga(.1,.66,100); SO.rayo(.8,.6,260,.17); SO.pum(.92,1.1); },
 juicio:()=>{ soplo(120,300,.6,{v:.3,tipo:'lowpass',a:.3}); [.58,.98,1.38].forEach((e,i)=>SO.trueno(e,i===2?1.5:.8)); SO.chis(1.4,.6,14); }, ruptura:()=>{ SO.zas(0,.42); SO.rayo(.02,.3,520,.10); SO.pum(.32,1.3); SO.rompe(.36,18); },
 trampa:()=>{ SO.cadena(.04,.4,20); SO.pum(.4,.5); SO.cadena(.6,.55,9); tono(95,.7,{f2:260,v:.10,tipo:'sawtooth',en:.55}); SO.pum(1.26,1.4); SO.rompe(1.27,20); },
 perforante:()=>{ SO.carga(0,.6,240); [.1,.19,.27,.36,.44].forEach((e,i)=>tono(700+i*180,.18,{v:.06,en:e,tipo:'triangle'})); SO.rayo(.64,.55,880,.15); SO.pum(.72,1.1); campanas([1568,2093,2637,3136],.03,{en:.74,d:.9,v:.06}); },
 cortes:()=>{ [.12,.47,.84].forEach((e,i)=>{SO.zas(e,.36);SO.pum(e+.21,i===2?1.2:.5);}); }, espiral:()=>{ SO.aire(0,1.5,.42); tono(80,1.1,{f2:340,v:.12,tipo:'sawtooth',vib:[9,24],en:.1}); soplo(500,3200,.1,{v:.24,q:2.4,a:1.0,en:.2}); SO.pum(1.29,1.2); },
 simbolos:()=>{ for(let i=0;i<8;i++){SO.runa(.2+i*.065,i);SO.pum(.94+i*.058,.25);} SO.carga(.6,.34,110); SO.pum(1.41,1.7); campanas([523,622,784],.02,{en:1.42,d:1.1,v:.06}); },
 ejecucion:()=>{ for(let i=0;i<13;i++)SO.rayo(.02+i*.078,.11,500+(i%4)*130,.07); SO.rayo(1.08,.6,190,.18); SO.trueno(1.19,1.3); }, carmesi:()=>{ soplo(120,340,.6,{v:.32,tipo:'lowpass',a:.3}); for(let i=0;i<5;i++){tono(90+i*14,.3,{v:.08,tipo:'sawtooth',en:.06+i*.09,vib:[21,20]});SO.trueno(.86+i*.115,i===4?1.5:.5);} },
 carcel:()=>{ for(let i=0;i<9;i++)tono(i%2?1350:1010,.05,{v:.07,tipo:'square',en:.15+i*(.17-.004*i),a:.002}); tono(200,1.1,{f2:520,v:.08,en:.2,vib:[4,14]}); soplo(1800,200,.14,{v:.3,en:1.46}); SO.pum(1.61,1.9); SO.rompe(1.63,14); },
 fuegosol:()=>{ SO.fuego(0,.8); SO.carga(0,.74,80); soplo(400,2400,.2,{v:.36,en:.8,q:.8}); SO.pum(1.03,1.9); SO.fuego(1.04,1.1); }, impacto:()=>{ SO.carga(0,.95,60); SO.chis(.2,.75,12); SO.rayo(.97,.85,120,.26); SO.pum(1.06,2); SO.trueno(1.08,1); },
 aniquila:()=>{ SO.chis(0,.75,22); SO.carga(0,.72,90); SO.rayo(.74,1.35,150,.20); tono(70,1.25,{f2:300,v:.18,tipo:'sawtooth',en:.8,vib:[17,20],a:.2}); SO.chis(.9,1.1,20); SO.pum(2.0,2.3); SO.trueno(2.02,2); tono(44,2,{f2:24,v:.4,tipo:'triangle',en:2.02}); },
 serpentia:()=>{ SO.zas(0,.4); soplo(5200,7600,1.0,{v:.16,q:4,en:.05,a:.2}); soplo(6800,5200,.35,{v:.28,q:5,en:1.18}); SO.aire(.4,.9,.26); tono(75,.6,{f2:190,v:.13,tipo:'sawtooth',en:1.15}); SO.pum(1.62,.8); SO.pum(1.83,2.3); SO.trueno(1.85,1.4); },
 condena:()=>{ for(let i=0;i<5;i++)SO.runa(.08+i*.09,7-i); tono(55,1.4,{v:.18,tipo:'sawtooth',vib:[5,6],a:.3}); SO.cadena(.34,.45,22); SO.carga(1.0,.52,80); SO.rayo(1.54,.6,130,.22); SO.pum(1.71,2.3); SO.rompe(1.72,18); },
 furia:()=>{ SO.chis(0,1.05,30); SO.carga(0,1.05,70); SO.trueno(.35,.4); SO.trueno(.72,.5); [1.10,1.46,1.88].forEach((e,i)=>{SO.rayo(e,i===2?.7:.3,150,.24);SO.trueno(e+.07,i===2?2.2:1.1);}); SO.pum(1.96,2.4); tono(40,2.2,{f2:22,v:.42,tipo:'triangle',en:1.98}); } });
const suena=(h,v=1)=>{ RS=v; try{ (VOZ[h]||{luna:S.escudo}[h])?.(); }finally{ RS=1; } };
