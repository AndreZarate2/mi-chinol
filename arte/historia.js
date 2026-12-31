var e,
  t,
  n,
  r = [],
  i = [],
  a = !1,
  o = () => innerWidth < 700,
  s = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  c = Math.random,
  ee = Math.PI * 2;
function te() {
  (e = innerWidth), (t = innerHeight);
  let r = Math.min(devicePixelRatio, 1.6),
    a = n.canvas;
  (a.width = e * r),
    (a.height = t * r),
    n.setTransform(r, 0, 0, r, 0, 0),
    (i = Array.from({ length: o() ? 32 : 83 }, () => ({
      x: c() * e,
      y: c() * t,
      r: c() * 1.45 + 0.4,
      p: c() * ee,
    })));
}
function l(i, a) {
  if (s || !n) return;
  let te = [`#ffd99b`, `#ffb18e`, `#f4caf7`, `#f9f0c4`][Math.floor(c() * 4)],
    l = (o() ? 85 : 145) * (0.8 + c() * 0.5);
  for (let n = 0; n < (o() ? 82 : 144); n++) {
    let n = c() * ee,
      o = c() * 2 - 1,
      s = Math.sqrt(1 - o * o) * l * (0.84 + c() * 0.16);
    r.push({
      x: i * e,
      y: a * t,
      dx: Math.cos(n) * s,
      dy: Math.sin(n) * s,
      z: o,
      t: performance.now(),
      life: 1100 + c() * 750,
      hue: te,
    });
  }
}
function ne() {
  if (!s)
    for (let n = 0; n < (o() ? 27 : 54); n++)
      r.push({
        x: c() * e,
        y: -20 - c() * t * 0.6,
        z: c() * 2 - 1,
        dx: c() * 100,
        t: performance.now(),
        life: 3200 + 2200 * c(),
        hue: n % 3 ? `#ffb9b2` : `#ffda8f`,
        petal: !0,
      });
}
function u(e) {
  a = e;
}
var re = (function () {
    let e = typeof document < `u` && document.createElement(`link`).relList;
    return e && e.supports && e.supports(`modulepreload`)
      ? `modulepreload`
      : `preload`;
  })(),
  ie = function (e, t) {
    return new URL(e, t).href;
  },
  ae = {},
  oe = {},
  se = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  ce = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw (delete e[t], n);
      },
    );
    return (e[t] = i), i;
  },
  le = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      r = (function (e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      })(
        t
          .map((t) => {
            var r;
            t = ie(t, n);
            let i =
                ((r = t),
                import.meta.resolve
                  ? new URL(import.meta.resolve(r))
                  : new URL(r, import.meta.url)),
              o = se(i);
            return ce(ae, i.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href);
                }
              }
              let t = o ? e.styles : e.all,
                n = o ? oe[i.href] : void 0;
              if (!n && t.has(i.href)) return;
              let r = document.createElement(`link`);
              if (
                ((r.rel = o ? `stylesheet` : re),
                o || (r.as = `script`),
                (r.crossOrigin = ``),
                (r.href = i.href),
                a && r.setAttribute(`nonce`, a),
                n && delete oe[i.href],
                n?.isConnected
                  ? n.replaceWith(r)
                  : document.head.appendChild(r),
                o)
              )
                return new Promise((e, t) => {
                  let n = (a) => {
                    r.removeEventListener(`load`, n),
                      r.removeEventListener(`error`, n),
                      a.type === `error`
                        ? ((oe[i.href] = r),
                          t(Error(`Unable to preload CSS for ${i}`)))
                        : e(a);
                  };
                  r.addEventListener(`load`, n), r.addEventListener(`error`, n);
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  d = (e) => document.getElementById(e),
  f = (e) => [...document.querySelectorAll(e)],
  ue = {
    left: `M20 12H4m7-7-7 7 7 7`,
    right: `M4 12h16m-7-7 7 7-7 7`,
    down: `m5 9 7 7 7-7`,
    x: `m5 5 14 14M19 5 5 19`,
    lock: `M7 10V7a5 5 0 0 1 10 0v3M6 10h12q2 0 2 2v8q0 2-2 2H6q-2 0-2-2v-8q0-2 2-2M12 15v2`,
    unlocked: `M7 10V7a5 5 0 0 1 10 0M6 10h12q2 0 2 2v8q0 2-2 2H6q-2 0-2-2v-8q0-2 2-2M12 15v2`,
    play: `M7 4v16l13-8Z`,
    pause: `M8 5v14m8-14v14`,
    sound: `M11 4 5 9H2v6h3l6 5ZM15 8q4 4 0 8m3-11q7 7 0 14`,
    silent: `M11 4 5 9H2v6h3l6 5ZM16 9l6 6m0-6-6 6`,
    erase: `m9 5-7 7 7 7h13V5ZM12 9l6 6m-6 0 6-6`,
    again: `M3 4v6h6M3 10a9 9 0 1 1 2 8`,
    lens: `M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5`,
  },
  p = (e) =>
    `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="` +
    ue[e] +
    `"/></svg>`;
f(`[data-icon]`).forEach((e) => (e.innerHTML = p(e.dataset.icon)));
var m = `<div class="ornament" aria-hidden="true"><span></span><b>✦</b><span></span></div>`,
  de = matchMedia(`(prefers-reduced-motion: reduce)`).matches,
  et = (e) => new Promise((t) => setTimeout(t, de ? 12 : e)),
  h = (e) => String(e).padStart(2, `0`),
  tt;
function g(e) {
  clearTimeout(tt),
    (d(`toast`).textContent = e),
    (d(`toast`).hidden = !1),
    (tt = setTimeout(() => (d(`toast`).hidden = !0), 4200));
}
var _ = "Se cortó la conexión. Inténtalo una vez más.";
function rt(e, t) {
  (d(`note`).querySelector(`section`).innerHTML =
    m +
    `<h2>` +
    e +
    `</h2>` +
    t +
    `<button class="action">Volver al cielo</button>`),
    (d(`note`).querySelector(`.action`).onclick = () => d(`note`).close()),
    d(`note`).showModal();
}
(d(`brand`).onclick = () =>
  rt(
    `Para ti, mi Chinol`,
    `<p>Quería regalarte algo que pudieras volver a abrir cuando me extrañes o cuando simplemente tengas ganas de sonreír un ratito.</p><p>Por eso guardé algo especial para cada una de estas dos noches. Hice todo esto pensando en ti.</p><p>Te amo, amorchito.</p>`,
  )),
  (d(`note`).querySelector(`.x`).onclick = () => d(`note`).close()),
  (function (ne) {
    if (!(n = ne.getContext(`2d`)) || s) return;
    te(), addEventListener(`resize`, te);
    let u = 0,
      re = 0,
      ie = 0;
    document.addEventListener(`pointermove`, (n) => {
      if (o() || n.pointerType !== `mouse` || performance.now() - ie < 55)
        return;
      ie = performance.now();
      let r = document.getElementById(`sky`);
      r.style.setProperty(`--mx`, (0.5 - n.clientX / e) * 10 + `px`),
        r.style.setProperty(`--my`, (0.5 - n.clientY / t) * 8 + `px`);
    });
    function ae(o) {
      if (
        (requestAnimationFrame(ae),
        !(document.hidden || o - u < (r.length ? 23 : 48)))
      ) {
        (u = o), n.clearRect(0, 0, e, t), (n.fillStyle = `#fff4c2`);
        for (let e of i) {
          let t = o * 0.001 + e.p;
          (n.globalAlpha = 0.44 + 0.42 * Math.sin(t * 1.6)),
            n.beginPath(),
            n.arc(
              e.x + 8 * Math.sin(t),
              e.y + 12 * Math.cos(t * 0.6),
              e.r,
              0,
              ee,
            ),
            n.fill();
        }
        a &&
          o > re &&
          ((re = o + 1200 + c() * 1150),
          l((c() > 0.5 ? 0.75 : 0.05) + c() * 0.2, 0.12 + c() * 0.39)),
          (r = r.filter((e) => {
            let r = (o - e.t) / e.life;
            if (r > 1) return !1;
            if (((n.fillStyle = e.hue), (n.strokeStyle = e.hue), e.petal))
              (n.globalAlpha = Math.min(0.85, (1 - r) * 5)),
                n.beginPath(),
                n.ellipse(
                  e.x + Math.sin(r * 10) * e.dx,
                  e.y + (t * 1.65 + 50) * r,
                  8 + 3 * e.z,
                  1 + 4 * Math.abs(Math.sin(r * 11 + e.z)),
                  r * 12 + e.z,
                  0,
                  ee,
                ),
                n.fill();
            else {
              let t = (1 - Math.exp(-3.7 * r)) / (1 - 0.25 * e.z * r),
                i = e.x + e.dx * t,
                a = e.y + e.dy * t + 75 * r * r;
              (n.globalAlpha =
                Math.min(1, 2 * (1 - r)) *
                (0.75 + 0.25 * Math.sin(r * 20 + e.z * 9))),
                (n.lineWidth = 1.45 + e.z * 0.8),
                n.beginPath(),
                n.moveTo(i, a),
                n.lineTo(
                  i - e.dx * 0.088 * (1 - r),
                  a - e.dy * 0.088 * (1 - r) - 8 * r,
                ),
                n.stroke(),
                n.fillRect(i, a, 2, 2);
            }
            return !0;
          })),
          (n.globalAlpha = 1);
      }
    }
    requestAnimationFrame(ae);
  })(d(`stars`));
var it = (e) => new TextEncoder().encode(e);
function v(e) {
  return Uint8Array.from(
    atob(e.replaceAll(`-`, `+`).replaceAll(`_`, `/`)),
    (e) => e.charCodeAt(0),
  );
}
var at = (e) => JSON.parse(new TextDecoder().decode(e)),
  ot = (e) => crypto.subtle.importKey(`raw`, e, `AES-GCM`, !1, [`decrypt`]);
async function st(e, t, n) {
  return new Uint8Array(
    await crypto.subtle.decrypt(
      { name: `AES-GCM`, iv: t.slice(0, 12), additionalData: it(n) },
      e,
      t.slice(12),
    ),
  );
}
var y = window.__local,
  x = {},
  S = null,
  dt = 0,
  en = 0,
  tn = 0,
  C = (e) => (S ? S[e] : x[e]);
async function rn(e) {
  if (y) return v(y.files[e]);
  let t = await fetch(`./datos/` + e + `.bin?v=2`, {
    cache: `no-store`,
    credentials: `omit`,
    signal: an(25e3),
  });
  if (!t.ok) throw Error();
  return new Uint8Array(await t.arrayBuffer());
}
function an(e) {
  let t = new AbortController();
  return setTimeout(() => t.abort(), e), t.signal;
}
async function w(e, t) {
  if (!t) throw Error();
  return st(t, await rn(e), e);
}
// A fresh salt and authenticated envelope protect both preview keys.
// Only the encrypted envelope is fetched. The code and the unlocked keys stay in memory.
async function openPreview(digits) {
  const record = await rn("f");
  if (record.length !== 108) throw Error("Datos incompletos");
  const seed = await crypto.subtle.importKey(
    "raw",
    it(digits),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: record.slice(0, 16),
      hash: "SHA-256",
      iterations: 2100000,
    },
    seed,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const raw = await st(key, record.slice(16), "vista-v2");
  try {
    return { c: await ot(raw.subarray(0, 32)), a: await ot(raw.subarray(32)) };
  } finally {
    raw.fill(0);
  }
}
var T = {
    c: Date.parse(`2026-12-31T05:00:00Z`),
    a: Date.parse(`2027-01-01T05:00:00Z`),
  },
  sn = {
    c: [`I`, `Tu cumpleaños`, `31 dic 2026`],
    a: [`II`, `Año Nuevo`, `01 ene 2027`],
  },
  cn = [`c`, `a`];
for (let e of cn) {
  let [t, n] = sn[e],
    r = document.createElement(`button`);
  (r.className = `portal`),
    (r.id = `p` + e),
    (r.innerHTML =
      `<div class="inside"><div class="line">Capítulo ` +
      t +
      `</div><h2>` +
      n +
      `</h2><div class="when"></div><div class="clock"></div></div>`),
    (r.onclick = () => rr(e)),
    d(`portals`).append(r);
}
var nextSync = 0,
  syncing = false,
  pendingDoor = null,
  lastSyncFailed = false,
  dn = 0,
  er = 0,
  tr = () =>
    S
      ? [T.c - 9e7, T.c + 5492e3, T.a + 1e3][dt] + performance.now() - er
      : Date.now() + dn,
  nr = (e) => (S ? dt === 2 || (e === `c` && dt === 1) : !!x[e]);
function E() {
  for (let e of cn) {
    let t = d(`p` + e),
      n = t.querySelector(`.clock`),
      r = Math.max(0, Math.ceil((T[e] - tr()) / 1e3)),
      i = nr(e) ? `open` : r ? `count` : `wait`;
    if (
      (i !== t.dataset.mode &&
        (i === `open` &&
          t.dataset.mode &&
          !S &&
          (t.classList.add(`unseal`), l(e === `c` ? 0.3 : 0.7, 0.6)),
        (t.dataset.mode = i),
        (t.querySelector(`.when`).innerHTML =
          p(i === `open` ? `unlocked` : `lock`) +
          sn[e][2] +
          ` &nbsp;·&nbsp; 00:00 h`),
        (n.innerHTML =
          i === `open`
            ? `<span class="enter">Abrir capítulo ` + p(`right`) + `</span>`
            : i === `wait`
              ? `<span class="wait">` + "Preparando tu regalo…" + `</span>`
              : [`Días`, `Hrs`, `Min`, `Seg`]
                  .map(
                    (e) =>
                      `<span class="cell"><span class="digit"></span><span class="unit">` +
                      e +
                      `</span></span>`,
                  )
                  .join(`<span class="colon">:</span>`))),
      i === `count`)
    ) {
      let e = [
        Math.floor(r / 86400),
        Math.floor(r / 3600) % 24,
        Math.floor(r / 60) % 60,
        r % 60,
      ];
      n.querySelectorAll(`.digit`).forEach((t, n) => {
        t.textContent !== h(e[n]) && (t.textContent = h(e[n]));
      });
    }
  }
}
// Only a scheduled release from Pages can open a chapter for visitors.
// The URL, device clock and private preview session are independent.
const sealedChapters = Object.freeze({
  c: "C59IIqEKpx73nraTWL7Clyxn6cJVAjHGUe-p817l1LOPPeruJp9imaKVEIPskk_5M3d7olaphes00exh",
  a: "_v3daJAB_czHvgoiU_5PGDdU9v-BMkE-0hm5BY8d-lBhFVHIueu3l1G4gOp8S-J7Fer5T5iywUAArYjs",
});
async function publicChapter(id, ticket) {
  if (!/^[A-Za-z0-9_-]{80}$/.test(ticket))
    throw Error("Publicación incompleta");
  const context = it("mi-chinol/pages/v3/" + id);
  const material = await crypto.subtle.importKey(
    "raw",
    v(ticket),
    "HKDF",
    false,
    ["deriveKey"],
  );
  const wrapping = await crypto.subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt: new Uint8Array(32), info: context },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const raw = await st(
    wrapping,
    v(sealedChapters[id]),
    "mi-chinol/pages/v3/" + id,
  );
  try {
    return await ot(raw);
  } finally {
    raw.fill(0);
  }
}
function enterPublished(id) {
  return ea(id, id === "c" ? "letterbox" : "year");
}
function updateNotice() {
  const id = pendingDoor;
  const dialog = d("note");
  if (!id || !dialog.open || S || document.hidden) return;
  if (x[id]) {
    pendingDoor = null;
    dialog.close();
    enterPublished(id);
    return;
  }
  if (tr() < T[id]) return;
  const title = dialog.querySelector("h2");
  const message = dialog.querySelector(".openingMessage");
  if (!title || !message) return;
  title.textContent = "Ya casi, mi Chinol";
  const text = lastSyncFailed
    ? "Estoy intentando conectar de nuevo. Tu regalo se abrirá aquí en cuanto vuelva la conexión."
    : "Estoy preparando tu sorpresa, amor. Se abrirá aquí en cuanto esté lista.";
  if (message.textContent !== text) {
    const line = document.createElement("p");
    line.textContent = text;
    message.replaceChildren(line);
  }
}
async function D(force = false) {
  if (y || S || document.hidden || syncing || (x.c && x.a)) return;
  if (!force && performance.now() < nextSync) return;
  syncing = true;
  lastSyncFailed = false;
  try {
    const response = await fetch("./fecha.json?v=3&rev=" + Date.now(), {
      cache: "no-store",
      credentials: "omit",
      signal: an(8000),
    });
    if (!response.ok) throw Error();
    const stamp = Date.parse(response.headers.get("Date"));
    const age = Number(response.headers.get("Age")) || 0;
    if (Number.isFinite(stamp) && age >= 0 && age < 10800)
      dn = stamp + age * 1000 - Date.now();
    const releases = await response.json();
    await Promise.all(
      cn.map(async (id) => {
        if (!releases[id] || x[id]) return;
        try {
          const key = await publicChapter(id, releases[id]);
          if (!S) x[id] = key;
        } catch {
          lastSyncFailed = true;
        }
      }),
    );
  } catch {
    lastSyncFailed = true;
  } finally {
    syncing = false;
    const left = Math.min(
      ...cn.filter((id) => !x[id]).map((id) => T[id] - tr()),
    );
    const delay =
      left > 0
        ? Math.min(left, lastSyncFailed ? 4000 : 240000)
        : left > -180000
          ? 3000
          : 12000;
    nextSync = performance.now() + delay;
    E();
    updateNotice();
  }
}
function rr(id) {
  if (nr(id)) return enterPublished(id);
  const before = tr() < T[id];
  const dateMessage =
    id === "c"
      ? "Tu regalo de cumpleaños te espera el 31 de diciembre de 2026."
      : "Tu segunda sorpresa se abre el 1 de enero de 2027.";
  pendingDoor = id;
  rt(
    before ? "Todavía es un secreto…" : "Ya casi, mi Chinol",
    '<div class="openingMessage">' +
      (before
        ? "<p>" +
          dateMessage +
          "</p><p>Vuelve a medianoche, amor. Te amo muchísimo.</p>"
        : "<p>Estoy preparando tu sorpresa, amor. Se abrirá aquí en cuanto esté lista.</p>") +
      "</div>",
  );
  if (!S) D(true);
}
d("note").addEventListener("close", () => {
  pendingDoor = null;
  d("note").querySelector("section").replaceChildren();
});
function refreshHome() {
  ti();
  E();
  updateNotice();
  if (!document.hidden) D(true);
}
E();
if (crypto.subtle) D(true);
else g("Abre tu regalo en un navegador actualizado y con conexión segura.");
setInterval(() => {
  ti();
  if (document.hidden) return;
  const expired = cn.some(
    (id) => d("p" + id).dataset.mode === "count" && tr() >= T[id],
  );
  E();
  updateNotice();
  D(expired);
}, 1000);
window.addEventListener("online", refreshHome);
window.addEventListener("pageshow", (event) => {
  if (event.persisted) refreshHome();
});
document.addEventListener("visibilitychange", refreshHome);
var O = d(`track`),
  A = !1,
  ir = !1,
  j = !1;
try {
  d(`vol`).value = localStorage.getItem(`volumen`) ?? `.55`;
} catch {}
function ar() {
  (O.volume = Number(d(`vol`).value)),
    (d(`mute`).innerHTML = p(O.muted || O.volume === 0 ? `silent` : `sound`));
}
ar(),
  (d(`vol`).oninput = () => {
    (O.muted = !1), ar();
    try {
      localStorage.setItem(`volumen`, d(`vol`).value);
    } catch {}
  }),
  (d(`mute`).onclick = () => {
    (O.muted = !O.muted),
      O.volume === 0 && ((d(`vol`).value = 0.55), (O.muted = !1)),
      ar();
  });
function M() {
  (d(`play`).innerHTML = p(A ? `pause` : `play`)),
    d(`toggle`).setAttribute(
      `aria-label`,
      A ? `Pausar música` : `Reproducir música`,
    ),
    (d(`state`).textContent = ir ? `Cargando…` : A ? `Pausar` : `Música`),
    d(`music`).classList.toggle(`playing`, !O.paused);
}
// The soundtrack streams on demand, independently of either chapter.
function or() {
  if (A && !j) {
    if (O.error) O.load();
    O.play().catch((err) => {
      if (err.name === "AbortError" || j || !A) return;
      A = ir = false;
      M();
      g(O.error ? _ : "Toca Música para continuar.");
    });
  } else {
    ir = false;
    O.pause();
  }
  M();
}
O.onwaiting = () => {
  ir = A && !j;
  M();
};
O.onplaying = () => {
  ir = false;
  M();
};
O.onerror = () => {
  if (A) {
    A = ir = false;
    M();
    g(_);
  }
};
d("play").onclick = d("toggle").onclick = () => {
  A = !A;
  or();
};
(d(`seek`).oninput = () => {
  O.duration && (O.currentTime = (Number(d(`seek`).value) * O.duration) / 100);
}),
  (O.ontimeupdate = () => {
    d(`seek`).value = 100 * (O.currentTime / O.duration || 0);
  }),
  (O.onplay = O.onpause = M),
  M();
function sr(e) {
  (d(`deck`).hidden = !e), d(`mix`).setAttribute(`aria-expanded`, e);
}
(d(`mix`).onclick = () => sr(d(`deck`).hidden)),
  document.addEventListener(`click`, (e) => {
    e.composedPath().includes(d(`sound`)) || sr(!1),
      e.composedPath().includes(d(`preview`)) || (d(`tools`).hidden = !0);
  });
var N = [],
  P = ``,
  cr = 0,
  lr = 0,
  F = !1,
  L = 0,
  R = d("secret");
// This delay limits repeat attempts in this browser only.
function rememberDelay() {
  try {
    localStorage.setItem("espera-v2", JSON.stringify([cr, lr]));
  } catch {}
}
function readDelay() {
  try {
    const [count, until] = JSON.parse(
      localStorage.getItem("espera-v2") || "[0,0]",
    );
    if (
      Number.isInteger(count) &&
      count >= 0 &&
      count < 5 &&
      Number.isFinite(until)
    ) {
      cr = count;
      lr = until;
    }
  } catch {}
}
d("heart").onclick = () => {
  if (S) {
    d("tools").hidden = false;
    return;
  }
  const now = performance.now();
  N = N.filter((time) => now - time <= 4000);
  N.push(now);
  if (N.length < 5) return;
  N = [];
  P = "";
  L++;
  F = false;
  readDelay();
  z();
  d("feedback").textContent =
    lr > Date.now() ? "Espera un momento antes de volver a intentar." : "";
  R.showModal();
};
document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest("#heart")) N = [];
});
R.onclose = () => {
  L++;
  P = "";
  F = false;
  z();
};
function z(e = ``) {
  (d(`dots`).className = e),
    (d(`dots`).innerHTML = Array.from(
      { length: 6 },
      (e, t) => `<div>` + (t < P.length ? `●` : ``) + `</div>`,
    ).join(``));
}
for (let e of [...`123456789`, `Cerrar`, `0`, `Borrar`]) {
  let t = document.createElement(`button`);
  (t.innerHTML = e === `Borrar` ? p(`erase`) : e),
    t.setAttribute(`aria-label`, e),
    (t.onclick = () => ur(e)),
    d(`pad`).append(t);
}
function ur(e) {
  e === `Cerrar`
    ? R.close()
    : F ||
      (e === `Borrar` ? (P = P.slice(0, -1)) : P.length < 6 && (P += e),
      z(),
      P.length === 6 && dr());
}
async function dr() {
  if (F) return;
  readDelay();
  const feedback = d("feedback");
  if (lr > Date.now()) {
    P = "";
    z();
    feedback.textContent = "Espera un momento antes de volver a intentar.";
    return;
  }
  const request = L;
  F = true;
  feedback.textContent = "Un instante…";
  try {
    const pending = openPreview(P);
    P = "";
    const access = await pending;
    if (request !== L || !R.open) return;
    z("ok");
    feedback.textContent = "♥";
    await et(440);
    if (request !== L || !R.open) return;
    R.close();
    S = access;
    cr = lr = 0;
    rememberDelay();
    tn = en = Date.now();
    d("preview").hidden = false;
    ei(2);
    l(0.5, 0.56);
  } catch (error) {
    if (request !== L || !R.open) return;
    if (error.name !== "OperationError") {
      feedback.textContent = _;
    } else {
      cr++;
      if (cr >= 5) {
        lr = Date.now() + 60000;
        cr = 0;
        feedback.textContent = "Haz una pausa de un minuto.";
      } else feedback.textContent = "Inténtalo otra vez.";
      rememberDelay();
    }
    P = "";
    z("error");
  } finally {
    if (request === L) F = false;
  }
}
(d(`previewBtn`).onclick = () => {
  d(`tools`).hidden = !d(`tools`).hidden;
}),
  f(`[data-sim]`).forEach((e) => (e.onclick = () => ei(Number(e.dataset.sim)))),
  f(`[data-jump]`).forEach(
    (e) =>
      (e.onclick = () => {
        S && (ei(2), ea(`a`, e.dataset.jump));
      }),
  );
function ei(e) {
  S && ((dt = e), (er = performance.now()), (d(`tools`).hidden = !0), Y(), E());
}
function ti() {
  S &&
    (Date.now() < tn - 5e3 ||
      Date.now() - tn >= 18e5 ||
      Date.now() - en >= 144e5) &&
    ni();
}
for (let e of [`pointerdown`, `keydown`, `wheel`, `touchstart`])
  window.addEventListener(
    e,
    () => {
      ti(), S && (tn = Date.now());
    },
    { passive: !0, capture: !0 },
  );
function ni() {
  (S = null),
    (d(`preview`).hidden = d(`tools`).hidden = !0),
    f(`dialog[open]`).forEach((e) => e.close()),
    Y(),
    E(),
    D(!0);
}
(d(`end`).onclick = ni),
  document.addEventListener(`keydown`, (e) => {
    R.open
      ? (/^\d$/.test(e.key) || e.key === `Backspace`) &&
        (e.preventDefault(), ur(e.key === `Backspace` ? `Borrar` : e.key))
      : (e.key === `Escape` && ((d(`tools`).hidden = !0), sr(!1)),
        d(`viewer`).open &&
          e.target.tagName !== `VIDEO` &&
          (e.key === `ArrowRight` && $(1), e.key === `ArrowLeft` && $(-1)));
  });
var B = d(`scene`),
  V = d(`viewer`),
  H,
  U,
  W = 0,
  ri = 0,
  ii = 0,
  G = 0,
  ai = [],
  oi,
  K,
  q = ``,
  si = 0,
  J = (e, t, n = !0, r = !1) =>
    `<button id="` +
    e +
    `" class="action` +
    (r ? ` alt` : ``) +
    `">` +
    t +
    (n ? p(`right`) : ``) +
    `</button>`,
  ci = (e) => `<div class="marker">` + e + `</div>`,
  li = (e) => e.map((e) => `<p>` + e + `</p>`).join(``),
  ui = (e, t = `image/webp`) => URL.createObjectURL(new Blob([e], { type: t }));
function di() {
  G++,
    u(!1),
    oi?.dispose(),
    (K = oi = null),
    ai.forEach((e) => URL.revokeObjectURL(e)),
    (ai = []),
    V.open && V.close(),
    sa(),
    B.replaceChildren();
}
function Y() {
  ri++,
    di(),
    (U = H = null),
    (W = 0),
    (document.body.className = ``),
    (B.hidden = d(`back`).hidden = !0),
    (d(`brand`).hidden = d(`home`).hidden = !1),
    window.scrollTo(0, 0);
}
d(`back`).onclick = Y;
async function ea(e, t) {
  if (!nr(e)) return;
  let n = ++ri;
  try {
    let r = at(await w(e, C(e)));
    if (n !== ri || !nr(e)) return;
    (U = e), (H = r), (W = 0), Z(t);
  } catch {
    n === ri && g(_);
  }
}
function X(e) {
  (B.innerHTML = `<section class="wrap">` + e + `</section>`),
    B.querySelector(`section`).setAttribute(`tabindex`, `-1`),
    B.querySelector(`section`).focus({ preventScroll: !0 }),
    window.scrollTo(0, 0);
}
function Z(e) {
  if (!H) return;
  di();
  let t = G;
  (d(`home`).hidden = d(`brand`).hidden = !0),
    (B.hidden = d(`back`).hidden = !1),
    (document.body.className = (U === `c` ? `bday` : `year`) + ` ` + e);
  let n = H,
    r = (e, t) => {
      let n = d(`continue`);
      return (n.onclick = () => Z(t)), n;
    };
  if (e === `letterbox`)
    X(
      ci(`31 de diciembre · Para Nico`) +
        `<h2>Hoy es <i>tu día</i></h2><button id="envelope" aria-label="Abrir carta"><span class="paper">Mi Chinol…</span><span class="fold"></span><span class="flap"></span><span class="seal">N</span></button>` +
        J(`openLetter`, `Abrir mi carta`, !1),
    ),
      (d(`envelope`).onclick = d(`openLetter`).onclick =
        async () => {
          d(`envelope`).classList.contains(`unfold`) ||
            (d(`envelope`).classList.add(`unfold`),
            ne(),
            await et(1200),
            t === G && Z(`letter`));
        });
  else if (e === `letter` || e === `year`) {
    let i = e === `letter`;
    i ||
      (u(!0),
      l(0.2, 0.3),
      setTimeout(() => {
        t === G && l(0.8, 0.23);
      }, 450)),
      X(
        `<div class="duet"><div class="photoBox"><button id="portrait" aria-label="Ampliar foto"><img alt="` +
          (i ? `Nico con su vestido color vino` : `Un beso entre luces`) +
          `"><i>` +
          (i ? `Mi Chinol` : `Tú y yo`) +
          `</i></button></div><div class="copy">` +
          ci(i ? `Capítulo I · Tu cumpleaños` : `Capítulo II · 01.01.2027`) +
          (i
            ? `<h2>` + n.title + `</h2><h3>` + n.salute + `</h3>` + li(n.letter)
            : `<div class="numeral">2027</div><h2>` +
              n.title +
              `</h2><h3>` +
              n.salute +
              `</h3><p>` +
              n.intro +
              `</p>`) +
          J(`continue`, i ? `Lo que me encanta de ti` : `Nuestros recuerdos`) +
          `</div></div>`,
      );
    let [a, o] = n.portrait;
    ra(n.groups[a], o, d(`portrait`).querySelector(`img`), t),
      (d(`portrait`).onclick = () => ca(a, o)),
      r(``, `album`);
  } else if (e === `album`) ia(t);
  else if (e === `candles`)
    X(
      ci(`Un deseo para ti`) +
        `<h2>Cierra los ojos <i>un ratito</i></h2><p>Piensa en algo que te haga muy feliz. Después, toca cada velita para apagarla.</p><div class="cake"><div class="dish"></div><div class="icing"></div><div class="topCake"></div><div class="candles">` +
        [1, 2, 3]
          .map(
            (e) =>
              `<button class="candle" aria-label="Apagar vela ` +
              e +
              `"><span></span></button>`,
          )
          .join(``) +
        `</div></div><div id="wish" aria-live="polite"></div>`,
    ),
      f(`.candle`).forEach(
        (e) =>
          (e.onclick = () => {
            (e.disabled = !0),
              f(`.candle:enabled`).length ||
                (ne(),
                (d(`wish`).innerHTML =
                  `<p>` + n.wish + `</p>` + J(`continue`, `Un último abrazo`)),
                r(``, `finish`));
          }),
      );
  else if (e === `message`)
    X(
      `<div class="message">` +
        m +
        `<h2>Mi Chinol…</h2>` +
        li(n.letter) +
        J(`continue`, `Quiero preguntarte algo`) +
        `</div>`,
    ),
      r(``, `question`);
  else if (e === `question`)
    X(
      `<div class="questionBox">` +
        m +
        `<h3>` +
        n.ask +
        `</h3><h2>` +
        n.question +
        `</h2><div class="actions">` +
        J(`yes`, n.options[0], !1) +
        J(`later`, n.options[1], !1, !0) +
        `</div></div>`,
    ),
      (d(`yes`).onclick = () => {
        l(0.5, 0.5), Z(`case`);
      }),
      (d(`later`).onclick = () => Z(`pause`));
  else if (e === `pause`)
    X(
      m +
        `<h2>Está bien, amorchito.</h2><p>` +
        n.pause +
        `</p><div class="actions">` +
        J(`return`, `Volver al inicio`, !1) +
        J(`continue`, `Volver a la pregunta`, !1, !0) +
        `</div>`,
    ),
      (d(`return`).onclick = Y),
      r(``, `question`);
  else if (e === `case`) {
    u(!0),
      X(
        `<h2>Una cosa más, <i>amorchito</i></h2><p>` +
          n.box +
          `</p><button id="caseBox" aria-label="Abrir la caja"><span class="fallback"><b></b><i>N</i></span><canvas id="boxcanvas"></canvas></button>` +
          J(`openCase`, `Abrir la caja`, !1),
      );
    let e = !1;
    (d(`openCase`).onclick = d(`caseBox`).onclick =
      async () => {
        e ||
          ((e = !0),
          oi?.open(),
          d(`caseBox`).classList.add(`opening`),
          l(0.5, 0.54),
          await et(1530),
          t === G && Z(`reveal`));
      }),
      (y
        ? import(y.model)
        : le(() => import(`./escena.js`), [], import.meta.url)
      )
        .then((n) => {
          G !== t ||
            e ||
            ((oi = n.create(d(`boxcanvas`), de)) &&
              d(`caseBox`).classList.add(`real`));
        })
        .catch(() => {});
  } else if (e === `reveal`) {
    X(
      `<div class="duet"><div><img id="last" alt="Nuestro regalo de Año Nuevo"></div><div class="copy">` +
        m +
        `<h2>` +
        n.reveal +
        `</h2><p>` +
        n.revealText +
        `</p><h3>Te amo, mi Chinol.</h3>` +
        J(`continue`, `Por nosotros`) +
        `</div></div>`,
    ),
      r(``, `finish`);
    let e = d(`last`);
    w(n.last, C(U))
      .then((n) => ta(e, n, t))
      .catch(() => {
        G === t &&
          ((e.alt = `Toca para volver a cargar`),
          (e.onclick = () => Z(`reveal`)),
          g(_));
      });
  } else
    e === `finish` &&
      (U === `a` ? u(!0) : ne(),
      X(
        m +
          `<h2>` +
          n.closing +
          `</h2><p>` +
          n.outro +
          `</p><h3>` +
          n.sign +
          `</h3>` +
          J(`return`, `Volver al cielo`),
      ),
      (d(`return`).onclick = Y));
}
function ta(e, t, n) {
  if (n !== G) return;
  let r = ui(t);
  ai.push(r), (e.src = r);
}
async function na(e, t) {
  if (K?.group !== e) {
    let t = w(e.large, C(U));
    (K = { group: e, pr: t }),
      t.catch(() => {
        K?.group === e && (K = null);
      });
  }
  let [n, r] = t.p;
  return (await K.pr).subarray(n, n + r);
}
async function ra(e, t, n, r) {
  try {
    ta(n, await na(e, e.items[t]), r);
  } catch {
    r === G && g(_);
  }
}
function ia(e) {
  let t = H.groups,
    n = t[W],
    r = W === t.length - 1;
  X(
    `<div id="album">` +
      ci(
        (U === `c` ? `Lo que me encanta de ti` : `Nuestros recuerdos`) +
          ` &nbsp; · &nbsp; ` +
          h(W + 1) +
          ` / ` +
          h(t.length),
      ) +
      `<h2>` +
      n.title +
      `</h2><p>` +
      n.desc +
      `</p><div class="mosaic n` +
      n.items.length +
      `">` +
      n.items
        .map(
          (e, t) =>
            `<button class="tile" aria-label="` +
            (e.v ? `Ver video ` : `Ampliar foto `) +
            (t + 1) +
            `"><img alt="" decoding="async">` +
            (e.v
              ? `<span class="film">` + p(`play`) + `0:` + h(e.dur) + `</span>`
              : `<span class="zoom">` + p(`lens`) + `</span>`) +
            `</button>`,
        )
        .join(``) +
      `</div><div class="arrows"><button id="prevGroup" aria-label="Página anterior">` +
      p(`left`) +
      `</button><div class="dots">` +
      t
        .map(
          (e, t) =>
            `<button class="` +
            (t === W ? `active` : ``) +
            `" aria-label="` +
            e.title +
            `"></button>`,
        )
        .join(``) +
      `</div><button id="nextGroup" aria-label="Página siguiente">` +
      p(`right`) +
      `</button></div>` +
      J(
        `continue`,
        U === `c` ? `Pide un deseo` : `Una carta para el 2027`,
        !0,
        !r,
      ) +
      `</div>`,
  );
  let i = () => {
    (W = 0), Z(U === `c` ? `candles` : `message`);
  };
  d(`continue`).onclick = i;
  function a(e) {
    e < 0 && W === 0
      ? Z(U === `c` ? `letter` : `year`)
      : e > 0 && r
        ? i()
        : ((W += e), Z(`album`));
  }
  (d(`prevGroup`).onclick = () => a(-1)),
    (d(`nextGroup`).onclick = () => a(1)),
    f(`.dots button`).forEach(
      (e, t) =>
        (e.onclick = () => {
          (W = t), Z(`album`);
        }),
    ),
    aa(document.querySelector(`.mosaic`), a);
  let o = f(`.tile`);
  o.forEach((e, t) => (e.onclick = () => ca(W, t))),
    w(n.small, C(U))
      .then((t) => {
        n.items.forEach(({ t: [n, r] }, i) =>
          ta(o[i].querySelector(`img`), t.subarray(n, n + r), e),
        );
      })
      .catch(() => {
        if (e === G) {
          g(_);
          let e = d(`album`).querySelector(`p`);
          (e.innerHTML = J(`retry`, `Volver a cargar`, !1)),
            (d(`retry`).onclick = () => Z(`album`));
        }
      });
}
function aa(e, t) {
  let n;
  e.addEventListener(
    `touchstart`,
    (e) => {
      n = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: !0 },
  ),
    e.addEventListener(
      `touchend`,
      (e) => {
        if (!n || e.target.tagName === `VIDEO`) return;
        let r = n.clientX - e.changedTouches[0].clientX,
          i = n.clientY - e.changedTouches[0].clientY;
        Math.abs(r) > 50 && Math.abs(r) > Math.abs(i) * 1.6 && t(Math.sign(r));
      },
      { passive: !0 },
    );
}
var Q = 0;
function oa() {
  let e = d(`frame`).querySelector(`video`);
  e &&
    ((e.style.width = Q % 2 ? d(`frame`).clientHeight + `px` : `100%`),
    (e.style.height = Q % 2 ? d(`frame`).clientWidth + `px` : `100%`),
    (e.style.transform = `rotate(` + Q * 90 + `deg)`));
}
(d(`rotate`).onclick = () => {
  (Q = (Q + 1) % 4), oa();
}),
  window.addEventListener(`resize`, oa);
function sa() {
  (Q = 0), (d(`rotate`).hidden = !0), ii++;
  let e = d(`frame`).querySelector(`video`);
  e &&
    ((e.onplay = e.onpause = e.onended = e.onvolumechange = null),
    e.pause(),
    e.removeAttribute(`src`),
    e.load()),
    j && ((j = !1), or()),
    q && URL.revokeObjectURL(q),
    (q = ``),
    d(`frame`).replaceChildren();
}
V.addEventListener(`close`, sa),
  (V.querySelector(`.x`).onclick = () => V.close()),
  (d(`next`).onclick = () => $(1)),
  (d(`prev`).onclick = () => $(-1)),
  aa(d(`frame`), $);
function $(e) {
  if (!H) return;
  let t = H.groups.reduce((e, t) => e + t.items.length, 0),
    n = (si + e + t) % t;
  for (let [e, t] of H.groups.entries()) {
    if (n < t.items.length) {
      ca(e, n);
      return;
    }
    n -= t.items.length;
  }
}
async function ca(e, t) {
  sa();
  let n = ii,
    r = H.groups,
    i = r[e],
    a = i.items[t];
  V.open || V.showModal(),
    (si = r.slice(0, e).reduce((e, t) => e + t.items.length, 0) + t),
    (d(`count`).textContent =
      h(si + 1) + `  /  ` + r.reduce((e, t) => e + t.items.length, 0)),
    (d(`frame`).innerHTML = `<div class="loader"></div>`);
  try {
    let e = a.v ? await w(a.v, C(U)) : await na(i, a);
    if (n !== ii || !V.open) return;
    let r = document.createElement(a.v ? `video` : `img`);
    a.v
      ? ((d(`rotate`).hidden = !1),
        (r.controls = !0),
        (r.playsInline = !0),
        (r.preload = `metadata`),
        (r.onplay =
          r.onpause =
          r.onended =
          r.onvolumechange =
            () => {
              (j = !r.paused && !r.ended && !r.muted && r.volume > 0), or();
            }))
      : (r.alt = i.title + ` · ` + (t + 1)),
      (q = ui(e, a.v ? `video/mp4` : `image/webp`)),
      (r.src = q),
      d(`frame`).replaceChildren(r);
  } catch {
    if (n !== ii) return;
    (d(`frame`).innerHTML = J(`retryMedia`, `Toca para volver a cargar`, !1)),
      (d(`retryMedia`).onclick = () => ca(e, t));
  }
}
