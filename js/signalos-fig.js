// Figure 1 of the SignalOS working paper: a replay of the April 30 contract.
// Panel (a): Polymarket price, SignalOS probability and the no-news ablation.
// Panel (b): news contribution (SignalOS minus ablation) with each report on its publication date.
(function () {
  "use strict";
  var D = window.SO_DATA, root = document.getElementById("so-fig");
  if (!D || !root) return;
  var F = D.frames, R = D.reports, n = F.length;
  var NS = "http://www.w3.org/2000/svg";
  var W = 820, L = 52, Rm = 14, A0 = 12, A1 = 262, B0 = 300, B1 = 410, H = 446;
  var AMAX = 60, BMAX = 1.5;
  var x = function (i) { return L + (i * (W - L - Rm)) / (n - 1); };
  var ya = function (v) { return A0 + ((AMAX - v) * (A1 - A0)) / AMAX; };
  var yb = function (v) { return (B0 + B1) / 2 - (v * (B1 - B0)) / (2 * BMAX); };
  var idx = {}; F.forEach(function (f, i) { idx[f[0]] = i; });
  var diff = F.map(function (f) { return Math.round((f[2] - f[3]) * 10) / 10; });
  var fmtD = function (d, long) { return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", long ? { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" } : { month: "short", day: "numeric", timeZone: "UTC" }); };
  var pct = function (v) { return (v < 1 ? v.toFixed(2) : v.toFixed(1)) + "%"; };
  var pts = function (v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1); };

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Replay of the April 30 contract: Polymarket price, SignalOS probability, no-news ablation and news contribution by day" });
  svg.style.cssText = "width:100%;height:auto;display:block;font-family:var(--ax-serif);font-size:13px;cursor:crosshair";
  var g = el("g", {}, svg);
  // panel (a) grid
  [0, 20, 40, 60].forEach(function (v) {
    el("line", { x1: L, x2: W - Rm, y1: ya(v), y2: ya(v), stroke: v ? "#e3e3e3" : "#000", "stroke-width": v ? 1 : 1 }, g);
    el("text", { x: L - 8, y: ya(v) + 4, "text-anchor": "end", fill: "#333" }, g, v + "%");
  });
  el("text", { x: 14, y: (A0 + A1) / 2, "text-anchor": "middle", fill: "#333", transform: "rotate(-90 14 " + (A0 + A1) / 2 + ")" }, g, "P(YES)");
  el("text", { x: L + 6, y: A0 + 14, fill: "#000", "font-weight": "700" }, g, "(a)");
  // panel (b) grid
  [-1, 0, 1].forEach(function (v) {
    el("line", { x1: L, x2: W - Rm, y1: yb(v), y2: yb(v), stroke: v ? "#e3e3e3" : "#000" }, g);
    el("text", { x: L - 8, y: yb(v) + 4, "text-anchor": "end", fill: "#333" }, g, (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v));
  });
  el("text", { x: 14, y: (B0 + B1) / 2, "text-anchor": "middle", fill: "#333", transform: "rotate(-90 14 " + (B0 + B1) / 2 + ")" }, g, "Points");
  el("text", { x: L + 6, y: B0 + 4, fill: "#000", "font-weight": "700" }, g, "(b)");
  // date ticks
  F.forEach(function (f, i) {
    if (!/-(01|15)$/.test(f[0]) && i !== 0) return;
    el("line", { x1: x(i), x2: x(i), y1: B1, y2: B1 + 5, stroke: "#000" }, g);
    el("text", { x: x(i), y: B1 + 20, "text-anchor": "middle", fill: "#333" }, g, fmtD(f[0]));
  });
  el("line", { x1: L, x2: W - Rm, y1: B1, y2: B1, stroke: "#000" }, g);
  el("line", { x1: x(idx["2026-04-30"]), x2: x(idx["2026-04-30"]), y1: A0, y2: A1, stroke: "#999", "stroke-dasharray": "2 3" }, g);
  el("text", { x: x(idx["2026-04-30"]) - 4, y: A0 + 12, "text-anchor": "end", fill: "#666" }, g, "deadline");

  // series
  var clip = el("clipPath", { id: "so-clip" }, el("defs", {}, svg));
  var clipRect = el("rect", { x: 0, y: 0, width: W, height: H }, clip);
  var s = el("g", { "clip-path": "url(#so-clip)" }, svg);
  function path(k, attrs) {
    var d = F.map(function (f, i) { return (i ? "L" : "M") + x(i).toFixed(1) + "," + ya(f[k]).toFixed(1); }).join("");
    attrs.d = d; attrs.fill = "none"; return el("path", attrs, s);
  }
  // news contribution bars
  diff.forEach(function (v, i) {
    if (!v) return;
    var y0 = yb(0), y1 = yb(v);
    el("rect", { x: x(i) - 4, width: 8, y: Math.min(y0, y1), height: Math.max(1, Math.abs(y1 - y0)), fill: v > 0 ? "#1b559b" : "#8c1515", opacity: 0.35 }, s);
  });
  path(3, { stroke: "#777", "stroke-width": 1.8, "stroke-dasharray": "5 4" });
  path(1, { stroke: "#8c1515", "stroke-width": 2.2 });
  path(2, { stroke: "#000", "stroke-width": 2.4 });
  // report markers
  var marks = [];
  R.forEach(function (r, j) {
    var i = idx[r[0]]; if (i == null || r[4] === "not-used") return;
    var v = r[5] || 0, cx = x(i), cy = yb(v), m;
    if (r[4] === "moved") m = el("path", { d: v > 0 ? "M" + cx + "," + (cy - 5) + " l5,8 h-10 z" : "M" + cx + "," + (cy + 5) + " l5,-8 h-10 z", fill: v > 0 ? "#1b559b" : "#8c1515" }, s);
    else m = el("circle", { cx: cx, cy: cy, r: 3, fill: "#fff", stroke: "#555", "stroke-width": 1.2 }, s);
    el("title", {}, m, fmtD(r[0]) + ", " + r[1] + ": " + r[2] + " (" + (r[4] === "moved" ? pts(v) + " points" : "zero weight") + ")");
    marks.push(m);
  });
  // playhead
  var head = el("line", { y1: A0, y2: B1, stroke: "#000", "stroke-width": 1, opacity: 0.55 }, svg);
  var dotM = el("circle", { r: 4.5, fill: "#8c1515" }, svg), dotS = el("circle", { r: 4.5, fill: "#000" }, svg);
  root.querySelector(".so-svg").appendChild(svg);

  var range = document.getElementById("so-range"), play = document.getElementById("so-play"), reset = document.getElementById("so-reset");
  var out = { d: document.getElementById("so-r-date"), m: document.getElementById("so-r-mkt"), s: document.getElementById("so-r-sig"), z: document.getElementById("so-r-nn"), n: document.getElementById("so-r-news") };
  var upd = document.getElementById("so-update");
  var feed = document.getElementById("so-feed"), feedH = document.getElementById("so-feed-h");
  range.max = n - 1;

  function row(r, today) {
    var li = document.createElement("li");
    if (today) li.className = "today";
    var eff = r[4] === "moved" ? pts(r[5]) : r[4] === "no-effect" ? "0.0" : "excl.";
    li.innerHTML = '<span class="d"></span><span class="h"></span><span class="e ' + (r[4] === "moved" ? (r[5] > 0 ? "up" : "dn") : "z") + '"></span>';
    li.children[0].textContent = fmtD(r[0]);
    var h = li.children[1];
    if (r[3]) { var a = document.createElement("a"); a.href = r[3]; a.target = "_blank"; a.rel = "noopener"; a.textContent = r[2]; h.appendChild(a); } else h.textContent = r[2];
    var o = document.createElement("em"); o.textContent = " " + r[1]; h.appendChild(o);
    li.children[2].textContent = eff;
    return li;
  }


  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  function update(i) {
    if (!upd) return;
    var f = F[i], day = fmtD(f[0], true);
    var today = R.filter(function (r) { return r[0] === f[0]; });
    var used = today.filter(function (r) { return r[4] !== "not-used"; });
    var skip = today.length - used.length;
    if (i === 0) {
      upd.innerHTML = '<p class="u-h">' + esc(day) + ': start of the test window</p><p class="u-c">Before any report is read, SignalOS sets P(YES) at <b>' + pct(f[2]) + '</b> from the time left to the deadline. Polymarket P(YES): <b>' + pct(f[1]) + '</b>. Each later day lists the reports that entered the model and how each changed the forecast, in percentage points (pp).</p>';
      return;
    }
    var prev = F[i - 1][2], ch = Math.round((f[2] - prev) * 10) / 10;
    var newsSum = Math.round(used.reduce(function (a, r) { return a + (r[5] || 0); }, 0) * 10) / 10;
    var rest = Math.round((ch - newsSum) * 10) / 10;
    var h, list = "", c;
    if (used.length) {
      h = day + ": " + used.length + (used.length > 1 ? " new reports" : " new report") + " entered the model" + (skip ? "; " + skip + " excluded as unrelated to the event" : "");
      list = "<ul>" + used.map(function (r) {
        var v = r[5] || 0, cls = r[4] === "moved" ? (v > 0 ? "up" : "dn") : "z";
        var eff = r[4] === "moved" ? (v > 0 ? "&#9650; raised P(YES) by " : "&#9660; lowered P(YES) by ") + Math.abs(v).toFixed(1) + " pp" : "&#9675; zero weight";
        return '<li><span class="' + cls + '">' + eff + '</span>: ' + esc(r[2]) + ' <em>' + esc(r[1]) + '</em></li>';
      }).join("") + "</ul>";
      c = "Forecast update: SignalOS P(YES) " + (ch ? "moved from " + pct(prev) + " to <b>" + pct(f[2]) + "</b>" : "held at <b>" + pct(f[2]) + "</b>") + ". Effect of the new reports: " + pts(newsSum) + " pp. Effect of one fewer day to the deadline and the decay of older reports: " + pts(rest) + " pp.";
    } else {
      h = day + ": no new reports entered the model" + (skip ? "; " + skip + " excluded as unrelated to the event" : "");
      c = "Forecast update: SignalOS P(YES) moved from " + pct(prev) + " to <b>" + pct(f[2]) + "</b>. With no new evidence, the change comes from one fewer day to the deadline and the decay of older reports.";
    }
    c += " Polymarket P(YES) on the same day: " + pct(f[1]) + ".";
    upd.innerHTML = '<p class="u-h">' + esc(h) + '</p>' + list + '<p class="u-c">' + c + '</p>';
  }

  var cur = n - 1, timer = null;
  function show(i) {
    cur = i; range.value = i;
    var f = F[i];
    clipRect.setAttribute("width", x(i) + 6);
    head.setAttribute("x1", x(i)); head.setAttribute("x2", x(i));
    dotM.setAttribute("cx", x(i)); dotM.setAttribute("cy", ya(f[1]));
    dotS.setAttribute("cx", x(i)); dotS.setAttribute("cy", ya(f[2]));
    out.d.textContent = fmtD(f[0], true);
    out.m.textContent = pct(f[1]); out.s.textContent = pct(f[2]); out.z.textContent = pct(f[3]);
    out.n.textContent = pts(diff[i]) + " pts";
    update(i);
    var seen = R.filter(function (r) { return r[0] <= f[0]; });
    var todays = seen.filter(function (r) { return r[0] === f[0]; }).length;
    feedH.textContent = seen.length ? seen.length + " of " + R.length + " reports available by " + fmtD(f[0]) + (todays ? ", " + todays + " published this day" : "") : "No reports yet on " + fmtD(f[0]);
    feed.innerHTML = "";
    seen.slice().reverse().forEach(function (r) { feed.appendChild(row(r, r[0] === f[0])); });
  }
  function stop() { clearInterval(timer); timer = null; play.textContent = "Play"; play.classList.remove("on"); }
  function start() {
    if (cur >= n - 1) show(0);
    play.textContent = "Pause"; play.classList.add("on");
    timer = setInterval(function () { if (cur >= n - 1) return stop(); show(cur + 1); }, 420);
  }
  play.addEventListener("click", function () { timer ? stop() : start(); });
  reset.addEventListener("click", function () { stop(); show(0); });
  range.addEventListener("input", function () { stop(); show(+range.value); });
  svg.addEventListener("click", function (e) {
    var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    var q = p.matrixTransform(svg.getScreenCTM().inverse());
    stop(); show(Math.max(0, Math.min(n - 1, Math.round(((q.x - L) * (n - 1)) / (W - L - Rm)))));
  });
  show(n - 1);
})();
