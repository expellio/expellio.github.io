/* ═════════════ DEL MENÚ AL MERCADO Y AL CASTILLO ═════════════
   Al mercado (va): la cámara baja por el hueco entre las dos montañas, pasa por debajo de las raíces y sigue recta hacia el pueblo, entre nubes; cuando ya lo has visto, baja un poco más, hacia lo oscuro de las calles. Cuanto más avanza, más oscuro, hasta que en plena noche se encienden las luces de la calle.
   Es una cámara de verdad: cada capa tiene su distancia (las montañas están a 1) y crece y se aparta según lo cerca que pasas. z = lo que has avanzado; y = lo que has bajado.
   Al castillo (sube): la misma bajada hacia lo oscuro; abajo del todo, entre nubes, está el portón con los farolillos encendidos, las hojas se abren hacia dentro y la cámara entra por el hueco hasta la gran sala */
const VIAJA_ = (() => {
  let quita = [];
  const T = 3.6,
    HONDO = 640,
    FIN = 1.9,
    BAJA = 290,
    CALLE = 3.5,
    X0 = 800,
    Y0 = 450;
  const io = (x) => (x < 0.5 ? 0.5 * (2 * x) ** 2.3 : 1 - 0.5 * (2 - 2 * x) ** 2.3),
    tr = (t, a, d) => Math.max(0, Math.min(1, (t - a) / d)),
    su = (x) => x * x * (3 - 2 * x);
  /* barrios de detrás: el mismo pueblo, teñido de bruma según lo lejos que está. Se pinta una vez */ let TE = null;
  const tenido = () =>
    (TE ??= imagen('pueblo')
      .then((im) =>
        [0.05, 0.1]
          .map((a) => {
            const c = document.createElement('canvas');
            c.width = 1650;
            c.height = Math.round((1650 * im.naturalHeight) / im.naturalWidth);
            const x = c.getContext('2d');
            x.drawImage(im, 0, 0, c.width, c.height);
            x.globalCompositeOperation = 'source-atop';
            const g = x.createLinearGradient(0, 0, 0, c.height);
            g.addColorStop(0, `rgba(92,92,176,${a})`);
            g.addColorStop(0.62, `rgba(58,66,138,${a * 0.8})`);
            g.addColorStop(1, 'rgba(8,8,24,.9)');
            x.fillStyle = g;
            x.fillRect(0, 0, c.width, c.height);
            x.globalCompositeOperation = 'lighter';
            x.globalAlpha = 0.12;
            x.drawImage(im, 0, 0, c.width, c.height);
            return c;
          })
          .map((I, k) => {
            /* el barrio y su espejo, ya juntos y atenuados: una sola imagen */ const u = I.width / 2198,
              c = document.createElement('canvas'),
              x = c.getContext('2d');
            c.width = Math.round(2900 * u);
            c.height = I.height;
            c.className = 'bar_';
            c.style.width = '2900px';
            x.globalAlpha = 0.8;
            for (const n of [0, 1]) {
              x.save();
              x.translate(n * I.width, 0);
              if ((k ? -1 : 1) * (n ? -1 : 1) < 0) {
                x.translate(I.width, 0);
                x.scale(-1, 1);
              }
              x.drawImage(I, 0, 0);
              x.restore();
            }
            return c;
          }),
      )
      .catch(() => {
        TE = null;
        return [];
      }));
  /* la nube del camino, con sus bordes deshechos y su brillo ya puestos */ const NUB = {};
  const nube = (b) =>
    (NUB[b] ??= imagen('nubes')
      .then((im) => {
        const c = document.createElement('canvas'),
          W = (c.width = 950),
          H = (c.height = 535),
          x = c.getContext('2d');
        x.drawImage(im, 0, 0, W, H);
        if (b < 1) {
          x.globalCompositeOperation = 'source-atop';
          x.fillStyle = `rgba(0,0,0,${1 - b})`;
          x.fillRect(0, 0, W, H);
        }
        x.globalCompositeOperation = 'destination-in';
        x.setTransform(W / H, 0, 0, 1, 0, 0);
        const g = x.createRadialGradient(H / 2, H / 2, 0, H / 2, H / 2, H / 2);
        g.addColorStop(0, '#000');
        g.addColorStop(0.55, '#000');
        g.addColorStop(1, '#0000');
        x.fillStyle = g;
        x.fillRect(0, 0, H, H);
        return c;
      })
      .catch(() => {
        delete NUB[b];
        return null;
      }));
  const copia = (c) => {
    const d = document.createElement('canvas');
    d.width = c.width;
    d.height = c.height;
    d.getContext('2d').drawImage(c, 0, 0);
    return d;
  };
  function corta() {
    ANTES_ = null;
    VIA_ = '';
    S3.pie = 0;
    S3.pan = 0;
    for (const f of quita) f();
    quita = [];
  }
  /* lo común: se acaba el duelo y el menú pasa a ser un decorado con profundidad. J = la pantalla que llega; L = las nubes */ function mundo(
    s,
    llega,
    L,
    directo,
  ) {
    corta();
    juego++;
    const id = juego,
      A = $('#stage'),
      [M, R] = S3.magos;
    /* se acaba el baile: ni hechizos en el aire ni a medio lanzar */ S3.mags.forEach((a) => {
      a.fx.forEach((f) => (f.corta = 1));
      a.golpe = 0;
    });
    for (const m of [M, R]) {
      m.cola = [];
      m.tz = null;
      m.suelta = null;
      m.ocupado = false;
      m.esc = 0;
      m.para = false;
      m.gesto = 'guardia';
      m.de = cop(m.ob);
      m.t = 0;
      m.vel = 1;
      m.vel2 = 0;
      m.fuera = 1;
    }
    CALLA = false;
    CINE.limpia();
    s.classList.add('vuela');
    A.classList.add('viaja');
    const J = llega();
    J.style.opacity = 0;
    const noche = document.createElement('div');
    noche.className = 'nocv_';
    J.before(noche);
    quita.push(() => noche.remove());
    /* nubes que se cruzan por el camino */ const P = $('#pueblo'),
      nubes = L.map(([d, x, o, donde], i) => {
        const e = document.createElement('div');
        nube(donde === 2 ? (L.length > 3 ? 0.72 : 0.4) : 1).then((c) => c && e.append(copia(c)));
        e.className = 'nub_';
        if (i % 2) e.style.transform = 'scaleX(-1)';
        if (donde === 2) {
          e.style.zIndex = 852;
          A.append(e);
        } else donde ? P.after(e) : P.before(e);
        quita.push(() => e.remove());
        return { e, d, x, o };
      });
    /* la luz sube como mucho hasta la del principio del juego; dos filas más de casas asomando por detrás */ const barrios = [];
    tenido().then((L) => {
      if (id !== juego || !ANTES_ || !L.length) return;
      [
        [1, 5.2, -430, 54],
        [0, 4.1, -900, 108],
      ].forEach(([k, d, dx, top]) => {
        const e = L[k];
        e.style.left = dx + 'px';
        e.style.top = top + 'px';
        P.before(e);
        e.style.transformOrigin = `${X0 - e.offsetLeft}px ${Y0 - e.offsetTop}px`;
        quita.push(() => {
          e.remove();
          e.style.translate = e.style.scale = '';
        });
        barrios.push([e, d]);
      });
    });
    const capas = [
      ['#tres', 1],
      ['#title', 1],
      ['#fx', 1],
      ['#arboles', 1.45],
      ['#pueblo', 3.1],
      ['#bruma', 2.9],
      ['#nubes', 7],
      ['#auro', 12],
      ['#estr', 20],
    ]
      .map(([q, d]) => [q === '#title' ? s : $(q), d])
      .filter((x) => x[0]);
    for (const [e] of capas) {
      const st = e.style,
        a = [st.transformOrigin, st.transition];
      st.transition = e.classList.contains('capa') ? 'opacity .8s' : 'none';
      st.transformOrigin = e.id === 'tres' || e.id === 'fx' ? '50% 50%' : `${X0 - e.offsetLeft}px ${Y0 - e.offsetTop}px`;
      quita.push(() => {
        st.translate = st.scale = st.visibility = st.opacity = '';
        [st.transformOrigin, st.transition] = a;
      });
    }
    quita.push(() => {
      A.classList.remove('viaja', 'cerrada_');
      M.fuera = R.fuera = 0;
      J.despierta?.();
      J.style.opacity = J.style.scale = J.style.translate = J.style.willChange = '';
    });
    /* si no quieres esperar, un toque te lleva */ const salta = () => {
        if (id === juego && ANTES_) directo();
      },
      tecla = (e) => {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          salta();
        }
      },
      h = setTimeout(() => {
        A.addEventListener('pointerdown', salta);
        addEventListener('keydown', tecla);
      }, 300);
    quita.push(() => {
      clearTimeout(h);
      A.removeEventListener('pointerdown', salta);
      removeEventListener('keydown', tecla);
    });
    S3.pie = 1;
    let tapa = false;
    return {
      J,
      noche,
      /* de noche cerrada ya no se ve nada de lo de atrás: se deja de pintar */ cierra_(v) {
        const k = v > 0.994;
        if (k !== tapa) {
          tapa = k;
          A.classList.toggle('cerrada_', k);
        }
      },
      mueve(z, y, cierra) {
        const pon = (e, d) => {
          const k = d / (d - z);
          e.style.translate = `0px ${((-y * k) / d).toFixed(2)}px`;
          e.style.scale = k.toFixed(4);
          return k;
        };
        for (const [e, d] of capas) {
          /* lo que ya queda detrás se deja de pintar */ if (d - z < d / 5.2) {
            if (e.style.visibility !== 'hidden') {
              e.style.visibility = 'hidden';
              if (e.id === 'tres') {
                M.ver = R.ver = false;
                S3.pan = 3000;
              }
            }
          } else pon(e, d);
        }
        for (const [e, d] of barrios) pon(e, d);
        for (const n of nubes) {
          const q = n.d - z;
          if (q < 0.12) {
            n.e.style.opacity = 0;
            continue;
          }
          const k = n.d / q;
          n.e.style.translate = `${(n.x * k * 0.4).toFixed(1)}px ${(((-y * k) / n.d) * 0.5).toFixed(1)}px`;
          n.e.style.scale = (k * 0.62).toFixed(3);
          n.e.style.opacity = (n.o * su(tr(z, n.d - 1.25, 0.6)) * su(tr(q, 0.14, 0.5)) * cierra).toFixed(3);
        }
      },
    };
  }
  function va(s) {
    const { J, noche, mueve } = mundo(
      s,
      () => {
        MUSICA.pon('mercado');
        return mercado(true);
      },
      [
        [1.75, -170, 0.26, 1],
        [2.35, 120, 0.3, 1],
        [2.85, -60, 0.34, 2],
      ],
      mercado,
    );
    VIA_ = 'mercado';
    soplo(220, 900, 2.6, { v: 0.15, q: 0.7, a: 1.3 });
    soplo(700, 2200, 1.1, { v: 0.07, q: 1.1, en: 0.55, a: 0.5 });
    let t = 0,
      paso = 0,
      listo = false;
    /* si la calle aún se está pintando, se espera entre las nubes */ calle(TINTAS[sel.p[0].mago.tinta].c)
      .catch(() => {})
      .then(() => (listo = true));
    ANTES_ = (dt) => {
      t += Math.min(dt, 0.05);
      if (!listo) t = Math.min(t, 1.7);
      const z = FIN * io(tr(t, 0, T)),
        y = BAJA * su(tr(t, 0.05, 1.45)) + HONDO * su(tr(z, 0.52, 0.95));
      mueve(z, y, 1 - su(tr(t, T - 0.95, 0.8)));
      /* la calle ya venía creciendo con el pueblo; al llegar está a su tamaño */ const c = (CALLE - FIN) / (CALLE - z);
      J.style.scale = c.toFixed(4);
      J.style.opacity = su(tr(c, 0.735, 0.19)).toFixed(3);
      /* sigue el mismo gesto: la calle termina de subir a su sitio */ J.style.translate = `0px ${(330 * (1 - c)).toFixed(1)}px`;
      noche.style.opacity = (0.22 * su(tr(z, 0.08, 0.45)) + 0.58 * su(tr(z, 0.5, 0.95)) + 0.18 * su(tr(c, 0.76, 0.16))).toFixed(3);
      /* arriba se funde con el cielo y la noche se cierra alrededor, para que no se note ningún borde */ J.style.setProperty(
        '--b',
        Math.round(700 * (1 - c)) + 'px',
      );
      if (t > T - 0.3) J.despierta?.();
      if (paso < 1 && z > 1.05) {
        paso = 1;
        campanas([784, 988, 1175, 1568], 0.12, { d: 1.4, v: 0.03 });
      }
      if (t >= T) {
        s.remove();
        J.classList.add('llego');
        corta();
        escenario(false);
        AURORA.pon(false);
        LOGO.quita();
      }
    };
  }
  function sube(s) {
    const TC = T,
      SALE = 1.32,
      ABAJO = BAJA + 560,
      c = TINTAS[sel.p[0].mago.tinta].c,
      X = 802,
      Y = 470,
      { J, noche, mueve, cierra_ } = mundo(
        s,
        () => castillo(true),
        [
          [1.75, -170, 0.26, 1],
          [1.8, 140, 0.5, 2],
          [2.08, -120, 0.58, 2],
          [2.4, 60, 0.5, 2],
        ],
        castillo,
      ),
      id = juego;
    const G = document.createElement('div');
    G.className = 'port_';
    G.style.cssText = `left:${CALLE.x}px;top:${CALLE.y}px;transform-origin:${X - CALLE.x}px ${Y - CALLE.y}px`;
    J.after(G);
    quita.push(() => {
      G.remove();
      J.style.clipPath = '';
    });
    let P = null,
      listo = false;
    const sala = casa_(c).catch(() => {});
    porton_(c)
      .then((p) => {
        if (id !== juego) return;
        P = p;
        for (const e of [p.umbral, p.izq, p.der]) e.style.cssText += ';opacity:' + (e === p.umbral ? 0 : 1);
        G.replaceChildren(p.izq, p.der, p.muro, p.umbral);
        return sala;
      })
      .then(() => (listo = true))
      .catch((e) => {
        console.error(e);
        if (id === juego) castillo();
      });
    VIA_ = 'castillo';
    soplo(260, 1100, 1.9, { v: 0.14, q: 0.7, a: 1 });
    let t = 0,
      paso = 0;
    const F = CALLE.f;
    ANTES_ = (dt) => {
      t += Math.min(dt, 0.05);
      /* si aún se está pintando, se espera entre las nubes */ if (!listo) t = Math.min(t, SALE);
      /* mismo paso que hacia el mercado: baja, pasa por debajo y sigue bajando */ const z = FIN * io(tr(t, 0, T)),
        y = BAJA * su(tr(t, 0.05, 1.45)) + (ABAJO - BAJA) * su(tr(z, 0.44, 0.8));
      mueve(z, y, 1 - su(tr(t, 2.0, 0.7)));
      noche.style.opacity = (0.22 * su(tr(z, 0.08, 0.45)) + 0.5 * su(tr(z, 0.5, 0.7)) + 0.28 * su(tr(t, 1.75, 0.5))).toFixed(3);
      cierra_(+noche.style.opacity);
      if (t > TC - 0.3) J.despierta?.();
      /* g = lo que falta para cruzar la puerta. La sala está bastante más allá, por eso crece menos */ const p = tr(t, SALE, TC - SALE),
        g = 0.115 + 2.05 * (1 - p) ** 1.75,
        k = 1 / g,
        h = 1.115 / (1 + g);
      if (!P) return;
      /* el portón está a la altura a la que acaba la bajada: mientras bajas, sube a su sitio como todo lo demás */ const falta_ = ABAJO - y,
        oy = (falta_ / g) * 0.9,
        ohy = (falta_ / (1 + g)) * 0.9;
      G.style.translate = `0px ${oy.toFixed(1)}px`;
      J.style.translate = `0px ${ohy.toFixed(1)}px`;
      const ab = su(tr(t, 2.02, 0.86));
      G.style.scale = k.toFixed(4);
      G.style.opacity = (su(tr(t, SALE + 0.08, 0.62)) * (1 - su(tr(k, 4.6, 3.2)))).toFixed(3);
      /* las hojas giran hacia dentro y se oscurecen de canto */ const a = 86 * ab,
        B = (1 - 0.62 * ab).toFixed(3);
      P.izq.style.transform = `perspective(1300px) rotateY(${a.toFixed(2)}deg)`;
      P.der.style.transform = `perspective(1300px) rotateY(${(-a).toFixed(2)}deg)`;
      P.izq.style.opacity = P.der.style.opacity = B < 1 ? Math.max(0.0, 1 - su(tr(ab, 0.86, 0.14))) : 1;
      P.umbral.style.opacity = (ab * 0.95).toFixed(3);
      J.style.scale = h.toFixed(4);
      J.style.opacity = ab > 0 ? su(tr(ab, 0.02, 0.25)).toFixed(3) : 0;
      /* la sala solo se ve por el hueco */ if (k < 5) {
        const x0 = X + (1080 * F + CALLE.x - X) * k,
          x1 = X + (1646 * F + CALLE.x - X) * k,
          y0 = Y + (350 * F + CALLE.y - Y) * k + oy,
          y1 = Y + (1224 * F + CALLE.y - Y) * k + oy,
          lx = (v) => 1200 + (v - X0) / h,
          ly = (v) => 454 + (v - ohy - 454) / h;
        J.style.clipPath = `polygon(${[
          [x0, y0],
          [x1, y0],
          [x1, y1],
          [x0, y1],
        ]
          .map(([u, v]) => `${lx(u).toFixed(1)}px ${ly(v).toFixed(1)}px`)
          .join(',')})`;
      } else J.style.clipPath = '';
      if (paso < 1 && t > 1.5) {
        paso = 1;
        campanas([659, 784, 988], 0.13, { d: 1.3, v: 0.03 });
      }
      if (paso < 2 && t > 1.96) {
        paso = 2;
        /* cerrojo y bisagras de un portón pesado */ tono(120, 0.12, { f2: 58, v: 0.24, tipo: 'triangle' });
        soplo(1600, 500, 0.06, { v: 0.16, q: 2 });
        for (let i = 0; i < 8; i++)
          tono(150 + i * 13 + Math.random() * 26, 0.1, {
            f2: 172 + i * 16,
            v: 0.022 + 0.01 * Math.sin(i),
            tipo: 'sawtooth',
            en: 0.1 + i * 0.085,
            vib: [23, 15],
          });
        soplo(240, 900, 1.4, { v: 0.16, q: 0.8, en: 0.25, a: 0.7 });
      }
      if (t >= TC) {
        s.remove();
        J.classList.add('llego');
        corta();
        escenario(false);
        AURORA.pon(false);
        LOGO.quita();
      }
    };
  }
  return {
    va,
    sube,
    corta,
    prepara: () => Promise.all([tenido(), nube(1), nube(0.4), nube(0.72)]),
    puede: () => !quieto && !MOV.poca && S3.monte && !!S3.magos[0].o,
  };
})();
