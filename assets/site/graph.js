/* 会脉产品页：知识图谱演示。site/product.py 从 ios-assets/graph.js 生成，不要直接改这一份。
   多一条：有 data-t 时（日韩西葡法）界面字从它读，例子里的名字用英文，不写关系词。
   只用浏览器自带的 SVG 和 JS，不接外部 CDN，不统计。数据全是编的示例，照 App 的真实样子：
   图里的点只有条目（人物、组织、项目、产品、概念），左边是“来源”（会议、课程、文档、视频、照片），
   点一个条目，相连的条目亮起来、线上写关系，右边列出它出自哪几份材料；点一个来源，亮起从它找出的条目。
   prefers-reduced-motion 时直接算好位置，不做动画。 */
(function () {
  "use strict";
  var root = document.getElementById("mw-graph");
  if (!root) return;
  function build() {
  var lang = root.getAttribute("data-lang") || "en", ui = JSON.parse(root.getAttribute("data-t") || "null");

  // ---- 示例数据（编的，不是任何真人真事） ----
  // 来源：k = 种类（meeting 会议、class 课程、doc 文档、video 视频、photo 照片）
  var SOURCES = [
    { id: "s1", k: "meeting", en: "Weekly sync · Mar 4", hans: "周会 · 3 月 4 日", hant: "週會 · 3 月 4 日" },
    { id: "s2", k: "meeting", en: "Client call · Bluefield", hans: "客户电话 · 蓝田实验室", hant: "客戶電話 · 藍田實驗室" },
    { id: "s3", k: "class", en: "Design Systems · Lecture 5", hans: "设计系统课 · 第 5 讲", hant: "設計系統課 · 第 5 講" },
    { id: "s4", k: "doc", en: "Launch plan.pdf", hans: "发布计划.pdf", hant: "發布計畫.pdf" },
    { id: "s5", k: "doc", en: "Pricing.xlsx", hans: "定价表.xlsx", hant: "定價表.xlsx" },
    { id: "s6", k: "video", en: "Accessibility talk (video)", hans: "无障碍分享（视频）", hant: "無障礙分享（影片）" },
    { id: "s7", k: "photo", en: "Whiteboard photo", hans: "白板照片", hant: "白板照片" }
  ];
  // 条目：t = 类型（person 人物、org 组织、project 项目、product 产品、concept 概念）；src = 出自哪些来源
  var NODES = [
    { id: "aurora", t: "project", en: "Aurora launch", hans: "极光发布", hant: "極光發布", src: ["s1", "s2", "s4", "s5", "s7"] },
    { id: "mia", t: "person", en: "Mia Chen", hans: "林晓", hant: "林曉", src: ["s1", "s2", "s4"] },
    { id: "leo", t: "person", en: "Leo Park", hans: "周航", hant: "周航", src: ["s1", "s4", "s7"] },
    { id: "sara", t: "person", en: "Sara Kim", hans: "王蕾", hant: "王蕾", src: ["s2", "s5"] },
    { id: "alvarez", t: "person", en: "Prof. Alvarez", hans: "何老师", hant: "何老師", src: ["s3", "s6"] },
    { id: "bluefield", t: "org", en: "Bluefield Labs", hans: "蓝田实验室", hant: "藍田實驗室", src: ["s2", "s5"] },
    { id: "atlas", t: "product", en: "Atlas app", hans: "晨光 App", hant: "晨光 App", src: ["s1", "s3", "s4", "s7"] },
    { id: "payapi", t: "product", en: "Payments API", hans: "支付接口", hant: "支付介面", src: ["s2", "s4", "s5"] },
    { id: "onboard", t: "concept", en: "Onboarding", hans: "新手引导", hant: "新手引導", src: ["s1", "s3", "s7"] },
    { id: "pricing", t: "concept", en: "Pricing", hans: "定价", hant: "定價", src: ["s2", "s5"] },
    { id: "a11y", t: "concept", en: "Accessibility", hans: "无障碍", hant: "無障礙", src: ["s3", "s6"] },
    { id: "contrast", t: "concept", en: "Color contrast", hans: "颜色对比度", hant: "顏色對比度", src: ["s3", "s6"] },
    { id: "grid", t: "concept", en: "Grid layout", hans: "栅格布局", hant: "柵格佈局", src: ["s3"] }
  ];
  // 关系：r = 明确记下的关系词（没有就是“常一起出现”，画虚线）；w = 强弱
  var EDGES = [
    { a: "mia", b: "aurora", r: "owns", w: 3 },
    { a: "leo", b: "atlas", r: "builds", w: 3 },
    { a: "atlas", b: "aurora", r: "part of", w: 3 },
    { a: "sara", b: "bluefield", r: "works at", w: 2 },
    { a: "bluefield", b: "payapi", r: "uses", w: 2 },
    { a: "payapi", b: "aurora", r: "depends on", w: 2 },
    { a: "pricing", b: "aurora", r: "", w: 2 },
    { a: "sara", b: "pricing", r: "asked about", w: 1 },
    { a: "onboard", b: "atlas", r: "", w: 2 },
    { a: "leo", b: "onboard", r: "", w: 1 },
    { a: "alvarez", b: "a11y", r: "teaches", w: 2 },
    { a: "a11y", b: "contrast", r: "", w: 2 },
    { a: "contrast", b: "grid", r: "", w: 1 },
    { a: "grid", b: "atlas", r: "", w: 1 },
    { a: "a11y", b: "onboard", r: "", w: 1 },
    { a: "mia", b: "sara", r: "", w: 1 }
  ];
  var REL = {
    hans: { "owns": "负责", "builds": "开发", "part of": "属于", "works at": "就职于", "uses": "使用", "depends on": "依赖", "asked about": "问过", "teaches": "讲授" },
    hant: { "owns": "負責", "builds": "開發", "part of": "屬於", "works at": "任職於", "uses": "使用", "depends on": "依賴", "asked about": "問過", "teaches": "講授" }
  };
  var T = {
    en: { person: "Person", org: "Organization", project: "Project", product: "Product", concept: "Concept",
      meeting: "Meeting", "class": "Class", doc: "Document", video: "Video", photo: "Photo",
      from: "Found in", links: "Linked to", together: "often together", hint: "Tap or hover a dot. Tap a source to see what came from it.",
      sources: "Sources", inN: function (n) { return "in " + n + (n === 1 ? " source" : " sources"); }, reset: "Show all",
      fromSrc: "Entries found in this source" },
    hans: { person: "人物", org: "组织", project: "项目", product: "产品", concept: "概念",
      meeting: "会议", "class": "课程", doc: "文档", video: "视频", photo: "照片",
      from: "出自", links: "连着", together: "常一起出现", hint: "点或悬停一个圆点；点一个来源，看从它找出了哪些条目。",
      sources: "来源", inN: function (n) { return "出现在 " + n + " 份材料里"; }, reset: "看全部",
      fromSrc: "从这份材料找出的条目" },
    hant: { person: "人物", org: "組織", project: "專案", product: "產品", concept: "概念",
      meeting: "會議", "class": "課程", doc: "文件", video: "影片", photo: "照片",
      from: "出自", links: "連著", together: "常一起出現", hint: "點或停在一個圓點上；點一個來源，看從它找出了哪些條目。",
      sources: "來源", inN: function (n) { return "出現在 " + n + " 份資料裡"; }, reset: "看全部",
      fromSrc: "從這份資料找出的條目" }
  }[lang];
  if (ui) { var inN = ui.inN; ui.inN = function (n) { return inN.replace("{n}", n); }; T = ui; }
  var ICON = { meeting: "mic", "class": "cap", doc: "doc", video: "film", photo: "photo" };
  function icon(k, box) { box.insertAdjacentHTML("afterbegin", '<svg class="i" aria-hidden="true"><use href="#i-' + ICON[k] + '"/></svg>'); return box; }
  function name(o) { return o[lang] || o.en; }
  function rel(r) { return ui ? "" : lang === "en" ? r : (REL[lang][r] || r); }

  var byId = {}; NODES.forEach(function (n, i) { n.i = i; byId[n.id] = n; });
  var srcById = {}; SOURCES.forEach(function (s) { srcById[s.id] = s; });
  var nb = NODES.map(function () { return []; });
  EDGES.forEach(function (e) { e.A = byId[e.a]; e.B = byId[e.b]; nb[e.A.i].push(e); nb[e.B.i].push(e); });

  // ---- 页面骨架 ----
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var x = document.createElementNS(SVGNS, tag);
    for (var k in attrs) x.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(x);
    return x;
  }
  function h(tag, cls, text, parent) {
    var x = document.createElement(tag); if (cls) x.className = cls;
    if (text != null) x.textContent = text; if (parent) parent.appendChild(x); return x;
  }

  root.innerHTML = "";
  var srcCol = h("div", "g-sources", null, root);
  h("div", "g-label", T.sources, srcCol);
  var srcList = h("div", "g-srclist", null, srcCol);
  var srcBtns = {};
  SOURCES.forEach(function (s) {
    var b = h("button", "g-src", null, srcList);
    b.type = "button"; b.setAttribute("data-k", s.k); b.setAttribute("aria-pressed", "false");
    icon(s.k, h("span", "g-src-icon", null, b)).setAttribute("aria-hidden", "true");
    var tx = h("span", "g-src-text", null, b);
    h("span", "g-src-kind", T[s.k], tx); h("span", "g-src-name", name(s), tx);
    b.addEventListener("click", function () { selectSource(selSrc === s.id ? null : s.id); });
    srcBtns[s.id] = b;
  });

  var stage = h("div", "g-stage", null, root);
  // 画布按实际大小算（1:1，字不会被缩小）；手机上窄一些，排得紧一点
  var W = Math.max(300, Math.round(stage.clientWidth || 640)), H = Math.max(340, Math.round(stage.clientHeight || 460));
  var K = Math.min(1, W / 620);
  var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "group", "aria-label": T.hint }, stage);
  var gEdges = el("g", { "class": "g-edges" }, svg);
  var gLabels = el("g", { "class": "g-elabels" }, svg);
  var gNodes = el("g", { "class": "g-nodes" }, svg);
  var foot = h("p", "g-hint", T.hint, stage).offsetHeight + 30;

  var panel = h("div", "g-panel", null, root);

  // 位置：先摆成螺旋（每次都一样，不用随机数），再用简单的力学弹开
  var cx = W / 2, cy = H / 2;
  NODES.forEach(function (n, i) {
    var a = i * 2.4, r = 30 + 14 * i;
    n.x = cx + r * Math.cos(a); n.y = cy + r * Math.sin(a) * 0.8; n.vx = 0; n.vy = 0;
    n.r = (8 + 3 * n.src.length) * Math.max(0.8, K);
  });
  function tick(alpha) {
    var i, j, a, b, dx, dy, d2, d, f;
    for (i = 0; i < NODES.length; i++) for (j = i + 1; j < NODES.length; j++) {
      a = NODES[i]; b = NODES[j]; dx = b.x - a.x; dy = b.y - a.y; d2 = dx * dx + dy * dy + 0.01; d = Math.sqrt(d2);
      f = 6400 * K / d2 * alpha; a.vx -= dx / d * f; a.vy -= dy / d * f; b.vx += dx / d * f; b.vy += dy / d * f;
    }
    EDGES.forEach(function (e) {
      a = e.A; b = e.B; dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy) + 0.01;
      var want = (130 - e.w * 14) * Math.max(0.72, K); f = (d - want) * 0.03 * alpha;
      a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f;
    });
    NODES.forEach(function (n) {
      n.vx += (cx - n.x) * 0.006 * alpha; n.vy += (cy - n.y) * 0.008 * alpha;
      n.vx *= 0.82; n.vy *= 0.82; n.x += n.vx; n.y += n.vy;
      n.x = Math.max(n.r + 40 * K, Math.min(W - n.r - 40 * K, n.x)); n.y = Math.max(n.r + 16, Math.min(H - n.r - foot, n.y));
    });
  }

  // 画线、画点
  EDGES.forEach(function (e) {
    e.line = el("line", { "class": "g-edge" + (e.r ? "" : " g-dash"), "stroke-width": 0.8 + e.w * 0.7 }, gEdges);
    e.label = el("text", { "class": "g-elabel", "text-anchor": "middle" }, gLabels);
    e.label.textContent = e.r ? rel(e.r) : "";  // 虚线不写字（右边的列表里写“常一起出现”），免得在手机上挤在一起
  });
  NODES.forEach(function (n) {
    var g = el("g", { "class": "g-node", "data-t": n.t, tabindex: "0", role: "button",
      "aria-label": name(n) + ", " + T[n.t] + ", " + T.inN(n.src.length) }, gNodes);
    n.halo = el("circle", { "class": "g-halo", r: n.r + 7 }, g);
    n.dot = el("circle", { "class": "g-dot", r: n.r }, g);
    n.text = el("text", { "class": "g-name", "text-anchor": "middle", dy: n.r + 14 }, g);
    n.text.textContent = name(n);
    n.g = g;
    g.addEventListener("mouseenter", function () { if (!sel && !selSrc) light(n, true); });
    g.addEventListener("mouseleave", function () { if (!sel && !selSrc) light(first); });
    g.addEventListener("focus", function () { if (!sel) light(n, true); });
    g.addEventListener("blur", function () { if (!sel && !selSrc) light(first); });
    g.addEventListener("click", function (ev) { ev.stopPropagation(); select(sel === n ? null : n); });
    g.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(sel === n ? null : n); }
      if (ev.key === "Escape") { select(null); }
    });
  });
  svg.addEventListener("click", function () { select(null); selectSource(null); });

  function place() {
    EDGES.forEach(function (e) {
      e.line.setAttribute("x1", e.A.x.toFixed(1)); e.line.setAttribute("y1", e.A.y.toFixed(1));
      e.line.setAttribute("x2", e.B.x.toFixed(1)); e.line.setAttribute("y2", e.B.y.toFixed(1));
      e.label.setAttribute("x", ((e.A.x + e.B.x) / 2).toFixed(1)); e.label.setAttribute("y", ((e.A.y + e.B.y) / 2 - 4).toFixed(1));
    });
    NODES.forEach(function (n) { n.g.setAttribute("transform", "translate(" + n.x.toFixed(1) + "," + n.y.toFixed(1) + ")"); });
  }

  var sel = null, selSrc = null, first = byId.aurora;
  // 亮起：on 是要亮的条目集合，edgesOn 是要写关系的线
  function paint(on, edgesOn, focus) {
    root.classList.toggle("g-has-sel", !!on);
    NODES.forEach(function (n) {
      n.g.classList.toggle("g-on", !!on && on.has(n));
      n.g.classList.toggle("g-off", !!on && !on.has(n));
      n.g.classList.toggle("g-focus", n === focus);
    });
    EDGES.forEach(function (e) {
      var shown = !!edgesOn && edgesOn.has(e);
      e.line.classList.toggle("g-on", shown); e.line.classList.toggle("g-off", !!on && !shown);
      e.label.classList.toggle("g-on", shown);
    });
  }
  function light(n, hover) {
    if (!n) { paint(null); SOURCES.forEach(function (s) { srcBtns[s.id].classList.remove("g-lit"); }); return; }
    var on = new Set([n]), es = new Set();
    nb[n.i].forEach(function (e) { on.add(e.A); on.add(e.B); es.add(e); });
    paint(on, es, n);
    SOURCES.forEach(function (s) { srcBtns[s.id].classList.toggle("g-lit", n.src.indexOf(s.id) >= 0); });
  }
  function select(n) {
    first = null; sel = n; selSrc = null;
    SOURCES.forEach(function (s) { srcBtns[s.id].setAttribute("aria-pressed", "false"); });
    light(n); showPanel(n);
  }
  function selectSource(id) {
    first = null; sel = null; selSrc = id;
    SOURCES.forEach(function (s) {
      srcBtns[s.id].setAttribute("aria-pressed", s.id === id ? "true" : "false");
      srcBtns[s.id].classList.remove("g-lit");
    });
    if (!id) { paint(null); showPanel(null); return; }
    var on = new Set(NODES.filter(function (n) { return n.src.indexOf(id) >= 0; })), es = new Set();
    EDGES.forEach(function (e) { if (on.has(e.A) && on.has(e.B)) es.add(e); });
    paint(on, es, null);
    panel.innerHTML = "";
    var s = srcById[id];
    icon(s.k, h("div", "g-p-kind", T[s.k], panel));
    h("div", "g-p-name", name(s), panel);
    h("div", "g-label", T.fromSrc, panel);
    var ul = h("ul", "g-p-list", null, panel);
    on.forEach(function (n) {
      var li = h("li", null, null, ul);
      var b = h("button", "g-p-link", null, li); b.type = "button"; b.setAttribute("data-t", n.t);
      h("span", "g-swatch", null, b); h("span", null, name(n) + " · " + T[n.t], b);
      b.addEventListener("click", function () { select(n); n.g.focus(); });
    });
  }
  function showPanel(n) {
    panel.innerHTML = "";
    if (!n) {
      var lg = h("div", "g-legend", null, panel);
      ["person", "org", "project", "product", "concept"].forEach(function (t) {
        var it = h("span", "g-leg", null, lg); it.setAttribute("data-t", t); h("span", "g-swatch", null, it); h("span", null, T[t], it);
      });
      return;
    }
    var k = h("div", "g-p-kind", null, panel); k.setAttribute("data-t", n.t);
    h("span", "g-swatch", null, k); h("span", null, T[n.t] + " · " + T.inN(n.src.length), k);
    h("div", "g-p-name", name(n), panel);
    h("div", "g-label", T.from, panel);
    var ul = h("ul", "g-p-list", null, panel);
    n.src.forEach(function (id) {
      var s = srcById[id]; var li = h("li", null, null, ul);
      icon(s.k, h("span", "g-src-icon", null, li)).setAttribute("aria-hidden", "true");
      h("span", null, name(s), li);
    });
    h("div", "g-label", T.links, panel);
    var ul2 = h("ul", "g-p-list", null, panel);
    nb[n.i].slice().sort(function (a, b) { return b.w - a.w; }).forEach(function (e) {
      var o = e.A === n ? e.B : e.A;
      var li = h("li", null, null, ul2);
      var b = h("button", "g-p-link", null, li); b.type = "button"; b.setAttribute("data-t", o.t);
      h("span", "g-swatch", null, b);
      var phrase = e.r ? (e.A === n ? rel(e.r) + " " + name(o) : name(o) + " " + rel(e.r) + " " + name(n)) : name(o) + " · " + T.together;
      if (ui && e.r) phrase = name(o);
      if (lang !== "en" && e.r) phrase = e.A === n ? rel(e.r) + name(o) : name(o) + rel(e.r) + name(n);
      h("span", null, phrase.replace(/([A-Za-z0-9])(?=[\u4e00-\u9fff])/g, "$1 "), b);
      b.addEventListener("click", function () { select(o); o.g.focus(); });
    });
  }

  // 排布：减少动态时一次算好；否则先算一大半，再用 2 秒左右弹到位
  if (reduce) { for (var i = 0; i < 400; i++) tick(1); place(); }
  else {
    for (var j = 0; j < 160; j++) tick(1);
    var left = 140;
    (function loop() { tick(Math.max(0.1, left / 140)); place(); if (--left > 0) requestAnimationFrame(loop); })();
  }
  place(); light(first); showPanel(first); panel.setAttribute("aria-live", "polite");
  return W;
  }
  (function wait(n) {
    if (getComputedStyle(root).display !== "grid" && n < 100) return setTimeout(wait, 50, n + 1);
    var w = build(), t;
    addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { if (Math.abs(root.querySelector(".g-stage").clientWidth - w) > 60) w = build(); }, 250); });
  })(0);
})();
