// Simple cover art for each project and paper, in the template's flat style. Keyed by project id.
// Colors: --t-bg (panel), --t-ink (dark shape), --t-acc (lime), --t-mid (gray). Set in styles.css per theme.
window.THUMBS = (function () {
  const W = 400, H = 300;
  const svg = (body, h = H) => `<svg viewBox="0 0 ${W} ${h}" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${h}" class="t-bg"/>${body}</svg>`;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  return {
    "seeing-diplomacy": (h) => svg(`
      <circle cx="140" cy="${h / 2 - 30}" r="34" class="t-ink"/><path d="M80 ${h} C85 ${h / 2 + 20} 115 ${h / 2 + 12} 140 ${h / 2 + 12} C165 ${h / 2 + 12} 195 ${h / 2 + 20} 200 ${h}Z" class="t-ink"/>
      <circle cx="260" cy="${h / 2 - 30}" r="34" class="t-mid"/><path d="M200 ${h} C205 ${h / 2 + 20} 235 ${h / 2 + 12} 260 ${h / 2 + 12} C285 ${h / 2 + 12} 315 ${h / 2 + 20} 320 ${h}Z" class="t-mid"/>
      <line x1="178" y1="${h / 2 - 30}" x2="222" y2="${h / 2 - 30}" class="t-acc-s" stroke-dasharray="4 6"/>
      <rect x="128" y="${h / 2 - 76}" width="24" height="10" rx="2" class="t-acc"/><rect x="248" y="${h / 2 - 76}" width="24" height="10" rx="2" class="t-acc"/>`, h),
    "conflict-power-laws": (h) => svg(`
      <line x1="60" y1="${h - 40}" x2="350" y2="${h - 40}" class="t-mid-s"/><line x1="60" y1="30" x2="60" y2="${h - 40}" class="t-mid-s"/>
      ${range(11).map((i) => `<circle cx="${80 + i * 25}" cy="${40 + i * ((h - 100) / 10) + (i % 3) * 4}" r="6" class="t-ink"/>`).join("")}
      <line x1="72" y1="36" x2="340" y2="${h - 56}" class="t-acc-s" stroke-width="4"/>`, h),
    "permission-history": (h) => svg(`
      <rect x="150" y="${h / 2 - 20}" width="100" height="78" rx="10" class="t-ink"/>
      <path d="M170 ${h / 2 - 20} v-22 a30 30 0 0 1 60 0 v22" fill="none" class="t-ink-s" stroke-width="12"/>
      <circle cx="200" cy="${h / 2 + 16}" r="10" class="t-acc"/>
      ${range(4).map((i) => `<rect x="${290}" y="${h / 2 - 40 + i * 24}" width="${70 - i * 12}" height="10" rx="5" class="t-mid"/><rect x="${40 + i * 12}" y="${h / 2 - 40 + i * 24}" width="${70 - i * 12}" height="10" rx="5" class="t-mid"/>`).join("")}`, h),
    signalos: () => svg(`
      ${range(5).map((i) => `<rect x="50" y="${60 + i * 34}" width="${90 + (i % 2) * 30}" height="12" rx="6" class="t-mid"/>`).join("")}
      <path d="M190 150 L215 150 L230 95 L250 210 L270 70 L290 190 L305 150 L350 150" fill="none" class="t-acc-s" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="350" cy="150" r="9" class="t-ink"/>`),
    applyos: () => svg(`
      ${range(3).map((i) => `<rect x="${110 + i * 26}" y="${60 + i * 22}" width="150" height="170" rx="8" class="${i === 2 ? "t-ink" : "t-mid"}"/>`).join("")}
      ${range(4).map((i) => `<rect x="182" y="${128 + i * 30}" width="80" height="12" rx="6" class="t-mid"/><circle cx="${300}" cy="${134 + i * 30}" r="8" class="t-acc"/>`).join("")}`),
    pact: () => svg(`
      <line x1="40" y1="150" x2="170" y2="150" class="t-mid-s" stroke-width="8"/>
      <polygon points="200,80 260,210 140,210" class="t-ink"/>
      ${range(4).map((i) => `<line x1="232" y1="${160 + i * 4}" x2="370" y2="${90 + i * 40}" class="${i === 1 ? "t-acc-s" : "t-mid-s"}" stroke-width="6"/>`).join("")}`),
    atlas: () => svg(`
      ${range(16).map((i) => { const x = 50 + i * 19, bump = Math.exp(-Math.pow(i - 9, 2) / 1.6) * 70, hgt = 160 - i * 7 + bump; return `<rect x="${x}" y="${250 - hgt}" width="14" height="${hgt}" rx="2" class="${i === 9 ? "t-acc" : "t-ink"}"/>`; }).join("")}
      <line x1="40" y1="252" x2="360" y2="252" class="t-mid-s"/>`),
    portwatch: () => svg(`
      <path d="M0 210 Q50 195 100 210 T200 210 T300 210 T400 210 V300 H0Z" class="t-mid"/>
      <path d="M90 190 H310 L285 225 H115Z" class="t-ink"/>
      ${range(5).map((i) => `<rect x="${125 + i * 32}" y="${150 - (i % 2) * 22}" width="28" height="${40 + (i % 2) * 22}" rx="2" class="${i === 2 ? "t-acc" : "t-mid"}"/>`).join("")}`),
    "accident-severity": () => svg(`
      <polygon points="150,300 250,300 215,40 185,40" class="t-ink"/>
      ${range(5).map((i) => `<rect x="197" y="${60 + i * 48}" width="6" height="24" class="t-acc"/>`).join("")}
      ${range(4).map((i) => `<rect x="${290 + i * 22}" y="${220 - (i + 1) * 30}" width="16" height="${(i + 1) * 30}" rx="2" class="t-mid"/>`).join("")}`),
    oasis: () => svg(`
      <polyline points="70,220 150,120 240,170 330,80" fill="none" class="t-acc-s" stroke-width="6" stroke-linejoin="round"/>
      <polyline points="70,220 160,230 240,170" fill="none" class="t-mid-s" stroke-width="4" stroke-dasharray="6 8"/>
      ${[[70, 220], [150, 120], [240, 170], [330, 80], [160, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" class="t-ink"/>`).join("")}`),
    "auto-abs": () => svg(`
      <path d="M60 70 C150 80 220 140 340 230" fill="none" class="t-ink-s" stroke-width="6"/>
      <path d="M60 70 C140 150 230 190 340 205" fill="none" class="t-acc-s" stroke-width="6"/>
      <line x1="60" y1="250" x2="350" y2="250" class="t-mid-s"/><line x1="60" y1="50" x2="60" y2="250" class="t-mid-s"/>`),
    // US flag, static.
    "gdp-nowcast": () => {
      const fx = 70, fy = 60, fw = 260, fh = 180, sh = fh / 13;
      const stripes = range(13).map((i) => `<rect x="${fx}" y="${fy + i * sh}" width="${fw}" height="${sh + 0.5}" fill="${i % 2 ? "#ffffff" : "#b22234"}"/>`).join("");
      const cw = fw * 0.4, ch = sh * 7;
      const stars = range(9).map((r) => range(r % 2 ? 5 : 6).map((k) => `<circle cx="${fx + (r % 2 ? 2 : 1) * cw / 12 + k * cw / 6}" cy="${fy + (r + 1) * ch / 10}" r="2.6" fill="#fff"/>`).join("")).join("");
      return svg(`<rect x="${fx - 10}" y="${fy - 8}" width="5" height="${fh + 70}" rx="2" class="t-mid"/>
        <g>${stripes}<rect x="${fx}" y="${fy}" width="${cw}" height="${ch}" fill="#3c3b6e"/>${stars}</g>`);
    },
    housing: () => svg(`
      ${range(4).map((i) => { const x = 60 + i * 75, hh = 70 + (i % 2) * 40; return `<rect x="${x}" y="${240 - hh}" width="56" height="${hh}" class="${i === 2 ? "t-acc" : "t-ink"}"/><polygon points="${x - 6},${240 - hh} ${x + 28},${210 - hh} ${x + 62},${240 - hh}" class="t-mid"/>`; }).join("")}
      <line x1="40" y1="241" x2="360" y2="241" class="t-mid-s"/>`),
    "ab-test": () => svg(`
      <rect x="110" y="110" width="70" height="130" rx="4" class="t-mid"/><rect x="220" y="90" width="70" height="150" rx="4" class="t-acc"/>
      <text x="145" y="270" text-anchor="middle" class="t-txt">A</text><text x="255" y="270" text-anchor="middle" class="t-txt">B</text>`),
    "review-nlp": () => svg(`
      <path d="M80 70 H320 a16 16 0 0 1 16 16 V190 a16 16 0 0 1 -16 16 H160 L120 240 V206 H80 a16 16 0 0 1 -16 -16 V86 a16 16 0 0 1 16 -16Z" class="t-ink"/>
      <rect x="100" y="105" width="180" height="12" rx="6" class="t-mid"/><rect x="100" y="135" width="120" height="12" rx="6" class="t-acc"/><rect x="100" y="165" width="150" height="12" rx="6" class="t-mid"/>`),
    "imf-geopulse": () => svg(`
      <circle cx="200" cy="150" r="95" class="t-ink"/>
      <ellipse cx="200" cy="150" rx="40" ry="95" fill="none" class="t-mid-s" stroke-width="3"/>
      <line x1="105" y1="150" x2="295" y2="150" class="t-mid-s" stroke-width="3"/><line x1="122" y1="105" x2="278" y2="105" class="t-mid-s" stroke-width="3"/><line x1="122" y1="195" x2="278" y2="195" class="t-mid-s" stroke-width="3"/>
      <circle cx="250" cy="115" r="10" class="t-acc"/>`)
  };
})();
