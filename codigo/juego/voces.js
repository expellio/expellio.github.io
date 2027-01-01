window.VOZ_V = {
  'v0-ahg': '73a91302',
  'v0-ehuh': '577ca5ff',
  'v0-hah': 'aafa3e3c',
  'v0-hyah': '3b04eee5',
  'v0-scragh': '30ce6ab6',
  'v1-ahg': '331d1f83',
  'v1-ehuh': 'f20e707b',
  'v1-hah': 'e1f2f787',
  'v1-hyah': '5712dc51',
  'v1-scragh': '156a2eb6',
  'v2-ahg': '39482891',
  'v2-ehuh': '3daf4f57',
  'v2-hah': '857c3caf',
  'v2-hyah': 'a8e5f0e8',
  'v2-scragh': '81a14653',
  'v3-ahg': '288f76a3',
  'v3-ehuh': 'accb0258',
  'v3-hah': 'f4fc4dd2',
  'v3-hyah': '65c301d6',
  'v3-scragh': 'bb0ec947',
};
/* ═════════════ VOCES ═════════════ cada mago tiene la suya (mago.voz, de 0 a 3): dos voces con dos versiones
   ahg lanza un hechizo medio o fuerte · hah, ehuh, hyah le da uno flojo, medio o fuerte · scragh lo derriban */
const VOCES = (() => {
  const T = ['ahg', 'hah', 'ehuh', 'hyah', 'scragh'],
    V = window.VOZ_V || {},
    B = {},
    pide = (v, t) => {
      const n = `v${v}-${t}`;
      return (B[n] ??= fetch(`voces/${n}.mp3${V[n] ? '?v=' + V[n] : ''}`)
        .then((r) => {
          if (!r.ok) throw 0;
          return r.arrayBuffer();
        })
        .then((b) => AC.decodeAudioData(b))
        .catch(() => {
          delete B[n];
          return null;
        }));
    };
  const di = async (v, t, { vol = 0.8, lento = 1 } = {}) => {
    if (!audio()) return;
    const t0 = performance.now(),
      b = await pide(v || 0, t),
      c = audio();
    if (!b || !c || (performance.now() - t0 > 250 && t !== 'prueba')) return;
    const s = c.createBufferSource(),
      g = c.createGain();
    s.buffer = b;
    /* nunca suena dos veces igual */ s.playbackRate.value = lento * (0.96 + Math.random() * 0.08);
    {
      /* entra y sale suave, sin chasquido */ const V_ = vol * (0.9 + Math.random() * 0.15),
        t = c.currentTime + 0.02,
        f = t + b.duration / s.playbackRate.value;
      g.gain.value = 0;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(V_, t + 0.008);
      g.gain.setValueAtTime(V_, Math.max(t + 0.009, f - 0.03));
      g.gain.linearRampToValueAtTime(0, f);
      s.connect(g).connect(SAL);
      s.start(t);
    }
    VOCES.ult = [v || 0, t];
  };
  return {
    n: 4,
    ult: null,
    prepara(v) {
      if (audio()) T.forEach((t) => pide(v || 0, t));
    },
    di,
    /* para oírla al elegirla */ async prueba(v) {
      if (!audio()) return;
      await pide(v, 'ahg');
      di(v, 'ahg');
    },
    lanza(i) {
      di(S3.magos[i].voz, 'ahg', { vol: 0.75 });
    },
    golpe(i, k) {
      di(S3.magos[i].voz, k > 2 ? 'hyah' : k > 1 ? 'ehuh' : 'hah');
    },
    cae(i) {
      di(S3.magos[i].voz, 'scragh', { vol: 0.95, lento: 0.92 });
    },
  };
})();
