/* ═════════════ MOMENTOS ÉPICOS ═════════════ dibujar los hechizos élite, y cámara lenta para el definitivo y para quien se despeña */
let TIEMPO = 1;
const BANDO = { clar: ['#ff9a1e', '#fff3c4', '#ff7a3c', '#ffdf7a', '#fffbe8'], oscu: ['#6a12c8', '#ff4fd8', '#3a1aa8', '#b45cff', '#f3d8ff'] };
const CINE = {
  on: false,
  /* acerca la cámara a un punto de la escena */
  cam(x, y, z, ms, curva = 'cubic-bezier(.3,.7,.2,1)') {
    const tx = Math.max(-(z - 1) * 800, Math.min((z - 1) * 800, (800 - x) * z)),
      ty = Math.max(-(z - 1) * 450, Math.min((z - 1) * 450, (440 - y) * z));
    this.v = [x, y, z, tx, ty];
    for (const [q, k] of [
      ['#tres', 1],
      ['#fx', 1],
      ['#auro', 0.15],
      ['#estr', 0.12],
      ['#nubes', 0.18],
      ['#pueblo', 0.24],
      ['#bruma', 0.3],
      ['#arboles', 0.42],
    ]) {
      const e = $(q);
      if (!e) continue;
      e.style.transition = `scale ${ms}ms ${curva},translate ${ms}ms ${curva}`;
      e.style.scale = 1 + (z - 1) * k;
      e.style.translate = `${tx * k}px ${ty * k}px`;
    }
  },
  /* dónde cae en pantalla un punto de la escena */
  pan(x, y) {
    const [, , z, tx, ty] = this.v;
    return [800 + z * (x - 800) + tx, 450 + z * (y - 450) + ty];
  },
  abre(casa) {
    if (!this.on) this.len = lento;
    this.on = true;
    lento = 1;
    $('#stage').classList.add('cine');
    if (casa) {
      AURORA.color(BANDO[casa]);
      AURORA.pon(true);
    }
    MUSICA.baja?.(0.35);
  },
  /* fogonazo con líneas de velocidad y un instante congelado */
  async impacto(x, y, fuerte) {
    const [X, Y] = this.pan(x, y),
      e = $('#fogonazo');
    e.style.setProperty('--x', X + 'px');
    e.style.setProperty('--y', Y + 'px');
    e.className = '';
    e.offsetWidth;
    e.className = fuerte ? 'va fuerte' : 'va';
    TIEMPO = 0.02;
    AURORA.f = 1.4;
    await W(fuerte ? 190 : 120);
    TIEMPO = 0.24;
  },
  async cierra(ms = 700) {
    TIEMPO = 1;
    this.cam(800, 440, 1, ms, 'cubic-bezier(.5,0,.2,1)');
    AURORA.pon(false);
    MUSICA.baja?.(1);
    await W(ms * 0.6);
    $('#stage').classList.remove('cine');
    this.on = false;
    lento = this.len || 1;
  },
  limpia() {
    TIEMPO = 1;
    if (this.on || this.v) {
      for (const q of ['#tres', '#fx', '#auro', '#estr', '#nubes', '#pueblo', '#bruma', '#arboles']) {
        const e = $(q);
        if (e) {
          e.style.transition = '';
          e.style.scale = '';
          e.style.translate = '';
        }
      }
    }
    this.on = false;
    this.v = null;
    $('#stage').classList.remove('cine', 'dibujando');
    const f = $('#fogonazo');
    if (f) f.className = '';
    MUSICA.baja?.(1);
  },
};
/* espera a que el hechizo llegue de verdad, por el reloj de la escena y no por el del ordenador */
async function llega(i, h, ms, t = IMPACTO[h]) {
  const f0 = performance.now(),
    idj = juego;
  await W(ms * 0.6);
  while (performance.now() - f0 < ms * 2.2 + 500) {
    if (idj !== juego) throw 'fin';
    const f = S3.mags[i].fx.find((f) => f.tipo === h && !f.corta);
    if (f && f.t >= t - 0.01) return;
    await W(16);
  }
}
/* ataque de película: plano al que lanza, viaje a cámara lenta, impacto congelado */
async function hechizaCine(j, h, casa) {
  const m = S3.magos[j.i],
    r = rival(j),
    p = CUERPO(j.i),
    q = CUERPO(r.i),
    v = 0.95,
    idj = juego;
  CINE.abre(casa);
  m.vel = m.vel2 = v;
  m.ocupado = true;
  S3.mags[j.i].velFx = v;
  m.haz(h);
  /* si ya lo has dibujado tú, el mago no repite la figura */ let cg = sale(j.i, h) / v;
  sinTrazo(j.i, m, h);
  S.traza(h, Math.max(0.2, cg));
  m.brillo = 5;
  m.agita = 2;
  CINE.cam(p.x + (j.i ? -70 : 70), p.y - 40, 1.75, Math.max(420, cg * 620));
  await W(Math.max(0, cg * 1000 - 240));
  const lejos = Math.abs(q.x - p.x) > 760;
  CINE.cam(p.x * 0.35 + q.x * 0.65, (p.y + q.y) / 2 - 20, lejos ? 1.12 : 1.3, 560);
  await llega(j.i, h, 240, 0);
  if (idj !== juego) return;
  m.ocupado = false;
  if (m.grita) {
    m.grita = false;
    VOCES.lanza(j.i);
  }
  suena(h, v / 1);
  /* los largos van a su velocidad; los rápidos, a cámara lenta */ const real = Math.max(620, (IMPACTO[h] / v) * (IMPACTO[h] < 0.7 ? 1500 : 1050));
  TIEMPO = IMPACTO[h] / v / (real / 1000);
  setTimeout(() => {
    if (idj === juego) CINE.cam(q.x, q.y - 10, 1.55, real * 0.55, 'ease-in');
  }, real * 0.45);
  await llega(j.i, h, real);
  await CINE.impacto(q.x, q.y, true);
}
/* lo que pasa según cómo dibujes: perfecto, a veces 1 más; mal o sin dibujar, a veces falla */ const TRAZO_P = { mas: 0.5, falla: 0.4 };
/* ── dibujar en el aire ── sigue la figura con el ratón o el dedo */
const FIGURA = (id) => figura(HZ[id]);
function dibuja(j, fig, nom, casa) {
  if (SIM) return Promise.resolve('bien');
  return new Promise((fin) => {
    const N = 90,
      B = Array.from({ length: N + 1 }, (_, i) => TRAZO[fig](i / N)),
      xs = B.map((p) => p[0]),
      ys = B.map((p) => p[1]),
      x0 = Math.min(...xs),
      y0 = Math.min(...ys),
      w = Math.max(...xs) - x0,
      h = Math.max(...ys) - y0,
      e = Math.min(640 / w, 430 / h),
      P = B.map((p) => [800 + (p[0] - x0 - w / 2) * e * (j.i ? -1 : 1), 440 + (p[1] - y0 - h / 2) * e]);
    const L = [0];
    for (let i = 1; i <= N; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const T = Math.max(5200, L[N] * 3.1 + 2600),
      d = 'M' + P.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'),
      c = BANDO[casa] || ['#7a5cff', '#f299ff', '#6085ff', '#66e0ff', '#ffffff'];
    const o = document.createElement('div');
    o.id = 'dibujo';
    o.innerHTML = `<h2>${nom}</h2><p>Sigue la figura con ${matchMedia('(pointer:coarse)').matches ? 'el dedo' : 'el ratón pulsado'}</p><ul class="leyt_"><li class="p_"><b>Perfecto</b>50 % de quitar 1 más</li><li class="b_"><b>Bien</b>quita lo normal</li><li class="m_"><b>Mal o sin dibujar</b>40 % de fallar</li></ul><svg viewBox="0 0 1600 900"><defs><linearGradient id="dg" gradientUnits="userSpaceOnUse" x1="480" y1="220" x2="1120" y2="660"><stop stop-color="${c[1]}"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="${c[3]}"/></linearGradient></defs><path class="g0" d="${d}" stroke="${c[0]}"/><path class="g1" d="${d}"/><path class="h0" d="${d}" stroke="${c[3]}"/><path class="h1" d="${d}" stroke="url(#dg)"/><circle class="guia" r="11" fill="#fff"/><g class="ini" transform="translate(${P[0]})"><circle r="34" fill="none" stroke="#fff" stroke-width="4"/><circle r="15" fill="#fff"/></g></svg><div class="tmp"><i style="animation-duration:${T}ms"></i></div><button class="btn" data-n>Lanzar sin dibujar</button>`;
    $('#stage').append(o);
    $('#stage').classList.add('dibujando');
    const m = S3.magos[j.i];
    m.vel = 0.6;
    m.vel2 = 0;
    m.haz('carga');
    TIEMPO = 0.45;
    m.brillo = 4;
    MUSICA.baja?.(0.6);
    const H = o.querySelectorAll('.h0,.h1'),
      guia = o.querySelector('.guia'),
      ini = o.querySelector('.ini');
    const tot = H[0].getTotalLength();
    H.forEach((x) => {
      x.style.strokeDasharray = tot;
      x.style.strokeDashoffset = tot;
    });
    let k = 0,
      des = 0,
      n = 0,
      pul = false,
      hecho = false,
      son_ = 0;
    const TOL = MOV.on ? 104 : 74,
      t0 = performance.now(),
      idj = juego;
    const pt = (ev) => {
      const r = $('#stage').getBoundingClientRect();
      return [(ev.clientX - r.left) / escala, (ev.clientY - r.top) / escala];
    };
    const acaba = (salta) => {
      if (hecho) return;
      hecho = true;
      clearInterval(iv);
      const comp = k / N,
        prec = n ? 1 - Math.min(1, des / n / 46) : 0,
        q = salta ? 0 : comp < 0.97 ? comp * 0.55 : 0.45 + 0.55 * prec,
        res = q >= 0.8 ? 'perf' : q >= 0.42 ? 'bien' : 'flojo';
      TIEMPO = 1;
      MUSICA.baja?.(1);
      if (idj !== juego) {
        o.remove();
        return;
      }
      if (res === 'perf' && !j.i && !SIM) MISION.suma('per');
      if (!salta) {
        res === 'perf' ? S.perfecto() : res === 'bien' ? S.luz() : S.mal();
        const [x, y] = P[Math.min(N, k)];
        fx.burst(x, y, [c[1], c[3], '#fff'], res === 'perf' ? 110 : 40, res === 'perf' ? 760 : 320);
        if (res === 'perf') fx.anillo(x, y, '#fff', 340);
      }
      o.classList.add('fin', res);
      o.querySelector('h2').textContent = salta ? nom : { perf: '¡Trazo perfecto!', bien: '¡Bien!', flojo: 'Mal dibujado: puede fallar' }[res];
      setTimeout(
        () => {
          o.remove();
          $('#stage').classList.remove('dibujando');
          j.dibujado = !salta;
          fin(res);
        },
        salta ? 120 : 620,
      );
    };
    const mueve = (ev) => {
      if (!pul || hecho) return;
      for (const z of ev.getCoalescedEvents?.() || [ev]) {
        const [x, y] = pt(z);
        let best = -1,
          bd = TOL;
        for (let i = k; i <= Math.min(N, k + 9); i++) {
          const q = Math.hypot(P[i][0] - x, P[i][1] - y);
          if (q < bd) {
            bd = q;
            best = i;
          }
        }
        if (best > k) {
          k = best;
          des += bd;
          n++;
          const s = tot * (1 - L[k] / L[N]);
          H.forEach((q) => (q.style.strokeDashoffset = s));
          if (n % 2 === 0) fx.burst(x, y, [c[1], c[3], '#fff'], 3, 150, 60);
          const now = performance.now();
          if (now - son_ > 70) {
            son_ = now;
            tono(330 * 2 ** ((k / N) * 2), 0.16, { v: 0.05, tipo: 'triangle' });
          }
          m.brillo = 3 + (3 * k) / N;
        }
      }
      if (k >= N - 1) acaba();
    };
    o.onpointerdown = (ev) => {
      if (ev.target.closest('button')) return;
      ev.preventDefault();
      const [x, y] = pt(ev);
      if (k || Math.hypot(x - P[0][0], y - P[0][1]) < (MOV.on ? 230 : 150)) {
        pul = true;
        try {
          o.setPointerCapture(ev.pointerId);
        } catch {}
        ini.style.display = 'none';
        guia.style.display = 'none';
        mueve(ev);
      }
    };
    o.onpointermove = mueve;
    o.onpointerup = o.onpointercancel = () => {
      pul = false;
    };
    o.querySelector('[data-n]').onclick = () => acaba(true);
    const iv = setInterval(() => {
      if (idj !== juego) {
        clearInterval(iv);
        o.remove();
        TIEMPO = 1;
        return;
      }
      const t = performance.now() - t0;
      if (!k) {
        const u = (t % 1900) / 1900,
          q = P[Math.min(N, Math.round(u * N))];
        guia.setAttribute('cx', q[0]);
        guia.setAttribute('cy', q[1]);
        guia.style.opacity = Math.sin(Math.PI * u);
      }
      if (t > T) acaba();
    }, 33);
  });
}
/* el rival también traza: cuanto más difícil, mejor le sale */
const traza_ = (j, fig, nom, casa) =>
  j.hum && !SIM
    ? dibuja(j, fig, nom, casa).then((q) => {
        SALA.di('t', q);
        return q;
      })
    : cerebro(j).traza
      ? cerebro(j).traza()
      : Promise.resolve(((z) => (z < DIFI.perf[G.nivel] ? 'perf' : z > 1 - DIFI.flojo[G.nivel] * (G.suave ? 1.4 : 1) ? 'flojo' : 'bien'))(azar()));
/* un aliado como blanco: el hechizo va a su medalla y no al mago */
function blancoDe(a, i) {
  const e = $(`.med[data-u="${a.u}"]`),
    b = e?.getBoundingClientRect(),
    s = $('#stage').getBoundingClientRect();
  if (!b) return null;
  const x = (b.left + b.width / 2 - s.left) / escala,
    y = (b.top + b.height / 2 - s.top) / escala,
    k = ES * 0.338 * 0.52,
    pr = {
      i,
      x,
      y,
      hu: { pec: [555, 640], cab: [555, 470], cue: [555, 430], muD: [760, 640], muI: [350, 640], roD: [620, 860], roI: [490, 860] },
      p: { c: [0, 0] },
      o: { x, y: y + (1246 - 640) * k, s: k },
      andar: () => 0,
      sufre() {},
      esc: 0,
      para: false,
      fl: 0,
      agita: 0,
      punta: [555, 640],
    };
  return pr;
}

/* ═════════════ PULSO DE VARITAS ═════════════ dos definitivos a la vez: los rayos chocan y la bola va hacia quien falle.
   Un aro de luz se cierra sobre la bola: hay que darle justo cuando la toca. q.x va de −1 (le da al de la izquierda) a 1 (le da al de la derecha) */
const PULSO = {
  aros: [1350, 1180, 1060, 960, 880, 800, 740, 680, 640],
  perf: 75,
  bien: 165,
  gana: { perf: 0.3, bien: 0.17, mal: 0 },
  /* cómo de bien lo hace el rival en cada dificultad: [clavado, bien] */ ia: [
    [0.16, 0.42],
    [0.34, 0.42],
    [0.56, 0.34],
  ],
  ultima: [0.25, 0.42, 0.62],
};
async function pulso(j, r) {
  if (SIM) return Math.random() < 0.5 ? j : r;
  const idj = juego,
    yo = j.hum ? j : r,
    otro_ = rival(yo),
    s = yo.i ? -1 : 1,
    M = S3.magos,
    q = { x: 0 };
  let meta = 0,
    vivo = true,
    aro = null,
    letra = null,
    ond = [],
    n = 0;
  /* se apartan del borde para dejar sitio al rayo; al acabar cada uno vuelve a donde estaba */ G.aparte = true;
  [0, 1].forEach(coloca);
  await W(620);
  if (idj !== juego) throw 'fin';
  CINE.abre();
  $('#stage').classList.add('noche');
  M.forEach((m) => {
    m.vel = 1.1;
    m.vel2 = 0;
    m.ocupado = true;
    m.agita = 2;
    m.haz('carga');
  });
  S.traza('energia', 0.7);
  CINE.cam(800, CUERPO(0).y - 60, 1.12, 900);
  const o = document.createElement('div');
  o.id = 'pulso';
  o.innerHTML = `<canvas width="1600" height="900"></canvas><h2>¡Pulso de varitas!</h2><p>Dale justo cuando el aro toque la luz${matchMedia('(pointer:coarse)').matches ? '' : ' · clic o espacio'}</p>`;
  $('#stage').append(o);
  const g = o.querySelector('canvas').getContext('2d');
  const bola = () => {
      const a = S3.punta(0),
        b = S3.punta(1),
        u = 0.5 + 0.4 * q.x;
      return CINE.pan(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u);
    },
    sigue_ = () => vivo && idj === juego && o.isConnected;
  /* un toque: cuánto le ha faltado o sobrado al aro */ const toca = (e) => {
    if (e.type === 'keydown' && (e.repeat || !(e.key === ' ' || e.key === 'Enter'))) return;
    if (e.type === 'keydown' || e.type === 'pointerdown') e.preventDefault();
    if (!aro || aro.r) return;
    const t = performance.now() - aro.t0;
    if (t < Math.min(200, aro.d * 0.28)) return;
    const d = t - aro.d;
    aro.r = Math.abs(d) <= PULSO.perf ? 'perf' : Math.abs(d) <= PULSO.bien ? 'bien' : 'mal';
    aro.pr = d < 0;
    aro.fin?.();
  };
  o.addEventListener('pointerdown', toca);
  addEventListener('keydown', toca);
  const C1 = claro(yo.casa),
    C2 = claro(otro_.casa),
    pinta_ = () => {
      if (!sigue_()) return;
      requestAnimationFrame(pinta_);
      const ya = performance.now();
      q.x += (meta - q.x) * 0.13;
      g.clearRect(0, 0, 1600, 900);
      const [X, Y] = bola();
      g.globalCompositeOperation = 'lighter';
      /* marca fija: donde tiene que llegar el aro */ g.lineWidth = 2.5;
      g.strokeStyle = '#ffffffb0';
      g.beginPath();
      g.arc(X, Y, 74, 0, 7);
      g.stroke();
      if (aro && !aro.r) {
        const u = Math.min(1.25, (ya - aro.t0) / aro.d),
          R = 74 + (1 - u) * 300,
          cer = Math.abs(1 - u) < 0.14;
        if (R > 20) {
          g.globalAlpha = Math.min(1, u * 3);
          g.lineWidth = aro.ult ? 13 : 9;
          g.strokeStyle = (aro.ult ? '#ff8fb8' : C1) + '50';
          g.beginPath();
          g.arc(X, Y, R, 0, 7);
          g.stroke();
          g.lineWidth = cer ? 6 : 3.5;
          g.strokeStyle = cer ? '#fff' : aro.ult ? '#ffb3cf' : C1;
          g.beginPath();
          g.arc(X, Y, R, 0, 7);
          g.stroke();
          for (let k = 0; k < 4; k++) {
            const a = k * 1.571 + u * 2.2;
            g.fillStyle = '#fff';
            g.beginPath();
            g.arc(X + Math.cos(a) * R, Y + Math.sin(a) * R, 4.5, 0, 7);
            g.fill();
          }
          g.globalAlpha = 1;
        }
      }
      ond = ond.filter((w) => ya - w.t < 520);
      for (const w of ond) {
        const u = (ya - w.t) / 520;
        g.globalAlpha = (1 - u) ** 1.5;
        g.lineWidth = 12 * (1 - u) + 1;
        g.strokeStyle = w.c;
        g.beginPath();
        g.arc(X, Y, 74 + w.g * u, 0, 7);
        g.stroke();
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      if (letra) {
        const u = (ya - letra.t) / 760;
        if (u < 1) {
          g.globalAlpha = Math.min(1, (1 - u) * 2.4);
          g.font = `700 ${letra.g ? 66 : 50}px 'Grenze Gotisch'`;
          g.textAlign = 'center';
          g.lineWidth = 8;
          g.strokeStyle = '#05030cd0';
          const y = Y - 150 - 34 * (1 - (1 - u) ** 3);
          g.strokeText(letra.x, X, y);
          g.fillStyle = letra.c;
          g.fillText(letra.x, X, y);
          g.globalAlpha = 1;
        }
      }
    };
  const di_ = (x, c, gr) => {
      letra = { x, c, g: gr, t: performance.now() };
    },
    fin = () => {
      vivo = false;
      removeEventListener('keydown', toca);
      o.remove();
    };
  /* un aro entero: lo que haces tú y lo que hace el rival */
  const ronda = async (d, ult) => {
    await new Promise((ok) => {
      const este = (aro = { t0: performance.now(), d, ult, r: null, fin: ok });
      tono(ult ? 520 : 260 + n * 28, (d / 1000) * 0.9, { v: 0.045, f2: ult ? 1040 : 520 + n * 56, tipo: 'triangle' });
      setTimeout(
        () => {
          if (!este.r) {
            este.r = 'mal';
            ok();
          }
        },
        d + PULSO.bien + 30,
      );
    });
    if (idj !== juego) throw 'fin';
    const a = aro;
    aro = null;
    return a;
  };
  const trozo = async (a, b) => {
    /* luz que empuja */ const m = M[a.i];
    m.brillo = b === 'perf' ? 7 : 4;
    if (b === 'perf') {
      AURORA.f = 1;
    }
  };
  try {
    await W(760);
    if (idj !== juego) throw 'fin';
    M.forEach((m) => {
      m.vel = 1.2;
      m.haz('choque');
    });
    await W(130);
    if (idj !== juego) throw 'fin';
    S3.mags.forEach((a, i) => {
      a.falla = null;
      a.blanco = null;
      a.velFx = 1;
      a.lanza('choque', M[i], { q });
    });
    SO.pum(0, 1.6);
    SO.rayo(0, 1.4, 140, 0.16);
    tiembla();
    requestAnimationFrame(pinta_);
    await W(520);
    o.classList.add('ya');
    const usada = {};
    let gana = null;
    while (!gana) {
      const d = PULSO.aros[Math.min(n, PULSO.aros.length - 1)],
        a = await ronda(d),
        [pf, bi] = PULSO.ia[G.nivel],
        z = Math.random();
      if (G.red) SALA.di('a', a.r);
      const b = G.red ? ((x) => (PULSO.gana[x] !== undefined ? x : 'mal'))((await SALA.lee('a'))[1]) : z < pf ? 'perf' : z < pf + bi ? 'bien' : 'mal',
        f = 1 + n * 0.07;
      if (idj !== juego) throw 'fin';
      n++;
      o.classList.add('fuera');
      const mio = PULSO.gana[a.r] - (a.r === 'mal' ? 0.05 : 0),
        suyo = PULSO.gana[b] - (b === 'mal' ? 0.05 : 0);
      meta = Math.max(-1, Math.min(1, meta + s * (mio - suyo) * f));
      trozo(yo, a.r);
      trozo(otro_, b);
      if (a.r === 'perf') {
        di_('¡Clavado!', '#fff', 1);
        ond.push({ t: performance.now(), g: 330, c: C1 });
        campanas([784 + n * 60, 1175 + n * 90, 1568 + n * 120], 0.03, { d: 0.6, v: 0.09 });
      } else if (a.r === 'bien') {
        di_('Bien', C1);
        ond.push({ t: performance.now(), g: 170, c: C1 });
        S.luz();
      } else {
        di_(a.pr ? 'Pronto' : 'Tarde', '#ffa9bb');
        S.mal();
      }
      if (b === 'perf') ond.push({ t: performance.now() + 60, g: 250, c: C2 });
      soplo(500, 2400 + n * 200, 0.2, { v: 0.16 + n * 0.012, q: 1 });
      S3.mags.forEach((m) => (m.golpe = 3 + n * 0.7));
      {
        const [X] = [800 + q.x * 190];
        if (!quieto) CINE.cam(X, CUERPO(0).y - 90, Math.min(1.5, 1.14 + n * 0.04), 420);
      }
      if (Math.abs(meta) >= 0.98) {
        /* última oportunidad para quien está a punto de comérsela: una por pulso */ const pel = meta > 0 ? G.j[1] : G.j[0];
        await W(330);
        let salva = false;
        if (!usada[pel.i]) {
          usada[pel.i] = 1;
          TIEMPO = 0.5;
          if (pel.hum) {
            di_('¡Última oportunidad!', '#ffb3cf', 1);
            await W(420);
            const u = await ronda(620, true);
            salva = u.r !== 'mal';
            SALA.di('u', +salva);
            if (salva) {
              di_('¡La devuelves!', '#fff', 1);
            } else di_(u.pr ? 'Pronto' : 'Tarde', '#ffa9bb');
          } else {
            salva = G.red ? !!(await SALA.lee('u'))[1] : Math.random() < PULSO.ultima[G.nivel];
            await W(420);
            if (salva) di_('¡La ha devuelto!', '#ffa9bb', 1);
          }
          TIEMPO = 1;
        }
        if (idj !== juego) throw 'fin';
        if (salva) {
          meta = 0;
          S.perfecto();
          ond.push({ t: performance.now(), g: 420, c: '#fff' });
          M[pel.i].brillo = 8;
          await W(420);
        } else gana = rival(pel);
      } else if (n >= PULSO.aros.length && (Math.abs(meta) >= 0.06 || n >= 14)) gana = Math.abs(meta) < 0.06 ? j : meta > 0 ? G.j[0] : G.j[1];
      else await W(150);
      if (idj !== juego) throw 'fin';
    }
    /* la bola se va del todo hacia quien pierde y revienta */ meta = gana.i ? -1.12 : 1.12;
    S.sube();
    await W(300);
    const [X, Y] = bola();
    fin();
    S3.mags.forEach((a) => {
      a.fx.forEach((f) => (f.corta = 1));
      a.golpe = 0;
    });
    const p = rival(gana),
      b = CUERPO(p.i);
    SO.pum(0, 2.2);
    SO.trueno(0, 1.2);
    fx.burst(X, Y, [claro(gana.casa), '#fff', '#c98bff'], 120, 820);
    await CINE.impacto(b.x, b.y, false);
    TIEMPO = 1;
    M.forEach((m) => {
      m.ocupado = false;
      m.vel = 1;
    });
    M[p.i].haz('golpeado');
    await W(260);
    CINE.cam(800, 440, 1, 500);
    if (gana.hum && !gana.i) MISION.suma('pul');
    await cartel(gana.hum ? '¡Ganas el pulso!' : 'Pierdes el pulso', `Sale ${defDe(gana).n}`, claro(gana.casa), 1300);
    if (idj !== juego) throw 'fin';
    return gana;
  } catch (e) {
    if (o.isConnected) fin();
    throw e;
  } finally {
    removeEventListener('keydown', toca);
    if (idj === juego) {
      G.aparte = false;
      [0, 1].forEach(coloca);
      TIEMPO = 1;
      $('#stage').classList.remove('noche');
    }
  }
}
