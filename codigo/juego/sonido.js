/* ═════════════ SONIDO ═════════════ todo sintetizado: ruido filtrado, campanas y un poco de eco */
let AC=null, SAL=null, RUI=null, son=mem.get('son')!=='0';
let CALLA=false;
function audio(){ if(!son||SIM||CALLA)return null; try{ if(!AC){ AC=new AudioContext(); const c=AC.createDynamicsCompressor(),g=AC.createGain(),w=AC.createGain(),v=AC.createConvolver(),n=AC.sampleRate*1.7|0,b=AC.createBuffer(2,n,AC.sampleRate); for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2;} v.buffer=b; g.gain.value=.85; w.gain.value=.30; g.connect(c); g.connect(v).connect(w).connect(c); c.connect(AC.destination); SAL=g; RUI=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate); const r=RUI.getChannelData(0); for(let i=0;i<r.length;i++)r[i]=Math.random()*2-1; } if(AC.state==='suspended')AC.resume(); return AC; }catch{return null;} }
const env=(g,t,v,a,d)=>{ g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(Math.max(.0002,v),t+a); g.gain.exponentialRampToValueAtTime(.0001,t+a+d); };
function tono(f,d=.2,{tipo='sine',v=.12,en=0,f2,a=.008,vib}={}){ const c=audio(); if(!c)return; const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+en; o.type=tipo; o.frequency.setValueAtTime(f,t); if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d); if(vib){const l=c.createOscillator(),q=c.createGain();l.frequency.value=vib[0];q.gain.value=vib[1];l.connect(q).connect(o.frequency);l.start(t);l.stop(t+d+.1);} env(g,t,v,a,d); o.connect(g).connect(SAL); o.start(t); o.stop(t+a+d+.05); }
function soplo(f,f2,d=.3,{v=.25,en=0,q=1.2,a=.02,tipo='bandpass'}={}){ const c=audio(); if(!c)return; const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+en; s.buffer=RUI; s.loop=true; b.type=tipo; b.Q.value=q; b.frequency.setValueAtTime(f,t); b.frequency.exponentialRampToValueAtTime(f2,t+a+d); env(g,t,v,a,d); s.connect(b).connect(g).connect(SAL); s.start(t,Math.random()); s.stop(t+a+d+.05); }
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
