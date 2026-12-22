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
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

/* ================= Langue ================= */
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const qs = new URLSearchParams(location.search).get("lang");
let lang = qs === "en" || qs === "fr" ? qs : store.get("lang") || "fr";
let D = lang === "en" ? window.DATA_EN : window.DATA;
const FR_HTML = {};
document.querySelectorAll("[data-i18n]").forEach(n => { FR_HTML[n.dataset.i18n] = n.innerHTML; });

/* ================= Moteur de schémas ================= */
class Diagram {
  constructor(host, scene, o = {}) {
    this.o = Object.assign({ w: 800, h: 250, nw: 118, nh: 38, period: 420, speed: 620, dir: "auto" }, o);
    this.nodes = {}; this.edges = {}; this.flows = []; this.packets = []; this.spawnAt = {};
    this.svg = el("svg", { viewBox: `0 0 ${this.o.w} ${this.o.h}`, "aria-hidden": "true" }, host);
    this.gE = el("g", {}, this.svg); this.gP = el("g", {}, this.svg); this.gN = el("g", {}, this.svg);
    scene.nodes.forEach(n => this.addNode(n));
    scene.edges.forEach(e => this.addEdge(e));
  }
  addNode(n) {
    const { nw, nh } = this.o, w = n.w || nw;
    const g = el("g", { class: "node", transform: `translate(${n.x},${n.y})` }, this.gN);
    el("rect", { x: -w / 2, y: -nh / 2, width: w, height: nh, rx: 6 }, g);
    const t = el("text", { x: 0, y: n.sub ? -2 : 4.5, "text-anchor": "middle", class: n.mono ? "mono" : "" }, g); t.textContent = n.label;
    if (n.sub) { const s = el("text", { x: 0, y: 12, "text-anchor": "middle", class: "sub" }, g); s.textContent = n.sub; }
    this.nodes[n.id] = Object.assign({ g, w }, n);
  }
  addEdge([a, b, kind]) {
    const p = el("path", { d: this.path(this.nodes[a], this.nodes[b], kind === "ret" ? 16 : 0), class: "edge" + (kind === "dash" ? " dash" : "") }, this.gE);
    this.edges[a + ">" + b] = { p, len: 0 };
  }
  path(A, B, bend) {
    const { nh, dir } = this.o, dx = B.x - A.x, dy = B.y - A.y;
    const horiz = dir === "h" || (dir === "auto" && Math.abs(dx) >= Math.abs(dy) * 0.9);
    if (horiz) {
      const sx = A.x + Math.sign(dx) * A.w / 2, ex = B.x - Math.sign(dx) * B.w / 2, mx = (sx + ex) / 2;
      return `M${sx} ${A.y + bend * .4}C${mx} ${A.y + bend},${mx} ${B.y + bend},${ex} ${B.y + bend * .4}`;
    }
    const sy = A.y + Math.sign(dy) * nh / 2, ey = B.y - Math.sign(dy) * nh / 2, my = (sy + ey) / 2;
    return `M${A.x + bend * .4} ${sy}C${A.x + bend} ${my},${B.x + bend} ${my},${B.x + bend * .4} ${ey}`;
  }
  set(on = [], flow = []) {
    const any = on.length > 0;
    for (const id in this.nodes) { const g = this.nodes[id].g; g.classList.toggle("on", on.includes(id)); g.classList.toggle("dim", any && !on.includes(id)); }
    const fl = flow.map(f => f[0] + ">" + f[1]);
    for (const k in this.edges) this.edges[k].p.classList.toggle("on", fl.includes(k));
    this.flows = flow.filter(f => this.edges[f[0] + ">" + f[1]]).map(f => ({ key: f[0] + ">" + f[1], err: f[2] === "err" }));
    this.packets.forEach(p => p.c.remove()); this.packets = []; this.spawnAt = {};
  }
  tick(now, dt) {
    for (const f of this.flows) {
      if (!(f.key in this.spawnAt)) this.spawnAt[f.key] = now + Math.random() * 150;
      if (now >= this.spawnAt[f.key]) {
        const e = this.edges[f.key]; if (!e.len) e.len = e.p.getTotalLength();
        this.packets.push({ c: el("circle", { r: 3.6, class: "pk" + (f.err ? " err" : "") }, this.gP), e, t: 0 });
        this.spawnAt[f.key] = now + this.o.period * (0.75 + Math.random() * 0.5);
      }
    }
    this.packets = this.packets.filter(p => {
      p.t += dt / this.o.speed;
      if (p.t >= 1) { p.c.remove(); return false; }
      const pt = p.e.p.getPointAtLength(p.t * p.e.len);
      p.c.setAttribute("cx", pt.x); p.c.setAttribute("cy", pt.y);
      p.c.setAttribute("opacity", Math.min(1, p.t * 6, (1 - p.t) * 6));
      return true;
    });
  }
}

/* ================= Schéma du hero ================= */
let heroLoop = 0;
function hero() {
  const host = $("#hero-diagram"); host.innerHTML = ""; cancelAnimationFrame(heroLoop);
  const mobile = matchMedia("(max-width:640px)").matches;
  const sysNames = ["Sage X3", "Dynamics", "HubSpot", "Pipedrive", "Edicom", "SharePoint"];
  let nodes, cfg, cols;
  if (!mobile) {
    const X = [86, 326, 560, 796, 1018], ys = [70, 134, 198, 262, 326, 390];
    nodes = sysNames.map((l, i) => ({ id: "s" + i, x: X[0], y: ys[i], label: l, w: 136 }));
    nodes.push(
      { id: "sErp", x: X[1], y: 124, label: "sys-erp-api", mono: 1, w: 150 }, { id: "sCrm", x: X[1], y: 230, label: "sys-crm-api", mono: 1, w: 150 }, { id: "sInv", x: X[1], y: 336, label: "sys-einvoice-api", mono: 1, w: 150 },
      { id: "pSales", x: X[2], y: 168, label: "prc-sales-api", mono: 1, w: 150 }, { id: "pInv", x: X[2], y: 298, label: "prc-invoice-api", mono: 1, w: 150 },
      { id: "eCrm", x: X[3], y: 168, label: "exp-crm-api", mono: 1, w: 150 }, { id: "eFin", x: X[3], y: 298, label: "exp-finance-api", mono: 1, w: 150 },
      { id: "cSf", x: X[4], y: 124, label: D.ui.chan[0], w: 136 }, { id: "cAf", x: X[4], y: 230, label: D.ui.chan[1], w: 136 }, { id: "cPo", x: X[4], y: 336, label: D.ui.chan[2], w: 136 });
    cfg = { w: 1100, h: 428, nh: 40, dir: "h" };
    cols = X.map((x, i) => [x, 26, "middle", i]);
  } else {
    const Y = [26, 122, 218, 314, 410];
    nodes = [
      { id: "s0", x: 64, y: Y[0], label: "Sage X3", w: 108 }, { id: "s2", x: 190, y: Y[0], label: "HubSpot", w: 108 }, { id: "s4", x: 316, y: Y[0], label: "Edicom", w: 108 },
      { id: "sErp", x: 64, y: Y[1], label: "sys-erp-api", mono: 1, w: 116 }, { id: "sCrm", x: 190, y: Y[1], label: "sys-crm-api", mono: 1, w: 116 }, { id: "sInv", x: 316, y: Y[1], label: "sys-inv-api", mono: 1, w: 116 },
      { id: "pSales", x: 110, y: Y[2], label: "prc-sales-api", mono: 1, w: 150 }, { id: "pInv", x: 280, y: Y[2], label: "prc-invoice-api", mono: 1, w: 150 },
      { id: "eCrm", x: 110, y: Y[3], label: "exp-crm-api", mono: 1, w: 150 }, { id: "eFin", x: 280, y: Y[3], label: "exp-finance-api", mono: 1, w: 150 },
      { id: "cSf", x: 64, y: Y[4], label: D.ui.chan[0], w: 108 }, { id: "cAf", x: 190, y: Y[4], label: D.ui.chan[1], w: 108 }, { id: "cPo", x: 316, y: Y[4], label: D.ui.chan[2], w: 108 }];
    cfg = { w: 380, h: 436, nh: 34, dir: "v" };
    cols = [];
  }
  const ids = new Set(nodes.map(n => n.id));
  const allEdges = [["s0","sErp"],["s1","sCrm"],["s2","sCrm"],["s3","sCrm"],["s4","sInv"],["s5","sInv"],["sErp","pSales"],["sErp","pInv"],["sCrm","pSales"],["sInv","pInv"],["pSales","eCrm"],["pInv","eFin"],["eCrm","cSf"],["eCrm","cAf"],["eFin","cPo"]];
  const allRoutes = [["s0","sErp","pSales","eCrm","cSf"],["s0","sErp","pInv","eFin","cPo"],["s1","sCrm","pSales","eCrm","cSf"],["s1","sCrm","pSales","eCrm","cAf"],["s2","sCrm","pSales","eCrm","cSf"],["s2","sCrm","pSales","eCrm","cAf"],["s3","sCrm","pSales","eCrm","cAf"],["s4","sInv","pInv","eFin","cPo"],["s5","sInv","pInv","eFin","cPo"]];
  const edges = allEdges.filter(e => ids.has(e[0]) && ids.has(e[1]));
  const routes = allRoutes.filter(r => r.every(x => ids.has(x)));
  const d = new Diagram(host, { nodes, edges }, cfg);
  cols.forEach(([x, y, a, i]) => { const t = el("text", { x, y, "text-anchor": a, class: "col" }, d.svg); t.textContent = D.ui.cols[i]; });
  const lg = $("#live-legend"); lg.textContent = mobile ? D.ui.cols.join(" ↓ ") : "";
  let focus = null, next = 0, packets = [];
  const active = () => focus ? routes.filter(r => r[0] === focus) : routes;
  const mark = () => {
    if (!focus) { d.set([], []); for (const k in d.edges) d.edges[k].p.classList.add("on"); return; }
    const rs = active(); d.set([...new Set(rs.flat())], []);
    rs.forEach(r => r.slice(1).forEach((b, i) => d.edges[r[i] + ">" + b].p.classList.add("on")));
  };
  mark();
  Object.values(d.nodes).forEach(n => {
    if (!/^s\d$/.test(n.id)) return;
    n.g.style.cursor = "pointer";
    n.g.addEventListener("mouseenter", () => { focus = n.id; packets.forEach(p => p.c.remove()); packets = []; mark(); });
    n.g.addEventListener("mouseleave", () => { focus = null; mark(); });
  });
  if (reduce) return;
  let last = 0, visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);
  const loop = now => {
    const dt = last ? Math.min(now - last, 50) : 16; last = now;
    if (visible && !document.hidden) {
      if (now > next) {
        const rs = active(), r = rs[Math.floor(Math.random() * rs.length)];
        packets.push({ r, i: 0, t: 0, c: el("circle", { r: 4, class: "pk" }, d.gP) });
        next = now + (focus ? 200 : 140) + Math.random() * 120;
      }
      packets = packets.filter(p => {
        p.t += dt / 320;
        if (p.t >= 1) { p.t = 0; p.i++; }
        if (p.i >= p.r.length - 1) { p.c.remove(); return false; }
        const e = d.edges[p.r[p.i] + ">" + p.r[p.i + 1]]; if (!e.len) e.len = e.p.getTotalLength();
        const pt = e.p.getPointAtLength(p.t * e.len); p.c.setAttribute("cx", pt.x); p.c.setAttribute("cy", pt.y);
        return true;
      });
    }
    heroLoop = requestAnimationFrame(loop);
  };
  heroLoop = requestAnimationFrame(loop);
}

/* ================= Widgets (pilotés par le temps écoulé) ================= */
const Widgets = {
  checks(w, box) {
    box.innerHTML = `<ul class="w-checks">${w.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
    const li = [...box.querySelectorAll("li")], gap = Math.min(260, 1300 / li.length);
    return t => li.forEach((l, i) => l.classList.toggle("ok", t > 100 + i * gap));
  },
  code(w, box) {
    box.innerHTML = `<pre class="w-code"></pre>`; const pre = box.firstChild;
    const plain = w.lines.map(l => l.replace(/<[^>]+>/g, "")), total = plain.join("\n").length;
    let shown = -1;
    return t => {
      const n = Math.min(total, Math.floor(Math.max(0, t - 60) / 1000 * total));
      if (n === shown) return; shown = n; let left = n; const out = [];
      for (let i = 0; i < w.lines.length && left > 0; i++) {
        const p = plain[i];
        if (left >= p.length) { out.push(w.lines[i]); left -= p.length + 1; } else { out.push(esc(p.slice(0, left))); left = 0; }
      }
      pre.innerHTML = out.join("\n") + (n < total ? '<span class="cur"></span>' : "");
    };
  },
  pipe(w, box) {
    box.innerHTML = `<div class="w-pipe">${w.stages.map(s => `<span>${esc(s)}</span>`).join("<i>›</i>")}${w.back ? `<i>↺</i><span class="bk">${esc(w.back)}</span>` : ""}</div>`;
    const sp = [...box.querySelectorAll("span:not(.bk)")], bk = box.querySelector(".bk");
    return t => {
      sp.forEach((s, i) => { const a = 80 + i * 270; s.className = t > a + 210 ? "ok" : t > a ? "run" : ""; });
      if (bk) bk.className = "bk" + (t > 80 + sp.length * 270 + 120 ? " back" : "");
    };
  },
  map(w, box) {
    box.innerHTML = `<div class="w-map">${w.rows.map(r => `<span class="src">${esc(r[0])}</span><span class="ar">→</span><span class="dst">${esc(r[1])}</span>`).join("")}</div>`;
    const sp = [...box.querySelectorAll("span")];
    return t => sp.forEach((s, i) => s.classList.toggle("on", t > 80 + Math.floor(i / 3) * 180));
  },
  tl(w, box) {
    const L = w.labels || ["Batch", "Événementiel"];
    box.innerHTML = `<div class="w-tl"><div><span>${esc(L[0])}</span><div class="lane"></div></div><div><span>${esc(L[1])}</span><div class="lane ev"></div></div></div>`;
    const [lb, le] = box.querySelectorAll(".lane"); let nb = 0, ne = 0;
    const batch = [6, 38, 70], ev = [4, 11, 19, 23, 31, 40, 46, 55, 61, 67, 74, 82, 88, 95];
    return t => {
      const pct = Math.min(100, t / 15);
      while (nb < batch.length && batch[nb] < pct) { const i = document.createElement("i"); i.style.left = batch[nb] + "%"; i.style.width = "18%"; lb.appendChild(i); nb++; }
      while (ne < ev.length && ev[ne] < pct) { const i = document.createElement("i"); i.style.left = ev[ne] + "%"; le.appendChild(i); ne++; }
    };
  }
};

/* ================= Lecteur de démo ================= */
class Player {
  constructor(host, item, kind) {
    this.kind = kind; this.i = 0; this.t = 0; this.paused = reduce; this.dead = false;
    this.steps = kind === "mission" ? item.scene.steps : item.slides;
    this.dur = kind === "mission" ? 2400 : 2000;
    host.innerHTML = `<div class="player"><div class="stage"></div><div class="p-bar">${this.steps.map((s, i) => `<button aria-label="${esc(D.ui.step)} ${i + 1}"><i></i></button>`).join("")}</div>
      <div class="p-foot"><p class="p-cap" aria-live="polite"></p><button class="pp"></button></div></div>
      ${kind === "mission" ? `<p class="d-note">${esc(D.ui.note)}</p>` : ""}`;
    this.stage = $(".stage", host); this.cap = $(".p-cap", host); this.pp = $(".pp", host);
    this.bars = [...host.querySelectorAll(".p-bar button")];
    this.bars.forEach((b, i) => b.addEventListener("click", () => this.go(i)));
    this.pp.addEventListener("click", () => { this.paused = !this.paused; this.render(); });
    if (kind === "mission") {
      this.stage.innerHTML = `<div class="scene"><div class="dg"></div><div class="widget"></div></div>`;
      this.dg = new Diagram($(".dg", this.stage), item.scene); this.wbox = $(".widget", this.stage);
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
      const dt = last ? Math.min(now - last, 60) : 16; last = now;
      if (!this.paused) { this.t += dt; if (this.t >= this.dur) this.go((this.i + 1) % this.steps.length); }
      this.bars[this.i].firstChild.style.transform = `scaleX(${Math.min(1, this.t / this.dur)})`;
      if (this.wtick) this.wtick(this.t);
      if (this.dg && !this.paused) this.dg.tick(now, dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  go(i) {
    this.i = i; this.t = 0;
    this.bars.forEach((b, k) => { b.firstChild.style.transform = k < i ? "scaleX(1)" : "scaleX(0)"; b.setAttribute("aria-current", k === i ? "step" : "false"); });
    const s = this.steps[i];
    if (this.kind === "mission") {
      this.dg.set(s.on, s.flow);
      this.wtick = Widgets[s.w.t](s.w, this.wbox);
      this.cap.innerHTML = `<b>${i + 1}/${this.steps.length}</b>${esc(s.cap)}`;
      if (reduce) this.wtick(1e6);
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

/* ================= Sections ================= */
function stack() {
  $("#stack").innerHTML = D.stack.map(r => `<div class="stack-row"><h3>${esc(r.title)}</h3><div class="chips">${r.items.map(([name, ic]) => {
    const i = ic.startsWith("img:") ? `<img src="assets/logos/${ic.slice(4)}" alt="">` : (LG[ic] || "");
    return `<span class="chip">${i}${esc(name)}</span>`;
  }).join("")}</div></div>`).join("");
}
function timeline() {
  const host = $("#timeline");
  host.innerHTML = D.timeline.map((t, i) => `<div class="tl-item${t.open ? " open" : ""}">
    <button class="tl-btn" aria-expanded="${!!t.open}" aria-controls="tl-${i}" ${t.body ? "" : "disabled"}>
      <span class="tl-date">${esc(t.date)}</span><span class="tl-title">${esc(t.title)}<span class="tl-org">${esc(t.org)}</span></span>
      <span class="tl-kind">${esc(t.kind)}</span>${t.body ? '<span class="tl-plus" aria-hidden="true"></span>' : "<span></span>"}
    </button><div class="tl-body" id="tl-${i}"><div><div class="tl-inner">${t.body}</div></div></div></div>`).join("");
  host.querySelectorAll(".tl-btn").forEach(b => b.addEventListener("click", () => {
    const it = b.parentElement, o = !it.classList.contains("open"); it.classList.toggle("open", o); b.setAttribute("aria-expanded", o);
  }));
}
function cards() {
  const mg = $("#mission-grid"); mg.innerHTML = "";
  D.missions.forEach((m, i) => {
    const b = document.createElement("button"); b.className = "card" + (m.wide ? " wide" : ""); b.type = "button";
    b.innerHTML = `<div class="shot"><span class="tag">${esc(m.tag)}</span></div><div class="body"><h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p><span class="meta">${esc(m.period)}</span><span class="open">${IC.demo}${esc(D.ui.demo)}</span></div>`;
    const prev = new Diagram($(".shot", b), m.scene), last = m.scene.steps[m.scene.steps.length - 1];
    prev.set(last.on, last.flow); prev.svg.style.padding = "40px 10px 8px";
    let raf = 0, lt = 0;
    const run = now => { const dt = lt ? Math.min(now - lt, 50) : 16; lt = now; prev.tick(now, dt); raf = requestAnimationFrame(run); };
    if (!reduce) {
      b.addEventListener("mouseenter", () => { lt = 0; raf = requestAnimationFrame(run); });
      b.addEventListener("mouseleave", () => { cancelAnimationFrame(raf); prev.set(last.on, last.flow); });
    }
    b.addEventListener("click", () => openItem("missions", i));
    mg.appendChild(b);
  });
  const pg = $("#project-grid"); pg.innerHTML = "";
  D.projects.forEach((p, i) => {
    const b = document.createElement("button"); b.className = "card"; b.type = "button";
    const img = `<img src="assets/img/projects/${p.cover}.webp" alt="" loading="lazy">`;
    b.innerHTML = `<div class="shot${p.frame === "phone" ? " phone" : ""}">${p.frame === "phone" ? `<div class="frame-phone">${img}</div>` : img}</div><div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="meta">${esc(p.period)}</span><span class="open">${IC.demo}${esc(D.ui.demo)}</span></div>`;
    b.addEventListener("click", () => openItem("projets", i));
    pg.appendChild(b);
  });
}
function articles() {
  $("#article-list").innerHTML = D.articles.map(a => `<a class="article" href="${esc(a.url)}" target="_blank" rel="noopener">
    <span class="a-src">${esc(a.source)}, ${esc(a.date)}</span><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p>
    <span class="a-go">${esc(D.ui.read)} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg></span></a>`).join("");
}
let certGroup = 0;
function certs() {
  const f = $("#cert-filters"), host = $("#badges");
  const groups = [D.ui.all, ...D.certGroups];
  f.innerHTML = groups.map((g, i) => `<button aria-pressed="${i === certGroup}" data-i="${i}">${esc(g)}<span>${i === 0 ? D.certs.length : D.certs.filter(c => c[3] === g).length}</span></button>`).join("");
  host.innerHTML = D.certs.map(([n, img, date, g, note, short]) => {
    const inner = `<div class="img">${img === "@infa" ? `<div class="infa"><img src="assets/certs/informatica-logo.png" alt="Informatica"><span>${esc(short || n.replace(" Foundation", ""))}<i>Foundation</i></span></div>` : `<img src="assets/certs/${img}.png" alt="" loading="lazy">`}</div>
      <b>${esc(n)}</b>${note ? `<small><em>${esc(note)}</em></small>` : ""}`;
    return !img.startsWith("informatica") && img !== "@infa" ? `<a class="badge" data-g="${esc(g)}" href="${TRAILBLAZER}" target="_blank" rel="noopener" title="${esc(D.ui.verify)}" aria-label="${esc(n)}, ${esc(D.ui.verify)}">${inner}</a>`
      : `<div class="badge" data-g="${esc(g)}">${inner}</div>`;
  }).join("");
  const apply = () => { const g = groups[certGroup]; host.querySelectorAll(".badge").forEach(x => x.hidden = certGroup !== 0 && x.dataset.g !== g); };
  f.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    certGroup = +b.dataset.i; f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); apply();
  };
  apply();
}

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
  sc.innerHTML = `<p class="d-sum">${esc(it.summary)}</p><p class="d-meta">${esc(kind === "missions" ? it.tag + ", " : "")}${esc(it.period)}</p><div id="pl"></div>
    <div class="d-sec"><h3>${esc(D.ui.stack)}</h3><div class="chips">${it.stack.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>
    ${it.details.map(([h, b]) => `<div class="d-sec"><h3>${esc(h)}</h3>${b}</div>`).join("")}`;
  sc.scrollTop = 0;
  player = new Player($("#pl"), it, kind === "missions" ? "mission" : "project");
  const p = list[(i - 1 + list.length) % list.length], n = list[(i + 1) % list.length];
  $("#d-prev").innerHTML = IC.back + `<span>${esc(p.title)}</span>`;
  $("#d-next").innerHTML = `<span>${esc(n.title)}</span>` + IC.arrow;
  dr.classList.add("on"); scrim.classList.add("on"); dr.setAttribute("aria-hidden", "false"); document.body.classList.add("locked");
  if (push) history.replaceState(null, "", `${location.search}#/${kind}/${it.slug}`);
  setTimeout(() => $("#d-close").focus(), 40);
}
function closeItem() {
  if (!cur) return;
  const kind = cur.kind; cur = null;
  if (player) { player.destroy(); player = null; }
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

/* ================= Navigation, copie, langue ================= */
function nav() {
  const links = [...document.querySelectorAll(".nav ul a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id]").forEach(s => io.observe(s));
  const mb = $(".menu-btn"), ul = $("#menu");
  mb.addEventListener("click", () => { const o = !ul.classList.contains("open"); ul.classList.toggle("open", o); mb.setAttribute("aria-expanded", o); });
  ul.addEventListener("click", e => { if (e.target.tagName === "A") { ul.classList.remove("open"); mb.setAttribute("aria-expanded", false); } });
  const toast = $("#toast");
  $("#copy-mail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("hamichemehdi0@gmail.com"); toast.textContent = D.ui.copied; }
    catch { toast.textContent = "hamichemehdi0@gmail.com"; }
    toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1600);
  });
  $("#lang").addEventListener("click", () => setLang(lang === "fr" ? "en" : "fr", true));
  let mq = matchMedia("(max-width:640px)"); mq.addEventListener("change", hero);
}
function setLang(l, save) {
  lang = l; D = l === "en" ? window.DATA_EN : window.DATA;
  if (save) store.set("lang", l);
  document.documentElement.lang = l;
  const html = l === "en" ? D.ui.html : FR_HTML;
  document.querySelectorAll("[data-i18n]").forEach(n => { const v = html[n.dataset.i18n]; if (v !== undefined) n.innerHTML = v; });
  document.title = D.ui.title;
  $('meta[name="description"]').setAttribute("content", D.ui.desc);
  const b = $("#lang"); b.textContent = D.ui.langBtn; b.setAttribute("aria-label", D.ui.langAria);
  const reopen = cur ? { ...cur } : null;
  stack(); timeline(); cards(); articles(); certs(); hero();
  if (reopen) openItem(reopen.kind, reopen.i, false);
}

nav();
if (lang !== "fr") setLang(lang, false); else { stack(); timeline(); cards(); articles(); certs(); hero(); }
route();
})();
