// Counts page views for the site owner. No cookies, no IP stored. Add ?notrack to any page to switch it off in this browser.
(function () {
  try {
    var q = new URLSearchParams(location.search), L = localStorage, S = sessionStorage;
    if (q.has("notrack")) L.setItem("nt", "1");
    if (L.getItem("nt") || navigator.webdriver) return;
    if (q.get("r")) S.setItem("r", q.get("r"));
    var U = "https://site-visits.clever-carson.workers.dev/v";
    var id = Math.random().toString(36).slice(2, 12), ts = Date.now(), sc = 0;
    var from = document.referrer && document.referrer.indexOf(location.host) < 0 ? document.referrer.replace(/^https?:\/\//, "") : "";
    function send() {
      var d = JSON.stringify({ id: id, ts: ts, p: location.pathname, r: from, ref: S.getItem("r") || "", t: Math.round((Date.now() - ts) / 1000), sc: sc });
      if (!navigator.sendBeacon || !navigator.sendBeacon(U, d)) fetch(U, { method: "POST", body: d, keepalive: true });
    }
    addEventListener("scroll", function () {
      var h = document.documentElement, m = h.scrollHeight - innerHeight;
      if (m > 0) sc = Math.max(sc, Math.round(100 * h.scrollTop / m));
    }, { passive: true });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") send(); });
    addEventListener("pagehide", send);
    send();
  } catch (e) {}
})();
