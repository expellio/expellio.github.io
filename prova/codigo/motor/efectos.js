/* ═════════════ HECHIZOS ═════════════ todo se dibuja con «cintas» de papel rasgado y punteado, como las piezas */
const c01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x),
  sal = (x) => 1 - (1 - c01(x)) ** 3,
  reb = (x) => {
    x = c01(x);
    return 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
  },
  az = (i) => {
    const s = Math.sin(i * 127.1 + 3.7) * 43758.5453;
    return s - Math.floor(s);
  };
const DUR = { lanza: 1.95, luna: 3.0, zarzas: 2.9 };
class Magia {
  constructor(e, yo = 0) {
    this.e = e;
    this.yo = yo;
    this.flip = yo === 1;
    const g = (this.g = e.g);
    this.fx = [];
    this.MAX = 44000;
    this.d = new Float32Array(this.MAX * 10);
    this.n = 0;
    this.vb = g.createBuffer();
    this.va = g.createVertexArray();
    g.bindVertexArray(this.va);
    g.bindBuffer(g.ARRAY_BUFFER, this.vb);
    g.bufferData(g.ARRAY_BUFFER, this.d.byteLength, g.DYNAMIC_DRAW);
    [
      [0, 2, 0],
      [1, 3, 8],
      [2, 4, 20],
      [3, 1, 36],
    ].forEach(([l, n, o]) => {
      g.enableVertexAttribArray(l);
      g.vertexAttribPointer(l, n, g.FLOAT, false, 40, o);
    });
    g.bindVertexArray(null);
    this.pC = e.pr(
      `#version 300 es
precision highp float;uniform vec3 uV;layout(location=0) in vec2 a;layout(location=1) in vec3 b;layout(location=2) in vec4 c;layout(location=3) in float r;out vec3 q;out vec4 k;out float z;void main(){q=b;k=c;z=r;gl_Position=vec4((a.x*uV.x-800.)*uV.y,1.-a.y*uV.x/450.,0,1);}`,
      `#version 300 es
precision highp float;` +
        SM +
        `in vec3 q;in vec4 k;in float z;out vec4 o;
  /* q = largo px, lado -1..1, medio ancho px · k = claridad, semilla, deshecho, núcleo · z = calor (+10 = plumas) */
  void main(){ float li=step(15.,z),z1=z-li*20.,pl=step(5.,z1),he=z1-pl*10.,w=max(q.z,.01),d=(1.-abs(q.y))*w; vec2 p=vec2(q.x,q.y*w)+k.y*37.;
   float ro=(ns(vec2(q.x*.11,k.y*5.+sign(q.y)*9.))*.62+ns(vec2(q.x*.38,k.y*9.+sign(q.y)*4.))*.38)*min(w*.42,8.)*(1.-li); if(pl>.5&&q.y<0.){float f=fract(q.x/(w*.62));ro+=w*.62*pow(f,1.6);}
   float a=smoothstep(-.35,.85,d-ro+min(.35,w*.2)); float n=sm(p*.045)*.7+ns(p*.21)*.3; a*=smoothstep(k.z*1.2-.13,k.z*1.2-.02,n+.0001); if(a<.004)discard; float bo=smoothstep(.10,.0,n-k.z*1.2+.04)*step(.02,k.z);
   float s=k.x+q.y*.42+(sm(vec2(q.x*.021,q.y*1.3+k.y*11.))-.5)*mix(1.5,.7,pl); if(pl>.5){float f=fract(q.x/(w*.62));s-=smoothstep(.16,.0,min(f,1.-f))*.8*smoothstep(.35,-.2,q.y);} float gr=h2(floor(p*.85))*.6+ns(p*.9)*.4; float L=mix(.10,1.,smoothstep(gr-.10,gr+.12,s));
   L=max(L,smoothstep(2.4,.5,d-ro)*.85*step(3.,w)); L=max(L,bo); o=vec4(L,k.w,min(1.,he+bo*.7),1.)*a; }`,
    );
    this.pF = e.pr(
      e.VQ,
      `#version 300 es
precision highp float;` +
        SM +
        `in vec2 v;uniform sampler2D uT,uB,uB2,uH;uniform vec3 uN[2];uniform float uHu;out vec4 o;
   void main(){ vec4 m=texture(uT,v),b=texture(uB,v),b2=texture(uB2,v); if(m.a+b.a+b2.a<.003)discard; float a=m.a,L=a>.01?m.r/a:0.,nu=a>.01?m.g/a:0.,he=a>.01?m.b/a:0.; vec3 h=texture(uH,v).rgb,c=mix(h,mix(uN[0],uN[1],smoothstep(.1,.95,L)),nu); float luz=smoothstep(.06,.99,L);
    if(uHu>.5){ o=vec4(c*(.4+.6*luz),1.)*a+vec4(uN[0],1.)*b.b*.25; return; }
    vec3 t=c*mix(.10,1.06,luz*luz*.6+luz*.4)+c*pow(luz,5.)*.10+uN[1]*he*.45; float den=a*mix(.62,.98,luz); vec3 g=(h*b.a*.16+uN[0]*(b.b*.75+b2.b*.95)+h*b2.a*.10)*(1.-a*.75); o=vec4(t*den+g,min(1.,den+max(g.r,max(g.g,g.b))*.5)); }`,
    );
  }
  tam(w, h) {
    for (const k of this.m || []) {
      this.g.deleteTexture(k.t);
      this.g.deleteFramebuffer(k.b);
    }
    /* a la resolución de la pantalla, hasta 2200 puntos de ancho */ const q = Math.min(1, 2200 / w) * (this.e.mg || 1);
    w = Math.round(w * q);
    h = Math.round(h * q);
    this.m = [this.e.rt(w, h), this.e.rt(w >> 2, h >> 2), this.e.rt(w >> 4, h >> 4)];
  }
  lanza(tipo, mago, x) {
    /* un hechizo sin dibujo no puede parar la escena */ if (!HECHIZOS[tipo] || !this['pinta_' + tipo]) return;
    for (const f of this.fx) if (f.tipo !== 'escudo' && tipo !== 'escudo') f.corta = 1;
    const p = this.pu(mago.i);
    mago.nucV = HECHIZOS[tipo]?.l || null;
    this.fx.push({ tipo, mago, riv: this.blanco || this.e.magos[1 - mago.i], falla: this.falla, t: 0, o: [p.x, p.y], av: [], vel: this.velFx, ...x });
    this.golpe = Math.max(this.golpe || 0, 3);
  }
  /* una cinta: puntos, medio ancho(u), y opciones l claridad · se semilla · di deshecho · nu color de la luz · he calor · pl plumas · uo desliza la textura */
  cinta(P, wf, { l = 0.6, se = 1, di = 0, nu = 0, he = 0, pl = 0, li = 0, uo = 0, lf, fl = 1 } = {}) {
    const n = P.length;
    di = Math.max(di, this.ds || 0);
    if (n < 2 || di >= 1 || this.n + n * 6 > this.MAX) return;
    let L = uo,
      ant = null;
    const D = this.d;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)],
        b = P[Math.min(n - 1, i + 1)],
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        h = Math.hypot(dx, dy) || 1,
        u = i / (n - 1),
        w = Math.max(0, wf(u)),
        nx = -dy / h,
        ny = dx / h;
      if (i) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      const x = P[i][0],
        y = P[i][1],
        c = lf ? lf(u) : l,
        A = [x + nx * w, y + ny * w, L, fl, w, c],
        B = [x - nx * w, y - ny * w, L, -fl, w, c];
      if (ant)
        for (const v of [ant[0], ant[1], A, A, ant[1], B]) {
          let k = this.n++ * 10;
          D[k++] = v[0];
          D[k++] = v[1];
          D[k++] = v[2];
          D[k++] = v[3];
          D[k++] = v[4];
          D[k++] = v[5];
          D[k++] = se;
          D[k++] = di;
          D[k++] = nu;
          D[k] = he + pl * 10 + li * 20;
        }
      ant = [A, B];
    }
  }
  aro(x, y, rx, ry, a, b, wf, o = {}, n = 60, g = 0) {
    const P = [],
      C = Math.cos(g),
      S = Math.sin(g);
    for (let i = 0; i <= n; i++) {
      const t = mez(a, b, i / n),
        X = Math.cos(t) * rx,
        Y = Math.sin(t) * ry;
      P.push([x + X * C - Y * S, y + X * S + Y * C]);
    }
    this.cinta(P, wf, o);
  }
  estrella(x, y, r, g, o = {}) {
    if (r < 1) return;
    for (const [q, k] of [
      [Math.PI / 2, 0.62],
      [0, 1],
    ]) {
      const c = Math.cos(g + q) * r * k,
        s = Math.sin(g + q) * r * k,
        P = [];
      for (let i = 0; i <= 12; i++) {
        const u = i / 6 - 1;
        P.push([x + c * u, y + s * u]);
      }
      this.cinta(P, (u) => r * 0.17 * (1 - Math.abs(u * 2 - 1)) ** 1.7 + 0.7, o);
    }
  }
  /* púa curva: base, ángulo, largo, ancho, curvatura */
  pua(x, y, a, L, w, cu, o = {}) {
    if (L < 2) return [];
    const P = [[x, y]],
      n = 12;
    let q = a;
    for (let i = 0; i < n; i++) {
      q += cu / n;
      const p = P[i];
      P.push([p[0] + (Math.cos(q) * L) / n, p[1] + (Math.sin(q) * L) / n]);
    }
    this.cinta(P, (u) => w * (1 - u) ** 0.8 * (0.72 + 0.5 * Math.sin(Math.min(1, u * 2.4) * Math.PI) * (1 - u)), o);
    return P;
  }
  gotas(x, y, n, t, v0, o) {
    if (t <= 0) return;
    for (let i = 0; i < n; i++) {
      const a = o.a + (az(i + o.se * 9) - 0.5) * o.ab,
        v = v0 * (0.35 + az(i * 3 + o.se)),
        f = (1 - Math.exp(-t * 3.2)) / 3.2,
        X = x + Math.cos(a) * v * f,
        Y = y + Math.sin(a) * v * f + o.g * t * t,
        vx = Math.cos(a) * v * Math.exp(-t * 3.2),
        vy = Math.sin(a) * v * Math.exp(-t * 3.2) + 2 * o.g * t,
        h = Math.hypot(vx, vy) || 1,
        r = (1.6 + 4.2 * az(i * 7 + 1)) * (1 - c01((t - 0.35) / (0.5 + az(i * 5) * 0.6))),
        l = r * (1.4 + Math.min(3, h / 160));
      if (r < 0.3 || Y > o.suelo) continue;
      this.cinta(
        [
          [X - (vx / h) * l, Y - (vy / h) * l],
          [X, Y],
          [X + (vx / h) * l, Y + (vy / h) * l],
        ],
        (u) => (u === 0.5 ? r : 0.2),
        { l: 0.9, se: i, nu: i % 3 ? 0 : 1, he: i % 3 ? 0 : 0.5 },
      );
    }
  }
  pinta_lanza(f) {
    const t = f.t,
      m = f.mago;
    if (t < 0.85) {
      const p = this.pu(m.i);
      f.o = [p.x, p.y];
    }
    const [x, y] = f.o,
      [X, Y] =
        f.fin ||
        (this.una(f, 'g', t > 0.17, () => {
          f.riv.sufre('golpeado');
          f.riv.fl = 1.2;
          this.golpe = 11;
        }),
        this.viva(f, 'pec')),
      g = sal(t / 0.17),
      c = sal((t - 0.8) / 0.55) * 0.96,
      di = c01((t - 0.95) / 0.6),
      D = X - x,
      am = (u) => (9 + 44 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.8) * (1 + 0.25 * di),
      N = 5;
    const tira = (k, z) => {
      const ph = (k / N) * 6.283,
        n = 70,
        w0 = [15, 9, 13, 6, 10][k];
      let run = [],
        ini = 0;
      const fin = () => {
        if (run.length > 1) {
          const a = run[0].u,
            b = run[run.length - 1].u;
          this.cinta(
            run.map((q) => q.p),
            (u) => {
              const v = mez(a, b, u);
              return w0 * Math.sin(Math.PI * c01((v - c) / (g - c + 0.001))) ** 0.55 * (0.6 + 0.5 * Math.sin(v * 9 + k)) + 0.4;
            },
            { l: z > 0 ? 0.72 : 0.3, se: k + 1, di, uo: a * D - t * 900, nu: k === 3 ? 1 : 0, he: k === 3 ? 0.35 : 0 },
          );
        }
        run = [];
      };
      for (let i = 0; i <= n; i++) {
        const u = mez(c, g, i / n),
          q = u * 7.5 + ph - t * 15,
          zz = Math.cos(q) >= 0 ? 1 : -1;
        const p = [x + D * u, mez(y, Y, u) + Math.sin(q) * am(u) * (0.55 + 0.16 * k)];
        if (run.length && zz !== ini) {
          run.push({ p, u });
          if (ini === z) fin();
          else run = [];
        }
        ini = zz;
        run.push({ p, u });
      }
      if (ini === z) fin();
    };
    if (g > c + 0.01) {
      for (let k = 0; k < N; k++) tira(k, -1);
      const P = [];
      for (let i = 0; i <= 40; i++) {
        const u = mez(c, g, i / 40);
        P.push([x + D * u, mez(y, Y, u) + Math.sin(u * 40 - t * 60) * 1.6]);
      }
      this.cinta(P, (u) => (5.5 + 2 * Math.sin(t * 50)) * Math.sin(Math.PI * c01(u * 0.97 + 0.03)) ** 0.35 * (1 - di) + 0.3, {
        l: 1.4,
        se: 9,
        nu: 1,
        he: 1,
      });
      for (let k = 0; k < N; k++) tira(k, 1);
      for (let k = 0; k < 4; k++) {
        const u = (t * 1.5 + k * 0.27) % 1.08;
        if (u > c && u < g * 0.97) {
          const e = Math.sin(Math.PI * u),
            r = (34 + 40 * e) * (1 + 0.2 * di);
          this.aro(x + D * u, mez(y, Y, u), r * 0.26, r, -2.2, 2.2, (q) => 7 * Math.sin(Math.PI * q) * e + 0.3, { l: 0.8, se: k + 20, di }, 26);
        }
      }
    }
    if (t < 0.95)
      this.estrella(x, y, (70 + 16 * Math.sin(t * 34)) * sal(t / 0.09) * (1 - c01((t - 0.6) / 0.35)), t * 1.2, { l: 1.2, se: 3, nu: 1, he: 0.8 });
    const i = t - 0.13;
    if (i > 0) {
      const h = sal(i / 0.24),
        dd = c01((i - 0.62) / 0.85),
        L = 1 + 0.1 * i;
      for (let k = 0; k < 17; k++) {
        const a = (k / 17) * 6.283 + az(k) * 0.3,
          l = (70 + 150 * az(k + 50)) * (Math.cos(a) < -0.75 ? 0.45 : 1);
        this.pua(X + Math.cos(a) * 10, Y + Math.sin(a) * 10, a, l * h * L, l * 0.115, (az(k + 9) - 0.5) * 1.1, {
          l: 0.4 + 0.4 * az(k + 3),
          se: k + 30,
          di: dd,
          nu: k % 5 === 0 ? 1 : 0,
          he: k % 5 === 0 ? 0.3 : 0,
        });
      }
      const r = 40 + 210 * sal(i / 0.6);
      this.aro(X, Y, r, r, 0.6 + i, 5.4 + i, (q) => 13 * Math.sin(Math.PI * q) * (1 - c01(i / 0.9)) + 0.2, { l: 0.7, se: 5, di: c01(i / 0.95) });
      this.aro(X, Y, r * 0.72, r * 0.72, 3.6 - i, 8.2 - i, (q) => 7 * Math.sin(Math.PI * q) * (1 - c01(i / 0.8)) + 0.2, {
        l: 0.5,
        se: 6,
        di: c01(i / 0.9),
      });
      this.estrella(X, Y, (150 - 60 * c01(i / 0.5)) * sal(i / 0.1) * (1 - c01((i - 0.5) / 0.6)), 0.785 * 0 + 0.1, { l: 1.3, se: 8, nu: 1, he: 0.9 });
      this.gotas(X, Y, 42, i, 760, { a: 3.3, ab: 6.283, g: 190, se: 2 });
    }
    this.luz(m, t < 0.6 ? x + 60 : X, y, (1 - di) * 8 * g);
  }
  pinta_luna(f) {
    const t = f.t,
      m = f.mago,
      o = this.O(m),
      s = o.s,
      p = c01(t / 0.62),
      pe = p * p * (3 - 2 * p),
      di = c01((t - 2.15) / 0.75),
      ex = 1 + 0.16 * sal((t - 2.1) / 0.9) + 0.012 * Math.sin(t * 3),
      R = 560 * s * ex;
    const x = o.x + 95 * s,
      y = o.y - 640 * s,
      a0 = 2.1,
      op = { di };
    const G = t * 0.22;
    this.aro(x, y, R, R, a0, a0 - 6.283 * pe, (u) => 5.5 * (0.7 + 0.3 * Math.sin(u * 40)) + 0.4, { l: 0.62, se: 1, ...op }, 130);
    if (t > 0.12) this.aro(x, y, R * 0.935, R * 0.935, a0, a0 + 6.283 * sal((t - 0.12) / 0.6), (u) => 1.5, { l: 1, se: 2, ...op }, 120);
    /* marcas del borde */ for (let k = 0; k < 48; k++) {
      const v = c01((pe * 1.15 - k / 48) * 8);
      if (v <= 0) continue;
      const A = a0 - (k / 48) * 6.283,
        r0 = R * 0.945,
        r1 = R * (k % 4 ? 0.965 : 0.985);
      this.cinta(
        [
          [x + Math.cos(A) * r0, y + Math.sin(A) * r0],
          [x + Math.cos(A) * r1, y + Math.sin(A) * r1],
        ],
        () => (k % 4 ? 1.1 : 2.2),
        { l: 1, se: k, ...op },
      );
    }
    const c = sal((t - 0.3) / 0.45);
    if (c > 0) {
      /* media luna */ const n = 90,
        b = 2.05 * c,
        T = -0.12 + 0.05 * Math.sin(t * 1.3);
      for (let k = 0; k < 13; k++) {
        const u = (k / 12) * 2 - 1,
          h = sal((t - 0.45 - Math.abs(u) * 0.18) / 0.3);
        if (h <= 0) continue;
        const q = T + u * 1.55,
          l = (((k % 2 ? 58 : 112) * (1 - 0.45 * Math.abs(u)) * s) / 0.44) * h;
        this.pua(x + Math.cos(q) * R * 1.035, y + Math.sin(q) * R * 1.035, q, l, l * 0.13, (k % 2 ? 0.35 : -0.12) * (u < 0 ? -1 : 1), {
          l: k % 2 ? 0.35 : 0.7,
          se: k + 40,
          ...op,
        });
      }
      const P = [];
      for (let i = 0; i <= n; i++) {
        const u = (i / n) * 2 - 1,
          q = T + u * b,
          w = (1 - u * u) ** 1.1;
        P.push([x + Math.cos(q) * R * (1 - 0.075 * w), y + Math.sin(q) * R * (1 - 0.075 * w)]);
      }
      this.cinta(
        P,
        (u) => {
          const v = u * 2 - 1;
          return ((46 * c * s) / 0.44) * (1 - v * v) ** 1.15 + 0.4;
        },
        { lf: (u) => 0.5 + 0.25 * Math.sin(u * 5), se: 12, ...op },
      );
      this.aro(
        x,
        y,
        R * 0.845,
        R * 0.845,
        T - b * 0.75,
        T + b * 0.75,
        (u) => 2.4 * Math.sin(Math.PI * u) + 0.3,
        { l: 1.2, se: 13, nu: 1, he: 0.55, ...op },
        70,
      );
    }
    /* cadena que cuelga por dentro */ const nc = 30;
    for (let k = 0; k < nc; k++) {
      const h = sal((t - 0.55 - k * 0.012) / 0.2);
      if (h <= 0) continue;
      const u = (k / (nc - 1)) * 2 - 1,
        q = 1.75 + u * 1.02,
        r = R * (0.8 + 0.07 * u * u) + 3 * Math.sin(t * 2.3 + k * 0.5),
        X = x + Math.cos(q) * r,
        Y = y + Math.sin(q) * r;
      k % 2
        ? this.aro(X, Y, 8.5 * h, 2.4 * h, 0, 6.283, () => 1.5, { l: 0.7, se: k, ...op }, 10, q + 1.57)
        : this.aro(X, Y, 8.5 * h, 5.4 * h, 0, 6.283, () => 1.7, { l: 1, se: k, ...op }, 14, q + 1.57);
    }
    for (let k = 0; k < 5; k++) {
      const h = reb((t - 0.55 - k * 0.09) / 0.35),
        q = 2.0 + k * 0.62 + G * 0.6,
        r = (((k % 2 ? 30 : 46) * s) / 0.44) * h;
      if (t < 0.55 + k * 0.09) continue;
      this.estrella(x + Math.cos(q) * R, y + Math.sin(q) * R, r, Math.sin(t + k) * 0.15 + (k % 2 ? 0.785 : 0), {
        l: 1,
        se: k + 60,
        nu: k % 2,
        he: (k % 2) * 0.5,
        ...op,
      });
    }
    this.gotas(x + R, y, 26, t - 0.45, 420, { a: 0, ab: 4, g: 40, se: 4 });
    if (t > 2.15) this.gotas(x + R * 0.6, y, 34, t - 2.15, 520, { a: 0, ab: 6.28, g: 60, se: 7 });
    this.luz(m, x + R * 0.8, y, 6 * c * (1 - di));
  }
  pinta_zarzas(f) {
    const t = f.t,
      m = f.mago,
      Y = this.O(m).y + 4;
    this.una(f, 'g', t > 0.7, () => {
      f.riv.sufre('golpeado');
      this.golpe = 9;
    });
    f.x ??= f.o[0];
    const x0 = f.x,
      W = Math.max(200, this.O(f.riv).x + 110 - x0),
      N = 17,
      di = (d) => c01((t - 1.55 - d * 0.8) / 0.8);
    /* matas bajas de espinas */ const mata = (k, at) => {
      const u = k / (N - 1),
        d = u * 0.5 + (at ? 0.05 : 0),
        T = t - d;
      if (T <= 0) return;
      const h = (46 + 95 * az(k + (at ? 40 : 0))) * (0.7 + 0.6 * u),
        g = reb(T / 0.28),
        x = x0 + 30 + W * u * 0.97 + (at ? 24 : 0),
        o = { l: at ? 0.1 : 0.45 + 0.25 * az(k), se: k + (at ? 80 : 10), di: di(d) };
      this.pua(x, Y + 8, -1.5708 + (az(k + 7) - 0.35) * 0.9, h * g, (h * 0.15 + 4) * Math.min(1, g), (az(k + 13) - 0.5) * 1.4, o);
      if (!at) this.gotas(x, Y - 4, 4, T, 430, { a: -1.45, ab: 1.5, g: 300, se: k, suelo: Y });
    };
    /* tallos grandes que se enroscan */ const tallo = (k, at) => {
      const [u, H, w, cu, a] = [
          [0.1, 300, 15, 2.6, -1.75],
          [0.27, 430, 20, -2.4, -1.15],
          [0.45, 470, 23, 3.1, -1.8],
          [0.64, 560, 27, -2.7, -1.05],
          [0.82, 640, 31, 3.5, -1.95],
          [0.99, 520, 26, -3.0, -1.1],
        ][k],
        d = u * 0.5 + (at ? 0.09 : 0),
        T = t - d;
      if (T <= 0) return;
      const g = sal(T / 0.55),
        x = x0 + W * u + (at ? -46 : 0),
        b = di(d),
        n = 46,
        L = H * (at ? 0.78 : 1),
        P = [[x, Y + 12]],
        A = [a];
      let q = at ? -3.1416 - a : a;
      const m = at ? -1 : 1;
      for (let i = 0; i < n * g; i++) {
        const v = i / n;
        q += (m * cu * (0.25 + 2.6 * v * v)) / n + 0.035 * Math.sin(v * 13 + k) + 0.012 * Math.sin(t * 3 + v * 5 + k);
        const p = P[i],
          l = (L / n) * Math.min(1, n * g - i);
        P.push([p[0] + Math.cos(q) * l, p[1] + Math.sin(q) * l]);
        A.push(q);
      }
      const W0 = (at ? 0.72 : 1) * w,
        wf = (v) => W0 * (1 - v * g * 0.35) * (1 - v ** 2.2) ** 0.8 + 0.3,
        o = { l: at ? 0.1 : 0.55, se: k + (at ? 120 : 100), di: b };
      for (let i = 4, c = 0; i < P.length - 3; i += 5, c++) {
        const v = i / n,
          h = sal((g * n - i) / 9),
          e = c % 2 ? 1 : -1,
          l = (34 + w * 1.5) * (1 - v * 0.55) * h * (at ? 0.8 : 1),
          q = A[i] + e * 1.15,
          r = wf(i / (P.length - 1)) * 0.55;
        this.pua(P[i][0] + Math.cos(A[i] + e * 1.57) * r, P[i][1] + Math.sin(A[i] + e * 1.57) * r, q, l, l * 0.19, -e * 1.0, {
          ...o,
          l: o.l + (e > 0 ? 0.2 : -0.15),
          se: o.se + c,
        });
      }
      this.cinta(P, wf, o);
      if (!at) {
        this.cinta(P.slice(2), (v) => 2.1 * Math.sin(Math.PI * v) ** 0.5, {
          l: 1.3,
          se: k,
          nu: 1,
          he: 0.55 * (1 - b) * (0.6 + 0.4 * Math.sin(t * 6 - k)),
          di: b,
        });
        if (T > 0.4) {
          const p = P[P.length - 1];
          this.estrella(p[0], p[1], (30 + w + 5 * Math.sin(t * 6 + k)) * sal((T - 0.4) / 0.25) * (1 - b), t * 0.3, {
            l: 1.3,
            se: k,
            nu: 1,
            he: 0.75,
          });
        }
      }
    };
    for (let k = 0; k < 6; k++) tallo(k, true);
    for (let k = 0; k < N; k++) mata(k, true);
    for (let k = 0; k < 6; k++) tallo(k, false);
    for (let k = 0; k < N; k++) mata(k, false);
    /* grieta encendida en el suelo */ const g = sal(t / 0.6),
      P = [];
    for (let i = 0; i <= 60; i++) {
      const u = (i / 60) * g;
      P.push([x0 - 26 + (W + 50) * u, Y + 4 + (az(i) - 0.5) * 9]);
    }
    this.cinta(P, (u) => 9 * Math.sin(Math.PI * c01(u * 0.96 + 0.04)) ** 0.5 + 0.3, { l: 0.25, se: 3, di: di(0.1) });
    this.cinta(P, (u) => 2.6 * Math.sin(Math.PI * c01(u * 0.96 + 0.04)) ** 0.5, { l: 1.4, se: 4, nu: 1, he: 0.9 * (1 - di(0.0)), di: di(0.1) });
    /* golpe */ const q = sal(t / 0.55);
    this.aro(x0, Y, 40 + 190 * q, (40 + 190 * q) * 0.17, 3.3, 9.2, (u) => 10 * Math.sin(Math.PI * u) * (1 - c01(t / 0.8)) + 0.2, {
      l: 0.8,
      se: 6,
      di: c01(t / 0.85),
    });
    this.estrella(x0, Y - 6, 110 * sal(t / 0.08) * (1 - c01((t - 0.1) / 0.5)), 0, { l: 1.3, se: 7, nu: 1, he: 0.9 });
    this.gotas(x0, Y - 8, 34, t, 680, { a: -1.4, ab: 2.6, g: 330, se: 3, suelo: Y });
    this.luz(m, x0 + 120, Y - 60, 9 * (1 - c01(t / 1.8)));
  }
  /* los hechizos se piensan siempre con el mago a la izquierda y a tamaño k=1; aquí se pasa a la escena real */
  k = 1;
  an = 1600;
  O(m) {
    const f = this.flip;
    return { x: (f ? 1600 - m.o.x : m.o.x) / this.k, y: m.o.y / this.k, s: m.o.s / this.k };
  }
  pa(m, p) {
    const q = this.e.pantalla(m, p);
    return { x: (this.flip ? 1600 - q.x : q.x) / this.k, y: q.y / this.k };
  }
  pu(i) {
    const q = this.e.punta(i);
    return { x: (this.flip ? 1600 - q.x : q.x) / this.k, y: q.y / this.k };
  }
  /* figura dibujada por la varita: brilla, se retuerce hacia la punta y se enciende */
  trazo(m) {
    const z = m.tz,
      q = this.pu(m.i),
      A = [q.x, q.y],
      R = z.P.map((p) => {
        const s = this.pa(m, p);
        return [s.x, s.y];
      }),
      n = R.length;
    if (n < 4) return;
    const k = c01(z.fin / 0.34),
      kk = k * k;
    if (k < 1) {
      const P = [];
      for (let i = 0; i < n - 1; i++)
        for (let j = 0; j < 4; j++) {
          const a = R[Math.max(0, i - 1)],
            b = R[i],
            c = R[i + 1],
            d = R[Math.min(n - 1, i + 2)],
            h = j / 4,
            p = [0, 1].map(
              (q) =>
                0.5 *
                (2 * b[q] + (c[q] - a[q]) * h + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * h * h + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * h * h * h),
            ),
            u = (i + h) / n,
            e = c01(kk * 1.8 - (1 - u) * 0.8 * (1 - k)),
            g = e * 2.2,
            dx = p[0] - A[0],
            dy = p[1] - A[1];
          P.push([A[0] + (dx * Math.cos(g) - dy * Math.sin(g)) * (1 - e), A[1] + (dx * Math.sin(g) + dy * Math.cos(g)) * (1 - e)]);
        }
      const w = 1 - 0.5 * k,
        t = z.t;
      this.cinta(P, (u) => (8 + 4.5 * Math.sin(u * 30 - t * 7)) * Math.min(1, u * 7 + 0.05) * Math.min(1, (1 - u) * 12 + 0.2) * w, {
        l: 0.55,
        se: 2,
        uo: -t * 80,
      });
      this.cinta(P, (u) => 2.8 * Math.min(1, u * 6 + 0.1) * w + 0.2, { l: 1.4, se: 3, nu: 1, he: 0.8 });
      for (let i = 6; i < P.length; i += 19) {
        const p = P[i];
        this.estrella(p[0], p[1] + Math.sin(t * 5 + i) * 4, (14 + 7 * Math.sin(t * 8 + i)) * w, t * 1.5 + i, {
          l: 1.3,
          se: i,
          nu: i % 2,
          he: (i % 2) * 0.7,
        });
      }
    }
    /* chispas que sueltan la punta y destello al absorberla */ this.gotas(A[0], A[1], 7, 0.05 + ((z.t * 2.7) % 1) * 0.35, 150, {
      a: 0,
      ab: 6.28,
      g: 90,
      se: Math.floor(z.t * 2.7),
    });
    this.estrella(A[0], A[1], (40 + 9 * Math.sin(z.t * 26)) * sal(z.t / 0.2) * (1 - c01((z.fin - 0.42) / 0.13)), z.t * 4, {
      l: 1.4,
      se: 5,
      nu: 1,
      he: 0.9,
    });
    if (z.fin > 0.22) {
      const f = c01((z.fin - 0.22) / 0.33);
      this.aro(
        A[0],
        A[1],
        20 + 74 * sal(f),
        20 + 74 * sal(f),
        z.t * 3,
        z.t * 3 + 5.4,
        (u) => 5 * (1 - f) * Math.sin(Math.PI * u) + 0.2,
        { l: 1, se: 9, nu: 1, he: 0.6, di: f },
        36,
      );
      this.estrella(A[0], A[1], 105 * Math.sin(Math.PI * f), 0.4, { l: 1.4, se: 6, nu: 1, he: 1 });
    }
  }
  luz(m, x, y, i) {
    const h = this.e.hechizo;
    if (i <= h.intensity) return;
    h.x = this.flip ? 1600 - x * this.k : x * this.k;
    h.y = y * this.k;
    h.color.v = hex((m.nucV || m.nuc)[0]);
    h.intensity = i;
  }
  get detras() {
    return this.fx.length && this.fx.every((f) => f.tipo === 'luna' || f.tipo === 'egida' || f.tipo === 'escudo');
  }
  get activo() {
    return !!this.vivo;
  }
  mascara(dt, T) {
    const tz = this.e.magos.filter((m) => m.i === this.yo && m.ver && m.tz && m.mallas);
    this.vivo = this.fx.length || tz.length;
    if (!this.vivo) return;
    const g = this.g;
    this.n = 0;
    for (const f of this.fx) {
      f.t += dt * (f.vel || f.mago.vel);
      if (!f.corta) {
        /* si lo esquivan o lo paran, el hechizo se deshace ahí mismo */ this.ds = f.falla
          ? c01((f.t - IMPACTO[f.tipo] - (f.falla === 'huye' ? -0.06 : 0.3)) / 0.3)
          : 0;
        this.sin_ = HECHIZOS[f.tipo].z;
        this['pinta_' + f.tipo](f);
      }
    }
    this.ds = 0;
    this.sin_ = '';
    this.fx = this.fx.filter((f) => !f.corta && f.t < DUR[f.tipo]);
    for (const m of tz) {
      this.trazo(m);
      if (!this.fx.length) {
        const q = this.pu(m.i);
        this.luz(m, q.x, q.y, 5);
      }
    }
    if (!this.fx.length && !tz.length) {
      this.vivo = 0;
      return;
    }
    const F = this.fx[this.fx.length - 1] || { tipo: tz[0].tz.g, mago: tz[0] },
      H = HECHIZOS[F.tipo];
    this.col = { col: H?.c ? F.mago.col.map((c, i) => (i < (H.m || 2) ? H.c[i] : c)) : F.mago.col, nuc: H?.l || F.mago.nuc };
    const [M, B, B2] = this.m;
    g.bindFramebuffer(g.FRAMEBUFFER, M.b);
    g.viewport(0, 0, M.w, M.h);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.useProgram(this.pC.p);
    g.uniform3f(this.pC.u('uV'), this.k, (this.flip ? -2 : 2) / this.e.an, 0);
    g.bindVertexArray(this.va);
    g.bindBuffer(g.ARRAY_BUFFER, this.vb);
    g.bufferSubData(g.ARRAY_BUFFER, 0, this.d, 0, this.n * 10);
    g.drawArrays(g.TRIANGLES, 0, this.n);
    const e = this.e;
    g.bindVertexArray(e.vac);
    g.disable(g.BLEND);
    g.useProgram(e.pD.p);
    for (const [a, b] of [
      [M, B],
      [B, B2],
    ]) {
      g.bindFramebuffer(g.FRAMEBUFFER, b.b);
      g.viewport(0, 0, b.w, b.h);
      e.tx(0, a.t, e.pD.u('uT'));
      g.uniform2f(e.pD.u('uP'), 1.6 / a.w, 1.6 / a.h);
      e.q(e.pD, -1, -1, 1, 1);
    }
  }
  final(T, hu) {
    if (!this.vivo) return;
    const g = this.g,
      e = this.e,
      p = this.pF,
      [M, B, B2] = this.m;
    g.useProgram(p.p);
    e.tx(0, M.t, p.u('uT'));
    e.tx(1, B.t, p.u('uB'));
    e.tx(2, B2.t, p.u('uB2'));
    if (hu)
      (e.campo((this.cm ??= e.rt(256, 144)), [0, 0, (e.an / 900) * 0.75, 0.75], this.col.col, 3.7, T),
        g.bindFramebuffer(g.FRAMEBUFFER, e.hu[0].b),
        g.viewport(0, 0, 640, 360),
        g.enable(g.BLEND),
        g.useProgram(p.p));
    e.tx(3, (this.cm || e.cm).t, p.u('uH'));
    g.uniform3fv(p.u('uN'), this.col.nuc.flatMap(hex));
    g.uniform1f(p.u('uHu'), hu ? 1 : 0);
    if (!hu && this.n) {
      let a = 1e9,
        b = 1e9,
        c = -1e9,
        d = -1e9;
      const D = this.d;
      for (let i = 0, l = this.n * 10; i < l; i += 20) {
        const x = D[i],
          y = D[i + 1];
        if (x < a) a = x;
        if (x > c) c = x;
        if (y < b) b = y;
        if (y > d) d = y;
      }
      const k = this.k,
        q = 250;
      a *= k;
      b *= k;
      c *= k;
      d *= k;
      if (this.flip) [a, c] = [1600 - c, 1600 - a];
      e.corta(a - q, b - q, c + q, d + q);
    }
    e.q(p, -1, -1, 1, 1);
    g.disable(g.SCISSOR_TEST);
  }
}
