// Counts page views for the site owner. No cookies, no IP stored. Add ?notrack to any page to switch it off in this browser.
(function () {
  var q = new URLSearchParams(location.search);
  var onGo = /\/p\/go\.html$/.test(location.pathname);
  var file = onGo && { cv: "Ilgaz_Kuscu_CV.pdf", signalos: "Kuscu_2026_SignalOS_working_paper.pdf" }[q.get("to")];
  var left = false;
  function leave() {
    if (!onGo || left) return;
    left = true;
    location.replace(file ? "../files/" + file : "/");
  }
  function strip(k) {
    try {
      var u = new URL(location.href);
      u.searchParams.delete(k);
      if (history && history.replaceState) history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (e) {}
  }
  try {
    var L = localStorage, S = sessionStorage;
    if (q.has("notrack")) { L.setItem("nt", "1"); strip("notrack"); }
    if (q.has("track")) { L.removeItem("nt"); strip("track"); }
    if (L.getItem("nt") || navigator.webdriver) return leave();
    if (location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\]|::1)$/.test(location.hostname)) return leave();
    if (q.get("r")) S.setItem("r", q.get("r"));
    var U = "https://site-visits.clever-carson.workers.dev/v";
    var id = Math.random().toString(36).slice(2, 12), ts = Date.now(), sc = 0, clicks = [];
    var from = document.referrer && document.referrer.indexOf(location.host) < 0 ? document.referrer.replace(/^https?:\/\//, "") : "";
    var secs = {}, last = Date.now();
    var marks = [].filter.call(document.querySelectorAll("[id]"), function (el) { return /^(section-.+|S\d+|abstract)$/.test(el.id); });
    function label(el) {
      var id = el.id, h = /^S\d+$/.test(id) && (/^H\d$/.test(el.tagName) ? el : el.querySelector("h1,h2,h3"));
      if (h) id = h.textContent.replace(/^[\d.\s]+/, "");
      return id.replace(/^section-/, "").replace(/[,:]/g, " ").trim().slice(0, 18);
    }
    ["scroll", "mousemove", "keydown", "touchstart"].forEach(function (ev) { addEventListener(ev, function () { last = Date.now(); }, { passive: true }); });
    setInterval(function () {
      if (document.visibilityState !== "visible" || !marks.length || Date.now() - last > 60000) return;
      var cur = marks[0], mid = innerHeight / 2;
      marks.forEach(function (el) { if (el.getBoundingClientRect().top <= mid) cur = el; });
      var k = label(cur);
      secs[k] = (secs[k] || 0) + 1;
    }, 1000);
    function read() {
      return Object.keys(secs).sort(function (x, y) { return secs[y] - secs[x]; }).slice(0, 4).map(function (k) { return k + ":" + secs[k]; }).join(",");
    }
    function send(c, cb) {
      if (typeof c === "string" && c && clicks.indexOf(c) < 0 && clicks.length < 5) clicks.push(c);
      var d = JSON.stringify({ id: id, ts: ts, p: location.pathname, r: from, ref: S.getItem("r") || "", t: Math.round((Date.now() - ts) / 1000), sc: sc, c: clicks, s: read() });
      if (cb) {
        var timer = setTimeout(cb, 260);
        if (navigator.sendBeacon && navigator.sendBeacon(U, d)) { clearTimeout(timer); setTimeout(cb, 90); return; }
        fetch(U, { method: "POST", body: d, keepalive: true }).then(function () { clearTimeout(timer); cb(); }, function () { clearTimeout(timer); cb(); });
        return;
      }
      if (!navigator.sendBeacon || !navigator.sendBeacon(U, d)) fetch(U, { method: "POST", body: d, keepalive: true }).catch(function () {});
    }
    addEventListener("scroll", function () {
      var h = document.documentElement, m = h.scrollHeight - innerHeight;
      if (m > 0) sc = Math.max(sc, Math.round(100 * h.scrollTop / m));
    }, { passive: true });
    addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      var h = a.getAttribute("href"), c = "";
      if (/\.pdf($|[?#])/i.test(h)) c = "pdf:" + h.split("/").pop().split(/[?#]/)[0];
      else if (/^mailto:/i.test(h)) c = "email";
      else if (a.host && a.host !== location.host) c = "out:" + a.host.replace(/^www\./, "");
      if (c) send(c);
    }, true);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") send(); });
    addEventListener("pagehide", function () { send(); });
    if (onGo) { send(file ? "pdf:" + file : "", leave); return; }
    send("");
  } catch (e) { leave(); }
})();
