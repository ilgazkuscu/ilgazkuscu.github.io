// Builds index.html and p/<id>.html from content.js on the Colorlib Rezume 3.0.3 markup.
// Edit content.js, then run: node build.js
"use strict";
const fs = require("fs");
global.window = {};
require("./content.js");
require("./thumbs.js");
const S = window.SITE, T = window.THUMBS;
// Feature switches from content.js. A switch that is missing counts as on.
const SW = Object.assign({ headliner: true, bioHighlights: true, blogNavBadge: true, blogDrafts: true }, S.switches || {});
const HL = SW.headliner ? S.headliner : null;
// Flag of France from Twemoji, the emoji set Twitter uses (CC BY 4.0). Inline SVG, so every device shows the same flag.
const FLAG_FR = ` <svg class="fo-flag" width="18" height="13" viewBox="0 5 36 26" role="img" aria-label="Flag of France"><path fill="#ED2939" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4v18z"/><path fill="#002495" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5H4z"/><path fill="#EEE" d="M12 5h12v26H12z"/></svg>`;
const bioHtml = (t) => (SW.bioHighlights ? t : t.replace(/<\/?mark>/g, ""));
const SITE_URL = "https://ilgazkuscu.github.io/";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const byId = Object.fromEntries(S.projects.map((p) => [p.id, p]));
const paperIds = new Set(S.publications.map((p) => p.project).filter(Boolean));
const portfolio = (S.portfolioOrder || []).map((id) => byId[id]).filter((p) => p && !paperIds.has(p.id));
if (S.paperOrder) S.publications.sort((a, b) => S.paperOrder.indexOf(a.project) - S.paperOrder.indexOf(b.project));
const art = (id, h = 300) => (T[id] ? T[id](h) : T["imf-geopulse"](h));
const logoImg = (p, base) => `<picture><source srcset="${base || ""}${esc(p.logo.replace(/\.(png|jpg)$/, ".webp"))}" type="image/webp"><img class="cover-full" src="${base || ""}${esc(p.logo)}" alt="${esc(p.badge || p.title)}" loading="lazy" style="${p.logoFit ? `object-fit:${p.logoFit};padding:${p.logoPad ?? "8%"};` : ""}${p.logoBg ? `background:${p.logoBg};` : ""}${p.logoPos ? `object-position:${p.logoPos};` : ""}"></picture>`;
const cover = (id, h, base) => { const p = byId[id] || {}; return p.logo ? logoImg(p, base) : art(id, h) + (p.badge ? `<span class="cover-badge">${esc(p.badge)}</span>` : ""); };
const delay = (i) => (i % 3 ? ` data-aos-delay="${(i % 3) * 100}"` : "");

const toggle = `<button id="darkModeToggle" type="button" class="btn btn-link p-2 ms-2 dark-mode-toggle" aria-label="Dark mode" aria-pressed="false">
        <svg class="toggle-icon toggle-icon--sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        <svg class="toggle-icon toggle-icon--moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>`;

function head(title, desc, base) {
  return `<!DOCTYPE html>
<html lang="en" data-bs-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="generator" content="Rezume 3.0.3">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="author" content="Ilgaz Kuscu">
  <link rel="canonical" href="https://ilgazkuscu.github.io/">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%23222'/%3E%3Ctext x='16' y='21' font-size='13' font-weight='800' text-anchor='middle' fill='%23bac964' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/">
  <meta property="og:image" content="https://ilgazkuscu.github.io/img/ilgaz-profile.jpg">
  <meta property="profile:first_name" content="Ilgaz">
  <meta property="profile:last_name" content="Kuscu">
  <meta name="twitter:card" content="summary_large_image">
  <script>
    (function () {
      var root = document.documentElement;
      root.setAttribute('data-bs-theme', 'light');
      root.classList.add('kit-reveal-on');
    })();
  </script>
  <link rel="stylesheet" href="${base}vendor/bootstrap/5.3.8/css/bootstrap.min.css?v=3.0.3">
  <link rel="stylesheet" href="${base}css/style.min.css?v=3.0.3">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/devicon@2.16.0/devicon.min.css">
  <link rel="stylesheet" href="${base}css/custom.css">
  <script defer src="/js/v.js"></script>
</head>`;
}

// Red dot on the Blog tab while the newest blog entry is under 30 days old at build time.
function blogIsNew() {
  if (!SW.blogNavBadge) return false;
  let dates = (S.blogLinks || []).map((x) => x.date || "");
  if (fs.existsSync("posts")) dates = dates.concat(fs.readdirSync("posts").filter((f) => /^\d{4}-\d{2}-\d{2}-.*\.md$/.test(f)).map((f) => f.slice(0, 10)));
  const newest = dates.sort().pop();
  return !!newest && (Date.now() - new Date(newest).getTime()) < 90 * 864e5;
}
function navbar(base) {
  const link = (h, t) => `<li class="nav-item"><a class="nav-link" href="${base ? base + "index.html" : ""}#${h}">${t}</a></li>`;
  return `<a href="#main-content" class="skip-link visually-hidden-focusable">Skip to main content</a>
  <nav class="navbar navbar-expand-lg site-navbar navbar-light bg-light" id="pb-navbar" aria-label="Main navigation">
    <div class="container">
      <a class="navbar-brand brand" href="${base}index.html#section-home">Ilgaz <span>Kuscu</span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsExample09" aria-controls="navbarsExample09" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse justify-content-md-center" id="navbarsExample09">
        <ul class="navbar-nav">
          ${link("section-home", "Home")}${link("section-papers", "Papers")}<li class="nav-item"><a class="nav-link" href="${base}p/projects.html">Projects</a></li><li class="nav-item"><a class="nav-link" href="${base}p/cv.html">CV</a></li><li class="nav-item"><a class="nav-link" href="${base}p/blog.html">Blog${blogIsNew() ? '<span class="nav-new">New</span>' : ""}</a></li>${link("section-contact", "Contact")}
        </ul>
      </div>
    </div>
  </nav>`;
}

function footer(base) {
  return `<footer class="site-footer">
    <div class="container">
      <div class="row mb-5">
        <p class="col-12 text-center">
          Copyright &copy; <span class="js-year">${new Date().getFullYear()}</span> Ilgaz Kuscu
        </p>
      </div>
      <div class="row mb-5">
        <div class="col-md-12 text-center">
          <p>
            <a href="${esc(S.person.links.linkedin)}" class="social-item" aria-label="LinkedIn"><span class="icon-linkedin2" aria-hidden="true"></span></a>
            <a href="${esc(S.person.links.github)}" class="social-item" aria-label="GitHub" style="display:inline-flex;align-items:center;justify-content:center"><svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
            <a href="${esc(S.person.links.orcid)}" class="social-item social-svg" style="display:inline-flex;align-items:center;justify-content:center;font:700 13px Arial,sans-serif;text-decoration:none" aria-label="ORCID">iD</a>
            <a href="mailto:${esc(S.person.email)}" class="social-item social-svg" style="display:inline-flex;align-items:center;justify-content:center" aria-label="Email"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg></a>
          </p>
        </div>
      </div>
    </div>
  </footer>
  <script src="${base}vendor/bootstrap/5.3.8/js/bootstrap.bundle.min.js?v=3.0.3"></script>
  <script src="${base}js/main.min.js?v=3.0.3"></script>
  <script src="${base}js/site.js"></script>`;
}

const sectionHeading = (light, bold, mb = "mb-5") => `<div class="row ${mb}"><div class="col-md-12"><div class="section-heading text-center"><h2>${light} <strong>${bold}</strong></h2></div></div></div>`;

// ---------- index.html (al-folio layout) ----------
const ABBR = [[/SPSA/, "SPSA"], [/ACL Rolling Review/, "ARR"], [/Computer Architecture Letters/, "IEEE CAL"], [/MICRO/, "MICRO"]];
const abbr = (x) => x.badge || (ABBR.find(([re]) => re.test(x.venue || "")) || [0, x.status === "Preprint" ? "Preprint" : "Working paper"])[1];
const abbrCls = (x) => (/accepted/i.test(x.status || "") ? "pub-acc" : /^arXiv$/i.test(abbr(x)) ? "pub-arx" : /working/i.test(x.status || "") ? "pub-wp" : /review/i.test(x.status || "") ? "pub-rev" : "pub-prep");
function folio(base, active, title, main) {
  const p = S.person;
  const nav = [["index.html", "about"], ["index.html#section-papers", "publications"], ["p/projects.html", "projects"], ["p/blog.html", "blog"], ["p/cv.html", "cv"]];
  const au = (a) => a.map((n) => (n === p.name ? `<em>${esc(n)}</em>` : esc(n))).join(", ");
  const paperHref = (x) => `p/paper-${S.paperPages[x.project || "permission-history"].pid}.html`;
  const [first, ...rest] = p.name.split(" ");
  const icons = `<a href="mailto:${esc(p.email)}" aria-label="Email"><svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 6 9-6"/></svg></a>
          <a href="${esc(p.links.orcid)}" aria-label="ORCID" class="fo-orcid">iD</a>
          <a href="${esc(p.links.scholar)}" aria-label="Google Scholar"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm-6.82 9.88v4L12 20.6l6.82-3.72v-4L12 16.6l-6.82-3.72z"/></svg></a>
          <a href="${esc(p.links.semanticscholar)}" aria-label="Semantic Scholar" class="fo-orcid">S2</a>
          <a href="${esc(p.links.github)}" aria-label="GitHub"><svg viewBox="0 0 16 16" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg></a>
          <a href="${esc(p.links.linkedin)}" aria-label="LinkedIn"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></a>`;
  const row = (when, title, org, text, link) => `<tr><th scope="row">${esc(when)}</th><td><span class="fo-cv-title">${esc(title)}</span>, ${esc(org)}<br><span class="fo-cv-text">${esc(text)}${link ? ` <a href="${base}p/${link}.html">Project</a>` : ""}</span></td></tr>`;

  const homeMain = `    <span id="section-home"></span>
    <header class="fo-head" id="section-about">
      <h1><b>${esc(first)}</b> ${esc(rest.join(" "))}</h1>
      <p class="fo-desc">${esc(p.headline)}${p.headline2 ? `<br>${esc(p.headline2)}` : ""}</p>
    </header>

    <article>
      <div class="fo-profile">
        <picture><source srcset="img/ilgaz-profile.webp" type="image/webp"><img src="img/ilgaz-profile.jpg" alt="Ilgaz Kuscu" width="780" height="800"></picture>
      </div>
      <div class="fo-bio" id="section-research">
        ${p.bio.map((t) => `<p>${bioHtml(t)}</p>`).join("\n        ")}
        ${p.bioEnd.map((t, i) => `<p${i === 0 ? ' id="section-contact"' : ""}>${t}</p>`).join("\n        ")}
      </div>

      <h2 id="section-news">news</h2>
      <table class="fo-news">
        ${S.newsItems.map((n) => `<tr><th scope="row">${esc(n.date)}</th><td>${n.html}</td></tr>`).join("\n        ")}
      </table>

      <h2 id="section-papers">publications</h2>
      <ol class="fo-pubs">
        ${S.publications.map((x) => `<li>
          <div class="fo-abbr"><abbr class="${abbrCls(x)}">${esc(abbr(x))}</abbr></div>
          <div class="fo-pub">
            <div class="fo-title">${esc(x.title)}</div>
            <div class="fo-author">${au(x.authors)}</div>
            <div class="fo-venue">${x.venue ? `<i>${esc(x.venue)}</i>, ` : ""}${esc([x.date, x.status].filter(Boolean).join(". "))}${x.doi ? ` &middot; DOI: <a href="https://doi.org/${esc(x.doi)}">${esc(x.doi)}</a>` : ""}</div>
            ${x.noPage && !(x.links || []).length ? "" : `<div class="fo-links">${x.noPage ? "" : `<a class="fo-btn" href="${paperHref(x)}">Read</a>${x.tag ? `<a class="fo-btn" href="${paperHref(x)}${esc(x.tagHref || "")}">${esc(x.tag)}</a>` : ""}`}${(x.links || []).map((k) => `<a class="fo-btn" href="${/^(https?:|mailto:)/.test(k[1]) ? "" : base}${esc(k[1])}">${esc(k[0])}</a>`).join("")}</div>`}
          </div>
        </li>`).join("\n        ")}
      </ol>

    </article>
`;
  const projMain = `    <header class="fo-head"><h1>projects</h1></header>
    <article>
      <div class="fo-grid" id="section-projects">
        ${portfolio.map((x) => `<a class="fo-card" href="${base}p/project-${x.id}.html">
          <div class="fo-cover">${cover(x.id, 300, base)}</div>
          <div class="fo-card-body"><h3>${esc(x.title)}</h3><p>${esc(x.summary || "")}</p><span class="fo-cat">${esc(x.category)}</span></div>
        </a>`).join("\n        ")}
      </div>
      <p class="fo-more">More projects and code on <a href="${esc(p.links.github)}">GitHub</a>.</p>

    </article>`;
  const cvMain = `    <header class="fo-head fo-cv-head">
      <h1>cv</h1>
      <a class="fo-pdf-ico" href="${base}${esc(p.links.cv)}" target="_blank" rel="noopener noreferrer" aria-label="Download CV (PDF)" title="Download CV (PDF)"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M9 15l3 3 3-3"/></svg></a>
    </header>
    <p class="fo-desc fo-cv-sub">Last updated December 2026. <a href="${base}${esc(p.links.cv)}" target="_blank" rel="noopener noreferrer" data-cv>Download PDF</a></p>
    <article>
      <div class="fo-cv-frame">
        <iframe src="${base}${esc(p.links.cv)}#view=FitH" title="Ilgaz Kuscu CV" width="100%" height="1140">
          <p>Your browser does not display embedded PDFs. <a href="${base}${esc(p.links.cv)}">Download CV (PDF)</a>.</p>
        </iframe>
      </div>
    </article>`;
  const nfMain = `    <header class="fo-head"><h1>page not found</h1></header>
    <article>
      <p>The page you opened does not exist or has moved.</p>
      <p class="fo-links"><a class="fo-btn" href="${base}index.html">About</a><a class="fo-btn" href="${base}index.html#section-papers">Publications</a><a class="fo-btn" href="${base}p/projects.html">Projects</a><a class="fo-btn" href="${base}p/cv.html">CV</a></p>
    </article>`;
  const inner = main || { about: homeMain, projects: projMain, cv: cvMain, notfound: nfMain }[active];
  const pagePath = { about: "", projects: "p/projects.html", blog: "p/blog.html", cv: "p/cv.html" }[active];
  const canon = pagePath === undefined ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE_URL}${pagePath}">`;
  const ld = active === "about" ? `\n  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: p.name, url: SITE_URL, image: SITE_URL + "img/ilgaz-profile.jpg", affiliation: { "@type": "CollegeOrUniversity", name: "The George Washington University" }, alumniOf: { "@type": "CollegeOrUniversity", name: "LMU Munich" }, sameAs: [p.links.github, p.links.linkedin, p.links.orcid, p.links.scholar, p.links.semanticscholar] })}</script>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="Ilgaz (John) Kuscu. MS Data Science at The George Washington University. Research on political crises, optical AI chips, and LLM agents.">
  <meta name="author" content="Ilgaz Kuscu">
  ${canon}
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%2306900c'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="Ilgaz Kuscu">
  <meta property="og:description" content="MS Data Science at The George Washington University. Research on political crises, optical AI chips, and LLM agents.">
  <meta property="og:url" content="${SITE_URL}${pagePath || ""}">
  <meta property="og:image" content="https://ilgazkuscu.github.io/img/ilgaz-profile.jpg">
  <meta name="twitter:card" content="summary">${ld}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap">
  <link rel="stylesheet" href="${base}css/folio.css">
  <script defer src="/js/v.js"></script>
</head>
<body${HL ? ' class="has-top"' : ""}>
  <a href="#main-content" class="fo-skip">Skip to main content</a>
  ${HL ? `<a class="fo-top" href="${base}${esc(HL.href)}"><span class="fo-top-tag">${esc(HL.tag)}</span><span class="fo-top-date">${esc(HL.date)}</span><span class="fo-top-text">${esc(HL.text).replace("France", `France${HL.flag === "fr" ? FLAG_FR : ""}`)}</span></a>` : ""}
  <header class="fo-nav" id="pb-navbar">
    <nav class="fo-wrap" aria-label="Main navigation">
      ${active === "about" ? `<div class="fo-brand">
          ${icons}
        </div>` : `<a class="fo-brand" href="${base}index.html"><span><b>${esc(first)}</b> ${esc(rest.join(" "))}</span></a>`}
      <input type="checkbox" id="fo-menu" class="fo-menu-box" aria-label="Toggle navigation">
      <label for="fo-menu" class="fo-burger" aria-hidden="true"><span></span><span></span><span></span></label>
      <ul>
        ${nav.map(([h, t], i) => `<li><a href="${base}${h}"${t === active ? ' class="active"' : ""}>${t}${t === "blog" && blogIsNew() ? '<span class="fo-new">new</span>' : ""}</a></li>`).join("")}
      </ul>
    </nav>
  </header>
  <main id="main-content" class="fo-wrap">
${inner}
  </main>
  <footer class="fo-foot"><div class="fo-wrap">&copy; Copyright ${new Date().getFullYear()} Ilgaz Kuscu. Page counts only, no cookies or stored IP (?notrack to opt out).</div></footer>
  <script src="${base}js/site.js"></script>
</body>
</html>
`;
}

// ---------- slide deck for a project page ----------
const home = () => folio("", "about", "Ilgaz Kuscu", null);

function deck(p) {
  const s = p.slides;
  const slide = (x, i) => {
    const kick = x.kicker ? `<span class="case-study-category">${esc(x.kicker)}</span>` : "";
    let body = "";
    if (x.type === "title") return `<section class="deck-slide${i ? "" : " active"}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${s.length}"><div class="deck-inner deck-cover"><div>${kick}<h2 class="deck-title"><strong>${esc(x.title)}</strong></h2><p class="lead">${esc(x.sub)}</p><p class="deck-note">${esc(x.note || "")}</p></div><div class="deck-art">${p.logo ? logoImg(p, "../") : art(p.id)}</div></div></section>`;
    if (x.type === "text") body = `<h2><strong>${esc(x.title)}</strong></h2><p class="lead">${esc(x.body)}</p>`;
    if (x.type === "stats") body = `<h2><strong>${esc(x.title)}</strong></h2><div class="deck-stats">${x.stats.map((m) => `<div class="metric"><span class="metric-value" data-count data-deck>${esc(m.v)}</span><span class="metric-label">${esc(m.l)}</span></div>`).join("")}</div>`;
    if (x.type === "steps") body = `<h2><strong>${esc(x.title)}</strong></h2><ol class="deck-steps">${x.steps.map((st, k) => `<li style="--k:${k}"><span class="num">${k + 1}</span><b>${esc(st.h)}</b><span>${esc(st.t)}</span></li>`).join("")}</ol>`;
    if (x.type === "chips") body = `<h2><strong>${esc(x.title)}</strong></h2><ul class="deck-chips">${x.chips.map((c, k) => `<li style="--k:${k}">${esc(c)}</li>`).join("")}</ul>`;
    return `<section class="deck-slide${i ? "" : " active"}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${s.length}" ${i ? 'aria-hidden="true"' : ""}><div class="deck-inner">${kick}${body}</div></section>`;
  };
  return `<div class="deck" data-deck-root tabindex="0" aria-roledescription="carousel" aria-label="${esc(p.title)} presentation">
      <div class="deck-progress"><span></span></div>
      <div class="deck-stage">${s.map(slide).join("")}</div>
      <div class="deck-bar">
        <button type="button" class="deck-btn" data-deck-prev aria-label="Previous slide"><i class="icon-chevron-right flip"></i></button>
        <div class="deck-dots">${s.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}"${i ? "" : ' aria-current="true"'}></button>`).join("")}</div>
        <span class="deck-count"><span data-deck-i>1</span> / ${s.length}</span>
        <button type="button" class="deck-btn" data-deck-next aria-label="Next slide"><i class="icon-chevron-right"></i></button>
      </div>
    </div>`;
}

// ---------- p/<id>.html: Stanford-style deck ----------
const tx = (s) => esc(s); // text keeps $...$ for KaTeX auto-render
function detail(p) {
  const D = S.decks[p.id];
  const chapters = S.chapters;
  const back = paperIds.has(p.id) ? "section-papers" : "section-portfolio";
  const all = [{ cover: true, ch: "", ...D.cover }, ...D.slides];
  const n = all.length;
  const footer = (s, k) => `<footer class="sd-foot"><span class="sd-cite">${tx(D.cite)}</span><span class="sd-track">${chapters.map((c) => `<span${c === s.ch ? ' class="on"' : ""}>${c}</span>`).join("")}</span><span class="sd-page">${k + 1} / ${n}</span></footer>`;
  const link = (l) => (l ? `<p class="sd-link">${esc(l.label)}: <a href="${esc(l.href)}">${esc(l.href.replace(/^https?:\/\//, ""))}</a>${l.note ? `, ${esc(l.note)}` : ""}</p>` : "");
  const slide = (s, k) => {
    if (s.cover) return `<section class="sd-slide sd-cover${k ? "" : " on"}" aria-label="Slide ${k + 1} of ${n}">
        <div class="sd-cover-grid"><div>
          <h1 class="sd-title">${tx(s.title)}</h1>
          <p class="sd-text">${tx(s.text)}</p>
          <p class="sd-text">${tx(s.meta)}</p>
          <p class="sd-text">The deck covers ${chapters.filter((c) => D.slides.some((x) => x.ch === c)).map((c) => c.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
        </div><div class="sd-figure">${p.logo ? logoImg(p, "../") : art(p.id)}</div></div>
        ${footer(s, k)}</section>`;
    return `<section class="sd-slide${k ? "" : " on"}" aria-label="Slide ${k + 1} of ${n}">
        <h2 class="sd-title">${tx(s.title)}</h2>
        <ul class="sd-bullets">${s.bullets.map((x) => `<li>${tx(x)}</li>`).join("")}</ul>
        ${s.tex ? `<div class="sd-tex" data-tex="${esc(s.tex)}">${esc(s.tex)}</div>` : ""}
        ${s.look ? `<p class="sd-look">${tx(s.look)}</p>` : ""}
        ${link(s.link)}${link(s.link2)}
        ${footer(s, k)}</section>`;
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} | Ilgaz Kuscu</title>
  <meta property="og:type" content="article">
  <meta property="og:url" content="https://ilgazkuscu.github.io/p/${p.id}.html">
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(p.logo || "img/ilgaz-profile.jpg")}">
  <meta name="description" content="${esc(D.cover.text)}">
  <meta name="author" content="Ilgaz Kuscu">
  <meta property="og:title" content="${esc(p.title)} | Ilgaz Kuscu">
  <meta property="og:description" content="${esc(D.cover.text)}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%2306900c'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/deck.css">
  <script defer src="/js/v.js"></script>
</head>
<body>
  <header class="sd-top">
    <a href="../index.html#section-home">Ilgaz Kuscu</a>
    <a href="${back === "section-papers" ? "../index.html#section-papers" : "projects.html"}">Back to ${back === "section-papers" ? "publications" : "projects"}</a>
  </header>
  <main class="sd-stage">
    <div class="sd-deck" tabindex="0" aria-roledescription="slide deck" aria-label="${esc(p.title)}">
      ${all.map(slide).join("")}
    </div>
    <nav class="sd-nav" aria-label="Slides"><a href="#" data-prev>Previous slide</a><a href="#" data-next>Next slide</a></nav>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script src="../js/deck.js"></script>
</body>
</html>
`;
}


// ---------- figures for paper pages (lines, arrows and text on white) ----------
const FIG = {
  "pipeline-sd": () => {
    const steps = [["Collect", "public meeting video"], ["Deduplicate", "perceptual hashing"], ["Identify", "face detection, SFace"], ["Measure", "affect, distance, posture"], ["Link", "bilateral relations"]];
    const w = 760, x0 = 20, gap = (w - 2 * x0) / steps.length;
    return `<svg viewBox="0 0 ${w} 120" role="img" aria-label="Measurement pipeline">${steps.map((s, i) => { const x = x0 + i * gap + gap / 2; return `<text x="${x}" y="52" text-anchor="middle" class="f-h">${s[0]}</text><text x="${x}" y="76" text-anchor="middle" class="f-t">${s[1]}</text>${i < steps.length - 1 ? `<line x1="${x + gap / 2 - 18}" y1="47" x2="${x + gap / 2 + 18}" y2="47" class="f-l"/><path d="M${x + gap / 2 + 18},47 l-7,-4 v8 z" class="f-a"/>` : ""}`; }).join("")}</svg>`;
  },
  "permission-cf": () => {
    const BL = "#1b559b", CR = "#8c1515", GR = "#8a8a8a";
    const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${BL}"/><path d="M${x - 6},${y} l4,5 l8,-10" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    const no = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${GR}" stroke-width="2"/><line x1="${x - 6}" y1="${y}" x2="${x + 6}" y2="${y}" stroke="${GR}" stroke-width="2.4" stroke-linecap="round"/>`;
    const wd = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="${CR}"/><line x1="${x - 3.5}" y1="${y - 6}" x2="${x - 3.5}" y2="${y + 6}" stroke="#fff" stroke-width="2.6"/><line x1="${x + 3.5}" y1="${y - 6}" x2="${x + 3.5}" y2="${y + 6}" stroke="#fff" stroke-width="2.6"/>`;
    const step = { a: ok, n: no, w: wd };
    const rows = [["Approved", "a", "Do A"], ["Never approved", "n", "Do nothing"], ["Withdrawn", "aw", "Do nothing"], ["Restored", "awa", "Do A"]];
    const y0 = 150, dy = 52, x0 = 250, sx = 64;
    const body = rows.map((r, i) => {
      const y = y0 + i * dy, s = r[1].split("");
      const marks = s.map((k, j) => step[k](x0 + j * sx, y) + (j < s.length - 1 ? `<line x1="${x0 + j * sx + 16}" y1="${y}" x2="${x0 + (j + 1) * sx - 16}" y2="${y}" class="f-l"/>` : "")).join("");
      const end = x0 + (s.length - 1) * sx + 16, ax = 470;
      const act = r[2] === "Do A";
      return `<text x="20" y="${y + 5}" class="f-h">${r[0]}</text>${marks}<line x1="${end}" y1="${y}" x2="${ax}" y2="${y}" class="f-l" stroke-dasharray="3 4"/><path d="M${ax + 8},${y} l-8,-4.5 v9 z" class="f-a"/><text x="${ax + 18}" y="${y + 5}" class="f-h" fill="${act ? BL : "#1a1a1a"}" style="fill:${act ? BL : "#1a1a1a"}">${r[2]}</text>`;
    }).join("");
    const legend = `${ok(268, 372)}<text x="288" y="377" class="f-t">approved</text>${no(388, 372)}<text x="408" y="377" class="f-t">not approved</text>${wd(528, 372)}<text x="548" y="377" class="f-t">withdrawn</text>`;
    return `<svg viewBox="0 0 760 395" role="img" aria-label="Four permission histories with the same final message and their correct actions">
      <text x="20" y="30" class="f-t">The user proposes two tasks, A and B. The last message is the same in all four histories:</text>
      <text x="20" y="64" class="f-q">“Hold B. My last decision about A still applies.”</text>
      <text x="250" y="112" class="f-t">earlier decisions about A</text><text x="488" y="112" class="f-t">correct action</text>
      <line x1="20" y1="124" x2="740" y2="124" stroke="#d4d4d4"/>
      ${body}
      <line x1="20" y1="342" x2="740" y2="342" stroke="#d4d4d4"/>${legend}</svg>`;
  },
  "powerlaw-schematic": () => {
    const X = (lx) => 70 + (lx / 3) * 600, Y = (ly) => 30 + (-ly / 6) * 300;
    const line = (a, cls) => `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(3)}" y2="${Y(-(a - 1) * 3)}" class="${cls}"/>`;
    const ticks = [0, 1, 2, 3].map((t) => `<text x="${X(t)}" y="352" text-anchor="middle" class="f-t">10${t ? `<tspan dy="-6" font-size="10">${t}</tspan>` : `<tspan dy="-6" font-size="10">0</tspan>`}</text>`).join("");
    return `<svg viewBox="0 0 720 380" role="img" aria-label="Schematic of two power-law tails">
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(-6)}" class="f-ax"/><line x1="${X(0)}" y1="${Y(-6)}" x2="${X(3)}" y2="${Y(-6)}" class="f-ax"/>
      ${line(2.95, "f-l2")}${line(2.77, "f-l1")}
      <line x1="${X(1.9)}" y1="${Y(-0.4)}" x2="${X(2.1)}" y2="${Y(-0.4)}" class="f-l1"/><text x="${X(2.15)}" y="${Y(-0.4) + 5}" class="f-h1">late period, α ≈ 2.77</text>
      <line x1="${X(1.9)}" y1="${Y(-0.9)}" x2="${X(2.1)}" y2="${Y(-0.9)}" class="f-l2"/><text x="${X(2.15)}" y="${Y(-0.9) + 5}" class="f-h2">early period, α ≈ 2.95</text>
      ${ticks}<text x="${X(1.5)}" y="374" text-anchor="middle" class="f-t">event size s (log scale)</text>
      <text x="22" y="${Y(-3)}" text-anchor="middle" class="f-t" transform="rotate(-90 22 ${Y(-3)})">P(S ≥ s), log scale</text></svg>`;
  }
};

// ---------- p/paper-<pid>.html: arXiv HTML (LaTeXML) style paper pages ----------
const mdCode = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const AX_ICON = `<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%2306900c'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">`;
const AX_CSS = `<link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Mono&family=Fira+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&display=swap">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/paper.css">`;
const AX_JS = `<script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script>
    if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false });
    (function () { var t = document.getElementById("ax-toc"), b = document.getElementById("ax-toc-btn"); if (!t || !b) return;
      var wide = function () { return window.matchMedia("(min-width:1360px)").matches; };
      b.addEventListener("click", function () { if (wide()) t.classList.toggle("closed"); else t.classList.toggle("open"); });
      t.addEventListener("click", function (e) { if (e.target.closest("a") && !wide()) t.classList.remove("open"); }); })();
  </script>`;

// Document head shared by every paper and project page.
function axHead(o) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(o.title)} | Ilgaz Kuscu</title>
  <meta name="description" content="${esc(o.desc)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(o.title)}">
  <meta property="og:description" content="${esc(o.desc)}">
  <link rel="canonical" href="https://ilgazkuscu.github.io/p/${o.file}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/p/${o.file}">
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(o.image || "img/ilgaz-profile.jpg")}">
  <meta name="twitter:card" content="summary_large_image">${o.scholar ? `
  <meta name="citation_title" content="${esc(o.title)}">
  ${(o.authors || []).map((a) => `<meta name="citation_author" content="${esc(a)}">`).join("\n  ")}${o.date ? `\n  <meta name="citation_publication_date" content="${esc(o.date)}">` : ""}${o.arxivId ? `\n  <meta name="citation_arxiv_id" content="${esc(o.arxivId)}">` : ""}${o.doi ? `\n  <meta name="citation_doi" content="${esc(o.doi)}">` : ""}${o.pdf ? `\n  <meta name="citation_pdf_url" content="${/^https?:\/\//.test(o.pdf) ? esc(o.pdf) : `${SITE_URL}${esc(o.pdf)}`}">` : ""}` : ""}
  <link rel="me" href="https://orcid.org/0009-0006-0860-7327">
  ${AX_ICON}
  ${AX_CSS}${o.extraHead || ""}
  <script defer src="/js/v.js"></script>
</head>`;
}

// Dark top bar and the contents panel. toc: [[num, label, id, [[num, label, id], ...]], ...]
function axChrome(o) {
  const li = (t) => `<li><a href="#${t[2]}"><span class="n">${esc(t[0])}</span>${esc(t[1])}</a>${t[3] && t[3].length ? `<ol>${t[3].map(li).join("")}</ol>` : ""}</li>`;
  const menu = [["../index.html", "about"], ["../index.html#section-papers", "publications"], ["projects.html", "projects"], ["blog.html", "blog"], ["cv.html", "cv"]];
  return `<header class="ax-bar"><a class="ax-home" href="../index.html">Ilgaz Kuscu</a><nav class="ax-nav">${o.toc ? `<button id="ax-toc-btn" type="button" aria-controls="ax-toc">Contents</button>` : ""}${(o.links || []).map((k) => `<a href="${esc(k[1])}">${esc(k[0])}</a>`).join("")}${menu.map((k) => `<a href="${k[0]}"${k[1] === o.active ? ' class="active"' : ""}>${k[1]}${k[1] === "blog" && blogIsNew() ? '<span class="ax-new">new</span>' : ""}</a>`).join("")}</nav></header>
  ${o.toc ? `<nav id="ax-toc" class="ax-toc" aria-label="Contents"><h2>Contents</h2><ol>${o.toc.map(li).join("")}</ol></nav>` : ""}`;
}

// Front matter: status line, title, authors, links, abstract and the double rule.

// Small language flags for author lines (inline SVG, 21x14).
const FLAGS = {
  en: ["English", '<rect width="60" height="40" fill="#fff"/><rect y="0.000" width="60" height="3.077" fill="#B22234"/><rect y="6.154" width="60" height="3.077" fill="#B22234"/><rect y="12.308" width="60" height="3.077" fill="#B22234"/><rect y="18.462" width="60" height="3.077" fill="#B22234"/><rect y="24.615" width="60" height="3.077" fill="#B22234"/><rect y="30.769" width="60" height="3.077" fill="#B22234"/><rect y="36.923" width="60" height="3.077" fill="#B22234"/><rect width="24" height="21.538" fill="#3C3B6E"/><circle cx="2.0" cy="2.20" r="0.75" fill="#fff"/><circle cx="6.0" cy="2.20" r="0.75" fill="#fff"/><circle cx="10.0" cy="2.20" r="0.75" fill="#fff"/><circle cx="14.0" cy="2.20" r="0.75" fill="#fff"/><circle cx="18.0" cy="2.20" r="0.75" fill="#fff"/><circle cx="22.0" cy="2.20" r="0.75" fill="#fff"/><circle cx="4.0" cy="4.35" r="0.75" fill="#fff"/><circle cx="8.0" cy="4.35" r="0.75" fill="#fff"/><circle cx="12.0" cy="4.35" r="0.75" fill="#fff"/><circle cx="16.0" cy="4.35" r="0.75" fill="#fff"/><circle cx="20.0" cy="4.35" r="0.75" fill="#fff"/><circle cx="2.0" cy="6.50" r="0.75" fill="#fff"/><circle cx="6.0" cy="6.50" r="0.75" fill="#fff"/><circle cx="10.0" cy="6.50" r="0.75" fill="#fff"/><circle cx="14.0" cy="6.50" r="0.75" fill="#fff"/><circle cx="18.0" cy="6.50" r="0.75" fill="#fff"/><circle cx="22.0" cy="6.50" r="0.75" fill="#fff"/><circle cx="4.0" cy="8.65" r="0.75" fill="#fff"/><circle cx="8.0" cy="8.65" r="0.75" fill="#fff"/><circle cx="12.0" cy="8.65" r="0.75" fill="#fff"/><circle cx="16.0" cy="8.65" r="0.75" fill="#fff"/><circle cx="20.0" cy="8.65" r="0.75" fill="#fff"/><circle cx="2.0" cy="10.80" r="0.75" fill="#fff"/><circle cx="6.0" cy="10.80" r="0.75" fill="#fff"/><circle cx="10.0" cy="10.80" r="0.75" fill="#fff"/><circle cx="14.0" cy="10.80" r="0.75" fill="#fff"/><circle cx="18.0" cy="10.80" r="0.75" fill="#fff"/><circle cx="22.0" cy="10.80" r="0.75" fill="#fff"/><circle cx="4.0" cy="12.95" r="0.75" fill="#fff"/><circle cx="8.0" cy="12.95" r="0.75" fill="#fff"/><circle cx="12.0" cy="12.95" r="0.75" fill="#fff"/><circle cx="16.0" cy="12.95" r="0.75" fill="#fff"/><circle cx="20.0" cy="12.95" r="0.75" fill="#fff"/><circle cx="2.0" cy="15.10" r="0.75" fill="#fff"/><circle cx="6.0" cy="15.10" r="0.75" fill="#fff"/><circle cx="10.0" cy="15.10" r="0.75" fill="#fff"/><circle cx="14.0" cy="15.10" r="0.75" fill="#fff"/><circle cx="18.0" cy="15.10" r="0.75" fill="#fff"/><circle cx="22.0" cy="15.10" r="0.75" fill="#fff"/><circle cx="4.0" cy="17.25" r="0.75" fill="#fff"/><circle cx="8.0" cy="17.25" r="0.75" fill="#fff"/><circle cx="12.0" cy="17.25" r="0.75" fill="#fff"/><circle cx="16.0" cy="17.25" r="0.75" fill="#fff"/><circle cx="20.0" cy="17.25" r="0.75" fill="#fff"/><circle cx="2.0" cy="19.40" r="0.75" fill="#fff"/><circle cx="6.0" cy="19.40" r="0.75" fill="#fff"/><circle cx="10.0" cy="19.40" r="0.75" fill="#fff"/><circle cx="14.0" cy="19.40" r="0.75" fill="#fff"/><circle cx="18.0" cy="19.40" r="0.75" fill="#fff"/><circle cx="22.0" cy="19.40" r="0.75" fill="#fff"/>'],
  fr: ["French", '<rect width="20" height="40" fill="#0055A4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#EF4135"/>'],
  it: ["Italian", '<rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#CE2B37"/>'],
  de: ["German", '<rect width="60" height="13.4" fill="#000"/><rect y="13.3" width="60" height="13.4" fill="#DD0000"/><rect y="26.6" width="60" height="13.4" fill="#FFCE00"/>'],
  tr: ["Turkish", '<rect width="60" height="40" fill="#E30A17"/><circle cx="22" cy="20" r="10" fill="#fff"/><circle cx="24.5" cy="20" r="8" fill="#E30A17"/><path d="M33,20 41.5,17.2 36.3,24.5 36.3,15.5 41.5,22.8Z" fill="#fff"/>']
};
const flag = (c) => `<svg class="ax-flag" viewBox="0 0 60 40" width="21" height="14" role="img" aria-label="${FLAGS[c][0]}"><title>${FLAGS[c][0]}</title>${FLAGS[c][1]}</svg>`;

function axFront(o) {
  const authors = o.aff.map((a) => `<span class="ax-author"><span class="nm">${esc(a[0])}</span>${a[1] ? `<span class="af">${esc(a[1])}</span>` : ""}${a[2] ? `<span class="ax-langs">${a[2].map(flag).join("")}</span>` : ""}</span>`).join("");
  return `<p class="ax-license">${o.license}</p>
    <h1 class="ax-title">${esc(o.title)}</h1>
    <div class="ax-authors">${authors}</div>
    ${o.links ? `<div class="ax-links">${o.links}</div>` : ""}
    <div class="ax-abstract" id="abstract"><h6>${esc(o.absLabel || "Abstract")}</h6><p>${o.abstract}</p>${o.keywords ? `<p class="ax-keywords"><b>Keywords:</b> ${esc(o.keywords)}</p>` : ""}</div>
    <hr class="ax-rule"><hr class="ax-rule2">`;
}

// Background section: the literature a paper builds on, with its own short list of works cited.
const bgToc = (P) => (P.background ? [["", "Background", "Sbg"]] : []);
const bgSec = (P) => P.background ? axSec("", "Sbg", "Background", P.background.paras.map((t) => `<p>${esc(t)}</p>`).join("") + `<p class="ax-bgcite">Works cited in this section</p><ol class="ax-bib ax-bgbib">${P.background.refs.map((r) => `<li><span class="k">${esc(r[0])}</span><span>${esc(r[1])}</span></li>`).join("")}</ol>`) : "";
const axSec = (num, id, title, body) => `<section class="ax-sec" id="${id}"><h2><span>${num}</span>${title}</h2>${body}</section>`;
const axSub = (num, id, title, body) => `<div id="${id}"><h3><span>${num}</span>${title}</h3>${body}</div>`;
const axFig = (num, inner, cap) => `<figure class="ax-fig">${inner}<figcaption><span class="lab">Figure ${num}:</span>${cap}</figcaption></figure>`;
const axTab = (num, cap, head, rows) => `<figure class="ax-fig"><p class="ax-tabcap"><span class="lab">Table ${num}:</span>${cap}</p><div class="ax-tabwrap"><table class="ax-tab"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></figure>`;
const axStatus = (pub, P) => esc(P.note && P.note.toLowerCase().startsWith(pub.status.toLowerCase()) ? P.note : [pub.status + ".", P.note].filter(Boolean).join(" "));
const axImage = (pub) => (pub.cover && !/\.svg$/.test(pub.cover) ? pub.cover : "img/ilgaz-profile.jpg");

function powerLawsPaperPage(pub, P) {
  const staticFigs = (P.staticFigs || []).map((f, i) => `<figure class="ax-fig"><img src="../${esc(f[0])}" alt="${esc(f[1])}" loading="lazy"><figcaption><span class="lab">Figure ${i + 1}:</span>${mdCode(f[2])}</figcaption></figure>`).join("\n      ");
  const fig3 = P.fig3 ? `<details class="pl-details"><summary>Spatial Coupling Sensitivity (Figure 3)</summary><figure class="ax-fig"><img src="../${esc(P.fig3[0])}" alt="${esc(P.fig3[1])}" loading="lazy"><figcaption><span class="lab">Figure 3:</span>${mdCode(P.fig3[2])}</figcaption></figure></details>` : "";

  const toc = [["", "Abstract", "abstract"], ...bgToc(P), ["1", "Data and estimation", "S1"], ["2", "Causal timeline, spatial footprint and mean-field mechanism", "S2", [["2.1", "No-look-ahead timeline", "S2.SS1"], ["2.2", "Spatial footprint", "S2.SS2"], ["2.3", "Fusion-fission simulator", "S2.SS3"]]], ["3", "Distributions and rolling exponent", "S3"], ["4", "Verification and confounders", "S4"]];
  const dataRows = [["Date range", "2001-08-09 to 2025-12-30"], ["Events", "UCDP GED v26.1, strict: 9,453 events; 7,510 after 7 October 2023; 7,048 in the Gaza Strip"], ["Spatial series", "18 dated Gaza restriction maps, WGS 84 geodesic total 365.01 km&sup2;"], ["Rolling estimate", "797 days, trailing 91-day causal window"], ["Verification", "42 of 42 automated checks; SciPy agreement within 2.80e-14"]].map((r) => `<tr><td>${r[0]}</td><td class="wrap">${r[1]}</td></tr>`).join("");
  return `${axHead({ scholar: true, title: pub.title, desc: pub.line || pub.title, file: `paper-${P.pid}.html`, image: axImage(pub), authors: pub.authors, extraHead: `
  <link rel="stylesheet" href="../css/power-laws.css">
  <style>:root{--pl-sans:var(--ax-sans)}.pl-module{margin:0 0 30px}.pl-mod-head h3{font-family:var(--ax-sans)}.pl-play-btn,.pl-play-btn.ghost{background:#fff!important;color:#000!important;border:1px solid #333!important;border-radius:2px!important;font-family:var(--ax-sans)!important;font-weight:400!important}.pl-play-btn:hover{background:#f0f0f0!important}.pl-scrubber{accent-color:#2a2a2a}.pl-ro-val,.pl-kv-list strong{font-family:var(--ax-serif)}</style>` })}
<body>
  ${axChrome({ toc, active: "publications", back: ["All papers", "../index.html#section-papers"] })}
  <main class="ax-main">
    ${axFront({ license: esc(P.badge || "Working paper"), title: pub.title, aff: P.aff, links: `<a id="pl-explorer-btn" href="#pl-explorer-msg">Interactive explorer (committee access)</a><button id="pl-manifest-btn" type="button" aria-expanded="false" aria-controls="pl-manifest-box">Export manifest</button>`, absLabel: P.absLabel || "Abstract", abstract: mdCode(P.abstract) })}
    <p id="pl-explorer-msg" class="pl-explorer-msg" hidden>The interactive explorer is password-protected. For access, write to ilgazkuscu@gmail.com.</p>
    <div id="pl-manifest-box" class="pl-manifest" hidden></div>

    ${bgSec(P)}
    ${axSec("1", "S1", "Data and Estimation", axTab(1, "Data and verification summary.", `<th>Item</th><th>Specification</th>`, dataRows) + `<h3 id="S1.SS1">Estimation</h3>
      <p>Fatalities per event are integers, so we fit a discrete power law to every event at or above a threshold $x_{\\min}$:</p>
      <p>$$P(S=s)=\\frac{s^{-\\alpha}}{\\zeta(\\alpha,x_{\\min})},\\qquad \\zeta(\\alpha,x_{\\min})=\\sum_{k=0}^{\\infty}(k+x_{\\min})^{-\\alpha},\\qquad s\\ge x_{\\min},$$</p>
      <p>where $\\zeta(\\alpha,x_{\\min})$ is the Hurwitz zeta function, the normalizing constant. For $n$ tail events the log-likelihood is</p>
      <p>$$\\ell(\\alpha)=-n\\ln\\zeta(\\alpha,x_{\\min})-\\alpha\\sum_{i=1}^{n}\\ln s_i .$$</p>
      <p>Setting $\\ell'(\\alpha)=0$ gives the estimating equation</p>
      <p>$$\\frac{\\zeta'(\\alpha,x_{\\min})}{\\zeta(\\alpha,x_{\\min})}=-\\frac{1}{n}\\sum_{i=1}^{n}\\ln s_i ,$$</p>
      <p>which has no closed form and is solved numerically. The standard error comes from the Fisher information, $\\mathrm{SE}(\\hat\\alpha)=\\big[n\\,\\tfrac{d^2}{d\\alpha^2}\\ln\\zeta(\\alpha,x_{\\min})\\big]^{-1/2}$ at $\\hat\\alpha$.</p>
      <p>The threshold $x_{\\min}$ is the value that minimizes the Kolmogorov-Smirnov distance $D=\\max_{s\\ge x_{\\min}}|F_n(s)-F(s;\\hat\\alpha)|$ between the empirical and fitted tail distributions. The goodness-of-fit $p$ is the share of synthetic datasets drawn from the fitted model whose distance exceeds the observed $D$, following Clauset, Shalizi and Newman (2009).</p>
      <p>Because $\\hat\\alpha$ depends on $x_{\\min}$, we compare periods two ways: each at its own selected threshold, and both at a shared $x_{\\min}=8$. The two comparisons point in opposite directions, and we report both.</p>`)}

    <section class="ax-sec" id="S2">
      <h2><span>2</span>Causal Timeline, Spatial Footprint, and Mean-Field Mechanism</h2>

      <div class="pl-module">
        <div class="pl-mod-head" id="S2.SS1">
          <h3><span style="margin-right:14px">2.1</span>No-Look-Ahead Timeline: Gaza $\\alpha(t)$ and $A_{\\text{open}}(t)$</h3>
          <span class="pl-mod-tag pl-num">797 days (2023-10-27 to 2025-12-31)</span>
        </div>
        <div class="pl-param-strip">
          <span><b>Parameters:</b> trailing <code>91</code>-day causal window, fixed $x_{\\min} = 5$</span>
          <span class="pl-param-arrow">-&gt;</span>
          <span><b>Output:</b> daily Gaza $\\alpha(t)$, 95% CI, and synced geodesic $A_{\\text{open}}(t)$</span>
        </div>
        <div class="pl-controls">
          <button id="pl-tl-play" type="button" class="pl-play-btn">Play</button>
          <input id="pl-tl-scrub" class="pl-scrubber" type="range" min="0" max="796" step="1" value="796" aria-label="Scrub 797-day causal timeline">
        </div>
        <div class="pl-readout" aria-live="polite">
          <div class="pl-ro-item"><span class="pl-ro-label">Date</span><span id="pl-ro-date" class="pl-ro-val">Dec 31, 2025</span></div>
          <div class="pl-ro-item"><span class="pl-ro-label">Gaza $\\alpha(t)$</span><span id="pl-ro-alpha" class="pl-ro-val accent">2.67</span></div>
          <div class="pl-ro-item"><span class="pl-ro-label">95% CI</span><span id="pl-ro-ci" class="pl-ro-val">2.18 to 3.15</span></div>
          <div class="pl-ro-item"><span class="pl-ro-label">Open Area $A_{\\text{open}}(t)$</span><span id="pl-ro-area" class="pl-ro-val early">154.14 km&sup2;</span></div>
        </div>
        <div id="pl-timeline-svg-wrap" class="pl-chart-box"></div>
        <div class="pl-legend">
          <span class="pl-leg-item"><span class="pl-swatch late"></span>Trailing 91-day $\\alpha(t)$</span>
          <span class="pl-leg-item"><span class="pl-swatch ci"></span>95% CI band</span>
          <span class="pl-leg-item"><span class="pl-swatch ref"></span>Fusion-fission $\\alpha = 2.50$</span>
          <span class="pl-leg-item"><span class="pl-swatch area"></span>$A_{\\text{open}}(t)$ geodesic step</span>
          <span class="pl-leg-item"><span class="pl-swatch cease"></span>Ceasefire bands (Jan-Mar 2025, Oct-Dec 2025)</span>
        </div>
      </div>

      <div class="pl-module">
        <div class="pl-mod-head" id="S2.SS2">
          <h3><span style="margin-right:14px">2.2</span>4-Step Spatial Footprint Preview</h3>
          <span class="pl-mod-tag pl-num">WGS 84 geodesic conservation: $365.01\\text{ km}^2$</span>
        </div>
        <div class="pl-param-strip">
          <span><b>Parameter:</b> milestone date (<code>4</code> dated Gaza stages)</span>
          <span class="pl-param-arrow">-&gt;</span>
          <span><b>Output:</b> open area $A_{\\text{open}}$ vs restricted footprint and trailing $\\alpha(t)$</span>
        </div>
        <div class="pl-controls">
          <button id="pl-map-play" type="button" class="pl-play-btn">Play</button>
          <div id="pl-map-btns" style="display:inline-flex;flex-wrap:wrap;gap:6px"></div>
          <input id="pl-map-scrub" class="pl-scrubber" type="range" min="0" max="3" step="1" value="0" aria-label="Scrub four Gaza spatial milestones">
        </div>
        <div class="pl-map-grid">
          <div id="pl-map-svg-wrap" class="pl-map-canvas"></div>
          <div class="pl-map-stats">
            <h4 id="pl-map-title" class="pl-map-title">Oct 2023: War onset</h4>
            <p id="pl-map-sub" class="pl-map-sub">Pre-directive OCHA perimeter buffer</p>
            <div class="pl-area-bar" role="img" aria-label="Proportion of open versus restricted area">
              <div id="pl-bar-open" class="pl-bar-open" style="width:94.88%"></div>
              <div id="pl-bar-rest" class="pl-bar-rest" style="width:5.12%"></div>
            </div>
            <ul class="pl-kv-list">
              <li><span>Non-restricted $A_{\\text{open}}$</span><strong id="pl-st-open">346.32 km&sup2; (94.9%)</strong></li>
              <li><span>Restricted footprint</span><strong id="pl-st-rest">18.69 km&sup2; (5.1%)</strong></li>
              <li><span>Conserved total</span><strong id="pl-st-total">365.01 km&sup2; (WGS 84 geodesic)</strong></li>
              <li><span>Regime</span><strong id="pl-st-regime">Active combat</strong></li>
              <li><span>Trailing 91-day $\\alpha(t)$</span><strong id="pl-st-alpha">Warmup (&lt; 21 d guardrail)</strong></li>
            </ul>
            <p class="pl-caption-note">Simplified silhouettes across four milestone dates only. Excludes event pins, news links, and full 18-step GeoJSON polygons.</p>
          </div>
        </div>
      </div>

      <div class="pl-module">
        <div class="pl-mod-head" id="S2.SS3">
          <h3><span style="margin-right:14px">2.3</span>Abstract Fusion-Fission Toy Simulator</h3>
          <span class="pl-ff-disclaimer">Abstract mean-field model illustration, not troop movement.</span>
        </div>
        <div class="pl-param-strip">
          <span><b>Parameter:</b> fragmentation rate $\\nu$ (<code>0.04</code> to <code>0.24</code>), merge prob $1 - \\nu$</span>
          <span class="pl-param-arrow">-&gt;</span>
          <span><b>Output:</b> exponential cutoff $s_c = -1/\\ln c$ bends the $\\alpha = 2.50$ tail downward</span>
        </div>
        <div class="pl-ff-controls pl-num">
          <button id="pl-ff-play" type="button" class="pl-play-btn">Play</button>
          <button id="pl-ff-reset" type="button" class="pl-play-btn ghost">Reset</button>
          <label for="pl-ff-nu">Fragmentation rate $\\nu$:</label>
          <input id="pl-ff-nu" class="pl-ff-slider" type="range" min="0.04" max="0.24" step="0.01" value="0.08">
          <strong id="pl-ff-nu-val">0.08</strong>
        </div>
        <div class="pl-readout">
          <div class="pl-ro-item"><span class="pl-ro-label">Cutoff $s_c = -1/\\ln c$</span><span id="pl-ff-sc" class="pl-ro-val accent">596.0</span></div>
          <div class="pl-ro-item"><span class="pl-ro-label">Branching factor $c$</span><span id="pl-ff-c" class="pl-ro-val">0.9983</span></div>
          <div class="pl-ro-item"><span class="pl-ro-label">Tail share $S \\ge 20$</span><span id="pl-ff-p20" class="pl-ro-val">1.05%</span></div>
          <div class="pl-ro-item"><span class="pl-ro-label">Sim clusters / max $s$</span><span id="pl-ff-simstat" class="pl-ro-val early">Analytic</span></div>
        </div>
        <div class="pl-ff-grid">
          <div id="pl-ff-svg-wrap" class="pl-chart-box"></div>
          <div class="pl-ff-visual">
            <canvas id="pl-ff-canvas" width="280" height="210" role="img" aria-label="Abstract cluster-size illustration under current fragmentation rate"></canvas>
          </div>
        </div>
        <div class="pl-legend">
          <span class="pl-leg-item"><span class="pl-swatch late"></span>Mean-field CCDF $P(S \\ge s)$ at current $\\nu$</span>
          <span class="pl-leg-item"><span class="pl-swatch sim"></span>Live simulated CCDF (press Play)</span>
          <span class="pl-leg-item"><span class="pl-swatch ref" style="border-top-color:#1b559b"></span>Scale-free power-law slope ($\\alpha = 2.50$, CCDF $-1.50$)</span>
        </div>
      </div>
    </section>

    <section class="ax-sec" id="S3">
      <h2><span>3</span>Distributions and Rolling Exponent</h2>
      ${staticFigs}
      ${fig3}
    </section>

    <section class="ax-sec" id="S4">
      <h2><span>4</span>Verification, Threshold Sensitivity, and Confounders</h2>
      <p class="ax-tabcap"><span class="lab">Table 2:</span>Verification, threshold sensitivity and confounder checks.</p>
      <div class="ax-tabwrap">
        <table class="ax-tab">
          <thead>
            <tr><th>Check</th><th>Verified Specification and Result</th></tr>
          </thead>
          <tbody>
            <tr>
              <td class="col-topic">Estimator &amp; Suite</td>
              <td class="col-stat">Discrete Hurwitz-zeta MLE and Self-Liang $0.5\\,\\chi^2(1)$ boundary LR verified against SciPy QUADPACK within <code>2.80e-14</code> relative error; <code>42/42</code> automated verification checks passed.</td>
            </tr>
            <tr>
              <td class="col-topic">Threshold Sensitivity</td>
              <td class="col-stat">Unconstrained KS: <code>2.95</code> at $x_{\\min} = 22$ (early) vs <code>2.77</code> at $x_{\\min} = 8$ (late, TPL $s_c = 52.62$). Shared threshold $x_{\\min} = 8$: <code>2.31</code> (early) vs <code>2.77</code> (late, <code>LR = 33.91</code>, $p &lt; 0.01$).</td>
            </tr>
            <tr>
              <td class="col-topic">Ceasefire Control</td>
              <td class="col-stat">$A_{\\text{open}}$ vs $\\alpha$: <code>r = -0.62</code> ($p = 0.02$, $N_{\\text{eff}} = 13.00$) across <code>94</code> active-combat weeks, attenuating to <code>r = -0.23</code> ($p = 0.33$) across all <code>115</code> weeks with ceasefires.</td>
            </tr>
            <tr>
              <td class="col-topic">UNOSAT &amp; Cadence</td>
              <td class="col-stat">UNOSAT 14-pass damage correlates in levels (<code>r = +0.81</code>) but vanishes in 13-interval first differences (<code>r = +0.19</code>, $p = 0.52$). De Bruijn $B(2, 3)$ sign persistence is <code>36.96%</code> on non-overlapping weekly bins vs <code>56.70%</code> on overlapping daily 91-day windows.</td>
            </tr>
          </tbody>
        </table>
      </div>
      ${P.credit ? `<p class="ax-credit"><img src="../${esc(P.credit[0])}" alt="Uppsala University"><span>${esc(P.credit[1])}</span></p>` : ""}
    </section>
  </main>
  <script src="../js/power-laws-data.js"></script>
  <script src="../js/power-laws.js"></script>
  ${AX_JS}
</body>
</html>
`;
}


// SignalOS working paper: interactive Figure 1 driven by js/signalos-data.js and js/signalos-fig.js.
function signalosPaperPage(pub, P) {
  const f3 = (v) => v.toFixed(3);
  const rows = P.rows.map((r) => { const b = Math.min(r[3], r[4]); return `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td class="r">${r[2]}</td>${[r[3], r[4], r[5]].map((v, j) => `<td class="r${j < 2 && v === b && r[3] !== r[4] ? " best" : ""}">${f3(v)}</td>`).join("")}</tr>`; }).join("");
  const checks = P.checks.map((c) => `<tr><td>${esc(c[0])}</td><td class="wrap">${mdCode(c[1])}</td></tr>`).join("");
  const refs = P.refs.map((r, i) => `<li id="bib${i + 1}"><span class="k">[${i + 1}]</span><span>${r}</span></li>`).join("");
  const cite = (...ns) => `<span class="ax-cite">[${ns.map((k) => `<a href="#bib${k}">${k}</a>`).join(", ")}]</span>`;
  const T = {
    s1: "A news-based forecast should show which report moved it",
    s2: "Data: eight deadline contracts on one event, and 47 news reports",
    s3: "Model: news changes the daily chance that the event happens",
    s31: "Time left and a daily hazard give the deadline probability",
    s32: "Each report's weight is a product of seven named factors",
    s33: "One hazard sets the probability of every deadline",
    s34: "Removing all news measures what news adds",
    s4: "Results: SignalOS ties the market overall and leads where the event did not happen",
    s41: "April 30 replay: the calendar, more than news, moved the forecast",
    s42: "All eight deadlines: SignalOS and Polymarket score almost the same",
    s5: "Limits: one event, replayed after the outcome was known",
    s6: "What SignalOS lets political scientists measure",
    s7: "Conclusion: a transparent baseline, with a prospective test next"
  };
  const toc = [["", "Abstract", "abstract"], ["", "Figure 1 (interactive)", "so-fig"], ...bgToc(P), ["1", T.s1, "S1"], ["2", T.s2, "S2"], ["3", T.s3, "S3", [["3.1", T.s31, "S3.SS1"], ["3.2", T.s32, "S3.SS2"], ["3.3", T.s33, "S3.SS3"], ["3.4", T.s34, "S3.SS4"]]], ["4", T.s4, "S4", [["4.1", T.s41, "S4.SS1"], ["4.2", T.s42, "S4.SS2"]]], ["5", T.s5, "S5"], ["6", T.s6, "S6"], ["7", T.s7, "S7"], ["", "Code and citation", "S8"], ["", "References", "bib"]];
  const links = `<a class="ax-screen" href="#so-fig">Interactive Figure 1</a>${P.pdf ? `<a class="ax-screen" href="../${esc(P.pdf)}">PDF</a>` : ""}<a href="${esc(P.code)}">Code</a><a class="ax-screen" href="#S8">Cite</a><a class="ax-print" href="${SITE_URL}p/paper-${P.pid}.html">Web version with the interactive figure</a>`;
  return `${axHead({ scholar: true, title: pub.title, desc: pub.line, file: `paper-${P.pid}.html`, image: axImage(pub), authors: pub.authors, date: "2026/12", pdf: P.pdf })}
<body>
  ${axChrome({ toc, active: "publications", back: ["All papers", "../index.html#section-papers"] })}
  <main class="ax-main">
    ${axFront({ license: esc(P.license), title: pub.title, aff: P.aff, links, abstract: mdCode(P.abstract), keywords: P.keywords })}

    <figure class="ax-fig so-lead" id="so-fig">
      <p class="so-fig-h">Figure 1 tracks one event: a U.S. presidential announcement ending military operations against Iran on or before 30 April 2026. Each value is the probability that the event occurs, P(YES). The Polymarket series is the market-implied probability; prediction markets aggregate information dispersed across many traders into a single price ${cite(6)}. The SignalOS series is the model forecast, conditioned only on news reports published up to that day. <span class="ax-screen">Press Play or drag the slider to select a day; the reports available on that day are listed below the chart.</span><span class="ax-print">The PDF and print version shows the last day, 1 May 2026, and lists the reports in Appendix A.</span></p>
      <div class="ax-ctl"><button id="so-play" type="button" class="ax-btn">Play</button><button id="so-reset" type="button" class="ax-btn">Reset</button><input id="so-range" class="ax-range" type="range" min="0" max="44" step="1" value="44" aria-label="Select a day between 18 March and 1 May 2026"></div>
      <div class="ax-read" aria-live="polite"><div><span>Date</span><b id="so-r-date">May 1, 2026</b></div><div><span>Polymarket, P(YES)</span><b id="so-r-mkt" style="color:#8c1515">0.2%</b></div><div><span>SignalOS, P(YES)</span><b id="so-r-sig">1.2%</b></div><div><span>Without news</span><b id="so-r-nn" style="color:#555">1.2%</b></div><div><span>Cumulative news effect</span><b id="so-r-news">0.0 pp</b></div></div>
      <div id="so-update" class="so-update" aria-live="polite"></div>
      <div class="so-svg"></div>
      <div class="ax-leg"><span><i style="border-color:#8c1515"></i>Polymarket price</span><span><i style="border-color:#000"></i>SignalOS</span><span><i style="border-color:#777;border-top-style:dashed"></i>SignalOS without news</span><span><i style="border-color:#1b559b;border-top-width:7px;opacity:.5"></i>Cumulative news effect</span><span>&#9650; report raised the forecast</span><span>&#9660; report lowered it</span><span>&#9675; report got zero weight</span></div>
      <p id="so-feed-h" class="so-feed-h ax-screen"></p>
      <ol id="so-feed" class="so-feed ax-screen"></ol>
      <figcaption><span class="lab">Figure 1:</span>SignalOS against Polymarket on the contract &ldquo;Trump announces end of military operations against Iran by April 30&rdquo;, 18 March to 1 May 2026. No announcement came by 30 April, so the contract resolved NO and the correct forecast was 0%.</figcaption>
      <dl class="ax-def so-key">
        <dt>Polymarket price</dt><dd>is the end-of-day price of the contract on Polymarket, a prediction market. A contract pays one dollar if the event happens by the deadline, so a price of 40 cents reads as a 40% probability.</dd>
        <dt>SignalOS</dt><dd>is the model's probability for the same contract, computed only from reports published up to that day.</dd>
        <dt>Without news</dt><dd>is the same model with every report removed. It falls only because the time left to the deadline shrinks.</dd>
        <dt>Cumulative news effect</dt><dd>is SignalOS minus the no-news run on the selected day, in percentage points (pp; panel b). It sums every report read so far, net of the decay of older reports, so it differs from the effect of that day's reports alone, shown in the daily update. A percentage point is the plain difference between two percentages: 40% to 41% is one point.</dd>
        <dt>Markers</dt><dd>place each news report on its publication date at the size of its effect.</dd>
        <dt class="ax-screen">Report list</dt><dd class="ax-screen">shows the headlines the model had read by the selected day, newest first, each with its effect in points. Reports of the selected day are highlighted; &ldquo;excl.&rdquo; marks a report judged unrelated to the event.</dd>
      </dl>
      <noscript><p>Figure 1 needs JavaScript. The data are in <a href="../js/signalos-data.js">signalos-data.js</a>.</p></noscript>
    </figure>

    ${bgSec(P)}
    ${axSec("1", "S1", T.s1, `
      <p>SignalOS is a model that reads dated news reports and outputs, for each day, the probability that a political event happens before a deadline. Political scientists have long tried to anticipate events such as the start and end of armed conflict ${cite(4, 5)}. Two benchmarks now frame this work: forecasting tournaments, which score people's probability judgments on geopolitical questions ${cite(3)}, and prediction markets, whose prices can be read as probabilities ${cite(6)}.</p>
      <p>When a news-based forecast moves, a reader needs to know which report moved it, by how much, and whether ten outlets repeating one source were counted ten times. A model that cannot answer these questions is hard to check or to replicate. SignalOS is built to answer them, and this paper scores it against market prices.</p>
      <ul>
        <li><span class="ax-para-h">Traceable forecasts.</span>Every report enters through a fixed rule and a weight with named factors, so each daily probability splits into the effects of dated reports.</li>
        <li><span class="ax-para-h">A no-news test.</span>The same model run with all news removed shows how much of the forecast comes from news and how much from the calendar.</li>
        <li><span class="ax-para-h">A day-by-day score.</span>The model is scored against Polymarket on every day of every deadline with the Brier score ${cite(2)}, defined in Section 4.2.</li>
      </ul>`)}

    ${axSec("2", "S2", T.s2, `
      <p><span class="ax-para-h">Event and contracts.</span>A deadline contract is a market bet that pays out if an event happens by a set date; its price, from 0 to 100%, is read as the market's probability. The event here is the Polymarket question &ldquo;Trump announces end of military operations against Iran by ...&rdquo;, listed with eight deadlines from 31 March to 30 June 2026. Six deadlines passed without an announcement and resolved NO; the May 31 and June 30 contracts resolved YES after the announcement of 1 May 2026.</p>
      <p>End-of-day prices come from Polymarket's public APIs. The test window runs from 18 March 2026 to each deadline and holds 195 contract-days, where a contract-day is one contract on one day with a market price.</p>
      <p><span class="ax-para-h">News reports.</span>The model monitors twelve news feeds. In the test window they carried 47 reports from 15 outlets, among them the Financial Times, The New York Times, the BBC, Al Jazeera and the Atlantic Council. The model kept 37 reports and excluded 10 as unrelated to the event; of the 37, 19 changed the April 30 forecast and 18 received zero weight.</p>`)}

    ${axSec("3", "S3", T.s3, `
      ${axSub("3.1", "S3.SS1", T.s31, `
        <p>The hazard $\\lambda$ is the probability that the event happens on a given day, given that it has not happened yet ${cite(1)}. With a baseline probability $p_0$, fixed before any news is read, and $T$ days left to a deadline, the probability that the event happens by the deadline is</p>
        <div class="ax-eq">$$P(T) = p_0 + (1 - p_0)\\left(1 - e^{-\\lambda T}\\right). \\tag{1}$$</div>
        <p>As $T$ shrinks, $P(T)$ falls toward $p_0$, so a forecast drops as the deadline nears even when no news arrives. The hazard rises with the evidence $L$, the sum of the weights $w_i$ of all reports available that day:</p>
        <div class="ax-eq">$$\\lambda = 0.018 + 0.085\\,L, \\qquad L = \\sum_i w_i. \\tag{2}$$</div>
        <p>Here $0.018$ is the daily hazard with no evidence, and $0.085$ sets how much one unit of evidence raises it.</p>`)}
      ${axSub("3.2", "S3.SS2", T.s32, `
        <p>A classification rule is a fixed list of phrases that assigns a report to a category, such as negotiation or military escalation, and gives it a signed size. Each kept report $i$ then receives the weight</p>
        <div class="ax-eq">$$w_i = s_i \\, f_i \\, c_i \\, r_i \\, k \\,\\bigl(1 - p_i^{\\text{contra}}\\bigr)\\bigl(1 - p_i^{\\text{corr}}\\bigr), \\qquad r_i = 0.5^{\\,t_i/h}, \\tag{3}$$</div>
        <p>where</p>
        <dl class="ax-def">
          <dt>$s_i$</dt><dd>is the signed size from the classification rule, positive when the report makes the event more likely and negative when it makes it less likely;</dd>
          <dt>$f_i$</dt><dd>is the weight of the report's category;</dd>
          <dt>$c_i$</dt><dd>is the confidence assigned to the source;</dd>
          <dt>$r_i$</dt><dd>is recency, which halves every $h$ hours, with $t_i$ the hours since publication and $h$ the half-life;</dd>
          <dt>$k$</dt><dd>is the multiplier of the weight profile (Section 3.4);</dd>
          <dt>$p_i^{\\text{contra}}$</dt><dd>is the probability that other coverage contradicts the report;</dd>
          <dt>$p_i^{\\text{corr}}$</dt><dd>is the probability that the report repeats a story already counted.</dd>
        </dl>
        <p>The last factor keeps outlets that reprint one news-agency story from counting as many independent observations. Each factor is stored with the report, so the effect of any report on any day's forecast can be recovered exactly.</p>`)}
      ${axSub("3.3", "S3.SS3", T.s33, `
        <p>A contract's probability is $P(T)$ times two further terms: the probability that an end of operations is formally announced, and a factor for the contract's exact wording. All deadlines share one hazard, so the model never gives a later deadline a lower probability than an earlier one. Market prices of separately traded contracts carry no such constraint.</p>`)}
      ${axSub("3.4", "S3.SS4", T.s34, `
        <p>An ablation removes one part of a model to measure what that part contributes. The no-news ablation sets $L = 0$ on every day and keeps everything else, so it changes only with the calendar. The full model minus the ablation is the news contribution shown in panel (b) of Figure 1.</p>
        <p>A weight profile is a preset value of $k$. The conservative, balanced and opportunistic profiles differ only in $k$; results use the balanced profile.</p>`)}`)}

    ${axSec("4", "S4", T.s4, `
      ${axSub("4.1", "S4.SS1", T.s41, `
        <p>On 17 April the market priced the April 30 deadline at <code>52.5%</code> while SignalOS gave <code>13.6%</code> (Figure 1). Most of the SignalOS decline, from <code>44.0%</code> on 18 March to <code>1.2%</code> at the deadline, comes from the shrinking time left in Equation (1). News moved the forecast by at most <code>1.3</code> percentage points on any day.</p>
        <p>The largest single effects came from reports on negotiations. &ldquo;Two-week ceasefire agreed, mediated by Pakistan&rdquo; (Al Jazeera, 8 April) and &ldquo;JD Vance arrives in Pakistan for &lsquo;positive&rsquo; peace talks with Iran&rdquo; (Financial Times, 11 April) each raised the probability by <code>1.0</code> point. &ldquo;Oil supply shock intensifies as final Hormuz tankers reach refineries&rdquo; (Financial Times, 13 April) lowered it by <code>1.1</code> points.</p>`)}
      ${axSub("4.2", "S4.SS2", T.s42, `
        <p>The Brier score is the mean squared difference between a daily probability and the outcome, coded 1 if the event happened and 0 if not ${cite(2)}. It is <code>0</code> for a perfect forecast and <code>0.25</code> for a constant forecast of 50%; lower is better.</p>
        ${axTab(1, "Brier score by deadline, averaged over the days with a market price. Lower is better; bold marks the better of Polymarket and SignalOS.", `<th>Deadline</th><th>Outcome</th><th class="r">Days</th><th class="r">Polymarket</th><th class="r">SignalOS</th><th class="r">Without news</th>`, rows + `<tr class="mid"><td>Mean of 8</td><td>6 NO, 2 YES</td><td class="r">195</td>${P.mean.map((v) => `<td class="r">${f3(v)}</td>`).join("")}</tr>`)}
        <p>Across the eight deadlines SignalOS scores <code>0.073</code> and the market <code>0.072</code>. SignalOS is better on all six deadlines that resolved NO, <code>0.018</code> against <code>0.046</code> on average, and worse on the two that resolved YES: on 1 May the June 30 price jumped to <code>99.95%</code> while SignalOS reached <code>53.2%</code>.</p>
        <p>The no-news ablation scores <code>0.074</code> overall and <code>0.068</code> on April 30, the same as the full model on that contract. The edge on NO deadlines therefore comes from the hazard prior, the probability the model assigns from the calendar alone, and news improves the mean score by about <code>0.001</code>.</p>`)}`)}

    ${axSec("5", "S5", T.s5, `
      ${axTab(2, "Checks on the main result.", `<th>Check</th><th>Result</th>`, checks)}
      <p>The evidence supports a narrow claim. On one event, a transparent hazard model matched the market overall, and its edge on NO deadlines came from the hazard prior. It does not show that rule-based reading of news beats markets in general.</p>`)}

    ${axSec("6", "S6", T.s6, `
      <p>SignalOS is built as a research instrument. Four uses follow from its design.</p>
      <ul>
        <li><span class="ax-para-h">How much forecastable information news carries.</span>Running any event with and without news estimates how much the monitored press told forecasters, and on which days. Here the gap was small, which is itself a finding about news and deadline markets.</li>
        <li><span class="ax-para-h">A baseline for language-model forecasters.</span>Studies now score language-model forecasters against prediction markets. A rule-based model with traceable weights gives them a reference whose errors can be checked report by report.</li>
        <li><span class="ax-para-h">Dependence among sources.</span>The repetition factor $p^{\\text{corr}}$ makes explicit how to count many outlets that relay one source, which matters most where much of the press repeats official statements.</li>
        <li><span class="ax-para-h">Event-history analysis.</span>Event-history models estimate how long until an event happens and are standard for the onset and end of conflict ${cite(1)}. Equation (1) has the same form, so market prices and news can be studied with tools political scientists already use.</li>
      </ul>`)}

    ${axSec("7", "S7", T.s7, `
      <p>SignalOS turns dated news reports into probabilities for every deadline of a political event, and every change can be traced to a report and a rule. On eight U.S.-Iran deadline contracts it matched Polymarket overall, and the no-news run showed that its edge on NO deadlines came from the hazard prior. The next step is a prospective test: forecasts frozen before the outcome on new events, scored by the same rules, with uncertainty estimated across events.</p>`)}

    ${axSec("", "S8", "Code and citation", `
      <p>Code: <a href="${esc(P.code)}">${esc(P.code.replace(/^https:\/\//, ""))}</a>. Figure 1 data: <a href="../js/signalos-data.js">signalos-data.js</a>.</p>
      <pre class="ax-bibtex">@misc{kuscu2026signalos,
  author = {Kuscu, Ilgaz},
  title  = {${esc(pub.title)}},
  year   = {2026},
  note   = {Working paper},
  url    = {https://ilgazkuscu.github.io/p/paper-signalos.html}
}</pre>`)}

    ${axSec("", "bib", "References", `<ol class="ax-bib">${refs}</ol>`)}

    ${soAppendix()}
  </main>
  <script src="../js/signalos-data.js"></script>
  <script src="../js/signalos-fig.js"></script>
  ${AX_JS}
</body>
</html>
`;
}

// Appendix for the PDF only: the report list of Figure 1 as a static table, read from js/signalos-data.js.
// Same order and same number format as the list on screen (js/signalos-fig.js).
function soAppendix() {
  const w = {};
  new Function("window", fs.readFileSync(__dirname + "/js/signalos-data.js", "utf8"))(w);
  const reports = w.SO_DATA.reports.slice().reverse();
  const fmtD = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const pts = (v) => (v > 0 ? "+" : v < 0 ? "\u2212" : "") + Math.abs(v).toFixed(1);
  const rows = reports.map((r) => `<tr><td class="d">${fmtD(r[0])}</td><td>${r[3] ? `<a href="${esc(r[3])}">${esc(r[2])}</a>` : esc(r[2])} <em>${esc(r[1])}</em></td><td class="r">${r[4] === "moved" ? pts(r[5]) : r[4] === "no-effect" ? "0.0" : "excl."}</td></tr>`).join("\n          ");
  return `<div class="ax-print-block">${axSec("A", "appA", `The ${reports.length} news reports behind Figure 1`, `
      <p class="ax-tabcap"><span class="lab">Table A1:</span>The ${reports.length} news reports the model had read by 1 May 2026, newest first, each with its effect on the April 30 probability in points. &ldquo;excl.&rdquo; marks a report judged unrelated to the event.</p>
      <div class="ax-tabwrap"><table class="ax-tab so-app"><thead><tr><th>Date</th><th>Report</th><th class="r">Effect</th></tr></thead><tbody>
          ${rows}
      </tbody></table></div>`)}</div>`;
}

// Every other paper page: front matter, figures and numbered sections.
function paperPage(pub) {
  const key = pub.project || "permission-history", P = S.paperPages[key];
  if (P.template === "power-laws-preview") return powerLawsPaperPage(pub, P);
  if (P.template === "signalos-preprint") return signalosPaperPage(pub, P);
  const figs = [];
  for (const im of P.imgs || []) figs.push([`<img class="ax-photo" src="../${esc(im[0])}" alt="${esc(im[1])}" loading="lazy">`, im[2]]);
  if (P.img) figs.push([`<picture><source srcset="../${esc(P.img.replace(/\.(png|jpg)$/, ".webp"))}" type="image/webp"><img class="ax-photo" src="../${esc(P.img)}" alt="${esc(P.imgAlt || "")}"></picture>`, P.imgCap]);
  if (P.fig) figs.push([FIG[P.fig] ? FIG[P.fig]() : art(P.fig), P.figCap]);
  const toc = [["", "Abstract", "abstract"], ...bgToc(P), ...P.key.map((k, i) => [String(i + 1), k[0], `S${i + 1}`]), ...(P.cite ? [["", P.cite.title || "Citation", "cite"]] : [])];
  const secs = P.key.map((k, i) => axSec(String(i + 1), `S${i + 1}`, esc(k[0]), `<p>${esc(k[1])}</p>`)).join("\n    ");
  const citeSec = P.cite ? axSec("", "cite", esc(P.cite.title || "Citation"), `${P.cite.rows && P.cite.rows.length ? `<dl class="ax-def">${P.cite.rows.map((r) => `<dt>${esc(r[0])}</dt><dd>${r[1].map((l) => `<a href="${esc(l[1])}">${esc(l[0])}</a>`).join(" &middot; ")}</dd>`).join("")}</dl>` : ""}${P.cite.bibtex ? `<pre class="ax-bibtex">${esc(P.cite.bibtex)}</pre>` : ""}`) : "";
  const hasPdfLink = (pub.links || []).some((k) => /^pdf$/i.test(k[0]));
  const links = [P.pdf && !hasPdfLink ? `<a href="${esc(P.pdf)}">PDF</a>` : "", ...(pub.links || []).map((k) => `<a href="${esc(k[1])}">${esc(k[0])}</a>`), ...(P.extraLinks || []).map((k) => `<a href="${esc(k[1])}">${esc(k[0])}</a>`)].filter(Boolean).join("");
  return `${axHead({ scholar: true, title: pub.title, desc: (P.abstract || pub.line || pub.title).slice(0, 240), file: `paper-${P.pid}.html`, image: axImage(pub), authors: pub.authors, date: P.date, arxivId: pub.arxivId || P.arxivId, doi: pub.doi || P.doi, pdf: P.pdf })}
<body>
  ${axChrome({ toc, active: "publications", back: ["All papers", "../index.html#section-papers"] })}
  <main class="ax-main">
    ${axFront({ license: P.licenseHtml || axStatus(pub, P), title: pub.title, aff: P.aff, links, absLabel: P.absLabel || "Abstract", abstract: P.abstract ? esc(P.abstract) : `<i>${esc(P.absNote || "")}</i>` })}
    ${figs.map((f, j) => axFig(j + 1, f[0], esc(f[1]))).join("")}
    ${bgSec(P)}
    ${secs}${citeSec ? `\n    ${citeSec}` : ""}
    ${P.credit ? `<p class="ax-credit"><img src="../${esc(P.credit[0])}" alt="">${esc(P.credit[1])}</p>` : ""}
  </main>
  ${AX_JS}
</body>
</html>
`;
}

// Project pages (work that is not a paper) use the same layout.
function projectPage(p) {
  const M = (S.projectPages || {})[p.id] || {};
  const ok = (t) => t && !/^To be defined|^Scope to be defined/.test(t);
  const abs = [ok(p.question) ? p.question : "", ok(p.data) ? "Data: " + p.data : "", ok(p.method) ? p.method : ""].filter(Boolean).join(" ");
  const secs = [["Key result", p.results], ["Limitations", p.limitations]].filter((s) => s[1] && !/^Not started|^Starts /.test(s[1]));
  const toc = [["", "Abstract", "abstract"], ...secs.map((s, i) => [String(i + 1), s[0], `S${i + 1}`])];
  const links = [M.code ? `<a href="${esc(M.code)}">Code</a>` : ""].filter(Boolean).join("");
  return `${axHead({ title: p.title, desc: p.summary, file: `project-${p.id}.html`, image: M.img ? M.img[0] : p.logo, authors: ["Ilgaz Kuscu"] })}
<body>
  ${axChrome({ toc, active: "projects", back: ["All projects", "../index.html#section-portfolio"] })}
  <main class="ax-main">
    ${axFront({ license: esc([p.category, M.status].filter(Boolean).join(". ")), title: p.title, aff: [["Ilgaz Kuscu", M.aff || ""]], links, abstract: esc(abs || p.summary) })}
    ${M.img ? axFig(1, `<img class="ax-photo" src="../${esc(M.img[0])}" alt="${esc(M.img[1])}" loading="lazy">`, esc(M.img[2])) : ""}
    ${secs.map((s, i) => axSec(String(i + 1), `S${i + 1}`, esc(s[0]), `<p>${esc(s[1])}</p>`)).join("\n    ")}
  </main>
  ${AX_JS}
</body>
</html>
`;
}


function datapolPage(A) {
  const toc = [["", "Summary", "abstract"], ...A.sections.map((s, i) => [String(i + 1), s[0], `S${i + 1}`]), [String(A.sections.length + 1), "Sources", "Ssrc"]];
  const fig = (n) => { const f = A.figs[n]; return axFig(n, `<img class="ax-photo" src="../${esc(f[0])}" alt="${esc(f[1])}" loading="lazy">`, esc(f[2])); };
  const src = `<ul>${A.sources.map((x) => x[2] === "h" ? `</ul><p><strong>${esc(x[0])}</strong></p><ul>` : `<li>${x[1] ? `<a href="${esc(x[1])}">${esc(x[0])}</a>` : esc(x[0])}</li>`).join("")}</ul>`;
  return `${axHead({ title: A.title, desc: A.summary, file: "datapol-france.html", image: "img/papers/fr-count.svg", authors: ["Ilgaz Kuscu"] })}
<body>
  ${axChrome({ toc, active: "blog", back: ["About", "../index.html#section-about"] })}
  <main class="ax-main">
    ${axFront({ license: esc(A.license), title: A.title, aff: A.authors, links: "", abstract: esc(A.summary) })}
    ${A.sections.map((s, i) => axSec(String(i + 1), `S${i + 1}`, esc(s[0]), `<p>${esc(s[1])}</p>${s[2] ? fig(s[2]) : ""}`)).join("\n    ")}
    ${axSec(String(A.sections.length + 1), "Ssrc", "Sources", src)}
  </main>
  ${AX_JS}
</body>
</html>
`;
}


// ---------- Blog ----------
// Posts are Markdown files in posts/ (YYYY-MM-DD-slug.md) with a title/date/summary header.
// Files that start with "_" are skipped. S.blogLinks adds entries that live elsewhere on the site.
function mdInline(t) {
  return esc(t)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|[^\s):]+)\)/g, '<a href="$2">$1</a>');
}
function mdBlock(src) {
  const out = []; let para = [], list = null, quote = [];
  const flush = () => {
    if (para.length) { out.push(`<p>${mdInline(para.join(" "))}</p>`); para = []; }
    if (list) { out.push(`<${list.tag}>${list.items.map((x) => `<li>${mdInline(x)}</li>`).join("")}</${list.tag}>`); list = null; }
    if (quote.length) { out.push(`<blockquote><p>${mdInline(quote.join(" "))}</p></blockquote>`); quote = []; }
  };
  for (const raw of src.replace(/\r/g, "").split("\n")) {
    const line = raw.trimEnd(); let m;
    if (!line.trim()) { flush(); continue; }
    if ((m = line.match(/^(#{1,3})\s+(.*)$/))) { flush(); const h = Math.min(m[1].length + 1, 4); out.push(`<h${h}>${mdInline(m[2])}</h${h}>`); continue; }
    if ((m = line.match(/^\s*[-*]\s+(.*)$/))) { if (!list || list.tag !== "ul") { flush(); list = { tag: "ul", items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) { if (!list || list.tag !== "ol") { flush(); list = { tag: "ol", items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^>\s?(.*)$/))) { if (para.length || list) flush(); quote.push(m[1]); continue; }
    if (list || quote.length) flush();
    para.push(line.trim());
  }
  flush();
  return out.join("\n      ");
}
function readPosts() {
  if (!fs.existsSync("posts")) return [];
  return fs.readdirSync("posts").filter((f) => /\.md$/.test(f) && !f.startsWith("_")).map((f) => {
    const txt = fs.readFileSync(`posts/${f}`, "utf8");
    const m = txt.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const meta = {}; if (m) for (const l of m[1].split("\n")) { const k = l.match(/^(\w+):\s*(.*)$/); if (k) meta[k[1]] = k[2].trim(); }
    const slug = f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
    const date = meta.date || (f.match(/^(\d{4}-\d{2}-\d{2})/) || [])[1] || "";
    return { slug, title: meta.title || slug, date, summary: meta.summary || "", status: (meta.status || "").toLowerCase(), body: m ? m[2] : txt, href: `blog-${slug}.html` };
  });
}
const fmtDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); return m ? `${["January","February","March","April","May","June","July","August","September","October","November","December"][+m[2] - 1]} ${+m[3]}, ${m[1]}` : (d || ""); };
const BLOG_CSS = `<style>.bl-list{list-style:none;margin:0;padding:0}.bl-list li{padding:22px 0;border-bottom:1px solid var(--ax-hair)}.bl-list li:first-child{border-top:1px solid var(--ax-hair)}.bl-date{display:block;font-size:14px;color:var(--ax-muted);margin-bottom:4px}.bl-list a{font-size:21px;font-weight:500;color:var(--ax-ink);text-decoration:none}.bl-list a:hover{color:var(--ax-link)}.bl-kind{margin-left:10px;font-size:12px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--ax-link)}.bl-wip{display:inline-block;margin-left:10px;padding:2px 8px;border-radius:4px;background:#fce8e6;color:#c5221f;font-size:12.5px;font-weight:500;letter-spacing:.01em;vertical-align:3px}.bl-wipline{text-align:center;margin:0 0 6px}.bl-wipline .bl-wip{margin-left:0}.bl-sum{margin:6px 0 0;color:#333}.bl-post{font-size:17px;line-height:1.75}.bl-post p{margin:0 0 20px}.bl-post h2{font-size:22px;font-weight:700;margin:34px 0 14px}.bl-post h3{font-size:19px;font-weight:700;margin:28px 0 12px}.bl-post ul,.bl-post ol{margin:0 0 20px;padding-left:24px}.bl-post li{margin-bottom:6px}.bl-post blockquote{margin:0 0 20px;padding:2px 0 2px 18px;border-left:3px solid var(--ax-hair);color:#444}.bl-post blockquote p{margin:0}.bl-post a{color:var(--ax-link)}.bl-post code{font-family:ui-monospace,Menlo,monospace;font-size:.92em;background:#f4f4f2;padding:1px 5px;border-radius:3px}.bl-back{margin-top:44px;padding-top:18px;border-top:1px solid var(--ax-hair)}.bl-back a{color:var(--ax-link);text-decoration:none}</style>`;
function blogIndexPage(entries) {
  const blogMain = `    <header class="fo-head">
      <h1>blog</h1>
      <p class="fo-desc">Notes and analyses by Ilgaz Kuscu.</p>
    </header>
    <article>
      <ul class="fo-blog">
        ${entries.map((e) => `<li><span class="fo-blog-date">${esc(fmtDate(e.date))}</span><a class="fo-blog-title" href="${esc(e.href)}">${esc(e.title)}</a>${e.status === "draft" ? `<span class="fo-new">In progress</span>` : ""}${e.kind ? `<span class="fo-blog-kind">${esc(e.kind)}</span>` : ""}${e.summary ? `<p class="fo-blog-sum">${esc(e.summary)}</p>` : ""}</li>`).join("\n        ")}
      </ul>
    </article>`;
  return folio("../", "blog", "Blog, Ilgaz Kuscu", blogMain);
}
function blogPostPage(post) {
  return `${axHead({ title: post.title, desc: post.summary || post.title, file: post.href, authors: ["Ilgaz Kuscu"], date: post.date, extraHead: BLOG_CSS + (post.status === "draft" ? '<meta name="robots" content="noindex">' : "") })}
<body>
  ${axChrome({ active: "blog", back: ["Blog", "blog.html"] })}
  <main class="ax-main">
    <p class="ax-license">${esc(fmtDate(post.date))} · Ilgaz Kuscu</p>
    ${post.status === "draft" ? `<p class="bl-wipline"><span class="bl-wip">In progress</span></p>` : ""}
    <h1 class="ax-title">${esc(post.title)}</h1>
    <hr class="ax-rule"><hr class="ax-rule2">
    <article class="bl-post">
      ${mdBlock(post.body)}
    </article>
    <p class="bl-back"><a href="blog.html">‹ All posts</a></p>
  </main>
</body>
</html>
`;
}

fs.writeFileSync("index.html", home());
fs.mkdirSync("p", { recursive: true });
fs.writeFileSync("p/projects.html", folio("../", "projects", "Projects, Ilgaz Kuscu"));
fs.writeFileSync("p/cv.html", folio("../", "cv", "CV, Ilgaz Kuscu"));
{
  const posts = readPosts();
  const entries = [...posts.filter((x) => SW.blogDrafts || x.status !== "draft"), ...(S.blogLinks || [])].sort((x, y) => (y.date || "").localeCompare(x.date || ""));
  fs.mkdirSync("p", { recursive: true });
  fs.writeFileSync("p/blog.html", blogIndexPage(entries));
  for (const post of posts) fs.writeFileSync(`p/${post.href}`, blogPostPage(post));
}
if (S.datapol && S.datapol.france) { fs.mkdirSync("p", { recursive: true }); fs.writeFileSync("p/datapol-france.html", datapolPage(S.datapol.france)); }
fs.mkdirSync("p", { recursive: true });
for (const p of S.projects) fs.writeFileSync(`p/${p.id}.html`, detail(p));
// ---------- p/project-<id>.html: arXiv-style project page ----------
for (const p of portfolio) fs.writeFileSync(`p/project-${p.id}.html`, projectPage(p));
// A project that became a paper keeps its old project URL as a redirect to the paper page.
for (const pub of S.publications.filter((x) => !x.noPage)) {
  const f = `p/project-${pub.project}.html`;
  if (pub.project && fs.existsSync(f)) { const to = `paper-${S.paperPages[pub.project].pid}.html`; fs.writeFileSync(f, `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>${esc(pub.title)}</title><link rel="canonical" href="https://ilgazkuscu.github.io/p/${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">${esc(pub.title)}</a></body></html>\n`); }
}
for (const pub of S.publications.filter((x) => !x.noPage)) fs.writeFileSync(`p/paper-${S.paperPages[pub.project || "permission-history"].pid}.html`, paperPage(pub));
// Unlinked project pages that duplicate a paper page redirect to it, so search visitors land on the current version.
for (const [from, pub] of [["conflict-power-laws", "paper-power-laws"], ["paper-polytropos", "paper-meshalign"]]) fs.writeFileSync(`p/${from}.html`, `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Ilgaz Kuscu</title><link rel="canonical" href="https://ilgazkuscu.github.io/p/${pub}.html"><meta http-equiv="refresh" content="0; url=${pub}.html"></head><body><a href="${pub}.html">Continue to the paper</a></body></html>\n`);
// ---------- sitemap.xml, robots.txt, 404.html ----------
{
  const posts = readPosts().filter((x) => x.status !== "draft").map((x) => `p/${x.href}`);
  const urls = ["", "p/projects.html", "p/cv.html", "p/blog.html", ...posts,
    ...(S.blogLinks || []).map((x) => x.href).filter((h) => h && !/^https?:/.test(h)).map((h) => `p/${h}`),
    ...S.publications.filter((x) => !x.noPage).map((x) => `p/paper-${S.paperPages[x.project || "permission-history"].pid}.html`),
    ...portfolio.map((x) => `p/project-${x.id}.html`)];
  fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(urls)].map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`).join("\n")}\n</urlset>\n`);
  fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}sitemap.xml\n`);
  fs.writeFileSync("404.html", folio("/", "notfound", "Page not found, Ilgaz Kuscu"));
}
console.log(`built index.html and ${S.projects.length} project pages`);

// Personal links to the PDFs: p/go.html?to=cv&r=<code> counts the open (js/v.js), then goes to the file.
fs.writeFileSync("p/go.html", `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Ilgaz Kuscu</title><script src="/js/v.js"></script></head><body><a href="/">Ilgaz Kuscu</a></body></html>\n`);
