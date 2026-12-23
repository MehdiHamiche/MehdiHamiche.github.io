(() => {
const $ = (s, r = document) => r.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TRAILBLAZER = "https://www.salesforce.com/trailblazer/mjav72jtfdceb8t0uc";
const LG = window.LOGOS || {};
const IC = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
  demo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/></svg>'
};
const esc = s => String(s).replace(/ ([:;?!»])/g, "\u00a0$1").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

/* ================= Langue ================= */
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const qs = new URLSearchParams(location.search).get("lang");
let lang = qs === "en" || qs === "fr" ? qs : store.get("lang") || "fr";
let D = lang === "en" ? window.DATA_EN : window.DATA;
const FR_HTML = {};
document.querySelectorAll("[data-i18n]").forEach(n => { FR_HTML[n.dataset.i18n] = n.innerHTML; });

/* ================= Histoires animées des missions ================= */
const W = 800, H = 500;
const ico = k => !k ? "" : k.startsWith("img:") ? `<img src="assets/logos/${k.slice(4)}" alt="">` : (LG[k] || "");
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
class Story {
  constructor(host, st, mini) {
    this.st = st; this.A = {}; this.paths = {};
    host.innerHTML = `<div class="story${mini ? " mini" : ""}"><svg class="st-links" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"></svg><div class="st-actors"></div><div class="st-toks"></div><div class="st-toast" aria-hidden="true"></div><div class="st-panel"></div></div>`;
    this.root = host.firstChild; this.svg = $(".st-links", this.root); this.tk = $(".st-toks", this.root);
    this.toast = $(".st-toast", this.root); this.panel = $(".st-panel", this.root);
    const box = $(".st-actors", this.root);
    st.actors.forEach(a => {
      const d = document.createElement("div");
      d.className = "act" + (a.hub ? " hub" : "") + (a.small ? " sm" : "");
      d.style.left = a.x / W * 100 + "%"; d.style.top = a.y / H * 100 + "%";
      d.innerHTML = `<span class="lg">${ico(a.logo)}</span><b>${esc(a.name)}</b>${a.role && !mini ? `<small>${esc(a.role)}</small>` : ""}<em class="bd"></em>`;
      box.appendChild(d); this.A[a.id] = Object.assign({ el: d, bd: d.querySelector(".bd") }, a);
    });
    (st.links || []).forEach(([a, b, k]) => { const pth = el("path", { d: this.curve(a, b), class: "lnk" + (k ? " " + k : "") }, this.svg); this.paths[a + ">" + b] = pth; });
  }
  curve(a, b) {
    const A = this.A[a], B = this.A[b], dx = B.x - A.x, dy = B.y - A.y;
    if (Math.abs(dx) > Math.abs(dy)) { const mx = (A.x + B.x) / 2; return `M${A.x} ${A.y}C${mx} ${A.y},${mx} ${B.y},${B.x} ${B.y}`; }
    const my = (A.y + B.y) / 2; return `M${A.x} ${A.y}C${A.x} ${my},${B.x} ${my},${B.x} ${B.y}`;
  }
  seg(a, b) {
    let p = this.paths[a + ">" + b], rev = false;
    if (!p) { p = this.paths[b + ">" + a]; rev = true; }
    if (!p) { p = el("path", { d: this.curve(a, b), class: "lnk ghost" }, this.svg); this.paths[a + ">" + b] = p; rev = false; }
    if (!p._len) p._len = p.getTotalLength();
    return { p, rev };
  }
  box(id) {
    const a = this.A[id], r = a.el.getBoundingClientRect(), R = this.root.getBoundingClientRect();
    if (!R.width) return null; const sx = W / R.width, sy = H / R.height, m = 4;
    return { x0: (r.left - R.left) * sx - m, x1: (r.right - R.left) * sx + m, y0: (r.top - R.top) * sy - m, y1: (r.bottom - R.top) * sy + m };
  }
  span(a, b) {
    const key = a + ">" + b; this.spans = this.spans || {};
    if (this.spans[key]) return this.spans[key];
    const { p, rev } = this.seg(a, b), A = this.box(a), B = this.box(b); if (!A || !B) return [0, 1];
    const at = u => p.getPointAtLength((rev ? 1 - u : u) * p._len), inside = (q, r) => q.x > r.x0 && q.x < r.x1 && q.y > r.y0 && q.y < r.y1;
    let u0 = 0, u1 = 1;
    for (let i = 0; i <= 100; i++) { const u = i / 100; if (!inside(at(u), A)) { u0 = u; break; } }
    for (let i = 100; i >= 0; i--) { const u = i / 100; if (!inside(at(u), B)) { u1 = u; break; } }
    if (u1 <= u0) { u0 = .4; u1 = .6; }
    return (this.spans[key] = [u0, u1]);
  }
  pt(a, b, t, half = 0) {
    const { p, rev } = this.seg(a, b); let [u0, u1] = this.span(a, b);
    const d = half / p._len; if (u1 - u0 > 2 * d) { u0 += d; u1 -= d; } else { const m = (u0 + u1) / 2; u0 = u1 = m; }
    const u = lerp(u0, u1, t); return p.getPointAtLength((rev ? 1 - u : u) * p._len);
  }
  set(s) {
    this.s = s; const on = s.on || [];
    for (const id in this.A) { const a = this.A[id]; a.el.classList.toggle("on", on.includes(id)); a.el.classList.toggle("dim", on.length > 0 && !on.includes(id)); a.el.classList.remove("ok", "work", "err"); a.bd.textContent = ""; a.el.classList.remove("has-bd"); }
    const act = new Set(); (s.moves || []).forEach(m => (m.paths || [m.path]).forEach(P => P.forEach((x, i) => { if (i) { act.add(P[i - 1] + ">" + x); act.add(x + ">" + P[i - 1]); } })));
    (s.lit || []).forEach(([a, b]) => { act.add(a + ">" + b); act.add(b + ">" + a); });
    for (const k in this.paths) this.paths[k].classList.toggle("on", act.has(k));
    this.tk.innerHTML = ""; this.toks = [];
    (s.moves || []).forEach(m => {
      const n = m.n || (m.paths ? m.paths.length : 1), pick = (v, i) => Array.isArray(v) ? v[i % v.length] : v;
      for (let i = 0; i < n; i++) {
        const path = m.paths ? m.paths[i] : m.path, hop = m.hop || 640, segs = [];
        let t = (m.at || 0) + i * (m.gap || 380);
        const push = (type, a, b, dur, u0 = 0, u1 = 1) => { segs.push({ type, a, b, t0: t, dur, u0, u1 }); t += dur; };
        for (let h = 0; h < path.length - 1; h++) {
          if (m.fail && m.fail.hop === h) { push("go", path[h], path[h + 1], hop * .55, 0, .5); push("back", path[h], path[h + 1], hop * .5, .5, 0); push("wait", path[h], path[h + 1], m.fail.wait || 650, 0, 0); if (m.fail.stop) break; push("go", path[h], path[h + 1], hop, 0, 1); }
          else push("go", path[h], path[h + 1], hop);
        }
        const d = document.createElement("div"); d.className = "tok"; this.tk.appendChild(d);
        this.toks.push({ d, m, path, segs, end: t, look0: pick(m.tok, i), morph: pick(m.morph, i), cur: null });
      }
    });
    this.toast.classList.remove("on"); this.spans = {};
    this.panel.className = "st-panel" + (s.panel ? " " + s.panel.t : ""); this.panel.innerHTML = s.panel ? this.panelHTML(s.panel) : "";
    this.pItems = [...this.panel.querySelectorAll("[data-at]")];
  }
  panelHTML(p) {
    const at = (i, g) => (p.at || 250) + i * (p.gap || g);
    if (p.t === "list") return `<ul>${p.items.map((x, i) => `<li data-at="${at(i, 260)}"><span class="lg">${ico(x[0] || "tabler:check")}</span>${esc(x[1])}<span class="ck">${ico("tabler:check")}</span></li>`).join("")}</ul>`;
    if (p.t === "vs") return p.rows.map(r => `<div class="vs-row"><span class="vs-k">${ico(r[2])}${esc(r[0])}</span><span class="vs-lane">${r[1].map(x => `<i data-at="${250 + x * 28}" style="left:${x}%"></i>`).join("")}</span></div>`).join("");
    if (p.t === "steps") return `<div class="st-steps">${p.items.map((x, i) => `<span data-at="${at(i, 520)}">${ico(x[0])}${esc(x[1])}</span>`).join('<i class="ar"></i>')}</div>`;
    return "";
  }
  fmt(t0) { return `${ico(t0.ic)}<span>${esc(t0.t)}</span>`; }
  tick(t) {
    const s = this.s; if (!s) return;
    const work = new Set(), oks = new Set();
    for (const k of this.toks) {
      let look = k.look0, cls = "tok", op = 0, x = null, y = null, gone = t >= k.end;
      const si = k.segs.findIndex(g => t >= g.t0 && t < g.t0 + g.dur);
      if (si >= 0) {
        const g = k.segs[si], u = (t - g.t0) / g.dur, e = ease(u), pos = lerp(g.u0, g.u1, g.type === "wait" ? 0 : e);
        op = 1;
        const hopsDone = k.segs.slice(0, si).filter(q => q.type === "go" && q.u1 === 1).length;
        if (k.morph && hopsDone >= (k.morph.after || 1)) look = k.morph;
        if (g.type === "back") { cls += " err"; look = k.errLook || (k.errLook = { ic: "tabler:x", t: k.m.fail.t }); }
        else if (g.type === "wait") { cls += " wait"; look = k.waitLook || (k.waitLook = { ic: "tabler:refresh", t: k.m.fail.w }); }
        if (k.cur !== look) { k.d.innerHTML = this.fmt(look); k.cur = look; k.hw = 0; }
        if (!k.hw) { const R = this.root.getBoundingClientRect(); k.hw = R.width ? k.d.offsetWidth / 2 * W / R.width + 6 : 0; }
        const p = this.pt(g.a, g.b, pos, k.hw); x = p.x; y = p.y;
        if (g.type === "go") {
          const prev = k.segs[si - 1], next = k.segs[si + 1];
          if (!prev || prev.type === "go") op = Math.min(op, u * 6);
          if (!next || next.type === "go") op = Math.min(op, (1 - u) * 6);
          if (prev && prev.type === "wait") cls += " retry";
          if (next && next.type === "go" && u > .8 && this.A[g.b].hub) work.add(g.b);
          if (prev && prev.type === "go" && u < .25 && this.A[g.a].hub) work.add(g.a);
        }
      }
      if (gone && t < k.end + 1100 && !(k.m.fail && k.m.fail.stop)) { const last = this.A[k.path[k.path.length - 1]]; if (last) oks.add(last.id); }
      if (k.cur !== look) { k.d.innerHTML = this.fmt(look); k.cur = look; }
      if (k.d.className !== cls) k.d.className = cls;
      k.d.style.opacity = op;
      if (x !== null) { k.d.style.left = x / W * 100 + "%"; k.d.style.top = y / H * 100 + "%"; }
    }
    for (const id in this.A) { const a = this.A[id]; a.el.classList.toggle("work", work.has(id)); a.el.classList.toggle("ok", oks.has(id)); }
    for (const id in (s.badges || {})) { const [at, txt, kind] = s.badges[id]; const a = this.A[id]; if (t >= at && a.bd.textContent !== txt) { a.bd.textContent = txt; a.el.classList.add("has-bd"); a.bd.className = "bd" + (kind ? " " + kind : ""); } }
    if (s.toast) { const show = t >= s.toast[0]; if (show && !this.toast.classList.contains("on")) { this.toast.innerHTML = `${ico(s.toast[2] === "err" ? "tabler:alert-triangle" : "tabler:check")}<span>${esc(s.toast[1])}</span>`; this.toast.className = "st-toast on" + (s.toast[2] ? " " + s.toast[2] : ""); } }
    this.pItems.forEach(n => n.classList.toggle("in", t >= +n.dataset.at));
  }
}

/* ================= Lecteur de démo ================= */
class Player {
  constructor(host, item, kind) {
    this.hold = false;
    this.kind = kind; this.i = 0; this.t = 0; this.paused = reduce; this.dead = false;
    this.steps = item.story ? item.story.steps : item.slides;
    this.dur = item.story ? 3600 : 2000;
    host.innerHTML = `<div class="player"><div class="stage"></div><div class="p-bar">${this.steps.map((s, i) => `<button aria-label="${esc(D.ui.step)} ${i + 1}"><i></i></button>`).join("")}</div>
      <div class="p-foot"><p class="p-cap" aria-live="polite"></p><button class="pp"></button></div></div>
      ${kind === "mission" ? `<p class="d-note">${esc(D.ui.note)}</p>` : ""}`;
    this.stage = $(".stage", host); this.cap = $(".p-cap", host); this.pp = $(".pp", host);
    this.bars = [...host.querySelectorAll(".p-bar button")];
    this.bars.forEach((b, i) => b.addEventListener("click", () => this.go(i)));
    this.pp.addEventListener("click", () => { this.paused = !this.paused; this.render(); });
    if (item.story) {
      this.steps = item.story.steps; this.stage.classList.add("light");
      this.story = new Story(this.stage, item.story);
    } else {
      this.stage.innerHTML = item.slides.map(s => {
        const f = s[2] || item.frame, src = `assets/img/projects/${s[0]}.webp`;
        return `<div class="slide">${f === "phone" ? `<div class="frame-phone"><img class="kb" src="${src}" alt="${esc(s[1])}"></div>`
          : `<div class="frame-browser"><div class="bar"><i></i><i></i><i></i></div><div class="view"><img class="kb" src="${src}" alt="${esc(s[1])}"></div></div>`}</div>`;
      }).join("");
      this.slides = [...this.stage.querySelectorAll(".slide")];
    }
    this.go(0); this.render();
    let last = 0;
    const loop = now => {
      if (this.dead) return;
      if (this.hold) { last = 0; requestAnimationFrame(loop); return; }
      const dt = last ? Math.min(now - last, 60) : 16; last = now;
      if (!this.paused) { this.t += dt; if (this.t >= this.dur) this.go((this.i + 1) % this.steps.length); }
      this.bars[this.i].firstChild.style.transform = `scaleX(${Math.min(1, this.t / this.dur)})`;
      if (this.story) this.story.tick(this.t);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  go(i) {
    this.i = i; this.t = 0;
    this.bars.forEach((b, k) => { b.firstChild.style.transform = k < i ? "scaleX(1)" : "scaleX(0)"; b.setAttribute("aria-current", k === i ? "step" : "false"); });
    const s = this.steps[i];
    if (this.story) {
      this.story.set(s);
      this.cap.innerHTML = `<b>${i + 1}/${this.steps.length}</b>${esc(s.cap)}${s.tech ? `<span class="p-tech">${esc(s.tech)}</span>` : ""}`;
      if (reduce) this.story.tick(1e6);
    } else {
      this.slides.forEach((sl, k) => { sl.classList.toggle("on", k === i); const im = sl.querySelector(".kb"); im.style.animation = "none"; void im.offsetWidth; im.style.animation = ""; });
      this.cap.innerHTML = `<b>${i + 1}/${this.steps.length}</b>${esc(s[1])}`;
    }
  }
  render() {
    this.pp.innerHTML = this.paused ? IC.play + esc(D.ui.play) : IC.pause + esc(D.ui.pause);
    this.pp.setAttribute("aria-label", this.paused ? D.ui.playAria : D.ui.pauseAria);
    this.stage.classList.toggle("paused", this.paused);
  }
  destroy() { this.dead = true; }
}


/* ================= Dates lisibles ================= */
const when = p => {
  const [a, b] = p.split(" — "); if (!b) return a;
  return b === D.ui.now ? `${D.ui.since} ${a}` : `${a} – ${b}`;
};

/* ================= Le câble ================= */
const G = .55, SEG = 20;
const mouse = { x: -999, y: -999, vx: 0, vy: 0 };
addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y; mouse.x = e.clientX; mouse.y = e.clientY; });
class Rope {
  constructor(a, b) { this.p = []; for (let i = 0; i <= SEG; i++) { const x = lerp(a.x, b.x, i / SEG), y = lerp(a.y, b.y, i / SEG); this.p.push({ x, y, px: x, py: y }); } this.len = Math.hypot(a.x - b.x, a.y - b.y); }
  step(a, b, slack, o) {
    const P = this.p, want = Math.hypot(a.x - b.x, a.y - b.y) * slack.k + slack.c;
    this.len += (want - this.len) * .12;
    const seg = this.len / SEG;
    for (let i = 1; i < SEG; i++) { const q = P[i], vx = (q.x - q.px) * .965, vy = (q.y - q.py) * .965; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + G;
      if (o && Math.abs(mouse.vx) + Math.abs(mouse.vy) > .5) { const d = Math.hypot(q.x + o.left - mouse.x, q.y + o.top - mouse.y); if (d < 60) { const f = (1 - d / 60) * .5, c = v => Math.max(-26, Math.min(26, v)); q.x += c(mouse.vx) * f; q.y += c(mouse.vy) * f; } } }
    P[0].x = a.x; P[0].y = a.y; P[SEG].x = b.x; P[SEG].y = b.y;
    for (let k = 0; k < 26; k++) for (let i = 0; i < SEG; i++) {
      const m = P[i], n = P[i + 1], dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy) || .01, f = (d - seg) / d;
      const wa = i === 0 ? 0 : i + 1 === SEG ? 1 : .5, wb = i + 1 === SEG ? 0 : i === 0 ? 1 : .5;
      m.x += dx * f * wa; m.y += dy * f * wa; n.x -= dx * f * wb; n.y -= dy * f * wb;
    }
  }
  d() { const P = this.p; let s = `M${P[0].x.toFixed(1)} ${P[0].y.toFixed(1)}`; for (let i = 1; i < SEG; i++) { const mx = (P[i].x + P[i + 1].x) / 2, my = (P[i].y + P[i + 1].y) / 2; s += `Q${P[i].x.toFixed(1)} ${P[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; } return s + `L${P[SEG].x.toFixed(1)} ${P[SEG].y.toFixed(1)}`; }
  at(t) { const f = Math.max(0, Math.min(.9999, t)) * SEG, i = Math.floor(f), m = this.p[i], n = this.p[i + 1]; return { x: lerp(m.x, n.x, f - i), y: lerp(m.y, n.y, f - i) }; }
}
const plugSVG = cls => `<g class="plug ${cls}"><rect class="pin" x="-10" y="-6.5" width="11" height="3.4" rx="1"/><rect class="pin" x="-10" y="3.1" width="11" height="3.4" rx="1"/><path class="shell" d="M-9 -11h-15a9 9 0 0 0-9 7v8a9 9 0 0 0 9 7h15z"/><path class="grip" d="M-14.500 -7v14M-19 -7v14"/><circle class="hit" cx="-16" cy="0" r="32"/></g>`;
let PS = 1.4;
const TL = () => 33 * PS;

const board = (() => {
  const host = $("#board"), svg = $("#cables"), packs = $("#packs"), pb = $("#b-pause");
  const N = { src: $("#n-src"), hub: $("#n-hub"), dst: $("#n-dst") };
  let k = 0, J = {}, vert = false, rin, rout, gin, gout, drag = null, pack = null, visible = true, off = false, touched = false, raf = 0, swap = 0, wait = 0, runs = 0, pin, pout, di, dout;
  const box = n => { const r = n.querySelector(".tile").getBoundingClientRect(), o = host.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
  const measure = () => {
    vert = getComputedStyle(host).getPropertyValue("--v").trim() === "1"; PS = vert ? 1 : 1.4;
    const s = box(N.src), h = box(N.hub), d = box(N.dst), o = host.getBoundingClientRect();
    J = vert ? { s: { x: s.x + s.w / 2, y: s.y + s.h }, hi: { x: h.x + h.w / 2, y: h.y }, ho: { x: h.x + h.w / 2, y: h.y + h.h }, d: { x: d.x + d.w / 2, y: d.y } }
      : { s: { x: s.x + s.w, y: s.y + s.h / 2 }, hi: { x: h.x, y: h.y + h.h / 2 }, ho: { x: h.x + h.w, y: h.y + h.h / 2 }, d: { x: d.x, y: d.y + d.h / 2 } };
    svg.setAttribute("viewBox", `0 0 ${o.width} ${o.height}`);
  };
  const dirS = () => vert ? { x: 0, y: -1 } : { x: -1, y: 0 }, dirD = () => vert ? { x: 0, y: 1 } : { x: 1, y: 0 };
  const slack = () => vert ? { k: 1, c: 1 } : { k: 1.07, c: 8 };
  const tail = (tip, d) => ({ x: tip.x - d.x * TL(), y: tip.y - d.y * TL() });
  const place = (g, tip, d) => g.setAttribute("transform", `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${(Math.atan2(d.y, d.x) * 180 / Math.PI).toFixed(1)}) scale(${PS})`);
  const sim = live => { const o = live && !drag ? host.getBoundingClientRect() : null; rin.step(J.hi, tail(pin, di), slack(), o); rout.step(J.ho, tail(pout, dout), slack(), o); };
  const paint = () => { const a = rin.d(), b = rout.d(); gin.forEach(n => n.setAttribute("d", a)); gout.forEach(n => n.setAttribute("d", b)); place($(".plug.in", svg), pin, di); place($(".plug.out", svg), pout, dout); };
  const rest = () => { pin = { ...J.s }; pout = { ...J.d }; di = dirS(); dout = dirD(); };
  const settle = () => { rest(); for (let i = 0; i < 300; i++) sim(); paint(); };
  const pulse = (n, c) => { n.classList.remove(c); void n.offsetWidth; n.classList.add(c); };
  const fill = (n, [ic, name, what]) => { n.querySelector(".tile").innerHTML = ico(ic); n.querySelector(".cap").innerHTML = `<b>${esc(name)}</b>${esc(what)}`; };
  const face = a => ico(a[0]) + `<span>${esc(a[1])}</span>`;
  const text = () => {
    const e = D.examples[k];
    $("#said").innerHTML = `${esc(e.say)} <a href="#/missions/${e.m}">${esc(D.ui.voir)}</a>`;
    fill(N.src, e.src); fill(N.dst, e.dst); fill(N.hub, ["brand:mulesoft", ...D.hub]);
  };
  const clear = () => { if (pack) pack.d.remove(); pack = null; N.dst.classList.remove("got"); };
  const go = i => { clear(); k = i; runs = 0; text(); swap = 1; wait = 700; if (reduce) { swap = 0; settle(); } };
  const spawn = () => { const d = document.createElement("div"); d.className = "pack"; d.innerHTML = face(D.examples[k].a); packs.appendChild(d); pack = { d, t: 0, leg: 0 }; N.dst.classList.remove("got"); pulse(N.src, "clic"); };
  const norm = v => { const l = Math.hypot(v.x, v.y) || 1; return { x: v.x / l, y: v.y / l }; };
  const frame = () => {
    raf = requestAnimationFrame(frame); if (!visible) return;
    const ds = dirS(), dd = dirD();
    if (drag) { pin = { ...drag }; const q = rin.p[SEG - 2], v = norm({ x: pin.x - q.x, y: pin.y - q.y }), w = norm({ x: lerp(v.x, ds.x, .35), y: lerp(v.y, ds.y, .35) }); di = norm({ x: lerp(di.x, w.x, .3), y: lerp(di.y, w.y, .3) }); }
    else if (swap > 0) { swap = Math.max(0, swap - .028); const o = Math.sin(swap * Math.PI) * 52; pin = { x: J.s.x - ds.x * o, y: J.s.y - ds.y * o }; pout = { x: J.d.x - dd.x * o, y: J.d.y - dd.y * o }; di = ds; dout = dd; if (!swap) { pulse(N.src, "clic"); pulse(N.dst, "clic"); } }
    else { pin = { x: lerp(pin.x, J.s.x, .3), y: lerp(pin.y, J.s.y, .3) }; di = norm({ x: lerp(di.x, ds.x, .3), y: lerp(di.y, ds.y, .3) }); pout = { ...J.d }; dout = dd; }
    sim(true); paint();
    if (off || drag || swap) return;
    if (!pack) { wait -= 16.7; if (wait <= 0) { if (runs >= 2 && !touched) return go((k + 1) % D.examples.length); spawn(); } return; }
    const p = pack; p.t += p.leg === 1 ? .03 : .0105;
    if (p.t >= 1) {
      p.t = 0; p.leg++;
      if (p.leg === 1) { p.d.style.opacity = 0; pulse(N.hub, "beat"); }
      if (p.leg === 2) { p.d.innerHTML = face(D.examples[k].b); p.d.classList.add("done"); }
      if (p.leg > 2) { p.d.remove(); pack = null; N.dst.classList.add("got"); pulse(N.dst, "clic"); runs++; wait = 1700; return; }
    }
    if (p.leg !== 1) {
      const R = p.leg ? rout : rin, u = ease(p.t), half = ((vert ? p.d.offsetHeight : p.d.offsetWidth) / 2 + 4) / Math.max(1, R.len), e = lerp(Math.min(.45, half), 1 - Math.min(.45, half), u), q = R.at(p.leg ? e : 1 - e);
      const s = Math.min(1, p.t * 9, (1 - p.t) * 9); p.d.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) translate(-50%,-50%) scale(${(.6 + .4 * s).toFixed(3)})`; p.d.style.opacity = s;
    }
  };
  const lab = () => { pb.innerHTML = (off ? IC.play : IC.pause) + esc(off ? D.ui.play : D.ui.pause); };
  pb.addEventListener("click", () => { off = !off; lab(); });
$("#b-next").addEventListener("click", () => { touched = true; off = false; lab(); go((k + 1) % D.examples.length); });
  const pos = e => { const o = host.getBoundingClientRect(); return { x: e.clientX - o.left, y: e.clientY - o.top }; };
  svg.addEventListener("pointerdown", e => { if (!e.target.closest(".plug.in")) return; e.preventDefault(); clear(); drag = pos(e); svg.setPointerCapture(e.pointerId); host.classList.add("dragging"); });
  svg.addEventListener("pointermove", e => { if (drag) drag = pos(e); });
  const drop = () => { if (!drag) return; drag = null; wait = 500; host.classList.remove("dragging"); };
  svg.addEventListener("pointerup", drop); svg.addEventListener("pointercancel", drop);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);
  new ResizeObserver(() => { if (rin) { measure(); settle(); } }).observe(host);
  return {
    build() {
      clear(); text(); lab(); pb.hidden = reduce;
      svg.innerHTML = `<path class="c-sh"/><path class="c-out"/><path class="c-sh"/><path class="c-in"/><path class="c-hi"/>${plugSVG("out")}${plugSVG("in")}`;
      gout = [svg.children[0], svg.children[1]]; gin = [svg.children[2], svg.children[3], svg.children[4]];
      measure(); rest(); rin = new Rope(J.hi, tail(pin, di)); rout = new Rope(J.ho, tail(pout, dout)); settle(); wait = 600;
      cancelAnimationFrame(raf); if (!reduce) raf = requestAnimationFrame(frame); else svg.style.pointerEvents = "none";
    }
  };
})();

/* ================= Missions : qui se branche sur quoi ================= */
let small = [], stagePlayer = null, nets = [];
class Net {
  constructor(el, w) {
    this.el = el; this.w = w; this.T = reduce ? 99 : -.15; this.seen = false; this.C = 0;
    el.innerHTML = `<svg aria-hidden="true"></svg><div class="toks"></div>` + w.n.map(([id, ic, name, x, y, sz, side]) => `<div class="nd ${side}" data-n="${id}" style="left:${x}%;top:${y}%;--s:${sz}"><span class="tile">${ico(ic)}</span><span class="nm">${esc(name)}</span></div>`).join("");
    this.svg = $("svg", el); this.nd = {}; el.querySelectorAll(".nd").forEach(n => this.nd[n.dataset.n] = n);
    const into = {}; w.l.forEach(([, b]) => into[b] = 1);
    this.L = w.l.map(([a, b]) => ({ a, b, depth: into[a] ? 1 : 0 }));
    this.first = this.L.filter(l => !l.depth).length;
    this.toks = this.L.map(l => { const d = document.createElement("i"); d.className = "tk" + (l.depth ? " done" : ""); d.innerHTML = ico(w.tok); $(".toks", el).appendChild(d); return d; });
    this.svg.innerHTML = this.L.map(() => `<g><path class="c-in" pathLength="1"/><path class="c-hi" pathLength="1"/>${plugSVG("in")}</g>`).join("");
    this.G = [...this.svg.children].map(g => ({ p: [g.children[0], g.children[1]], plug: g.children[2] }));
    this.measure(); this.settle();
    new ResizeObserver(() => { this.measure(); this.settle(); }).observe(el);
  }
  measure() {
    const o = this.el.getBoundingClientRect(), B = {}; for (const k in this.nd) { const r = $(".tile", this.nd[k]).getBoundingClientRect(); B[k] = { l: r.left - o.left, r: r.right - o.left, y: r.top - o.top + r.height / 2, h: r.height }; }
    this.sc = Math.max(.42, Math.min(1.15, o.height / 430)); this.svg.setAttribute("viewBox", `0 0 ${o.width} ${o.height}`);
    this.el.style.setProperty("--cw", (11 * this.sc).toFixed(1));
    this.L.forEach(l => {
      const A = B[l.a], Z = B[l.b], d = Z.l > A.l ? 1 : -1, same = this.L.filter(q => q.b === l.b && (B[q.b].l > B[q.a].l ? 1 : -1) === d), out = this.L.filter(q => q.a === l.a);
      const step = Math.min(24 * this.sc, Z.h * .86 / same.length), dy = (same.indexOf(l) - (same.length - 1) / 2) * step, oy = (out.indexOf(l) - (out.length - 1) / 2) * A.h * .34;
      l.d = d; l.p0 = { x: d > 0 ? A.r - 3 : A.l + 3, y: A.y + oy }; l.tip = { x: d > 0 ? Z.l + 3 : Z.r - 3, y: Z.y + dy }; l.p1 = { x: l.tip.x - d * 33 * this.sc, y: l.tip.y };
      l.rope = new Rope(l.p0, l.p1);
    });
  }
  sim(o) { const s = { k: 1.035, c: 5 * this.sc }; this.L.forEach(l => l.rope.step(l.p0, l.p1, s, o)); }
  settle() { for (let i = 0; i < 160; i++) this.sim(); this.draw(); }
  u(l, i) { const n = l.depth ? i - this.first : i, t = (this.T - (l.depth ? .95 + this.first * .09 : n * .09) - (l.depth ? n * .09 : 0)) / .85; return ease(Math.max(0, Math.min(1, t))); }
  draw() {
    const on = {};
    this.L.forEach((l, i) => {
      const u = this.u(l, i), d = l.rope.d(), g = this.G[i], base = l.d > 0 ? 0 : 180; l.u = u;
      g.p.forEach(n => { n.setAttribute("d", d); n.style.strokeDasharray = `${u} 2`; n.style.opacity = u > .003 ? 1 : 0; });
      const q = l.rope.at(u), v = l.rope.at(Math.min(.999, u + .04)), w = l.rope.at(Math.max(0, u - .04)); let a = Math.atan2(v.y - w.y, v.x - w.x) * 180 / Math.PI;
      if (u > .8) { let df = base - a; df = ((df + 540) % 360) - 180; a += df * (u - .8) * 5; }
      g.plug.style.opacity = u > .003 ? 1 : 0; g.plug.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${this.sc.toFixed(3)}) translate(33 0)`);
      if (this.T > 0 && !l.depth) on[l.a] = 1; if (u > .97) on[l.b] = 1;
    });
    for (const k in this.nd) this.nd[k].classList.toggle("lit", !!on[k]);
  }
  tick(dt) {
    if (!this.seen || cur) return; this.T += dt; const o = this.el.getBoundingClientRect(); this.sim(o); this.draw();
    const all = this.L.every(l => l.u >= 1); if (!all) return;
    this.C += dt; const go = 1.5, gap = .28, t1 = go + (this.first - 1) * gap + .25, end = t1 + go + (this.L.length > this.first ? 0 : -go) + 1;
    if (this.C > end) this.C = 0;
    this.L.forEach((l, i) => {
      const s = l.depth ? t1 + (i - this.first) * gap : i * gap, t = (this.C - s) / go, d = this.toks[i];
      if (t <= 0 || t >= 1) { d.style.opacity = 0; return; }
      const e = ease(t), q = l.rope.at(Math.min(.999, e)), x = e > .999 ? l.tip.x : q.x; d.style.opacity = Math.min(1, t * 8, (1 - t) * 8); d.style.transform = `translate(${x.toFixed(1)}px,${q.y.toFixed(1)}px) translate(-50%,-50%)`;
    });
  }
}
function missions() {
  const s = $("#m-strip"); s.innerHTML = "";
  D.missions.forEach(m => {
    const w = D.rows[m.slug], a = document.createElement("a"); a.className = "ms"; a.href = `#/missions/${m.slug}`; a.draggable = false;
    a.innerHTML = `<span class="net"></span><span class="ms-t"><span class="go">${IC.play}</span><b>${esc(w.big)}</b><span>${esc(m.title)}</span><small>${esc(m.tag)}, ${esc(when(m.period))}</small></span>`;
    s.appendChild(a);
  });
  nets = [...s.querySelectorAll(".net")].map((n, i) => new Net(n, D.rows[D.missions[i].slug]));
  const io = new IntersectionObserver(es => es.forEach(e => { const n = nets.find(x => x.el === e.target); if (n) n.seen = e.isIntersecting; }), { threshold: .45 });
  nets.forEach(n => io.observe(n.el));
  strip(s, $("#m-prev"), $("#m-next"), $("#m-rail"));
}
(function run() { let last = 0; const f = now => { const dt = Math.min(.05, (now - last) / 1000); last = now; if (!reduce) nets.forEach(n => n.tick(dt)); requestAnimationFrame(f); }; requestAnimationFrame(f); })();

/* une planche : flèches, repère, glisser à la souris */
function strip(s, P, N, rail) {
  const go = d => { const c = s.firstElementChild, g = parseFloat(getComputedStyle(s).columnGap) || 0; const step = s.id === "m-strip" ? c.offsetWidth + g : Math.min(760, s.clientWidth * .7); s.scrollBy({ left: d * step, behavior: reduce ? "auto" : "smooth" }); };
  P.innerHTML = IC.back; N.innerHTML = IC.arrow; P.setAttribute("aria-label", D.ui.prev); N.setAttribute("aria-label", D.ui.next); P.onclick = () => go(-1); N.onclick = () => go(1);
  const upd = () => { rail.style.width = s.clientWidth / s.scrollWidth * 100 + "%"; rail.style.left = s.scrollLeft / s.scrollWidth * 100 + "%"; P.disabled = s.scrollLeft < 8; N.disabled = s.scrollLeft + s.clientWidth > s.scrollWidth - 8; };
  s.onscroll = upd; upd(); setTimeout(upd, 800);
  if (s.dataset.drag) return; s.dataset.drag = 1; let d = null;
  s.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button === 0) d = { x: e.clientX, l: s.scrollLeft, m: false }; });
  addEventListener("pointermove", e => { if (!d) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 6) { d.m = true; s.classList.add("drag"); } if (d.m) s.scrollLeft = d.l - dx; });
  addEventListener("pointerup", () => { if (!d) return; const m = d.m; d = null; if (!m) return; setTimeout(() => s.classList.remove("drag"), 0); const stop = e => { e.preventDefault(); e.stopPropagation(); }; s.addEventListener("click", stop, { capture: true, once: true }); setTimeout(() => s.removeEventListener("click", stop, true), 50); });
}

/* ================= Profil ================= */
function stack() {
  $("#main-tools").innerHTML = D.mainTools.map(([ic, n]) => `<li><span class="tile">${ico(ic)}</span>${esc(n)}</li>`).join("");
  $("#stack").innerHTML = D.stack.map(r => `<div class="fam"><h3>${esc(r.title)}</h3><ul>${r.items.map(([n, ic]) => `<li><span class="lg">${ico(ic)}</span>${esc(n)}</li>`).join("")}</ul></div>`).join("");
}

/* ================= Parcours à l'échelle ================= */
const MONTHS = { janv: 0, jan: 0, "févr": 1, feb: 1, mars: 2, mar: 2, avr: 3, apr: 3, mai: 4, may: 4, juin: 5, jun: 5, juil: 6, jul: 6, "août": 7, aug: 7, sept: 8, sep: 8, oct: 9, nov: 10, "déc": 11, dec: 11 };
function timeline() {
  const Y0 = 2016, now = new Date(), Y1 = now.getFullYear() + 1, span = Y1 - Y0;
  const num = s => { s = s.trim(); if (s === D.ui.now) return now.getFullYear() + (now.getMonth() + 1) / 12; const m = s.match(/([^\d\s.]+)\.?\s+(\d{4})/); if (!m) return +s; return +m[2] + (MONTHS[m[1].toLowerCase()] || 0) / 12; };
  const pc = y => (y - Y0) / span * 100;
  const INSIDE = { "2PACE": "2PACE", Master: "Paris Cité", MIAGE: "Paris Cité" };
  $("#timeline").innerHTML = `<div class="axis" aria-hidden="true">${[...Array(span)].map((_, i) => `<span style="left:${pc(Y0 + i)}%">${Y0 + i}</span>`).join("")}</div><div class="lines" aria-hidden="true">${[...Array(span)].map((_, i) => `<i style="left:${pc(Y0 + i)}%"></i>`).join("")}</div>` + D.timeline.map((t, i) => {
    const [a, b] = t.date.split(" — "), x = pc(num(a)), dot = !b, w = dot ? 0 : pc(num(b) + (b === D.ui.now ? 0 : 1 / 12)) - x;
    const job = /2PACE|Basic/.test(t.org), side = dot ? "right" : w > 34 ? "in" : "left", key = Object.keys(INSIDE).find(q => (t.org + t.title).includes(q));
    const lab = `<span class="lab"><b>${esc(t.title)}</b><span>${esc(t.org)}</span><span class="dt">${esc(when(t.date))}</span></span>`;
    return `<div class="yr ${side}${job ? " job" : ""}${dot ? " dot" : ""}${b === D.ui.now ? " now" : ""}" style="--i:${i}"><${t.body ? "button" : "div"} class="yr-b"${t.body ? ` aria-expanded="false" aria-controls="yr-${i}"` : ""} style="--x:${x}%;--w:${w}%"><span class="bar">${side === "left" && key ? `<span>${INSIDE[key]}</span>` : ""}${t.body ? '<i class="pm"></i>' : ""}</span>${lab}</${t.body ? "button" : "div"}>${t.body ? `<div class="yr-d" id="yr-${i}"><div><div class="yr-i">${t.body}</div></div></div>` : ""}</div>`;
  }).join("");
  $("#timeline").querySelectorAll("button.yr-b").forEach(b => b.addEventListener("click", () => { const o = b.parentElement.classList.toggle("open"); b.setAttribute("aria-expanded", o); }));
}

new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { $("#timeline").classList.add("grown"); io.disconnect(); } }, { threshold: .25 }).observe($("#timeline"));

/* ================= Réalisations : la planche ================= */
const SHOTS = { "application-meteo": ["weather-app-home", "weather-app-forecast", "weather-app-earthquake"], "kourte": ["kourte-app-home", "kourte-app-history", "kourte-app-history2"], "tournoi-league-of-legends": ["capture1-league-of-legends-tournament"], "analyse-ventes-jeux-video": ["videogame-sales-analysis-genre"] };
function projects() {
  const s = $("#strip"); s.innerHTML = "";
  D.projects.forEach((p, i) => {
    const b = document.createElement("a"); b.className = `pj ${p.frame === "phone" ? "phone " : ""}pj-${p.slug}`; b.href = `#/projets/${p.slug}`;
    b.draggable = false;
    b.innerHTML = `<span class="pics">${(SHOTS[p.slug] || [p.cover]).map(c => `<img src="assets/img/projects/${c}.webp" alt="" draggable="false">`).join("")}</span><span class="pj-t"><span class="go">${IC.play}</span><b>${esc(p.title)}</b><span>${esc(p.summary)}</span><small>${esc(p.stack.join(", "))}</small><small>${esc(when(p.period))}</small><u>${esc(D.ui.demo)}</u></span>`;
    s.appendChild(b);
  });
  strip(s, $("#s-prev"), $("#s-next"), $("#rail"));
}

/* ================= Articles ================= */
function articles() {
  $("#article-list").innerHTML = D.articles.map(a => `<a class="article" href="${esc(a.url)}" target="_blank" rel="noopener">
    <span class="a-src">${esc(a.source)}, ${esc(a.date)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p>
    <span class="a-go">${esc(D.ui.read)} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg></span></a>`).join("");
}

/* ================= 25 badges dessinent 25 ================= */
const FIG = [[0,120],[55,35],[150,0],[247,30],[290,120],[262,215],[190,290],[112,358],[38,428],[10,520],[110,520],[210,520],[310,520],
  [735,0],[635,0],[535,0],[520,98],[505,196],[600,175],[695,210],[750,295],[750,395],[690,475],[595,515],[495,495]];
let figSeen = false;
function certs() {
  const f = $("#fig"), l = $("#cert-list");
  f.innerHTML = D.certs.map(([n, img, , , , short], i) => {
    const [x, y] = FIG[i], r = ((i * 47) % 60) - 30, ox = 100 + (i * 137) % 620, oy = 560 + (i * 53) % 120;
    const pic = img === "@infa" ? `<span class="infa"><img src="assets/certs/informatica-logo.png" alt=""><span>${esc(short || n.replace(" Foundation", ""))}</span></span>` : `<img src="assets/certs/${img}.png" alt="">`;
    return `<span class="bdg" data-c="${i}" style="--x:${x};--y:${y};--ox:${ox};--oy:${oy};--r:${r}deg;--d:${i * 28}ms">${pic}</span>`;
  }).join("") + `<span class="tip" id="tip"></span>`;
  l.innerHTML = D.certGroups.map(g => `<div><h3>${esc(g)}</h3><ul>${D.certs.map((c, i) => c[3] === g ? `<li data-c="${i}">${esc(c[0].replace("Cloud Data Integration for PowerCenter Developers", "CDI for PowerCenter Developers"))}${c[4] ? ` <em>${esc(c[4])}</em>` : ""}</li>` : "").join("")}</ul></div>`).join("");
  const root = $("#certifications"), tip = $("#tip");
  const hi = c => { f.classList.toggle("pick", c !== null); root.querySelectorAll("[data-c]").forEach(n => n.classList.toggle("hi", n.dataset.c === c)); if (c !== null) { tip.textContent = D.certs[c][0]; tip.style.setProperty("--x", FIG[c][0]); tip.style.setProperty("--y", FIG[c][1]); } };
  root.onpointerover = e => { const n = e.target.closest("[data-c]"); hi(n ? n.dataset.c : null); };
  root.onpointerleave = () => hi(null);
  f.classList.toggle("set", figSeen || reduce);
}
new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { figSeen = true; $("#fig").classList.add("set"); io.disconnect(); } }, { threshold: .3 }).observe($("#fig"));

/* ================= Panneau ================= */
const dr = $("#drawer"), scrim = $("#scrim");
let cur = null, player = null, lastFocus = null;
const listOf = k => k === "missions" ? D.missions : D.projects;
function openItem(kind, i, push = true) {
  const list = listOf(kind), it = list[i]; if (!it) return;
  if (!cur) lastFocus = document.activeElement;
  cur = { kind, i };
  if (player) player.destroy();
  $("#d-title").textContent = it.title;
  $("#d-close").setAttribute("aria-label", D.ui.close);
  const sc = $("#d-scroll");
  sc.innerHTML = `<p class="d-sum">${esc(it.summary)}</p><p class="d-meta">${esc(kind === "missions" ? it.tag + ", " : "")}${esc(when(it.period))}</p><div id="pl"></div>
    <div class="d-sec"><h3>${esc(D.ui.stack)}</h3><div class="chips">${it.stack.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>
    ${it.details.map(([h, b]) => `<div class="d-sec"><h3>${esc(h)}</h3>${b}</div>`).join("")}`;
  sc.scrollTop = 0;
  player = new Player($("#pl"), it, kind === "missions" ? "mission" : "project");
  const p = list[(i - 1 + list.length) % list.length], n = list[(i + 1) % list.length];
  $("#d-prev").innerHTML = IC.back + `<span>${esc(p.title)}</span>`;
  $("#d-next").innerHTML = `<span>${esc(n.title)}</span>` + IC.arrow;
  if (stagePlayer) stagePlayer.hold = true; small.forEach(p => { if (p) p.hold = true; });
  dr.classList.add("on"); scrim.classList.add("on"); dr.setAttribute("aria-hidden", "false"); document.body.classList.add("locked");
  if (push) history.replaceState(null, "", `${location.search}#/${kind}/${it.slug}`);
  setTimeout(() => $("#d-close").focus(), 40);
}
function closeItem() {
  if (!cur) return;
  const kind = cur.kind; cur = null;
  if (player) { player.destroy(); player = null; }
  if (stagePlayer) stagePlayer.hold = false; small.forEach(p => { if (p) p.hold = !p.seen; });
  dr.classList.remove("on"); scrim.classList.remove("on"); dr.setAttribute("aria-hidden", "true"); document.body.classList.remove("locked");
  history.replaceState(null, "", `${location.search}#${kind === "missions" ? "missions" : "projets"}`);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
$("#d-close").addEventListener("click", closeItem);
scrim.addEventListener("click", closeItem);
$("#d-prev").addEventListener("click", () => { const l = listOf(cur.kind); openItem(cur.kind, (cur.i - 1 + l.length) % l.length); });
$("#d-next").addEventListener("click", () => { const l = listOf(cur.kind); openItem(cur.kind, (cur.i + 1) % l.length); });
document.addEventListener("keydown", e => {
  if (!cur) return;
  if (e.key === "Escape") closeItem();
  else if (e.key === "ArrowRight" && player) player.go((player.i + 1) % player.steps.length);
  else if (e.key === "ArrowLeft" && player) player.go((player.i - 1 + player.steps.length) % player.steps.length);
  else if (e.key === "Tab") {
    const f = [...dr.querySelectorAll("button,a[href]")].filter(x => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});
function route() {
  const m = location.hash.match(/^#\/(missions|projets)\/([\w-]+)/);
  if (!m) { if (cur) closeItem(); return; }
  const i = listOf(m[1]).findIndex(x => x.slug === m[2]);
  if (i >= 0) openItem(m[1], i, false);
}
addEventListener("hashchange", route);


/* ================= Contact : le dernier câble ================= */
function mailCable() {
  const s = $("#mail-cable"), m = $(".mail"), o = s.parentElement.getBoundingClientRect(), r = m.getBoundingClientRect();
  const x0 = -40, x1 = r.left - o.left, x2 = r.right - o.left + 10, y = r.bottom - o.top + 8;
  s.setAttribute("viewBox", `0 0 ${o.width} ${o.height}`);
  s.innerHTML = `<path class="c-in" d="M${x0} ${y - x1 * 2.4}C${x1 * .3} ${y - x1 * 1.9},${x1 * .4} ${y + 26},${x1 + 40} ${y + 12}S${x2 - 160} ${y + 2},${x2} ${y}"/><g transform="translate(${x2 + 33} ${y})">${plugSVG("in")}</g>`;
}

/* ================= Navigation, copie, langue ================= */
function nav() {
  const links = [...document.querySelectorAll("#menu a")];
  const io = new IntersectionObserver(es => es.forEach(e => { const a = links.find(x => x.getAttribute("href") === "#" + e.target.id); if (a) a.classList.toggle("on", e.isIntersecting); }), { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
  const mb = $(".menu-btn"), ul = $("#menu");
  mb.addEventListener("click", () => { const o = ul.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
  ul.addEventListener("click", e => { if (e.target.tagName === "A") { ul.classList.remove("open"); mb.setAttribute("aria-expanded", false); } });
  const toast = $("#toast");
  $("#copy-mail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("hamichemehdi0@gmail.com"); toast.textContent = D.ui.copied; } catch { toast.textContent = "hamichemehdi0@gmail.com"; }
    toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1600);
  });
  $("#lang").addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr", true));
  addEventListener("resize", mailCable);
}
const typo = () => document.querySelectorAll("[data-i18n]").forEach(n => { const w = document.createTreeWalker(n, 4); while (w.nextNode()) w.currentNode.nodeValue = w.currentNode.nodeValue.replace(/ ([:;?!»])/g, "\u00a0$1"); });
function all() { board.build(); missions(); stack(); timeline(); projects(); articles(); certs(); mailCable(); }
function setLang(l, save) {
  lang = l; D = l === "en" ? window.DATA_EN : window.DATA;
  if (save) store.set("lang", l);
  document.documentElement.lang = l;
  const html = l === "en" ? D.ui.html : FR_HTML;
  document.querySelectorAll("[data-i18n]").forEach(n => { const v = html[n.dataset.i18n]; if (v !== undefined) n.innerHTML = v; }); typo();
  document.title = D.ui.title;
  $('meta[name="description"]').setAttribute("content", D.ui.desc);
  const b = $("#lang"); b.textContent = D.ui.langBtn; b.setAttribute("aria-label", D.ui.langAria);
  const reopen = cur ? { ...cur } : null;
  all();
  if (reopen) openItem(reopen.kind, reopen.i, false);
}

nav();
if (lang !== "fr") setLang(lang, false); else { $("#lang").setAttribute("aria-label", D.ui.langAria); typo(); all(); }
route();
document.fonts.ready.then(() => { board.build(); mailCable(); });
})();
