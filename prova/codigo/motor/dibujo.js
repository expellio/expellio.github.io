/* ═════════════ TINTAS ═════════════ cinco colores: fondo, acento, medio, claro, luz */
const TINTAS = [
  { n: 'Aurora', c: ['#9055f5', '#f299ff', '#6085ff', '#66e0ff', '#e2f2ff'] },
  { n: 'Escarlata', c: ['#d02a4a', '#ffb35c', '#ff5f7a', '#ffd38a', '#fff0e0'] },
  { n: 'Esmeralda', c: ['#0f8f6a', '#b8ffd8', '#24b89a', '#7dffe0', '#effff8'] },
  { n: 'Zafiro', c: ['#2f55e9', '#a9b8ff', '#2f8fff', '#8df1ff', '#f1f8ff'] },
  { n: 'Ámbar', c: ['#c97a12', '#ffe39a', '#f0a52e', '#ffd873', '#fff8e2'] },
];
const ATLAS = { r: {}, listo: null };
/* ═════════════ DIBUJO ═════════════ máscara → tinta de colores + humo que se queda en el aire */
const SM = `float h2(vec2 p){ uvec2 u=uvec2(ivec2(floor(p)))*uvec2(1597334677u,3812015801u); uint n=(u.x^u.y)*1597334677u; n^=n>>15; n*=2246822519u; n^=n>>13; return float(n>>8)/16777215.; }
float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y); }
float sm(vec2 p){ return .66*ns(p)+.34*ns(mat2(1.6,1.2,-1.2,1.6)*p+5.2); }`;
/* fino: a cuánto se dibuja el mago por cada punto de pantalla; mg: resolución de los hechizos */
class Escena {
  an = 1600;
  fino = 1.5;
  mg = 1;
  constructor(cv) {
    const g = (this.g = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }));
    this.cv = cv;
    this.magos = [new Tinta(0), new Tinta(1)];
    this.hechizo = {
      x: 0,
      y: 0,
      color: {
        v: [1, 1, 1],
        set(c) {
          this.v = hex(c);
        },
      },
      position: { set() {} },
      intensity: 0,
    };
    if (!g) return;
    const V = `#version 300 es\nprecision highp float;`;
    const pr = (v, f) => {
      const p = g.createProgram();
      for (const [t, s] of [
        [g.VERTEX_SHADER, v],
        [g.FRAGMENT_SHADER, f],
      ]) {
        const o = g.createShader(t);
        g.shaderSource(o, s);
        g.compileShader(o);
        if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o) + s.slice(0, 80));
        g.attachShader(p, o);
      }
      g.linkProgram(p);
      const u = {};
      return { p, u: (n) => (u[n] ??= g.getUniformLocation(p, n)) };
    };
    this.pM = pr(
      V +
        `layout(location=0) in vec2 a;layout(location=1) in vec2 t;uniform vec4 uR;out vec2 v;void main(){v=t;gl_Position=vec4((a-uR.xy)/uR.zw*2.-1.,0,1);}`,
      V +
        `in vec2 v;uniform sampler2D uT;uniform float uSo;uniform vec2 uCl;out vec4 o;void main(){if(uSo>0.){float a=texture(uT,v,1.6).a*.6+texture(uT,v,3.).a*.4;o=vec4(0,0,0,smoothstep(.04,.62,a)*uSo);return;}o=texture(uT,v,-.7)*smoothstep(uCl.x,uCl.y,v.y);}`,
    );
    const VQ = V + `uniform vec4 uQ;out vec2 v;void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1);v=k;gl_Position=vec4(mix(uQ.xy,uQ.zw,k),0,1);}`;
    this.pr = pr;
    this.VQ = VQ;
    this.pD = pr(
      VQ,
      V +
        `in vec2 v;uniform sampler2D uT;uniform vec2 uP;out vec4 o;void main(){vec4 c=texture(uT,v)*.25;for(int i=0;i<4;i++){vec2 k=vec2(i&1,i>>1)*2.-1.;c+=texture(uT,v+k*uP)*.125+texture(uT,v+k.yx*vec2(1,-1)*uP*2.).rgba*.0625;}o=c;}`,
    );
    this.pT = pr(
      VQ,
      V +
        SM +
        `in vec2 v;uniform sampler2D uT,uB,uB2,uH;uniform vec4 uR;uniform vec2 uP,uTip,uLz;uniform vec3 uC[5],uN[2],uLc;uniform float uCa,uTi,uFl,uDi,uBr,uLi,uHu,uSe,uZ,uNi;out vec4 o;
   void main(){ vec2 r=uR.xy+v*uR.zw,q=r/1190.; vec4 m=texture(uT,v); float bl=texture(uB,v).a,b2=texture(uB2,v).a;
    /* disolución en tinta */ float di=1.,bo=0.; if(uDi>.012&&m.a>.0){ float nd=sm(q*7.+vec2(uSe,uTi*.3))*.62+.24*sm(q*24.+3.)+.14*ns(q*90.),k=uDi*1.25-.12; di=1.-smoothstep(nd-.10,nd+.02,k); bo=smoothstep(.09,.0,abs(nd-k-.03))*step(uDi,.985); }
    float A=m.a*di,L=m.a>.01?m.r/m.a:0.; if(uHu<.5&&A+bl+b2+bo<.003&&length(r-uTip)>700.) discard; vec3 c=texture(uH,v).rgb;
    vec4 vb=texture(uB,v); float Lb=vb.a>.05?vb.r/vb.a:L; float e=0.; vec2 fi=vec2(0.); float fp=0.; if(m.a>.01)for(int i=0;i<4;i++){vec2 d=vec2(i==0?1.:i==1?-1.:0.,i==2?1.:i==3?-1.:0.);e+=texture(uT,v+d*uP*2.2).a;vec2 k=texture(uT,v+d*uP).ra;fi+=k;fp+=k.x*.25;} float Lf=fi.y>.1?fi.x/fi.y:L; float luz=smoothstep(.06,.99,L+(L-Lb)*.85+(L-Lf)*1.1); /* tinta nítida: marca pliegues, costuras y grano con lo que tapa cada pieza, no solo con su gris */ if(uNi>.5){ float V=m.r*.5+fp*.5,gr=clamp((V-vb.r)*1.15+(m.r-fp)*.35,-.6,.30); luz=clamp(smoothstep(.18,.99,V)*.97+gr,0.,1.); luz=mix(luz,luz*luz*(3.-2.*luz),.55); } float rim=m.a*clamp(1.-e*.25,0.,1.)*1.6+m.a*smoothstep(.72,.25,bl)*.32;
    vec3 t=c*mix(.10,1.06,luz*luz*.62+luz*.38); t+=c*clamp(rim*di,0.,.8)*.30; t+=c*pow(luz,5.)*(.10+.10*uNi); float den=A*mix(.36,.97,luz);
    t=mix(t,vec3(1.),uFl*.75); t+=mix(uC[3],vec3(1.),.6)*bo*m.a*.5; den=max(den,bo*m.a*.8);
    float ld=length(r-uLz); t+=uLc*uLi*(.35+rim*2.4)*exp(-ld/330.)*A;
    if(uHu>.5){ /* la bruma nace a trozos, en cortinas lentas y sobre todo de medio cuerpo hacia arriba: nunca lo rodea entero */ float ve=smoothstep(.40,.78,ns(vec2(q.x*10.+uSe*3.1,q.y*2.+uTi*.16)))*(.25+1.5*smoothstep(.35,.75,ns(vec2(q.x*46.+uSe-uTi*.12,uTi*.30))))*mix(.30,1.,smoothstep(1050.,450.,r.y)); A*=.08+1.6*ve; c*=mix(vec3(1.),c,.75)*1.25; o=vec4(c*(.55+.6*luz)*A,A)*mix(.42,1.,smoothstep(.95,.35,luz))+vec4(c,1.)*bo*m.a*1.6; return; }
    vec3 g=c*(max(bl-m.a*.9,0.)*.20+b2*.13)*(1.-A)*mix(1.,.0,uDi); 
    float td=length(r-uTip)*uZ; vec3 pt=(uN[1]*exp(-td*td/22.)*1.3+uN[0]*(exp(-td/7.)*.75+exp(-td/26.)*.20))*uBr*(1.-uDi)*smoothstep(170.,30.,td);
    vec2 oq=smoothstep(vec2(0.),vec2(.07),v)*smoothstep(vec2(0.),vec2(.07),1.-v); g*=oq.x*oq.y; pt*=oq.x*oq.y; t*=uCa; g*=uCa; o=vec4(t*den+g+pt,min(1.,den+max(g.r,max(g.g,g.b))*.5)); }`,
    );
    this.pH = pr(
      VQ,
      V +
        SM +
        `in vec2 v;uniform vec4 uA;uniform vec3 uC[5];uniform float uTi,uSe;out vec4 o;
   vec3 humo(vec2 q){ float t=uTi*.13; vec2 p=q*vec2(2.7,1.7)+vec2(uSe,-t*1.2); p.y=-p.y; vec2 w=vec2(sm(p*1.1+vec2(t,1.7)),sm(p+vec2(8.3,-t*.9)))-.5; vec2 a=p*1.2+w*1.7;
    vec3 c=mix(mix(uC[0],uC[2],.42),uC[4],.42)*.90; c=mix(c,mix(uC[2],uC[4],.55),smoothstep(.30,.72,sm(a+2.3))); c=mix(c,mix(uC[0],uC[1],.45),smoothstep(.42,.74,sm(a*1.2+vec2(11.,4.)))*.85); c=mix(c,mix(uC[1],uC[4],.12),smoothstep(.50,.80,sm(a*1.15+vec2(5.,17.)))*.9); c=mix(c,mix(uC[3],uC[4],.30),smoothstep(.44,.78,sm(a*1.1+vec2(21.,9.)))*.9); c=mix(c,mix(uC[3],uC[2],.35)*.92,smoothstep(.54,.84,sm(a*1.25+vec2(31.,2.)))*.8); return c; }
void main(){o=vec4(humo(uA.xy+v*uA.zw),1.);}`,
    );
    this.pS = pr(
      VQ,
      V +
        SM +
        `in vec2 v;uniform sampler2D uT;uniform float uTi,uDt,uK;out vec4 o;void main(){vec2 q=v*vec2(1.78,1.);float e=.02;vec2 p=q*5.+vec2(0,-uTi*.35);float a=sm(p+vec2(0,e)),b=sm(p-vec2(0,e)),c=sm(p+vec2(e,0)),d=sm(p-vec2(e,0));vec2 w=vec2(a-b,d-c)/(2.*e);vec2 u=(w*.016+vec2(0,.052))*uDt;u.x/=1.78;vec4 s=texture(uT,v-u);vec2 h=vec2(1./640.,1./360.)*.7;s=s*.956+.011*(texture(uT,v-u+vec2(h.x,0))+texture(uT,v-u-vec2(h.x,0))+texture(uT,v-u+vec2(0,h.y))+texture(uT,v-u-vec2(0,h.y)));o=max(s*uK-.0003,0.);}`,
    );
    this.pC = pr(
      VQ,
      V +
        `in vec2 v;uniform sampler2D uT;out vec4 o;void main(){vec4 s=texture(uT,v);vec3 c=1.-exp(-s.rgb*1.35);o=vec4(c,max(c.r,max(c.g,c.b))*.85);}`,
    );
    this.vb = g.createBuffer();
    this.ib = g.createBuffer();
    this.vao = g.createVertexArray();
    this.vac = g.createVertexArray();
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER, this.vb);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, this.ib);
    g.enableVertexAttribArray(0);
    g.enableVertexAttribArray(1);
    g.vertexAttribPointer(0, 2, g.FLOAT, false, 16, 0);
    g.vertexAttribPointer(1, 2, g.FLOAT, false, 16, 8);
    const I = [];
    for (let m = 0; m < CAPAS.length; m++)
      for (let j = 0; j < NV; j++)
        for (let q = 0; q < NU; q++) {
          const a = m * (NU + 1) * (NV + 1) + j * (NU + 1) + q;
          I.push(a, a + 1, a + NU + 1, a + 1, a + NU + 2, a + NU + 1);
        }
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), g.STATIC_DRAW);
    this.ni = I.length;
    this.da = new Float32Array(CAPAS.length * (NU + 1) * (NV + 1) * 4);
    g.bindVertexArray(null);
    this.hdr = !!(g.getExtension('EXT_color_buffer_float') || g.getExtension('EXT_color_buffer_half_float'));
    this.hu = [this.rt(640, 360, true), this.rt(640, 360, true)];
    this.ca = [0, 1, 2, 3].map(() => this.rt(192, 144));
    this.cm = this.rt(256, 144);
    this.mags = [new Magia(this, 0), new Magia(this, 1)];
    this.mag = this.mags[0];
    for (const m of this.magos) m.al = (e) => this.mags[m.i].lanza(e, m);
    this.tam(1);
  }
  rt(w, h, f) {
    const g = this.g,
      t = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, t);
    f && this.hdr
      ? g.texImage2D(g.TEXTURE_2D, 0, g.RGBA16F, w, h, 0, g.RGBA, g.HALF_FLOAT, null)
      : g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
    for (const [a, b] of [
      [g.TEXTURE_MIN_FILTER, g.LINEAR],
      [g.TEXTURE_MAG_FILTER, g.LINEAR],
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
    ])
      g.texParameteri(g.TEXTURE_2D, a, b);
    const b = g.createFramebuffer();
    g.bindFramebuffer(g.FRAMEBUFFER, b);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0);
    return { t, b, w, h };
  }
  /* montañas: una sola imagen, reflejada para el otro lado, teñida con la tinta de cada mago */
  async cargaMonte(src) {
    const g = this.g,
      i = new Image();
    await new Promise((r, e) => {
      i.onload = r;
      i.onerror = () => e(Error('No carga la montaña'));
      i.src = src;
    });
    this.tMo = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, this.tMo);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i);
    g.generateMipmap(g.TEXTURE_2D);
    for (const [a, b] of [
      [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR],
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
    ])
      g.texParameteri(g.TEXTURE_2D, a, b);
    this.pMo = this.pr(
      this.VQ,
      `#version 300 es
precision highp float;` +
        SM +
        `in vec2 v;uniform sampler2D uT,uH;uniform vec4 uR;uniform vec3 uLc;uniform vec2 uLz;uniform vec3 uPie;uniform float uTi,uLi,uOn;out vec4 o;void main(){ vec4 m=texture(uT,v,-.6); if(m.a<.004)discard; float L=m.r/m.a; vec2 r=uR.xy+vec2(v.x*uR.z,v.y*uR.w),q=r/620.; vec3 c=texture(uH,v).rgb;
   float gr=ns(v*vec2(1231.,551.)*1.05),luz=smoothstep(gr*.35+.10,gr*.35+.75,L); float cima=smoothstep(.62,.02,v.y),ext=smoothstep(-.05,.55,v.x); vec3 k=c*mix(.07,.86,luz)*mix(.40,1.,cima)*mix(.60,1.,ext)*mix(.82,1.10,uOn);
   float s=length((r-uPie.xy)*vec2(1.,2.6)); k*=1.-.55*uPie.z*exp(-s*s/2600.); k+=uLc*uLi*(.12+luz*.55)*exp(-length(r-uLz)/190.); o=vec4(k,1.)*m.a; }`,
    );
  }
  /* base de piedra donde posa el mago al crearlo */
  async cargaBase(src) {
    const g = this.g,
      i = new Image();
    if (!g) return;
    await new Promise((r, e) => {
      i.onload = r;
      i.onerror = () => e(Error('No carga la base'));
      i.src = src;
    });
    const t = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, t);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i);
    g.generateMipmap(g.TEXTURE_2D);
    for (const [a, b] of [
      [g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR],
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
    ])
      g.texParameteri(g.TEXTURE_2D, a, b);
    this.pBa = this.pr(
      this.VQ,
      `#version 300 es
precision highp float;in vec2 v;uniform sampler2D uT,uH;uniform vec4 uPies;uniform vec3 uLuz;out vec4 o;void main(){ vec4 m=texture(uT,v,-.6); if(m.a<.004)discard; float L=m.r/m.a; vec3 c=texture(uH,vec2(.22+v.x*.55,.62+v.y*.2)).rgb; float luz=smoothstep(.10,1.,L); luz*=luz; float cen=exp(-pow((v.x-.5)*2.3,2.)),ar=smoothstep(.62,.40,v.y);
   vec3 k=c*mix(.05,.62,luz)*mix(.30,1.,cen)*mix(.55,1.,ar)+uLuz*.10*cen*ar*luz; float s=0.; for(int i=0;i<2;i++)s+=exp(-dot((v-vec2(uPies[i*2],uPies[i*2+1]))*vec2(17.,9.),(v-vec2(uPies[i*2],uPies[i*2+1]))*vec2(17.,9.))); o=vec4(k*(1.-.8*min(1.,s)),1.)*m.a; }`,
    );
    this.tBa = t;
  }
  pintaBase() {
    const b = this.base,
      m = this.magos[0];
    if (!b || !this.tBa || !m.o) return;
    const g = this.g,
      p = this.pBa,
      X = (x) => (x - 800) / (this.an / 2),
      Y = (y) => 1 - y / 450,
      pie = (q) => {
        const z = this.pantalla(m, q);
        return [(z.x - b.x) / b.w, (z.y - b.y) / b.h];
      };
    g.useProgram(p.p);
    this.tx(0, this.tBa, p.u('uT'));
    this.tx(1, this.ca[0].t, p.u('uH'));
    g.uniform4f(p.u('uPies'), ...pie([m.p.pI[0] + 20, 1236 + (m.alt || 0) * 1.6]), ...pie([m.p.pD[0] + 20, 1240 + (m.alt || 0) * 1.6]));
    g.uniform3fv(p.u('uLuz'), hex(m.nuc[0]));
    this.q(p, X(b.x), Y(b.y), X(b.x + b.w), Y(b.y + b.h));
  }
  pintaMonte(T) {
    const pn = this.pan || 0;
    if (!this.tMo || pn > 2100) return;
    const g = this.g,
      p = this.pMo,
      M = MONTE,
      L = this.hechizo;
    g.useProgram(p.p);
    this.tx(0, this.tMo, p.u('uT'));
    g.uniform1f(p.u('uTi'), T);
    g.uniform1f(p.u('uLi'), Math.min(1.4, L.intensity * 0.1));
    g.uniform3fv(p.u('uLc'), L.color.v);
    for (const m of this.magos) {
      const i = m.i,
        cx = (x) => (x - 800 - pn) / (this.an / 2),
        f = (x) => (i ? 1600 - x : x);
      g.uniform4f(p.u('uR'), M.x, M.y, M.w, M.h);
      g.uniform2f(p.u('uLz'), f(L.x), L.y);
      g.uniform3f(p.u('uPie'), m.o ? f(m.o.x + pn) : 0, m.o ? m.o.y : 0, m.ver && !m.cae ? 1 - m.dis : 0);
      this.tx(1, this.ca[2 + i].t, p.u('uH'));
      g.uniform1f(p.u('uOn'), m.on ?? 1);
      this.q(p, cx(f(M.x)), 1 - M.y / 450, cx(f(M.x + M.w)), 1 - (M.y + M.h) / 450);
    }
  }
  tam(d) {
    this.dpr = d;
    this.quQ = '';
    this.cv.width = Math.round(this.an * d);
    this.cv.height = Math.round(900 * d);
    for (const a of this.mags) a.tam(this.cv.width, this.cv.height);
    for (const r of this.ms || [])
      for (const k of r) {
        this.g.deleteTexture(k.t);
        this.g.deleteFramebuffer(k.b);
      }
    const u = this.monte ? 0.305 * 2500 : (this.grande ? 0.55 : 0.4) * 2360,
      w = Math.min(3200, Math.round(u * d * (this.monte ? this.fino : 1.15))),
      h = Math.round(w * (this.monte ? 0.744 : 0.83));
    this.ms = [0, 1].map(() => [this.rt(w, h), this.rt(w >> 2, h >> 2), this.rt(w >> 4, h >> 4)]);
  }
  async carga(src) {
    const g = this.g,
      im = await Promise.all(
        Object.entries(src).map(
          ([k, s]) =>
            new Promise((r, e) => {
              const i = new Image();
              i.onload = () => r([k, i]);
              i.onerror = () => e(Error('No carga ' + k));
              i.src = s;
            }),
        ),
      );
    let x = 18,
      y = 18,
      mh = 0;
    const W = 3072,
      G = 18;
    im.sort((a, b) => b[1].height - a[1].height);
    for (const [k, i] of im) {
      if (x + i.width + G > W) {
        x = G;
        y += mh + G;
        mh = 0;
      }
      ATLAS.r[k] = { x, y, w: i.width, h: i.height, i };
      x += i.width + G;
      mh = Math.max(mh, i.height);
    }
    const H = y + mh + G,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const E = this.atlas || 1;
    if (E < 1) {
      c.width = Math.round(W * E);
      c.height = Math.round(H * E);
    }
    const q = c.getContext('2d');
    if (E < 1) {
      q.scale(E, E);
      q.imageSmoothingQuality = 'high';
    }
    for (const [k, i] of im) q.drawImage(i, ATLAS.r[k].x, ATLAS.r[k].y);
    ATLAS.W = W;
    ATLAS.H = H;
    this.at = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, this.at);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, c);
    c.width = c.height = 1;
    g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  }
  pon(i, { x, y = 572, s = 1, ver = true }) {
    const m = this.magos[i];
    m.obj = { x, y, s: s * 0.338 };
    if (m.ver !== ver) m.o = null;
    m.ver = ver;
  }
  salta(i) {
    const m = this.magos[i];
    m.o = { ...m.obj };
    m.nuevo = true;
  }
  mascota() {}
  /* degradado de tinta en pequeño */ campo(t, a, col, se, T) {
    const g = this.g,
      p = this.pH;
    g.bindFramebuffer(g.FRAMEBUFFER, t.b);
    g.viewport(0, 0, t.w, t.h);
    g.disable(g.BLEND);
    g.useProgram(p.p);
    g.uniform4f(p.u('uA'), ...a);
    g.uniform3fv(p.u('uC'), col.flatMap(hex));
    g.uniform1f(p.u('uTi'), T);
    g.uniform1f(p.u('uSe'), se);
    this.q(p, -1, -1, 1, 1);
  }
  /* solo se dibuja el rectángulo donde hay algo */ corta(x0, y0, x1, y1) {
    const g = this.g,
      k = this.cv.height / 900,
      o = (this.an - 1600) / 2;
    g.enable(g.SCISSOR_TEST);
    g.scissor(Math.floor((x0 + o) * k), Math.floor((900 - y1) * k), Math.max(1, Math.ceil((x1 - x0) * k)), Math.max(1, Math.ceil((y1 - y0) * k)));
  }
  pantalla(m, p) {
    const s = m.o.s,
      d = m.i ? -1 : 1;
    return { x: m.o.x + d * (p[0] - 555) * s, y: m.o.y + (p[1] - 1246) * s };
  }
  punta(i) {
    const m = this.magos[i];
    if (!m.o) return { x: m.obj.x, y: m.obj.y - 230 };
    return this.pantalla(m, m.punta);
  }
  q(p, x0, y0, x1, y1) {
    this.g.uniform4f(p.u('uQ'), x0, y0, x1, y1);
    this.g.drawArrays(this.g.TRIANGLE_STRIP, 0, 4);
  }
  tx(n, t, l) {
    const g = this.g;
    g.activeTexture(g.TEXTURE0 + n);
    g.bindTexture(g.TEXTURE_2D, t);
    g.uniform1i(l, n);
  }
  paso(dt, T) {
    const g = this.g;
    if (!g || !this.at) return;
    dt = Math.min(0.05, Math.max(0, dt));
    const R = this.monte ? [-300, -540, 2500, 1860] : [-420, -620, 2360, 1960],
      /* un mago del todo desvanecido se mueve pero no se pinta */ nada = (m) => m.dis > 0.995 && m.disO > 0.995,
      vis = this.magos.filter((m) => m.ver && m.mallas && !nada(m));
    /* si no hay ningún mago a la vista ni magia en el aire (tienda de cartas, pociones), se queda la última imagen y se deja de trabajar hasta que algo cambie */ if (
      !this.monte &&
      !vis.length &&
      !this.mags.some((a) => a.fx.length)
    ) {
      const q = [this.cv.width, this.an, !!this.tBa, JSON.stringify(this.base), this.magos[0].nuc].join();
      if (q !== this.quQ) {
        this.quQ = q;
        this.quT = 0;
      } else if ((this.quT += dt) > 2.5) return;
    } else this.quQ = '';
    for (const m of this.magos) if (m.ver && m.mallas && nada(m)) m.paso(dt, T);
    g.disable(g.DEPTH_TEST);
    g.bindVertexArray(this.vac);
    for (const m of vis) this.campo(this.ca[m.i], [R[0] / 1190, R[1] / 1190, R[2] / 1190, R[3] / 1190], m.col, m.i * 7.3, T);
    /* el color de las montañas corre despacio: una cada fotograma basta */ const tu = (this.tu = (this.tu || 0) + 1);
    if (this.monte)
      for (const m of this.magos)
        if (tu < 4 || tu % 2 === m.i)
          this.campo(this.ca[2 + m.i], [m.i * 3 + T * 0.012, 0, 1.15, 0.52], m.col.length ? m.col : TINTAS[0].c, m.i * 4.1, T);
    for (const m of vis) {
      m.paso(dt, T);
      const d = this.da;
      let n = 0,
        bx0 = 1e9,
        bx1 = -1e9,
        by0 = 1e9,
        by1 = -1e9;
      m.mallas.forEach((a) => {
        for (let j = 0; j <= NV; j++)
          for (let q = 0; q <= NU; q++) {
            const v = a.q[j * (NU + 1) + q];
            const vx = v[0] - m.X,
              vy = v[1];
            if (vx < bx0) bx0 = vx;
            else if (vx > bx1) bx1 = vx;
            if (vy < by0) by0 = vy;
            else if (vy > by1) by1 = vy;
            d[n++] = vx;
            d[n++] = vy;
            d[n++] = (a.im.x + (a.im.w * q) / NU) / ATLAS.W;
            d[n++] = (a.im.y + (a.im.h * j) / NV) / ATLAS.H;
          }
      });
      m.caja = [bx0, by0, bx1, by1];
      const [M, B, B2] = this.ms[m.i];
      g.bindFramebuffer(g.FRAMEBUFFER, M.b);
      g.viewport(0, 0, M.w, M.h);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.enable(g.BLEND);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.useProgram(this.pM.p);
      g.uniform4f(this.pM.u('uR'), ...R);
      this.tx(0, this.at, this.pM.u('uT'));
      g.bindVertexArray(this.vao);
      g.bindBuffer(g.ARRAY_BUFFER, this.vb);
      g.bufferData(g.ARRAY_BUFFER, d, g.DYNAMIC_DRAW);
      const NI = NU * NV * 6,
        uS = this.pM.u('uSo'),
        uC = this.pM.u('uCl');
      m.mallas.forEach((a, e) => {
        const so = TAPA[a.k];
        if (so) {
          g.uniform1f(uS, so);
          g.blendFuncSeparate(g.ZERO, g.ONE_MINUS_SRC_ALPHA, g.ZERO, g.ONE);
          g.drawElements(g.TRIANGLES, NI, g.UNSIGNED_SHORT, e * NI * 2);
          g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
        }
        g.uniform1f(uS, 0);
        if (a.k === 'cabeza' && m.gorro) {
          const M = PIEZAS_META[a.id],
            y = (z) => (a.im.y + (a.im.h * (z - M.y)) / M.h) / ATLAS.H;
          g.uniform2f(uC, y(m.gorro - 26), y(m.gorro - 8));
        } else g.uniform2f(uC, -2, -1);
        g.drawElements(g.TRIANGLES, NI, g.UNSIGNED_SHORT, e * NI * 2);
      });
      g.bindVertexArray(this.vac);
      g.disable(g.BLEND);
      g.useProgram(this.pD.p);
      for (const [a, b] of [
        [M, B],
        [B, B2],
      ]) {
        g.bindFramebuffer(g.FRAMEBUFFER, b.b);
        g.viewport(0, 0, b.w, b.h);
        this.tx(0, a.t, this.pD.u('uT'));
        {
          const z = 1.6 * (this.monte && a === M ? this.fino / 1.3 : 1);
          g.uniform2f(this.pD.u('uP'), z / a.w, z / a.h);
        }
        this.q(this.pD, -1, -1, 1, 1);
      }
    }
    if (this.mags.some((a) => a.fx.length) || this.magos.some((m) => m.tz)) this.hechizo.intensity = 0;
    for (const a of this.mags) a.mascara(dt, T);
    g.bindVertexArray(this.vac);
    /* humo */ const [h0, h1] = this.hu;
    g.bindFramebuffer(g.FRAMEBUFFER, h1.b);
    g.viewport(0, 0, h1.w, h1.h);
    g.disable(g.BLEND);
    g.useProgram(this.pS.p);
    this.tx(0, h0.t, this.pS.u('uT'));
    g.uniform1f(this.pS.u('uTi'), T);
    g.uniform1f(this.pS.u('uDt'), dt);
    g.uniform1f(this.pS.u('uK'), Math.exp(-dt * ((this.monte ? 0.92 : 0.85) + (this.seca || 0))));
    this.q(this.pS, -1, -1, 1, 1);
    this.hu.reverse();
    const tinta = (m, hum) => {
      const p = this.pT,
        [M, B, B2] = this.ms[m.i],
        o = m.o,
        d = m.i ? -1 : 1;
      g.useProgram(p.p);
      this.tx(0, M.t, p.u('uT'));
      this.tx(1, B.t, p.u('uB'));
      this.tx(2, B2.t, p.u('uB2'));
      this.tx(3, this.ca[m.i].t, p.u('uH'));
      g.uniform4f(p.u('uR'), ...R);
      {
        const z = this.monte ? this.fino / 1.3 : 1;
        g.uniform2f(p.u('uP'), z / M.w, z / M.h);
        g.uniform1f(p.u('uNi'), this.monte ? 1 : 0);
      }
      g.uniform3fv(p.u('uC'), m.col.flatMap(hex));
      g.uniform3fv(p.u('uN'), (m.nucV || m.nuc).flatMap(hex));
      g.uniform2f(p.u('uTip'), ...m.punta);
      for (const [k, v] of [
        ['uCa', 1 - 0.38 * m.mo],
        ['uTi', T],
        ['uFl', m.fl],
        ['uDi', m.dis],
        ['uBr', m.sel?.sinv ? 0 : Math.min(2.6, m.brillo * (1 + 0.1 * Math.sin(T * 9)))],
        ['uHu', hum ? 1 : 0],
        ['uSe', m.i * 7.3],
        ['uZ', o.s],
      ])
        g.uniform1f(p.u(k), v);
      const L = this.hechizo;
      g.uniform2f(p.u('uLz'), 555 + (d * (L.x - o.x)) / o.s, 1246 + (L.y - o.y) / o.s);
      g.uniform3fv(p.u('uLc'), L.color.v);
      g.uniform1f(p.u('uLi'), Math.min(1.5, L.intensity * 0.1));
      if (!hum && m.caja) {
        const c = m.caja,
          q = 230,
          a = o.x + d * (c[0] - 555) * o.s,
          b = o.x + d * (c[2] - 555) * o.s;
        this.corta(Math.min(a, b) - q, o.y + (c[1] - 1246) * o.s - q, Math.max(a, b) + q, o.y + (c[3] - 1246) * o.s + q);
      }
      const X = (x) => (o.x + d * (x - 555) * o.s - 800) / (this.an / 2),
        Y = (y) => 1 - (o.y + (y - 1246) * o.s) / 450;
      this.q(p, X(R[0]), Y(R[1]), X(R[0] + R[2]), Y(R[1] + R[3]));
      g.disable(g.SCISSOR_TEST);
    };
    g.enable(g.BLEND);
    g.blendColor(0, 0, 0, 1);
    for (const m of vis) {
      const k = Math.min(0.4, (this.monte ? 0.95 + m.agita * 2.2 : 0.95 + m.agita * 2.2) * dt);
      g.blendColor(k, k, k, k);
      g.blendFunc(g.CONSTANT_COLOR, g.ONE);
      tinta(m, true);
    }
    for (const a of this.mags)
      if (a.activo) {
        const k = Math.min(0.5, (this.monte ? 0.75 : 1.1) * dt);
        g.blendColor(k, k, k, k);
        g.blendFunc(g.CONSTANT_COLOR, g.ONE);
        a.final(T, true);
      }
    g.bindFramebuffer(g.FRAMEBUFFER, null);
    g.viewport(0, 0, this.cv.width, this.cv.height);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.useProgram(this.pC.p);
    this.tx(0, this.hu[0].t, this.pC.u('uT'));
    this.q(this.pC, -1, -1, 1, 1);
    for (const m of vis) if (m.cae && m.cae.t > 0.2) tinta(m, false);
    if (this.monte) this.pintaMonte(T);
    else this.pintaBase();
    for (const a of this.mags) if (a.detras) a.final(T, false);
    for (const m of vis) if (!(this.monte && m.cae && m.cae.t > 0.2)) tinta(m, false);
    for (const a of this.mags) if (!a.detras) a.final(T, false);
    /* en el viaje el borde de abajo se deshace */ if (this.pie) {
      this.pF ??= this.pr(this.VQ, `#version 300 es\nprecision highp float;in vec2 v;out vec4 o;void main(){o=vec4(smoothstep(.02,.20,v.y));}`);
      g.blendFunc(g.ZERO, g.SRC_ALPHA);
      g.useProgram(this.pF.p);
      this.q(this.pF, -1, -1, 1, 1);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    }
  }
}
const HEX = {},
  hex = (h) => (HEX[h] ??= [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
