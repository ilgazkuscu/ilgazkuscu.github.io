// Count-up for project stats, and a CV fallback while the PDF is not uploaded yet.
(function () {
  "use strict";
  var re = /-?\d[\d,]*(\.\d+)?/;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function run(el) {
    var txt = el.getAttribute("data-final"), m = txt.match(re);
    var target = parseFloat(m[0].replace(/,/g, "")), dec = m[1] ? m[1].length - 1 : 0, comma = m[0].indexOf(",") > -1;
    var pre = txt.slice(0, m.index), post = txt.slice(m.index + m[0].length), t0 = performance.now();
    (function tick(t) {
      var k = Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - k, 3), v = target * e;
      el.textContent = pre + (comma ? Math.round(v).toLocaleString("en-US") : v.toFixed(dec)) + post;
      if (k < 1) requestAnimationFrame(tick); else el.textContent = txt;
    })(t0);
  }
  // Slide deck: buttons, dots, arrow keys, swipe. Counters inside a slide run when that slide opens.
  document.querySelectorAll("[data-deck-root]").forEach(function (root) {
    var slides = root.querySelectorAll(".deck-slide"), dots = root.querySelectorAll(".deck-dots button");
    var prev = root.querySelector("[data-deck-prev]"), next = root.querySelector("[data-deck-next]");
    var bar = root.querySelector(".deck-progress span"), num = root.querySelector("[data-deck-i]"), cur = 0;
    function go(n) {
      if (n < 0 || n >= slides.length || n === cur) return;
      slides[cur].classList.remove("active"); slides[cur].classList.toggle("out", n > cur); slides[cur].setAttribute("aria-hidden", "true");
      cur = n;
      slides[cur].classList.remove("out"); slides[cur].classList.add("active"); slides[cur].removeAttribute("aria-hidden");
      slides[cur].querySelectorAll("[data-deck][data-final]").forEach(function (el) { if (!reduce) run(el); });
      paint();
    }
    function paint() {
      dots.forEach(function (d, i) { d.setAttribute("aria-current", String(i === cur)); });
      prev.disabled = cur === 0; next.disabled = cur === slides.length - 1;
      bar.style.width = ((cur + 1) / slides.length) * 100 + "%"; num.textContent = cur + 1;
    }
    prev.addEventListener("click", function () { go(cur - 1); });
    next.addEventListener("click", function () { go(cur + 1); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    root.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { go(cur + 1); e.preventDefault(); } if (e.key === "ArrowLeft") { go(cur - 1); e.preventDefault(); } });
    var x0 = null;
    root.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    paint();
  });

  var els = document.querySelectorAll("[data-count]:not([data-deck])");
  if (els.length && "IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }); }, { threshold: 0.4 });
    els.forEach(function (el) {
      var t = el.textContent, m = t.match(re);
      el.setAttribute("data-final", t);
      if (!m) return;
      el.textContent = t.slice(0, m.index) + "0" + t.slice(m.index + m[0].length);
      io.observe(el);
    });
  }
  document.querySelectorAll("[data-deck][data-count]").forEach(function (el) {
    var t = el.textContent, m = t.match(re); el.setAttribute("data-final", t);
    if (m && !reduce) el.textContent = t.slice(0, m.index) + "0" + t.slice(m.index + m[0].length);
  });

  document.querySelectorAll("[data-cv]").forEach(function (a) {
    fetch(a.getAttribute("href"), { method: "HEAD" }).then(function (r) { if (!r.ok) throw 0; }).catch(function () {
      a.href = "mailto:ilgazkuscu@gmail.com?subject=CV%20request"; a.textContent = "Request CV";
    });
  });

  // Hidden owner-only live color picker (?palette). Zero UI for normal visitors.
  try {
    var q = new URLSearchParams(location.search);
    if (q.has("palette")) sessionStorage.setItem("ik_pal_on", "1");
    var saved = sessionStorage.getItem("ik_pal_hex");
    if (saved) document.documentElement.style.setProperty("--fo-theme", saved);
    if (sessionStorage.getItem("ik_pal_on") === "1") {
      var presets = [
        ["Forest", "#1b5e20"], ["Pine", "#145a32"], ["Cardinal", "#8c1515"],
        ["Navy", "#16425b"], ["Indigo", "#2c3e75"], ["Deep Teal", "#075e5a"], ["Current", "#0b7f7a"]
      ];
      function contrast(hex) {
        var r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
        var lin = function (c) { return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
        var L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
        return (1.05 / (L + 0.05));
      }
      var bar = document.createElement("div");
      bar.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:9999;background:#fff;border:1px solid #ccc;border-radius:6px;padding:10px 12px;box-shadow:0 6px 24px rgba(0,0,0,.16);font:400 13px/1.3 -apple-system,sans-serif;color:#212427;display:flex;flex-wrap:wrap;align-items:center;gap:6px;max-width:460px;";
      var info = document.createElement("span");
      info.style.cssText = "font:600 12px monospace;min-width:118px;";
      var pick = document.createElement("input");
      pick.type = "color"; pick.value = saved || "#0b7f7a"; pick.style.cssText = "width:26px;height:26px;border:0;padding:0;cursor:pointer;background:none;";
      function apply(hex) {
        document.documentElement.style.setProperty("--fo-theme", hex);
        sessionStorage.setItem("ik_pal_hex", hex);
        pick.value = hex;
        var cr = contrast(hex);
        info.textContent = hex + " " + cr.toFixed(1) + ":1 " + (cr >= 7 ? "AAA" : cr >= 4.5 ? "AA" : "LOW");
      }
      presets.forEach(function (pr) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = pr[0];
        b.style.cssText = "border:1px solid #d4d4d4;background:#fff;color:" + pr[1] + ";padding:4px 8px;border-radius:3px;font:600 12px -apple-system,sans-serif;cursor:pointer;border-left:4px solid " + pr[1] + ";";
        b.onclick = function () { apply(pr[1]); };
        bar.appendChild(b);
      });
      pick.oninput = function () { apply(pick.value); };
      var cp = document.createElement("button");
      cp.type = "button"; cp.textContent = "Copy";
      cp.style.cssText = "border:1px solid #212427;background:#212427;color:#fff;padding:4px 8px;border-radius:3px;font:600 12px sans-serif;cursor:pointer;";
      cp.onclick = function () { navigator.clipboard && navigator.clipboard.writeText(pick.value); cp.textContent = "Copied"; setTimeout(function () { cp.textContent = "Copy"; }, 1200); };
      var cl = document.createElement("button");
      cl.type = "button"; cl.textContent = "x";
      cl.style.cssText = "border:0;background:none;color:#696969;font:700 14px sans-serif;cursor:pointer;padding:2px 6px;";
      cl.onclick = function () { sessionStorage.removeItem("ik_pal_on"); sessionStorage.removeItem("ik_pal_hex"); document.documentElement.style.removeProperty("--fo-theme"); bar.remove(); };
      bar.appendChild(pick); bar.appendChild(info); bar.appendChild(cp); bar.appendChild(cl);
      document.body.appendChild(bar);
      apply(saved || "#145a32");
    }
  } catch (e) {}
})();
