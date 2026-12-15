// Builds index.html and p/<id>.html from content.js on the Colorlib Rezume 3.0.3 markup.
// Edit content.js, then run: node build.js
"use strict";
const fs = require("fs");
global.window = {};
require("./content.js");
require("./thumbs.js");
const S = window.SITE, T = window.THUMBS;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const byId = Object.fromEntries(S.projects.map((p) => [p.id, p]));
const paperIds = new Set(S.publications.map((p) => p.project).filter(Boolean));
const portfolio = S.projects.filter((p) => !paperIds.has(p.id)).sort((a, b) => (S.portfolioOrder || []).indexOf(a.id) - (S.portfolioOrder || []).indexOf(b.id));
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
  <meta name="claude:search" content="A personal research portfolio on the Rezume one-page template: full-height black and white portrait hero, tech stack, filterable project grid with cover art, paper cards, resume, about and contact. Each project has its own page with results. Resembles an academic homepage or online CV with light and dark themes.">
  <meta name="description" content="${esc(desc)}">
  <meta name="author" content="Ilgaz Kuscu">
  <link rel="canonical" href="https://ilgazkuscu.github.io/">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='16' fill='%23222'/%3E%3Ctext x='16' y='21' font-size='13' font-weight='800' text-anchor='middle' fill='%23bac964' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/">
  <meta property="og:image" content="https://ilgazkuscu.github.io/img/ilgaz-hero.jpg">
  <meta property="profile:first_name" content="Ilgaz">
  <meta property="profile:last_name" content="Kuscu">
  <meta name="twitter:card" content="summary_large_image">
  <script>
    (function () {
      var root = document.documentElement, theme = null;
      try { theme = localStorage.getItem('theme'); } catch (e) {}
      if (!theme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
      if (theme === 'dark' || theme === 'light') root.setAttribute('data-bs-theme', theme);
      root.classList.add('kit-reveal-on');
    })();
  </script>
  <link rel="stylesheet" href="${base}vendor/bootstrap/5.3.8/css/bootstrap.min.css?v=3.0.3">
  <link rel="stylesheet" href="${base}css/style.min.css?v=3.0.3">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/devicon@2.16.0/devicon.min.css">
  <link rel="stylesheet" href="${base}css/custom.css">
</head>`;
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
          ${link("section-home", "Home")}${link("section-research", "Research")}${link("section-papers", "Papers")}${link("section-portfolio", "Portfolio")}${link("section-resume", "Resume")}${link("section-about", "About")}${link("section-contact", "Let's Connect")}
        </ul>
      </div>
      ${toggle}
    </div>
  </nav>`;
}

function footer(base) {
  return `<footer class="site-footer">
    <div class="container">
      <div class="row mb-5">
        <p class="col-12 text-center">
          Copyright &copy; <span class="js-year">${new Date().getFullYear()}</span> All rights reserved | This template is made with <i class="icon-heart text-danger" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank" class="text-primary">Colorlib</a>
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

// ---------- index.html ----------
function home() {
  const p = S.person;
  const hero = `<section class="site-hero" style="background-image: url('img/ilgaz-hero.jpg'); background-image: image-set('img/ilgaz-hero.webp' type('image/webp'), 'img/ilgaz-hero.jpg' type('image/jpeg'));" id="section-home">
    <div class="container">
      <div class="row intro-text align-items-center justify-content-center">
        <div class="col-md-10 text-center pt-5">
          <h1 class="site-heading">Hello, I'm <strong class="d-block">${esc(p.name)}</strong></h1>
          <strong class="d-block text-white text-uppercase letter-spacing">${esc(p.headline)}</strong>
          <p class="hero-cta mt-4 mb-0"><a href="#section-papers" class="btn btn-primary px-4 py-2 smoothscroll">Papers</a> <a href="${esc(p.links.cv)}" class="btn btn-outline-light px-4 py-2" data-cv>CV</a></p>
        </div>
      </div>
    </div>
  </section>`;

  const stack = `<section class="site-section bg-light" id="section-clients">
    <div class="container">
      ${sectionHeading("My", "Tech Stack", "mb-4")}
      <div class="row align-items-center justify-content-center">
        ${S.stack.map((t, i) => `<div class="col-6 col-md-4 col-lg-2 text-center mb-4">
          <div class="client-logo" data-aos="fade-up" data-aos-delay="${(i % 6) * 100}"><i class="${esc(t.icon)} colored client-icon" aria-hidden="true"></i><span class="client-name">${esc(t.name)}</span></div>
        </div>`).join("")}
      </div>
    </div>
  </section>`;

  const cats = S.categories.filter((c) => portfolio.some((x) => x.category === c));
  const portfolioSec = `<section class="site-section" id="section-portfolio">
    <div class="container">
      <div class="row"><div class="section-heading text-center col-md-12"><h2>Featured <strong>Portfolio</strong></h2></div></div>
      <div class="filters">
        <ul aria-label="Filter the portfolio">
          <li><button type="button" class="active" data-filter="*">All</button></li>
          ${cats.map((c) => `<li><button type="button" data-filter=".${slug(c)}">${esc(c)}</button></li>`).join("")}
        </ul>
      </div>
      <div class="filters-content">
        <div class="row grid justify-content-center" data-filter-grid>
          ${portfolio.map((x) => `<div class="single-portfolio col-sm-4 all ${slug(x.category)}">
            <div class="relative">
              <div class="thumb"><div class="overlay overlay-bg"></div>${cover(x.id)}</div>
              <a href="p/project-${x.id}.html" class="plink" aria-label="Open project: ${esc(x.title)}"><div class="middle"><div class="text align-self-center d-flex">View project</div></div></a>
            </div>
            <div class="p-inner"><h3>${esc(x.title)}</h3><div class="cat">${esc(x.category)}</div></div>
          </div>`).join("")}
        </div>
      </div>
      <p class="text-center more-work">More projects and code on <a href="${esc(S.person.links.github)}">my GitHub <i class="icon-chevron-right"></i></a></p>
    </div>
  </section>`;

  const au = (a) => a.map((n) => (n === p.name ? `<b>${esc(n)}</b>` : esc(n))).join(", ");
  const R = S.research;
  const research = `<section class="site-section" id="section-research">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="section-heading text-center mb-4"><h2>Research <strong>Interests</strong></h2></div>
          <ul class="interest-list">
            ${(S.interests || []).map((t) => `<li><strong>${esc(t.name)}:</strong> ${esc(t.text)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  </section>`;

  const papers = `<section class="site-section bg-light" id="section-papers">
    <div class="container">
      ${sectionHeading("Featured", "Papers")}
      <div class="row">
        ${S.publications.map((x, i) => `<div class="col-lg-6 mb-4">
          <div class="case-study-item" data-aos="fade-up"${i % 2 ? ' data-aos-delay="100"' : ""}>
            <div class="case-study-image">${x.cover ? `<picture>${/\.svg$/.test(x.cover) ? "" : `<source srcset="${esc(x.cover.replace(/\.(png|jpg)$/, ".webp"))}" type="image/webp">`}<img class="paper-cover" src="${esc(x.cover)}" alt="" loading="lazy"${x.coverPos ? ` style="object-position:${esc(x.coverPos)}"` : ""}></picture>` : art(x.thumb, 200)}${x.venueLogo ? `<img class="venue-logo" src="${esc(x.venueLogo)}" alt="${esc(x.venue)}">` : ""}</div>
            <div class="case-study-content">
              <span class="case-study-category">${esc(x.kind)}</span>
              <h3>${esc(x.title)}</h3>
              ${x.line ? `<p class="paper-line">${esc(x.line)}</p>` : ""}
              <p>${au(x.authors)}${x.venue ? `<br>${esc(x.venue)}` : ""}</p>
              <div class="case-study-metrics">
                <div class="metric"><span class="metric-value status${x.status === "Accepted" ? " status-ok" : ""}">${x.status === "Accepted" ? `<span class="status-check" aria-hidden="true">✓</span> ` : ""}${esc(x.status)}</span>${x.date ? `<span class="metric-label">${esc(x.date)}</span>` : ""}</div>
              </div>
              <a href="p/paper-${S.paperPages[x.project || "permission-history"].pid}.html" class="btn btn-sm btn-outline-primary mt-3">Read</a>
            </div>
          </div>
        </div>`).join("")}
      </div>
    </div>
  </section>`;

  const item = (date, title, text, place, link, logo) => `<div class="resume-item mb-4">
            <span class="date"><span class="icon-calendar"></span> ${esc(date)}</span>
            <h3>${esc(title)}</h3>
            <p>${esc(text)}${link ? ` <a href="p/${link}.html">Project <i class="icon-chevron-right"></i></a>` : ""}</p>
            <span class="school">${logo ? `<img class="school-logo" src="${esc(logo)}" alt="">` : ""}${esc(place)}</span>
          </div>`;
  const resume = `<section class="site-section" id="section-resume">
    <div class="container">
      <div class="row">
        <div class="col-md-12 mb-5"><div class="section-heading text-center"><h2>My <strong>Resume</strong></h2></div></div>
        <div class="col-md-6">
          <h2 class="mb-5">Education</h2>
          ${S.education.map((e) => item(e.when, e.degree, e.text, e.org, null, e.logo)).join("")}
        </div>
        <div class="col-md-6">
          <h2 class="mb-5">Experience</h2>
          ${S.experience.map((e) => item(e.when, e.role, e.text, e.org, e.project)).join("")}
        </div>
      </div>
    </div>
  </section>`;

  const about = `<section class="site-section bg-light" id="section-about">
    <div class="container">
      <div class="row mb-5 justify-content-center">
        <div class="col-lg-8">
          <div class="section-heading"><h2>About <strong>Me</strong></h2></div>
          <ul class="about-bullets">${S.about.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <ul class="community-list">
            ${(S.community || []).map((x) => `<li><strong>${esc(x.name)}</strong>${x.tag ? ` <span class="community-tag">${esc(x.tag)}</span>` : ""}<br>${esc(x.text)}</li>`).join("")}
          </ul>
          <p class="mt-4">
            <a href="#section-contact" class="btn btn-primary px-4 py-2 btn-sm smoothscroll">Let's connect</a>
            <a href="${esc(p.links.cv)}" class="btn btn-secondary px-4 py-2 btn-sm" data-cv>Download CV</a>
          </p>
        </div>
      </div>
    </div>
  </section>`;

  const contact = `<section class="site-section" id="section-contact">
    <div class="container">
      <div class="row">
        <div class="col-md-12 mb-5"><div class="section-heading text-center"><h2>Let's <strong>Connect!</strong></h2></div></div>
        <div class="col-md-7 mb-5 mb-md-0">
          <h3 class="mb-5">Write to me</h3>
          <p class="lead">Research collaboration, PhD conversations for Fall 2027, data science and AI roles.</p>
          <a href="mailto:${esc(p.email)}" class="btn btn-primary px-4 py-2">Send an email</a> <a href="${esc(p.links.linkedin)}" class="btn btn-outline-primary px-4 py-2">Message on LinkedIn</a>
        </div>
        <div class="col-md-5 ps-md-5">
          <h3 class="mb-5">My Contact Details</h3>
          <ul class="site-contact-details">
            <li><span class="text-uppercase">Email</span><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>
            <li><span class="text-uppercase">Phone</span><a href="tel:+17712411188">+1 (771) 241-1188</a></li>
            <li><span class="text-uppercase">LinkedIn</span><a href="${esc(p.links.linkedin)}">linkedin.com/in/ilgazkuscu</a></li>
            <li><span class="text-uppercase">GitHub</span><a href="${esc(p.links.github)}">github.com/ilgazkuscu</a></li>
            <li><span class="text-uppercase">ORCID</span><a href="${esc(p.links.orcid)}">0009-0006-0860-7327</a></li>
            <li><span class="text-uppercase">Based in</span>${esc(p.location)}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>`;

  return `${head("Ilgaz Kuscu: Research and Portfolio", "Ilgaz (John) Kuscu. Computational social scientist trained in physics. Papers and research on diplomacy, conflict and markets. MS Data Science, George Washington University.", "")}
<body data-bs-spy="scroll" data-bs-target="#pb-navbar" data-bs-offset="200">
  ${navbar("")}
  <main id="main-content">
  ${hero}
  ${research}
  ${papers}
  ${stack}
  ${portfolioSec}
  ${resume}
  ${about}
  ${contact}
  </main>
  ${footer("")}
</body>
</html>
`;
}

// ---------- slide deck for a project page ----------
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
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(p.logo || "img/ilgaz-hero.jpg")}">
  <meta name="description" content="${esc(D.cover.text)}">
  <meta name="author" content="Ilgaz Kuscu">
  <meta property="og:title" content="${esc(p.title)} | Ilgaz Kuscu">
  <meta property="og:description" content="${esc(D.cover.text)}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%238c1515'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/deck.css">
</head>
<body>
  <header class="sd-top">
    <a href="../index.html#section-home">Ilgaz Kuscu</a>
    <a href="../index.html#${back}">Back to ${back === "section-papers" ? "papers" : "portfolio"}</a>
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

// ---------- p/paper-<pid>.html: arXiv-style paper page ----------
const mdCode = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");

function powerLawsPaperPage(pub, P) {
  const authorLine = P.aff.map((a) => `<span class="pl-author-name${a[0] === S.person.name ? " me" : ""}">${esc(a[0])}</span>`).join(", ");
  const topLinks = [P.pdf ? `<a href="${esc(P.pdf)}">PDF</a>` : "", pub.project && S.decks[pub.project] ? `<a href="${pub.project}.html">Slides</a>` : ""].filter(Boolean).join("");
  const staticFigs = (P.staticFigs || []).map((f, i) => `<figure class="pl-fig"><img src="../${esc(f[0])}" alt="${esc(f[1])}" loading="lazy"><figcaption><b>Figure ${i + 1}:</b> ${mdCode(f[2])}</figcaption></figure>`).join("\n      ");
  const fig3 = P.fig3 ? `<details class="pl-details"><summary>Spatial Coupling Sensitivity (Figure 3)</summary><figure class="pl-fig"><img src="../${esc(P.fig3[0])}" alt="${esc(P.fig3[1])}" loading="lazy"><figcaption><b>Figure 3:</b> ${mdCode(P.fig3[2])}</figcaption></figure></details>` : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pub.title)} | Ilgaz Kuscu</title>
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(pub.title)}">
  <meta property="og:description" content="${esc(pub.line || pub.title)}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/p/paper-${P.pid}.html">
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(pub.cover && !/\.svg$/.test(pub.cover) ? pub.cover : "img/ilgaz-hero.jpg")}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="description" content="${esc(pub.line || pub.title)}">
  <meta name="citation_title" content="${esc(pub.title)}">
  <link rel="me" href="https://orcid.org/0009-0006-0860-7327">
  ${pub.authors.map((a) => `<meta name="citation_author" content="${esc(a)}">`).join("\n  ")}
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%238c1515'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/paper.css">
  <link rel="stylesheet" href="../css/power-laws.css">
</head>
<body class="pl-page">
  <header class="pp-top"><a href="../index.html#section-papers">Ilgaz Kuscu</a><span class="pp-links">${topLinks}<a href="../index.html#section-papers">All papers</a></span></header>
  <main class="pl-main">
    <section class="pl-arxiv-grid">
      <div class="pl-arxiv-left">
        <p class="pl-badge">${esc(P.badge || "Working Paper (with Prof. Neil F. Johnson, George Washington University)")}</p>
        <h1>${esc(pub.title)}</h1>
        <p class="pl-authors">${authorLine}<span class="pl-aff-line">The George Washington University</span></p>
        <p class="pl-abs"><span class="pl-abs-label">${esc(P.absLabel || "Abstract")}:</span> ${mdCode(P.abstract)}</p>
        <table class="pl-meta-table">
          <tbody>
            <tr><td class="m-key">Date range:</td><td class="m-val">2001-2025 (2001-08-09 to 2025-12-30)</td></tr>
            <tr><td class="m-key">Dataset:</td><td class="m-val">UCDP GED v26.1 strict (n = 9,453 events; 7,510 post-Oct 7; 7,048 Gaza Strip)</td></tr>
            <tr><td class="m-key">Spatial series:</td><td class="m-val">18 dated Gaza restriction maps (WGS 84 geodesic total 365.01 km&sup2;)</td></tr>
          </tbody>
        </table>
        <p id="pl-explorer-msg" class="pl-explorer-msg" hidden>The password-gated interactive explorer (<code>tail_explorer.html</code>) is reserved for committee review and is not linked publicly until deployment. Set <code>EXPLORER_URL</code> in <code>js/power-laws.js</code> once hosted.</p>
        <div id="pl-manifest-box" class="pl-manifest" hidden></div>
      </div>

      <aside class="pl-sidebox" aria-label="Access and verification">
        <h2 class="pl-sidebox-h">Access Paper</h2>
        <div class="pl-actions">
          <a id="pl-explorer-btn" class="pl-btn pl-btn-primary" href="#pl-explorer-msg">Interactive Explorer (Committee Access)</a>
          <button id="pl-manifest-btn" type="button" class="pl-btn" aria-expanded="false" aria-controls="pl-manifest-box">Export Manifest</button>
        </div>
        <ul class="pl-side-kv">
          <li><span>Status</span><strong>Working paper</strong></li>
          <li><span>Events</span><strong>9,453</strong></li>
          <li><span>Rolling span</span><strong>797 days</strong></li>
          <li><span>Verification</span><strong>42 / 42 checks</strong></li>
          <li><span>SciPy diff</span><strong>2.80e-14</strong></li>
        </ul>
      </aside>
    </section>

    <section class="pl-sec" aria-labelledby="pl-preview-h">
      <div class="pl-sec-head">
        <span class="pl-kicker">Interactive Research Preview</span>
        <h2 id="pl-preview-h">Causal Timeline, Spatial Footprint, and Mean-Field Mechanism</h2>
      </div>

      <div class="pl-module">
        <div class="pl-mod-head">
          <h3>No-Look-Ahead Timeline: Gaza $\\alpha(t)$ and $A_{\\text{open}}(t)$</h3>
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
        <div class="pl-mod-head">
          <h3>4-Step Spatial Footprint Preview</h3>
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
        <div class="pl-mod-head">
          <h3>Abstract Fusion-Fission Toy Simulator</h3>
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

    <section class="pl-sec" aria-labelledby="pl-figs-h">
      <div class="pl-sec-head">
        <span class="pl-kicker">Static Figures</span>
        <h2 id="pl-figs-h">Distributions and Rolling Exponent</h2>
      </div>
      ${staticFigs}
      ${fig3}
    </section>

    <section class="pl-sec" aria-labelledby="pl-rigor-h">
      <div class="pl-sec-head">
        <span class="pl-kicker">Methodological Rigor &amp; Negative Controls</span>
        <h2 id="pl-rigor-h">Verification, Threshold Sensitivity, and Confounders</h2>
      </div>
      <div class="pl-table-wrap">
        <table class="pl-table">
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
      ${P.credit ? `<p class="pl-credit-foot"><img src="../${esc(P.credit[0])}" alt="Uppsala University"><span>${esc(P.credit[1])}</span></p>` : ""}
    </section>
  </main>
  <script src="../js/power-laws-data.js"></script>
  <script src="../js/power-laws.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script>if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });</script>
</body>
</html>
`;
}

// SignalOS preprint: arXiv abstract-page layout shared with the power-laws page.
function signalosChart(series) {
  const W = 720, H = 300, l = 44, r = 16, t = 14, b = 34, n = series.length;
  const x = (i) => l + (i * (W - l - r)) / (n - 1), y = (v) => t + ((100 - v) * (H - t - b)) / 100;
  const line = (k, cls) => `<path d="${series.map((d, i) => (d[k] == null ? "" : `${i && series[i - 1][k] != null ? "L" : "M"}${x(i).toFixed(1)},${y(d[k]).toFixed(1)}`)).join("")}" class="${cls}" fill="none"/>`;
  const grid = [0, 25, 50, 75, 100].map((v) => `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="#e4e4e4"/><text x="${l - 8}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`).join("");
  const ticks = series.map((d, i) => [d[0], i]).filter(([d]) => /-(01|15)$/.test(d) || d === series[0][0]).map(([d, i]) => `<text x="${x(i)}" y="${H - 12}" text-anchor="middle">${new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="April 30 contract: Polymarket price and SignalOS probability by day" style="font:12px Helvetica,Arial,sans-serif;fill:#696969">${grid}${ticks}${line(1, "so-mkt")}${line(2, "so-mod")}</svg>`;
}

function signalosPaperPage(pub, P) {
  const authorLine = P.aff.map((a) => `<span class="pl-author-name${a[0] === S.person.name ? " me" : ""}">${esc(a[0])}</span>`).join(", ");
  const f3 = (v) => v.toFixed(3);
  const best = (r) => Math.min(r[3], r[4]);
  const rows = P.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${r[2]}</td>${[r[3], r[4], r[5]].map((v, j) => `<td${j < 2 && v === best(r) && r[3] !== r[4] ? ' class="so-best"' : ""}>${f3(v)}</td>`).join("")}</tr>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pub.title)} | Ilgaz Kuscu</title>
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(pub.title)}">
  <meta property="og:description" content="${esc(pub.line)}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/p/paper-${P.pid}.html">
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(pub.cover)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="description" content="${esc(pub.line)}">
  <meta name="citation_title" content="${esc(pub.title)}">
  <meta name="citation_publication_date" content="2026/12">
  <link rel="me" href="https://orcid.org/0009-0006-0860-7327">
  ${pub.authors.map((a) => `<meta name="citation_author" content="${esc(a)}">`).join("\n  ")}
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%238c1515'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/paper.css">
  <link rel="stylesheet" href="../css/power-laws.css">
  <style>
    .so-mkt{stroke:#8c1515;stroke-width:2}.so-mod{stroke:#212427;stroke-width:2.5}
    .pl-swatch.mod{background:#212427;height:2.5px}
    .so-table td:nth-child(n+3),.so-table th:nth-child(n+3){text-align:right;font-variant-numeric:tabular-nums}
    .so-table .so-best{font-weight:700}.so-table tr.so-mean td{border-top:1.5px solid #212427;font-weight:600}
    .so-eq{margin:10px 0 6px;overflow-x:auto}
    .so-p{margin:8px 0 0;max-width:760px;font-size:14.5px;line-height:1.55}
  </style>
</head>
<body class="pl-page">
  <header class="pp-top"><a href="../index.html#section-papers">Ilgaz Kuscu</a><span class="pp-links">${P.links.filter((k) => k[0] === "Slides").map((k) => `<a href="${esc(k[1])}">${esc(k[0])}</a>`).join("")}<a href="../index.html#section-papers">All papers</a></span></header>
  <main class="pl-main">
    <section class="pl-arxiv-grid">
      <div class="pl-arxiv-left">
        <p class="pl-badge">${esc(P.badge)}</p>
        <h1>${esc(pub.title)}</h1>
        <p class="pl-authors">${authorLine}<span class="pl-aff-line">${esc(P.aff[0][1])}</span></p>
        <p class="pl-abs"><span class="pl-abs-label">${esc(P.absLabel)}:</span> ${mdCode(P.abstract)}</p>
        <table class="pl-meta-table"><tbody>
          ${P.meta.map((m) => `<tr><td class="m-key">${esc(m[0])}:</td><td class="m-val">${esc(m[1])}</td></tr>`).join("\n          ")}
        </tbody></table>
      </div>
      <aside class="pl-sidebox" aria-label="Access">
        <h2 class="pl-sidebox-h">Access Paper</h2>
        <div class="pl-actions">
          ${P.links.map((k, i) => `<a class="pl-btn${i ? "" : " pl-btn-primary"}" href="${esc(k[1])}">${esc(k[0])}</a>`).join("\n          ")}
        </div>
        <ul class="pl-side-kv">
          ${P.side.map((k) => `<li><span>${esc(k[0])}</span><strong>${esc(k[1])}</strong></li>`).join("\n          ")}
        </ul>
      </aside>
    </section>

    <section class="pl-sec" aria-labelledby="so-fig-h">
      <div class="pl-sec-head"><span class="pl-kicker">Figure 1</span><h2 id="so-fig-h">On April 30, SignalOS stayed below the market's price swings</h2></div>
      <figure class="pl-fig">
        <div class="pl-chart-box">${signalosChart(P.series)}</div>
        <div class="pl-legend"><span class="pl-leg-item"><span class="pl-swatch late"></span>Polymarket price</span><span class="pl-leg-item"><span class="pl-swatch mod"></span>SignalOS</span></div>
        <figcaption><b>Figure 1:</b> End-of-day probability that the announcement comes by April 30, from 2026-03-18 to 2026-05-01. The contract resolved NO. On 2026-04-17 the market priced <code>52.5%</code> and SignalOS <code>13.6%</code>. The no-news model stays within <code>1.3</code> points of SignalOS and is not drawn.</figcaption>
      </figure>
    </section>

    <section class="pl-sec" aria-labelledby="so-method-h">
      <div class="pl-sec-head"><span class="pl-kicker">Method</span><h2 id="so-method-h">Weighted news moves one daily hazard rate for all deadlines</h2></div>
      <p class="so-p">A hazard rate $\\lambda$ is the daily chance the event happens, given it has not happened yet. Summed over the $T$ days to a deadline, it gives the probability by that deadline, starting from $p_0$:</p>
      <div class="so-eq">$$P(T) = p_0 + (1 - p_0)\\left(1 - e^{-\\lambda T}\\right), \\qquad \\lambda = 0.018 + 0.085\\,L$$</div>
      <p class="so-p">$L$ is the sum of evidence weights. Fixed phrase rules classify each report, so every weight traces to a report and a rule. One report's weight is a product of named factors:</p>
      <div class="so-eq">$$w = s \\cdot f \\cdot c \\cdot r \\cdot k \\cdot (1 - p_{\\text{contra}}) \\cdot (1 - p_{\\text{corr}}), \\qquad r = 0.5^{\\,t/h}$$</div>
      <p class="so-p">$s$ is the signed size of the report, $f$ the category weight, $c$ the source confidence, $r$ the recency after $t$ hours with half-life $h$, and $k$ a profile multiplier. $p_{\\text{contra}}$ and $p_{\\text{corr}}$ discount contradicting reports and repeats of one story. The contract probability multiplies $P(T)$ by the chance that the end is formally announced and by a wording factor. One $\\lambda$ for the event keeps a later deadline from being priced below an earlier one.</p>
    </section>

    <section class="pl-sec" aria-labelledby="so-res-h">
      <div class="pl-sec-head"><span class="pl-kicker">Table 1</span><h2 id="so-res-h">SignalOS wins on the six NO deadlines and loses on the two YES</h2></div>
      <div class="pl-table-wrap">
        <table class="pl-table so-table">
          <thead><tr><th>Deadline</th><th>Outcome</th><th>Days</th><th>Polymarket</th><th>SignalOS</th><th>No news</th></tr></thead>
          <tbody>
            ${rows}
            <tr class="so-mean"><td>Mean of 8</td><td>6 NO, 2 YES</td><td>195</td>${P.mean.map((v) => `<td>${f3(v)}</td>`).join("")}</tr>
          </tbody>
        </table>
      </div>
      <p class="so-p">Brier score by deadline, averaged over days with a market price; lower is better. Bold marks the better of Polymarket and SignalOS.</p>
    </section>

    <section class="pl-sec" aria-labelledby="so-lim-h">
      <div class="pl-sec-head"><span class="pl-kicker">Checks and limits</span><h2 id="so-lim-h">The edge comes from the prior, and the test is retrospective</h2></div>
      <div class="pl-table-wrap">
        <table class="pl-table"><thead><tr><th>Check</th><th>Result</th></tr></thead><tbody>
          ${P.checks.map((c) => `<tr><td class="col-topic">${esc(c[0])}</td><td class="col-stat">${mdCode(c[1])}</td></tr>`).join("\n          ")}
        </tbody></table>
      </div>
      <p class="so-p">${esc(P.next)}</p>
    </section>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script>if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false });</script>
</body>
</html>
`;
}

function paperPage(pub) {
  const key = pub.project || "permission-history", P = S.paperPages[key];
  if (P.template === "power-laws-preview") return powerLawsPaperPage(pub, P);
  if (P.template === "signalos-preprint") return signalosPaperPage(pub, P);
  const authors = P.aff.map((a) => `<span class="pp-author"><span class="pp-name${a[0] === S.person.name ? " me" : ""}">${esc(a[0])}</span>${a[1] ? `<span class="pp-aff">${esc(a[1])}</span>` : ""}</span>`).join("");
  const figs = [];
  for (const im of P.imgs || []) figs.push([`<img class="pp-photo" src="../${esc(im[0])}" alt="${esc(im[1])}" loading="lazy">`, im[2]]);
  if (P.img) figs.push([`<picture><source srcset="../${esc(P.img.replace(/\.(png|jpg)$/, ".webp"))}" type="image/webp"><img class="pp-photo" src="../${esc(P.img)}" alt="${esc(P.imgAlt || "")}"></picture>`, P.imgCap]);
  if (P.fig) figs.push([FIG[P.fig] ? FIG[P.fig]() : art(P.fig), P.figCap]);
  const fig = figs.map((f, i) => `<figure class="pp-fig">${f[0]}<figcaption><b>Figure ${i + 1}:</b> ${esc(f[1])}</figcaption></figure>`).join("\n    ");
  const sec = P.key.map((k, i) => `<section class="pp-sec"><h2>${i + 1} ${esc(k[0])}</h2><p>${esc(k[1])}</p></section>`).join("");
  const links = [P.pdf ? `<a href="${esc(P.pdf)}">PDF</a>` : "", pub.project && S.decks[pub.project] ? `<a href="${pub.project}.html">Slides</a>` : ""].filter(Boolean).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(pub.title)} | Ilgaz Kuscu</title>
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(pub.title)}">
  <meta property="og:description" content="${esc((P.abstract || pub.line || pub.title).slice(0, 200))}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/p/paper-${P.pid}.html">
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(pub.cover && !/\.svg$/.test(pub.cover) ? pub.cover : "img/ilgaz-hero.jpg")}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="description" content="${esc((P.abstract || pub.title).slice(0, 300))}">
  <meta name="citation_title" content="${esc(pub.title)}">
  <link rel="me" href="https://orcid.org/0009-0006-0860-7327">
  ${pub.authors.map((a) => `<meta name="citation_author" content="${esc(a)}">`).join("\n  ")}
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%238c1515'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/paper.css">
</head>
<body>
  <header class="pp-top"><a href="../index.html#section-papers">Ilgaz Kuscu</a><span class="pp-links">${links}<a href="../index.html#section-papers">All papers</a></span></header>
  <main class="pp">
    ${P.credit ? `<p class="pp-credit"><img src="../${esc(P.credit[0])}" alt="Uppsala University">${esc(P.credit[1])}</p>` : ""}
    <p class="pp-status">${esc(P.note && P.note.toLowerCase().startsWith(pub.status.toLowerCase()) ? P.note : [pub.status + ".", P.note].filter(Boolean).join(" "))}</p>
    <h1>${esc(pub.title)}</h1>
    <div class="pp-authors">${authors}</div>
    ${P.absLabel ? `<h6 class="pp-abs-h">${esc(P.absLabel)}</h6>` : ""}
    <p class="pp-abs">${P.abstract ? esc(P.abstract) : `<i>${esc(P.absNote)}</i>`}</p>
    ${fig}
    ${sec}
  </main>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script>if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });</script>
</body>
</html>
`;
}

fs.writeFileSync("index.html", home());
fs.mkdirSync("p", { recursive: true });
for (const p of S.projects) fs.writeFileSync(`p/${p.id}.html`, detail(p));
// ---------- p/project-<id>.html: arXiv-style project page ----------
function projectPage(p) {
  const M = (S.projectPages || {})[p.id] || {};
  const ok = (t) => t && !/^To be defined|^Scope to be defined/.test(t);
  const abs = [ok(p.question) ? p.question : "", ok(p.data) ? "Data: " + p.data : "", ok(p.method) ? p.method : ""].filter(Boolean).join(" ");
  const fig = M.img ? `<figure class="pp-fig"><img class="pp-photo" src="../${esc(M.img[0])}" alt="${esc(M.img[1])}" loading="lazy"><figcaption><b>Figure 1:</b> ${esc(M.img[2])}</figcaption></figure>` : "";
  const secs = [["Key result", p.results], ["Limits", p.limitations]].filter((s) => s[1] && !/^Not started|^Starts /.test(s[1]));
  const links = [M.code ? `<a href="${esc(M.code)}">Code</a>` : "", S.decks[p.id] ? `<a href="${p.id}.html">Slides</a>` : "", p.id === "signalos" ? `<a href="https://projectzero-dashboard.vercel.app/showcase">Dashboard</a>` : ""].filter(Boolean).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} | Ilgaz Kuscu</title>
  <meta name="description" content="${esc(p.summary)}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(p.title)} | Ilgaz Kuscu">
  <meta property="og:description" content="${esc(p.summary)}">
  <meta property="og:url" content="https://ilgazkuscu.github.io/p/project-${p.id}.html">
  <meta property="og:image" content="https://ilgazkuscu.github.io/${esc(M.img ? M.img[0] : p.logo || "img/ilgaz-hero.jpg")}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%238c1515'/%3E%3Ctext x='16' y='21' font-size='13' text-anchor='middle' fill='%23fff' font-family='Arial'%3EIK%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
  <link rel="stylesheet" href="../css/paper.css">
</head>
<body>
  <header class="pp-top"><a href="../index.html#section-portfolio">Ilgaz Kuscu</a><span class="pp-links">${links}<a href="../index.html#section-portfolio">All projects</a></span></header>
  <main class="pp">
    <p class="pp-status">${esc(p.category)}. ${esc(M.status || "")}</p>
    <h1>${esc(p.title)}</h1>
    <div class="pp-authors"><span class="pp-author"><span class="pp-name me">Ilgaz Kuscu</span>${M.aff ? `<span class="pp-aff">${esc(M.aff)}</span>` : ""}</span></div>
    <h6 class="pp-abs-h">Abstract</h6>
    <p class="pp-abs">${esc(abs || p.summary)}</p>
    ${fig}
    ${secs.map((s, i) => `<section class="pp-sec"><h2>${i + 1} ${esc(s[0])}</h2><p>${esc(s[1])}</p></section>`).join("")}
  </main>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script>if (window.renderMathInElement) renderMathInElement(document.body, { delimiters: [{ left: "$", right: "$", display: false }], throwOnError: false });</script>
</body>
</html>
`;
}
for (const p of portfolio) fs.writeFileSync(`p/project-${p.id}.html`, projectPage(p));
// A project that became a paper keeps its old project URL as a redirect to the paper page.
for (const pub of S.publications) {
  const f = `p/project-${pub.project}.html`;
  if (pub.project && fs.existsSync(f)) { const to = `paper-${S.paperPages[pub.project].pid}.html`; fs.writeFileSync(f, `<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>${esc(pub.title)}</title><link rel="canonical" href="https://ilgazkuscu.github.io/p/${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">${esc(pub.title)}</a></body></html>\n`); }
}
for (const pub of S.publications) fs.writeFileSync(`p/paper-${S.paperPages[pub.project || "permission-history"].pid}.html`, paperPage(pub));
console.log(`built index.html and ${S.projects.length} project pages`);
