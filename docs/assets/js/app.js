(() => {
const D = window.DATA;
const $ = (s, r = document) => r.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SI = new Set("bitbucket githubactions okta hubspot postman python openjdk javascript c dart flutter react nodedotjs django mysql postgresql mongodb redis firebase talend sap git github gitlab html5 css bootstrap androidstudio eclipseide sage jupyter pandas r android docker json".split(" "));
const IC = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
  demo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/></svg>'
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const el = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

/* ================= Diagram engine ================= */
class Diagram {
  constructor(host, scene, o = {}) {
    this.o = Object.assign({ w: 800, h: 250, nw: 118, nh: 38, period: 900, speed: 1300 }, o);
    this.nodes = {}; this.edges = {}; this.flows = []; this.packets = []; this.running = false; this.spawnAt = {};
    const { w, h } = this.o;
    this.svg = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-hidden": "true" }, host);
    this.gE = el("g", {}, this.svg); this.gP = el("g", {}, this.svg); this.gN = el("g", {}, this.svg);
    scene.nodes.forEach(n => this.addNode(n));
    scene.edges.forEach(e => this.addEdge(e));
  }
  addNode(n) {
    const { nw, nh } = this.o; const w = n.w || nw;
    const g = el("g", { class: "node", transform: `translate(${n.x},${n.y})` }, this.gN);
    el("rect", { x: -w / 2, y: -nh / 2, width: w, height: nh, rx: 10 }, g);
    const t = el("text", { x: 0, y: n.sub ? -2 : 4.5, "text-anchor": "middle", class: n.mono ? "mono" : "" }, g); t.textContent = n.label;
    if (n.sub) { const s = el("text", { x: 0, y: 12, "text-anchor": "middle", class: "sub" }, g); s.textContent = n.sub; }
    this.nodes[n.id] = Object.assign({ g, w }, n);
  }
  addEdge([a, b, kind]) {
    const A = this.nodes[a], B = this.nodes[b];
    const p = el("path", { d: this.path(A, B, kind === "ret" ? 16 : 0), class: "edge" + (kind === "dash" ? " dash" : "") }, this.gE);
    this.edges[a + ">" + b] = { p, len: 0, kind };
  }
  path(A, B, bend) {
    const { nh } = this.o; const dx = B.x - A.x, dy = B.y - A.y;
    if (Math.abs(dx) >= Math.abs(dy) * 0.9) {
      const sx = A.x + Math.sign(dx) * A.w / 2, ex = B.x - Math.sign(dx) * B.w / 2, mx = (sx + ex) / 2;
      return `M${sx} ${A.y + bend * .4}C${mx} ${A.y + bend},${mx} ${B.y + bend},${ex} ${B.y + bend * .4}`;
    }
    const sy = A.y + Math.sign(dy) * nh / 2, ey = B.y - Math.sign(dy) * nh / 2, my = (sy + ey) / 2;
    return `M${A.x + bend * .4} ${sy}C${A.x + bend} ${my},${B.x + bend} ${my},${B.x + bend * .4} ${ey}`;
  }
  set(on = [], flow = []) {
    const any = on.length > 0;
    for (const id in this.nodes) {
      const g = this.nodes[id].g; g.classList.toggle("on", on.includes(id)); g.classList.toggle("dim", any && !on.includes(id));
    }
    const fl = flow.map(f => f[0] + ">" + f[1]);
    for (const k in this.edges) this.edges[k].p.classList.toggle("on", fl.includes(k));
    this.flows = flow.filter(f => this.edges[f[0] + ">" + f[1]]).map(f => ({ key: f[0] + ">" + f[1], err: f[2] === "err" }));
    this.packets.forEach(p => p.c.remove()); this.packets = []; this.spawnAt = {};
  }
  tick(now, dt) {
    for (const f of this.flows) {
      if (!(f.key in this.spawnAt)) this.spawnAt[f.key] = now + Math.random() * 300;
      if (now >= this.spawnAt[f.key]) {
        const e = this.edges[f.key]; if (!e.len) e.len = e.p.getTotalLength();
        const c = el("circle", { r: 3.6, class: "pk" + (f.err ? " err" : "") }, this.gP);
        this.packets.push({ c, e, t: 0 });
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

/* ================= Hero: live API-led ================= */
function hero() {
  const host = $("#hero-diagram"); if (!host) return;
  const X = [86, 326, 560, 796, 1018], ys = [70, 134, 198, 262, 326, 390];
  const sys = ["Sage X3", "Dynamics", "HubSpot", "Pipedrive", "Edicom", "SharePoint"];
  const nodes = sys.map((l, i) => ({ id: "s" + i, x: X[0], y: ys[i], label: l, w: 136 }));
  nodes.push(
    { id: "sErp", x: X[1], y: 124, label: "sys-erp-api", mono: 1, w: 150 }, { id: "sCrm", x: X[1], y: 230, label: "sys-crm-api", mono: 1, w: 150 }, { id: "sInv", x: X[1], y: 336, label: "sys-einvoice-api", mono: 1, w: 150 },
    { id: "pSales", x: X[2], y: 168, label: "prc-sales-api", mono: 1, w: 150 }, { id: "pInv", x: X[2], y: 298, label: "prc-invoice-api", mono: 1, w: 150 },
    { id: "eCrm", x: X[3], y: 168, label: "exp-crm-api", mono: 1, w: 150 }, { id: "eFin", x: X[3], y: 298, label: "exp-finance-api", mono: 1, w: 150 },
    { id: "cSf", x: X[4], y: 124, label: "Salesforce", w: 136 }, { id: "cAf", x: X[4], y: 230, label: "Agentforce", w: 136 }, { id: "cPo", x: X[4], y: 336, label: "Portail client", w: 136 });
  const edges = [["s0","sErp"],["s1","sCrm"],["s2","sCrm"],["s3","sCrm"],["s4","sInv"],["s5","sInv"],
    ["sErp","pSales"],["sErp","pInv"],["sCrm","pSales"],["sInv","pInv"],["pSales","eCrm"],["pInv","eFin"],["eCrm","cSf"],["eCrm","cAf"],["eFin","cPo"]];
  const routes = [["s0","sErp","pSales","eCrm","cSf"],["s0","sErp","pInv","eFin","cPo"],["s1","sCrm","pSales","eCrm","cSf"],["s1","sCrm","pSales","eCrm","cAf"],
    ["s2","sCrm","pSales","eCrm","cSf"],["s3","sCrm","pSales","eCrm","cAf"],["s4","sInv","pInv","eFin","cPo"],["s5","sInv","pInv","eFin","cPo"]];
  const d = new Diagram(host, { nodes, edges }, { w: 1100, h: 428, nh: 40 });
  [["Systèmes", X[0], "middle"], ["System APIs", X[1], "middle"], ["Process APIs", X[2], "middle"], ["Experience APIs", X[3], "middle"], ["Canaux", X[4], "middle"]]
    .forEach(([t, x, a]) => { const tx = el("text", { x, y: 24, "text-anchor": a, class: "col" }, d.svg); tx.textContent = t; });
  let focus = null, next = 0, packets = [];
  const active = () => focus ? routes.filter(r => r[0] === focus) : routes;
  const mark = () => {
    if (!focus) { d.set([], []); for (const k in d.edges) d.edges[k].p.classList.add("on"); return; }
    const rs = active(), on = [...new Set(rs.flat())], fl = [];
    rs.forEach(r => r.slice(1).forEach((b, i) => fl.push([r[i], b])));
    d.set(on, []); fl.forEach(([a, b]) => d.edges[a + ">" + b].p.classList.add("on"));
  };
  mark();
  Object.values(d.nodes).forEach(n => {
    if (!n.id.startsWith("s") || n.id.length > 2) return;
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
        next = now + (focus ? 380 : 260) + Math.random() * 220;
      }
      packets = packets.filter(p => {
        p.t += dt / 620;
        if (p.t >= 1) { p.t = 0; p.i++; }
        if (p.i >= p.r.length - 1) { p.c.remove(); return false; }
        const e = d.edges[p.r[p.i] + ">" + p.r[p.i + 1]]; if (!e.len) e.len = e.p.getTotalLength();
        const pt = e.p.getPointAtLength(p.t * e.len); p.c.setAttribute("cx", pt.x); p.c.setAttribute("cy", pt.y);
        return true;
      });
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ================= Widgets (driven by elapsed time) ================= */
const Widgets = {
  checks(w, box) {
    box.innerHTML = `<ul class="w-checks">${w.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;
    const li = [...box.querySelectorAll("li")], gap = Math.min(650, 3000 / li.length);
    return t => li.forEach((l, i) => l.classList.toggle("ok", t > 350 + i * gap));
  },
  code(w, box) {
    box.innerHTML = `<pre class="w-code"></pre>`; const pre = box.firstChild;
    const plain = w.lines.map(l => l.replace(/<[^>]+>/g, "")); const total = plain.join("\n").length;
    let shown = -1;
    return t => {
      const n = Math.min(total, Math.floor(Math.max(0, t - 200) / 2600 * total));
      if (n === shown) return; shown = n; let left = n, out = [];
      for (let i = 0; i < w.lines.length; i++) {
        if (left <= 0) break;
        const p = plain[i];
        if (left >= p.length) { out.push(w.lines[i]); left -= p.length + 1; }
        else { out.push(esc(p.slice(0, left))); left = 0; }
      }
      pre.innerHTML = out.join("\n") + (n < total ? '<span class="cur"></span>' : "");
    };
  },
  pipe(w, box) {
    const st = w.stages.map(s => `<span>${esc(s)}</span>`).join("<i>›</i>") + (w.back ? `<i>↺</i><span class="bk">${esc(w.back)}</span>` : "");
    box.innerHTML = `<div class="w-pipe">${st}</div>`;
    const sp = [...box.querySelectorAll("span:not(.bk)")], bk = box.querySelector(".bk");
    return t => {
      sp.forEach((s, i) => { const a = 300 + i * 700; s.className = t > a + 600 ? "ok" : t > a ? "run" : ""; });
      if (bk) bk.className = "bk" + (t > 300 + sp.length * 700 + 300 ? " back" : "");
    };
  },
  map(w, box) {
    box.innerHTML = `<div class="w-map">${w.rows.map(r => `<span class="src">${esc(r[0])}</span><span class="ar">→</span><span class="dst">${esc(r[1])}</span>`).join("")}</div>`;
    const sp = [...box.querySelectorAll("span")];
    return t => sp.forEach((s, i) => s.classList.toggle("on", t > 300 + Math.floor(i / 3) * 480));
  },
  tl(w, box) {
    box.innerHTML = `<div class="w-tl"><div><span>Batch</span><div class="lane" data-k="b"></div></div><div><span>Événementiel</span><div class="lane ev" data-k="e"></div></div></div>`;
    const [lb, le] = box.querySelectorAll(".lane"); let nb = 0, ne = 0;
    const batch = [6, 38, 70], ev = [4, 11, 19, 23, 31, 40, 46, 55, 61, 67, 74, 82, 88, 95];
    return t => {
      const pct = Math.min(100, t / 38);
      while (nb < batch.length && batch[nb] < pct) { const i = document.createElement("i"); i.style.left = batch[nb] + "%"; i.style.width = "18%"; lb.appendChild(i); nb++; }
      while (ne < ev.length && ev[ne] < pct) { const i = document.createElement("i"); i.style.left = ev[ne] + "%"; le.appendChild(i); ne++; }
    };
  }
};

/* ================= Player ================= */
class Player {
  constructor(host, item, kind) {
    this.kind = kind; this.item = item; this.i = 0; this.t = 0; this.paused = reduce; this.dead = false;
    this.steps = kind === "mission" ? item.scene.steps : item.slides;
    this.dur = kind === "mission" ? 5200 : 4300;
    host.innerHTML = `<div class="player"><div class="stage"></div><div class="p-bar">${this.steps.map((s, i) => `<button aria-label="Étape ${i + 1}"><i></i></button>`).join("")}</div>
      <div class="p-foot"><p class="p-cap" aria-live="polite"></p><button class="pp"></button></div></div>
      ${kind === "mission" ? '<p class="d-note">Schéma illustratif : les données et le code du client restent confidentiels.</p>' : ""}`;
    this.stage = $(".stage", host); this.cap = $(".p-cap", host); this.pp = $(".pp", host);
    this.bars = [...host.querySelectorAll(".p-bar button")];
    this.bars.forEach((b, i) => b.addEventListener("click", () => this.go(i)));
    this.pp.addEventListener("click", () => this.toggle());
    if (kind === "mission") {
      this.stage.innerHTML = `<div class="scene"><div class="dg"></div><div class="widget"></div></div>`;
      this.dg = new Diagram($(".dg", this.stage), item.scene);
      this.wbox = $(".widget", this.stage);
    } else {
      this.stage.innerHTML = item.slides.map(s => {
        const f = s[2] || item.frame, src = `assets/img/projects/${s[0]}.webp`;
        return `<div class="slide">${f === "phone" ? `<div class="frame-phone"><img class="kb" src="${src}" alt="${esc(s[1])}" loading="lazy"></div>`
          : `<div class="frame-browser"><div class="bar"><i></i><i></i><i></i></div><div class="view"><img class="kb" src="${src}" alt="${esc(s[1])}" loading="lazy"></div></div>`}</div>`;
      }).join("");
      this.slides = [...this.stage.querySelectorAll(".slide")];
    }
    this.go(0); this.render();
    let last = 0;
    const loop = now => {
      if (this.dead) return;
      const dt = last ? Math.min(now - last, 60) : 16; last = now;
      if (!this.paused) {
        this.t += dt;
        if (this.t >= this.dur) { this.go((this.i + 1) % this.steps.length); }
      }
      this.bars[this.i].firstChild.style.transform = `scaleX(${Math.min(1, this.t / this.dur)})`;
      if (this.wtick) this.wtick(this.t);
      if (this.dg && !this.paused) this.dg.tick(now, dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  go(i) {
    this.i = i; this.t = 0;
    this.bars.forEach((b, k) => { b.classList.toggle("done", k < i); b.firstChild.style.transform = k < i ? "scaleX(1)" : "scaleX(0)"; b.setAttribute("aria-current", k === i ? "step" : "false"); });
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
  toggle() { this.paused = !this.paused; this.render(); }
  render() {
    this.pp.innerHTML = this.paused ? IC.play + "Lecture" : IC.pause + "Pause";
    this.pp.setAttribute("aria-label", this.paused ? "Reprendre la démo" : "Mettre la démo en pause");
    this.stage.classList.toggle("paused", this.paused);
  }
  destroy() { this.dead = true; }
}

/* ================= Static sections ================= */
function stack() {
  $("#stack").innerHTML = D.stack.map(r => `<div class="stack-row"><h3>${esc(r.title)}</h3><div class="chips">${r.items.map(([name, ic]) => {
    let i;
    if (ic.endsWith(".png")) i = `<img src="assets/logos/${ic}" alt="">`;
    else if (SI.has(ic)) i = `<img src="assets/logos/${ic}.svg" alt="">`;
    else i = `<span class="mono">${esc(ic.slice(0, 3))}</span>`;
    return `<span class="chip${SI.has(ic) ? " ico-light" : ""}">${i}${esc(name)}</span>`;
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
  const mg = $("#mission-grid");
  D.missions.forEach((m, i) => {
    const b = document.createElement("button"); b.className = "card"; b.type = "button";
    b.innerHTML = `<div class="shot"><span class="tag">${esc(m.tag)}</span></div><div class="body"><h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p><span class="meta">${esc(m.period)}</span><span class="open">${IC.demo}Voir la démo</span></div>`;
    const prev = new Diagram($(".shot", b), m.scene);
    const last = m.scene.steps[m.scene.steps.length - 1]; prev.set(last.on, last.flow);
    prev.svg.style.padding = "40px 10px 8px";
    let raf = 0, lt = 0;
    const run = now => { const dt = lt ? Math.min(now - lt, 50) : 16; lt = now; prev.tick(now, dt); raf = requestAnimationFrame(run); };
    if (!reduce) {
      b.addEventListener("mouseenter", () => { lt = 0; raf = requestAnimationFrame(run); });
      b.addEventListener("mouseleave", () => { cancelAnimationFrame(raf); prev.set(last.on, last.flow); });
    }
    b.addEventListener("click", () => openItem("missions", i));
    mg.appendChild(b);
  });
  const pg = $("#project-grid");
  D.projects.forEach((p, i) => {
    const b = document.createElement("button"); b.className = "card"; b.type = "button";
    b.innerHTML = `<div class="shot${p.frame === "phone" ? " phone" : ""}">${p.frame === "phone" ? `<div class="frame-phone"><img src="assets/img/projects/${p.cover}.webp" alt="" loading="lazy"></div>` : `<img src="assets/img/projects/${p.cover}.webp" alt="" loading="lazy">`}</div><div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><span class="meta">${esc(p.period)}</span><span class="open">${IC.demo}Voir la démo</span></div>`;
    b.addEventListener("click", () => openItem("projets", i));
    pg.appendChild(b);
  });
}
function certs() {
  const f = $("#cert-filters"), host = $("#badges");
  const groups = ["Toutes", ...D.certGroups];
  f.innerHTML = groups.map((g, i) => `<button aria-pressed="${i === 0}" data-g="${esc(g)}">${esc(g)}<span>${i === 0 ? D.certs.length : D.certs.filter(c => c[3] === g).length}</span></button>`).join("");
  host.innerHTML = D.certs.map(([n, img, date, g, note]) => `<div class="badge" data-g="${esc(g)}">
    <div class="img">${img ? `<img src="assets/certs/${img}.png" alt="Badge ${esc(n)}" loading="lazy">` : `<div class="infa"><span><i>Informatica</i>${esc(n)}</span></div>`}</div>
    <b>${esc(n)}</b><small>${esc(date)}${note ? ` · <em>${esc(note)}</em>` : ""}</small></div>`).join("");
  f.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const g = b.dataset.g;
    host.querySelectorAll(".badge").forEach(x => x.hidden = g !== "Toutes" && x.dataset.g !== g);
  });
}

/* ================= Drawer ================= */
const dr = $("#drawer"), scrim = $("#scrim");
let cur = null, player = null, lastFocus = null;
function openItem(kind, i, push = true) {
  const list = kind === "missions" ? D.missions : D.projects, it = list[i];
  if (!it) return;
  if (!cur) lastFocus = document.activeElement;
  cur = { kind, i };
  if (player) player.destroy();
  $("#d-title").textContent = it.title;
  const sc = $("#d-scroll");
  sc.innerHTML = `<p class="d-sum">${esc(it.summary)}</p><p class="d-meta">${esc(kind === "missions" ? it.tag + ", " : "")}${esc(it.period)}</p><div id="pl"></div>
    <div class="d-sec"><h3>Stack</h3><div class="chips">${it.stack.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>
    ${it.details.map(([h, b]) => `<div class="d-sec"><h3>${esc(h)}</h3>${b}</div>`).join("")}`;
  sc.scrollTop = 0;
  player = new Player($("#pl"), it, kind === "missions" ? "mission" : "project");
  const p = list[(i - 1 + list.length) % list.length], n = list[(i + 1) % list.length];
  $("#d-prev").innerHTML = IC.back + `<span>${esc(p.title)}</span>`;
  $("#d-next").innerHTML = `<span>${esc(n.title)}</span>` + IC.arrow;
  dr.classList.add("on"); scrim.classList.add("on"); dr.setAttribute("aria-hidden", "false"); document.body.classList.add("locked");
  if (push) history.replaceState(null, "", `#/${kind}/${it.slug}`);
  setTimeout(() => $("#d-close").focus(), 50);
}
function closeItem() {
  if (!cur) return;
  const kind = cur.kind; cur = null;
  if (player) { player.destroy(); player = null; }
  dr.classList.remove("on"); scrim.classList.remove("on"); dr.setAttribute("aria-hidden", "true"); document.body.classList.remove("locked");
  history.replaceState(null, "", "#" + (kind === "missions" ? "missions" : "projets"));
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
$("#d-close").addEventListener("click", closeItem);
scrim.addEventListener("click", closeItem);
$("#d-prev").addEventListener("click", () => { const l = cur.kind === "missions" ? D.missions : D.projects; openItem(cur.kind, (cur.i - 1 + l.length) % l.length); });
$("#d-next").addEventListener("click", () => { const l = cur.kind === "missions" ? D.missions : D.projects; openItem(cur.kind, (cur.i + 1) % l.length); });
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
  const list = m[1] === "missions" ? D.missions : D.projects, i = list.findIndex(x => x.slug === m[2]);
  if (i >= 0) openItem(m[1], i, false);
}
addEventListener("hashchange", route);

/* ================= Nav, copy ================= */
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
    try { await navigator.clipboard.writeText("hamichemehdi0@gmail.com"); toast.textContent = "Adresse copiée"; }
    catch { toast.textContent = "hamichemehdi0@gmail.com"; }
    toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 1800);
  });
}

stack(); timeline(); cards(); certs(); nav(); hero(); route();
})();
