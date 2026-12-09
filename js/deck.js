// Slide navigation (buttons, arrow keys, swipe) and KaTeX rendering.
(function () {
  "use strict";
  var deck = document.querySelector(".sd-deck");
  if (window.katex) {
    document.querySelectorAll(".sd-tex").forEach(function (el) {
      try { katex.render(el.getAttribute("data-tex"), el, { displayMode: true, throwOnError: false }); } catch (e) {}
    });
  }
  if (window.renderMathInElement) {
    renderMathInElement(deck, { delimiters: [{ left: "$", right: "$", display: false }], ignoredClasses: ["sd-tex"], throwOnError: false });
  }
  var slides = deck.querySelectorAll(".sd-slide"), prev = document.querySelector("[data-prev]"), next = document.querySelector("[data-next]"), cur = 0;
  function go(n) {
    if (n < 0 || n >= slides.length) return;
    slides[cur].classList.remove("on"); cur = n; slides[cur].classList.add("on");
    prev.setAttribute("aria-disabled", String(cur === 0)); next.setAttribute("aria-disabled", String(cur === slides.length - 1));
  }
  prev.addEventListener("click", function (e) { e.preventDefault(); go(cur - 1); });
  next.addEventListener("click", function (e) { e.preventDefault(); go(cur + 1); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { go(cur + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { go(cur - 1); e.preventDefault(); }
  });
  var x0 = null;
  deck.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  deck.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  go(0);
})();
