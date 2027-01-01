/* ═════════════ NUBE ═════════════ cuentas y progreso en Supabase. La clave es la pública: lo que protege los datos son las reglas de la base (ver base-de-datos.sql) */
const NUBE = (() => {
  const URL_ = window.NUBE_URL || 'https://sxgmucqfmbtejkpnyrsu.supabase.co',
    KEY = 'sb_publishable_10D3CeYyxU_STH20CuagQA_B7zzn_hF';
  let ses = null;
  try {
    ses = JSON.parse(mem.get('sesion') || 'null');
  } catch {}
  const pon = (s) => {
      ses = s;
      mem.set('sesion', JSON.stringify(s));
    },
    ERR = {
      PGRST202: 'Los amigos aún no están preparados en la base de datos',
      PGRST205: 'La base de datos aún no está preparada',
      42501: 'La base de datos aún no está preparada',
      invalid_credentials: 'El correo o la contraseña no son correctos',
      user_already_exists: 'Ya hay una cuenta con ese correo. Prueba en Login',
      email_exists: 'Ya hay una cuenta con ese correo. Prueba en Login',
      email_not_confirmed: 'Falta confirmar tu correo: mira tu bandeja de entrada',
      weak_password: 'Esa contraseña es muy fácil. Prueba una más larga',
      email_address_invalid: 'Ese correo no parece válido',
      validation_failed: 'Revisa el correo y la contraseña',
      signup_disabled: 'Ahora mismo no se pueden crear cuentas',
      over_email_send_rate_limit: 'Demasiados intentos. Espera un rato y vuelve a probar',
      over_request_rate_limit: 'Demasiados intentos. Espera un rato y vuelve a probar',
    };
  async function pide(ruta, { m = 'POST', d, tk, h = {} } = {}) {
    let r;
    try {
      r = await fetch(URL_ + ruta, {
        method: m,
        headers: { apikey: KEY, 'Content-Type': 'application/json', ...(tk ? { Authorization: 'Bearer ' + tk } : {}), ...h },
        body: d ? JSON.stringify(d) : undefined,
      });
    } catch {
      throw { red: true, txt: 'No hay conexión. Revisa internet y vuelve a probar' };
    }
    const t = await r.text();
    let j = null;
    try {
      j = t ? JSON.parse(t) : null;
    } catch {}
    if (!r.ok) throw { estado: r.status, txt: ERR[j?.error_code || j?.code] || 'Algo ha fallado. Vuelve a probar en un momento' };
    return j;
  }
  const toma = (j) => pon({ a: j.access_token, r: j.refresh_token, x: Date.now() + (j.expires_in - 60) * 1000, id: j.user.id, correo: j.user.email });
  let ren = null;
  const token = async () => {
    if (!ses) throw { txt: 'Tienes que entrar otra vez', estado: 401 };
    if (Date.now() > ses.x)
      await (ren ??= pide('/auth/v1/token?grant_type=refresh_token', { d: { refresh_token: ses.r } })
        .then(toma)
        .catch((e) => {
          if (!e.red && e.estado < 500) pon(null);
          throw e;
        })
        .finally(() => (ren = null)));
    return ses.a;
  };
  return {
    /* canal en directo para jugar con amigos */ get ws() {
      return window.RED_URL || URL_.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + KEY + '&vsn=1.0.0';
    },
    get lista() {
      return !!URL_ && !window.PROVA;
    },
    async llama(fn, d = {}) {
      return pide('/rest/v1/rpc/' + fn, { tk: await token(), d });
    },
    get ses() {
      return ses;
    },
    /* devuelve false si Supabase pide confirmar el correo antes de entrar */
    async registra(correo, clave) {
      const j = await pide('/auth/v1/signup', { d: { email: correo, password: clave } });
      if (!j.access_token) return false;
      toma(j);
      return true;
    },
    async entra(correo, clave) {
      toma(await pide('/auth/v1/token?grant_type=password', { d: { email: correo, password: clave } }));
    },
    async sale() {
      const s = ses;
      pon(null);
      if (s) await pide('/auth/v1/logout?scope=local', { tk: s.a }).catch(() => {});
    },
    async lee() {
      const q = await pide('/rest/v1/progreso?select=datos&id=eq.' + ses.id, { m: 'GET', tk: await token() });
      return q[0]?.datos || null;
    },
    async guarda(nombre, datos) {
      await pide('/rest/v1/progreso?on_conflict=id', {
        tk: await token(),
        d: { id: ses.id, nombre, datos },
        h: { Prefer: 'resolution=merge-duplicates,return=minimal' },
      });
    },
  };
})();
