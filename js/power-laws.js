// Interactive research preview for Israel-Palestine Power-Laws working paper.
// Uses only verified numbers from js/power-laws-data.js (derived from numbers.json).
"use strict";

// Set to the password-gated tail_explorer.html URL on github.io once deployed.
const EXPLORER_URL = "";

(function () {
  const D = window.PL_DATA;
  if (!D) return;

  const $ = (id) => document.getElementById(id);
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, String(v));
    if (parent) parent.appendChild(n);
    return n;
  };

  // Date utilities (UTC, no timezone drift)
  const startMs = Date.parse(D.startIso + "T00:00:00Z");
  const dayToIso = (idx) => new Date(startMs + idx * 86400000).toISOString().slice(0, 10);
  const isoToDay = (iso) => Math.round((Date.parse(iso + "T00:00:00Z") - startMs) / 86400000);
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return `${MON[m - 1]} ${d}, ${y}`;
  };

  // ---------- 0. Committee Explorer & Export Manifest controls ----------
  const expBtn = $("pl-explorer-btn");
  const expMsg = $("pl-explorer-msg");
  if (expBtn) {
    if (EXPLORER_URL) {
      expBtn.href = EXPLORER_URL;
      expBtn.target = "_blank";
      expBtn.rel = "noopener";
    } else {
      expBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (expMsg) expMsg.hidden = !expMsg.hidden;
      });
    }
  }

  const manBtn = $("pl-manifest-btn");
  const manBox = $("pl-manifest-box");
  if (manBtn && manBox) {
    const rows = D.manifest.files
      .map((f) => `<tr><td>${f.file}</td><td class="num">${f.bytes}</td><td class="hash">${f.sha256}</td></tr>`)
      .join("");
    manBox.innerHTML = `<div class="pl-manifest-head"><strong>Export Manifest</strong><span>UTC ${D.manifest.generatedUtc}</span></div>
      <p class="pl-manifest-meta">Dataset: UCDP GED v26.1 strict (n = 9,453 events, 2001-08-09 to 2025-12-30). SHA-256: <code>${D.manifest.datasetSha256}</code>. ${D.manifest.pipelineNote}</p>
      <table><thead><tr><th>File</th><th class="num">Bytes</th><th>SHA-256</th></tr></thead><tbody>${rows}</tbody></table>`;
    manBtn.addEventListener("click", () => {
      const open = manBox.hidden;
      manBox.hidden = !open;
      manBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // ---------- 1. Interactive No-Look-Ahead Timeline ----------
  function initTimeline() {
    const wrap = $("pl-timeline-svg-wrap");
    if (!wrap) return;

    const pts = D.timeline; // [dayIdx, alpha, ci_lo, ci_hi]
    const steps = D.aopenSteps.map((s) => ({
      d0: isoToDay(s[0]),
      d1: isoToDay(s[1]),
      openKm2: s[2],
      ceasefire: !!s[3]
    }));
    const openAt = (dayIdx) => {
      for (let i = 0; i < steps.length; i++) {
        if (dayIdx >= steps[i].d0 && dayIdx <= steps[i].d1) return steps[i];
      }
      return steps[steps.length - 1];
    };

    const W = 760, H = 350;
    const ml = 48, mr = 14, mt = 14;
    const topH = 186, gap = 28, botH = 86;
    const topY0 = mt, topY1 = mt + topH;
    const botY0 = topY1 + gap, botY1 = botY0 + botH;
    const pw = W - ml - mr;

    const minD = pts[0][0], maxD = pts[pts.length - 1][0];
    const xOf = (d) => ml + ((d - minD) / (maxD - minD)) * pw;
    const aMin = 1.6, aMax = 3.5;
    const yA = (a) => topY1 - ((a - aMin) / (aMax - aMin)) * topH;
    const yK = (k) => botY1 - (k / D.gazaTotalKm2) * botH;

    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Causal trailing 91-day Gaza alpha(t) with 95% CI and synced open area step curve"
    }, wrap);

    // Ceasefire bands spanning both panels
    for (const cf of D.ceasefires) {
      const x1 = xOf(Math.max(minD, isoToDay(cf.from)));
      const x2 = xOf(Math.min(maxD, isoToDay(cf.to)));
      el("rect", { x: x1, y: topY0, width: Math.max(1, x2 - x1), height: topH, fill: "rgba(27,85,155,0.09)" }, svg);
      el("rect", { x: x1, y: botY0, width: Math.max(1, x2 - x1), height: botH, fill: "rgba(27,85,155,0.09)" }, svg);
    }

    // Top panel gridlines and y ticks
    for (const v of [1.8, 2.2, 2.5, 2.8, 3.2]) {
      const y = yA(v);
      const isRef = v === 2.5;
      el("line", {
        x1: ml, y1: y, x2: W - mr, y2: y,
        stroke: isRef ? "#696969" : "#e8e8e8",
        "stroke-width": isRef ? 1.2 : 1,
        "stroke-dasharray": isRef ? "5 4" : "none"
      }, svg);
      const t = el("text", {
        x: ml - 7, y: y + 3.5, "text-anchor": "end",
        fill: isRef ? "#212427" : "#696969",
        "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif",
        "font-size": 10.5, "font-weight": isRef ? 700 : 400
      }, svg);
      t.textContent = v.toFixed(1);
    }
    const refLbl = el("text", {
      x: W - mr - 4, y: yA(2.5) - 5, "text-anchor": "end",
      fill: "#696969", "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10
    }, svg);
    refLbl.textContent = "alpha = 2.50 benchmark";

    // Top panel y-axis title
    const topTitle = el("text", {
      x: ml + 4, y: topY0 + 12, fill: "#212427",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 11, "font-weight": 700
    }, svg);
    topTitle.textContent = "Trailing 91-day Gaza alpha(t), x_min = 5";

    // 95% CI ribbon
    let ciPath = "";
    for (let i = 0; i < pts.length; i++) {
      ciPath += (i === 0 ? "M" : "L") + `${xOf(pts[i][0]).toFixed(1)},${yA(Math.min(aMax, pts[i][3])).toFixed(1)}`;
    }
    for (let i = pts.length - 1; i >= 0; i--) {
      ciPath += "L" + `${xOf(pts[i][0]).toFixed(1)},${yA(Math.max(aMin, pts[i][2])).toFixed(1)}`;
    }
    ciPath += "Z";
    el("path", { d: ciPath, fill: "rgba(140,21,21,0.16)" }, svg);

    // Alpha line
    let aPath = "";
    for (let i = 0; i < pts.length; i++) {
      aPath += (i === 0 ? "M" : "L") + `${xOf(pts[i][0]).toFixed(1)},${yA(pts[i][1]).toFixed(1)}`;
    }
    el("path", { d: aPath, fill: "none", stroke: "#8c1515", "stroke-width": 2 }, svg);

    // Top axes borders
    el("line", { x1: ml, y1: topY0, x2: ml, y2: topY1, stroke: "#212427", "stroke-width": 1 }, svg);
    el("line", { x1: ml, y1: topY1, x2: W - mr, y2: topY1, stroke: "#d4d4d4", "stroke-width": 1 }, svg);

    // Bottom panel: A_open(t) step curve
    for (const v of [0, 180, 365]) {
      const y = yK(v);
      el("line", { x1: ml, y1: y, x2: W - mr, y2: y, stroke: "#ececec", "stroke-width": 1 }, svg);
      const t = el("text", {
        x: ml - 7, y: y + 3.5, "text-anchor": "end", fill: "#696969",
        "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10.5
      }, svg);
      t.textContent = String(v);
    }
    const botTitle = el("text", {
      x: ml + 4, y: botY0 - 6, fill: "#1b559b",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 11, "font-weight": 700
    }, svg);
    botTitle.textContent = "Gaza non-restricted open area A_open(t), km\u00b2 (365.01 total)";

    let stepD = "";
    let fillD = "";
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      if (st.d1 < minD) continue;
      const x1 = xOf(Math.max(minD, st.d0));
      const x2 = xOf(Math.min(maxD, st.d1));
      const y = yK(st.openKm2);
      if (!stepD) {
        stepD = `M${x1.toFixed(1)},${y.toFixed(1)}L${x2.toFixed(1)},${y.toFixed(1)}`;
        fillD = `M${x1.toFixed(1)},${botY1}L${x1.toFixed(1)},${y.toFixed(1)}L${x2.toFixed(1)},${y.toFixed(1)}`;
      } else {
        stepD += `L${x1.toFixed(1)},${y.toFixed(1)}L${x2.toFixed(1)},${y.toFixed(1)}`;
        fillD += `L${x1.toFixed(1)},${y.toFixed(1)}L${x2.toFixed(1)},${y.toFixed(1)}`;
      }
    }
    fillD += `L${xOf(maxD).toFixed(1)},${botY1}Z`;
    el("path", { d: fillD, fill: "rgba(27,85,155,0.10)" }, svg);
    el("path", { d: stepD, fill: "none", stroke: "#1b559b", "stroke-width": 1.8 }, svg);

    el("line", { x1: ml, y1: botY0, x2: ml, y2: botY1, stroke: "#212427", "stroke-width": 1 }, svg);
    el("line", { x1: ml, y1: botY1, x2: W - mr, y2: botY1, stroke: "#212427", "stroke-width": 1 }, svg);

    // Shared date ticks
    const tickDates = ["2023-11-01", "2024-03-01", "2024-07-01", "2024-11-01", "2025-03-01", "2025-07-01", "2025-11-01"];
    for (const iso of tickDates) {
      const d = isoToDay(iso);
      const x = xOf(d);
      el("line", { x1: x, y1: botY1, x2: x, y2: botY1 + 4, stroke: "#212427", "stroke-width": 1 }, svg);
      const [y, m] = iso.split("-").map(Number);
      const t = el("text", {
        x, y: botY1 + 17, "text-anchor": "middle", fill: "#696969",
        "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10.5
      }, svg);
      t.textContent = `${MON[m - 1]} ${String(y).slice(2)}`;
    }

    // Crosshair and active dots
    const xLine = el("line", { x1: ml, y1: topY0, x2: ml, y2: botY1, stroke: "#212427", "stroke-width": 1, "stroke-dasharray": "3 3" }, svg);
    const dotA = el("circle", { cx: ml, cy: yA(2.5), r: 4, fill: "#8c1515", stroke: "#ffffff", "stroke-width": 1.5 }, svg);
    const dotK = el("circle", { cx: ml, cy: yK(100), r: 3.5, fill: "#1b559b", stroke: "#ffffff", "stroke-width": 1.5 }, svg);

    const roDate = $("pl-ro-date"), roAlpha = $("pl-ro-alpha"), roCi = $("pl-ro-ci"), roArea = $("pl-ro-area");

    function setIdx(i) {
      const k = Math.max(0, Math.min(pts.length - 1, i));
      const [dayIdx, a, lo, hi] = pts[k];
      const st = openAt(dayIdx);
      const x = xOf(dayIdx);
      xLine.setAttribute("x1", x.toFixed(1));
      xLine.setAttribute("x2", x.toFixed(1));
      dotA.setAttribute("cx", x.toFixed(1));
      dotA.setAttribute("cy", yA(a).toFixed(1));
      dotK.setAttribute("cx", x.toFixed(1));
      dotK.setAttribute("cy", yK(st.openKm2).toFixed(1));

      const iso = dayToIso(dayIdx);
      if (roDate) roDate.textContent = fmtDate(iso) + (st.ceasefire ? " (ceasefire)" : "");
      if (roAlpha) roAlpha.textContent = a.toFixed(2);
      if (roCi) roCi.textContent = `${lo.toFixed(2)} to ${hi.toFixed(2)}`;
      if (roArea) roArea.textContent = `${st.openKm2.toFixed(2)} km\u00b2`;
    }

    // Hit overlay for pointer/touch hover
    const hit = el("rect", {
      x: ml, y: topY0, width: pw, height: botY1 - topY0,
      fill: "transparent", style: "cursor:crosshair"
    }, svg);

    const handleMove = (clientX) => {
      const r = svg.getBoundingClientRect();
      const sx = ((clientX - r.left) / r.width) * W;
      const frac = Math.max(0, Math.min(1, (sx - ml) / pw));
      const targetDay = minD + frac * (maxD - minD);
      // Binary search nearest point in pts
      let lo = 0, hi = pts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pts[mid][0] < targetDay) lo = mid + 1;
        else hi = mid;
      }
      if (lo > 0 && Math.abs(pts[lo - 1][0] - targetDay) < Math.abs(pts[lo][0] - targetDay)) lo--;
      setIdx(lo);
    };

    hit.addEventListener("pointermove", (e) => handleMove(e.clientX));
    hit.addEventListener("mousemove", (e) => handleMove(e.clientX));
    hit.addEventListener("pointerdown", (e) => handleMove(e.clientX));
    svg.addEventListener("pointermove", (e) => handleMove(e.clientX));
    // Default to Aug 2024 compression peak (or latest verified day)
    setIdx(pts.length - 1);
  }

  // ---------- 2. 4-Step Spatial Footprint Preview ----------
  function initSpatialPreview() {
    const svgWrap = $("pl-map-svg-wrap");
    const btnsWrap = $("pl-map-btns");
    const scrub = $("pl-map-scrub");
    const playBtn = $("pl-map-play");
    if (!svgWrap || !btnsWrap) return;

    const [W, H] = D.viewBox;
    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Simplified Gaza Strip open versus restricted spatial footprint across four milestone dates"
    }, svgWrap);

    const defs = el("defs", {}, svg);
    const clip = el("clipPath", { id: "pl-gaza-clip" }, defs);
    el("path", { d: D.gazaOutlinePath }, clip);

    // Subtle sea context on northwest side
    const seaLbl = el("text", {
      x: 24, y: 88, fill: "#7a8da1",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-style": "italic", "font-size": 10.5
    }, svg);
    seaLbl.textContent = "Mediterranean Sea";

    // Open-area base fill inside Gaza outline
    el("path", { d: D.gazaOutlinePath, fill: "#edf3fa", stroke: "#1b559b", "stroke-width": 1.2 }, svg);

    // Restricted silhouette path (updated per milestone)
    const restPathEl = el("path", {
      d: "", fill: "rgba(140,21,21,0.78)", stroke: "#8c1515", "stroke-width": 0.6,
      "clip-path": "url(#pl-gaza-clip)", "fill-rule": "evenodd"
    }, svg);

    // Crisp outer boundary stroke on top
    el("path", { d: D.gazaOutlinePath, fill: "none", stroke: "#212427", "stroke-width": 1.4 }, svg);

    // Scale bar (10 km) and North indicator
    const sbY = H - 18, sbX = W - 18 - D.scaleKmPx;
    el("line", { x1: sbX, y1: sbY, x2: sbX + D.scaleKmPx, y2: sbY, stroke: "#212427", "stroke-width": 1.6 }, svg);
    el("line", { x1: sbX, y1: sbY - 3, x2: sbX, y2: sbY + 3, stroke: "#212427", "stroke-width": 1.2 }, svg);
    el("line", { x1: sbX + D.scaleKmPx, y1: sbY - 3, x2: sbX + D.scaleKmPx, y2: sbY + 3, stroke: "#212427", "stroke-width": 1.2 }, svg);
    const sbLbl = el("text", {
      x: sbX + D.scaleKmPx / 2, y: sbY - 6, "text-anchor": "middle", fill: "#212427",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10, "font-weight": 600
    }, svg);
    sbLbl.textContent = "10 km";

    const nLbl = el("text", {
      x: W - 20, y: 26, "text-anchor": "middle", fill: "#696969",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10.5, "font-weight": 700
    }, svg);
    nLbl.textContent = "N";
    el("path", { d: `M${W - 20},30 L${W - 24},39 L${W - 20},36 L${W - 16},39 Z`, fill: "#696969" }, svg);

    const btns = D.milestones.map((m, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pl-step-btn";
      b.textContent = m.label;
      b.addEventListener("click", () => { stopPlay(); renderStep(i); });
      btnsWrap.appendChild(b);
      return b;
    });

    let cur = 0;
    let timer = null;

    function stopPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
        if (playBtn) playBtn.textContent = "Play";
      }
    }

    function renderStep(idx) {
      cur = Math.max(0, Math.min(D.milestones.length - 1, idx));
      const m = D.milestones[cur];
      restPathEl.setAttribute("d", m.restPath);
      btns.forEach((b, i) => {
        b.classList.toggle("active", i === cur);
        b.setAttribute("aria-pressed", String(i === cur));
      });
      if (scrub) scrub.value = String(cur);

      const openPct = (m.openKm2 / D.gazaTotalKm2) * 100;
      const restPct = (m.restKm2 / D.gazaTotalKm2) * 100;

      $("pl-map-title").textContent = `${m.label}: ${m.short}`;
      $("pl-map-sub").textContent = `${m.note} (${m.effectiveFrom} to ${m.effectiveTo})`;
      $("pl-bar-open").style.width = openPct.toFixed(2) + "%";
      $("pl-bar-rest").style.width = restPct.toFixed(2) + "%";
      $("pl-st-open").textContent = `${m.openKm2.toFixed(2)} km\u00b2 (${openPct.toFixed(1)}%)`;
      $("pl-st-rest").textContent = `${m.restKm2.toFixed(2)} km\u00b2 (${restPct.toFixed(1)}%)`;
      $("pl-st-total").textContent = `${D.gazaTotalKm2.toFixed(2)} km\u00b2 (WGS 84 geodesic)`;
      $("pl-st-regime").textContent = m.ceasefire ? "Ceasefire reopening" : "Active combat";
      $("pl-st-alpha").textContent = m.alphaWarmup
        ? "Warmup (< 21 d guardrail)"
        : `${m.alpha.toFixed(2)} (95% CI ${m.ci[0].toFixed(2)} to ${m.ci[1].toFixed(2)})`;
    }

    if (scrub) {
      scrub.addEventListener("input", () => { stopPlay(); renderStep(+scrub.value); });
    }
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (timer) {
          stopPlay();
          return;
        }
        playBtn.textContent = "Pause";
        timer = setInterval(() => {
          renderStep((cur + 1) % D.milestones.length);
        }, 1600);
      });
    }

    renderStep(0);
  }

  // ---------- 3. Abstract Fusion-Fission Toy Simulator ----------
  function ffMeanField(nu, smax) {
    const c = (4 * (1 - nu)) / ((2 - nu) * (2 - nu));
    const ns = new Float64Array(smax + 1);
    let lcat = 0;
    for (let s = 1; s <= smax; s++) {
      if (s >= 2) {
        const k = s - 2;
        lcat += Math.log((2 * (2 * k + 1)) / (k + 2));
      }
      ns[s] = Math.exp(Math.log((2 - nu) / (1 - nu)) + lcat + s * Math.log(c / 4)) / s;
    }
    return { ns, c, scut: -1 / Math.log(c) };
  }

  function initFusionFission() {
    const slider = $("pl-ff-nu");
    const svgWrap = $("pl-ff-svg-wrap");
    const canvas = $("pl-ff-canvas");
    if (!slider || !svgWrap || !canvas) return;

    const W = 440, H = 260;
    const ml = 50, mr = 16, mt = 16, mb = 38;
    const pw = W - ml - mr, ph = H - mt - mb;
    const xMin = 0, xMax = Math.log10(500);
    const yMin = -4, yMax = 0;
    const xOf = (s) => ml + ((Math.log10(s) - xMin) / (xMax - xMin)) * pw;
    const yOf = (p) => mt + ph - ((Math.log10(Math.max(1e-4, p)) - yMin) / (yMax - yMin)) * ph;

    const svg = el("svg", {
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": "Abstract fusion-fission cluster-size CCDF on log-log axes"
    }, svgWrap);

    // Log gridlines
    for (const s of [1, 2, 5, 10, 20, 50, 100, 200, 500]) {
      const x = xOf(s);
      el("line", { x1: x, y1: mt, x2: x, y2: mt + ph, stroke: "#eeeeee", "stroke-width": 1 }, svg);
      if ([1, 10, 50, 100, 500].includes(s)) {
        const t = el("text", {
          x, y: mt + ph + 15, "text-anchor": "middle", fill: "#696969",
          "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10.5
        }, svg);
        t.textContent = String(s);
      }
    }
    for (const lp of [0, -1, -2, -3, -4]) {
      const y = mt + ph - ((lp - yMin) / (yMax - yMin)) * ph;
      el("line", { x1: ml, y1: y, x2: W - mr, y2: y, stroke: "#eeeeee", "stroke-width": 1 }, svg);
      const t = el("text", {
        x: ml - 7, y: y + 3.5, "text-anchor": "end", fill: "#696969",
        "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10.5
      }, svg);
      t.textContent = lp === 0 ? "1" : `10^${lp}`;
    }

    // Axes
    el("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "#212427", "stroke-width": 1 }, svg);
    el("line", { x1: ml, y1: mt + ph, x2: W - mr, y2: mt + ph, stroke: "#212427", "stroke-width": 1 }, svg);

    const xTitle = el("text", {
      x: ml + pw / 2, y: H - 6, "text-anchor": "middle", fill: "#212427",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 11
    }, svg);
    xTitle.textContent = "Cluster size s (log scale)";
    const yTitle = el("text", {
      x: 13, y: mt + ph / 2, "text-anchor": "middle", fill: "#212427",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 11,
      transform: `rotate(-90 13 ${mt + ph / 2})`
    }, svg);
    yTitle.textContent = "CCDF P(S >= s)";

    // Pure power-law reference: PDF ~ s^-2.5 => CCDF ~ s^-1.5
    let refD = "";
    for (let i = 0; i <= 60; i++) {
      const s = Math.pow(10, (i / 60) * xMax);
      const p = Math.pow(s, -1.5);
      if (p < 1e-4) break;
      refD += (i === 0 ? "M" : "L") + `${xOf(s).toFixed(1)},${yOf(p).toFixed(1)}`;
    }
    el("path", { d: refD, fill: "none", stroke: "#1b559b", "stroke-width": 1.6, "stroke-dasharray": "6 4" }, svg);

    const cutLine = el("line", { x1: ml, y1: mt, x2: ml, y2: mt + ph, stroke: "#696969", "stroke-width": 1.1, "stroke-dasharray": "2 3" }, svg);
    const cutLbl = el("text", {
      x: ml, y: mt + 12, fill: "#696969",
      "font-family": "Helvetica Neue, Helvetica, Arial, sans-serif", "font-size": 10
    }, svg);
    const curveEl = el("path", { d: "", fill: "none", stroke: "#8c1515", "stroke-width": 2.4 }, svg);

    // Deterministic seeded PRNG for abstract cluster circles
    function mulberry(a) {
      return function () {
        let t = (a += 0x6d2b79f5);
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function drawClusters(ccdf, smax, nu) {
      const ctx = canvas.getContext("2d");
      const cw = canvas.width, ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, cw, ch);

      // Sample 44 abstract clusters from inverse CCDF
      const rnd = mulberry(4207);
      const sizes = [];
      for (let i = 0; i < 44; i++) {
        const u = Math.max(1e-4, rnd());
        let lo = 1, hi = smax;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (ccdf[mid] >= u) lo = mid;
          else hi = mid - 1;
        }
        sizes.push(lo);
      }
      sizes.sort((a, b) => b - a);

      // Simple non-overlapping greedy placement inside rectangle
      const placed = [];
      for (const s of sizes) {
        const r = Math.max(2.6, Math.min(26, 2.2 + 2.4 * Math.sqrt(s)));
        let px = 0, py = 0, ok = false;
        for (let tries = 0; tries < 70; tries++) {
          const tx = r + 6 + rnd() * (cw - 2 * r - 12);
          const ty = r + 6 + rnd() * (ch - 2 * r - 12);
          let hit = false;
          for (const q of placed) {
            if (Math.hypot(tx - q.x, ty - q.y) < r + q.r + 3) { hit = true; break; }
          }
          if (!hit) { px = tx; py = ty; ok = true; break; }
        }
        if (ok) placed.push({ x: px, y: py, r, s });
      }

      for (const c of placed) {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        const hi = c.s >= 15;
        ctx.fillStyle = hi ? "rgba(140,21,21,0.78)" : "rgba(27,85,155,0.22)";
        ctx.strokeStyle = hi ? "#8c1515" : "#1b559b";
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = "#696969";
      ctx.font = "11px Helvetica Neue, Helvetica, Arial, sans-serif";
      ctx.fillText(`Abstract clusters (nu = ${nu.toFixed(2)})`, 8, ch - 8);
    }

    function renderFF(nu) {
      const SMAX = 2400;
      const mf = ffMeanField(nu, SMAX);
      let tot = 0;
      for (let s = 1; s <= SMAX; s++) tot += mf.ns[s];
      const ccdf = new Float64Array(SMAX + 1);
      let cum = 0;
      for (let s = SMAX; s >= 1; s--) {
        cum += mf.ns[s];
        ccdf[s] = cum / tot;
      }

      let d = "";
      const sampleS = [];
      for (let s = 1; s <= 20; s++) sampleS.push(s);
      for (let i = 0; i <= 55; i++) {
        const s = Math.round(20 * Math.pow(500 / 20, i / 55));
        if (s > sampleS[sampleS.length - 1]) sampleS.push(s);
      }
      for (let i = 0; i < sampleS.length; i++) {
        const s = sampleS[i];
        const p = ccdf[s];
        if (p < 1e-4) break;
        d += (i === 0 ? "M" : "L") + `${xOf(s).toFixed(1)},${yOf(p).toFixed(1)}`;
      }
      curveEl.setAttribute("d", d);

      if (mf.scut <= 500) {
        const cx = xOf(mf.scut);
        cutLine.setAttribute("x1", cx.toFixed(1));
        cutLine.setAttribute("x2", cx.toFixed(1));
        cutLine.style.display = "";
        cutLbl.setAttribute("x", Math.min(W - mr - 56, cx + 4).toFixed(1));
        cutLbl.textContent = `s_c = ${mf.scut.toFixed(1)}`;
        cutLbl.style.display = "";
      } else {
        cutLine.style.display = "none";
        cutLbl.style.display = "none";
      }

      $("pl-ff-nu-val").textContent = nu.toFixed(2);
      $("pl-ff-sc").textContent = mf.scut >= 1000 ? mf.scut.toFixed(0) : mf.scut.toFixed(1);
      $("pl-ff-p20").textContent = (ccdf[20] * 100).toFixed(2) + "%";
      $("pl-ff-c").textContent = mf.c.toFixed(4);
      drawClusters(ccdf, 500, nu);
    }

    slider.addEventListener("input", () => renderFF(+slider.value));
    renderFF(+slider.value);
  }

  initTimeline();
  initSpatialPreview();
  initFusionFission();
})();
