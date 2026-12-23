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

  // Highlight "publications" nav link when viewing #section-papers on the home page.
  var papersEl = document.getElementById("section-papers");
  var navAbout = document.querySelector('.fo-nav a[href="index.html"]');
  var navPubs = document.querySelector('.fo-nav a[href="index.html#section-papers"]');
  if (papersEl && navAbout && navPubs) {
    function syncNav() {
      var rect = papersEl.getBoundingClientRect();
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      var onPubs = (location.hash === "#section-papers" && rect.top < window.innerHeight * 0.7) || rect.top <= 160 || atBottom;
      navAbout.classList.toggle("active", !onPubs);
      navPubs.classList.toggle("active", onPubs);
    }
    navPubs.addEventListener("click", function () {
      navAbout.classList.remove("active");
      navPubs.classList.add("active");
      setTimeout(syncNav, 60);
    });
    navAbout.addEventListener("click", function () {
      navPubs.classList.remove("active");
      navAbout.classList.add("active");
    });
    window.addEventListener("hashchange", syncNav);
    window.addEventListener("scroll", syncNav, { passive: true });
    syncNav();
  }
})();
