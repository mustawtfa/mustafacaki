import { profiles } from './content.mjs';

export const origin = 'https://mustafacaki.com';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (text) => String(text).replace(/[&<>"']/g, (character) => entities[character]);
const arrowDirections = { '↗': 'north-east', '↘': 'south-east', '→': 'east', '↑': 'north' };
const arrow = (symbol = '↗') => `<span class="arrow" data-direction="${arrowDirections[symbol]}" aria-hidden="true"></span>`;
const display = ([first, second]) => `${escape(first)} <em>${escape(second)}</em>`;
const prefix = (label) => `<p class="eyebrow section-label">${escape(label)}</p>`;

function external(href, label, className = 'text-link') {
  return `<a class="${className}" href="${escape(href)}">${escape(label)}${arrow()}</a>`;
}

function sectionHeading({ label, heading, intro }, id) {
  return `
    <div class="section-heading" data-reveal>
      ${prefix(label)}
      <h2 id="${id}">${display(heading)}</h2>
      ${intro ? `<p class="section-intro">${escape(intro)}</p>` : ''}
    </div>`;
}

function metadata(lang, copy) {
  const url = origin + copy.path;
  const locale = lang === 'tr' ? 'tr_TR' : 'en_US';
  const identity = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'Mustafa Çakı',
    url,
    inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      '@id': origin + '/#person',
      name: 'Mustafa Çakı',
      jobTitle: copy.role,
      url: origin + '/',
      image: origin + '/assets/mustafa-caki.webp',
      worksFor: { '@type': 'Organization', name: 'Vertex', url: profiles.vertex },
      sameAs: [profiles.linkedin, profiles.github, 'https://www.vertexishere.com/tr/mustafa-caki'],
      knowsAbout: ['Technology', 'Artificial intelligence', 'Neuroscience'],
    },
  };

  return `
  <title>${escape(copy.title)}</title>
  <meta name="description" content="${escape(copy.description)}">
  <meta name="theme-color" content="#141310">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="tr" href="${origin}/">
  <link rel="alternate" hreflang="en" href="${origin}/en/">
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${locale}">
  <meta property="og:title" content="${escape(copy.title)}">
  <meta property="og:description" content="${escape(copy.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin}/assets/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(identity).replaceAll('<', '\\u003c')}</script>`;
}

function header(lang, copy) {
  const other = lang === 'tr' ? 'en' : 'tr';
  const href = lang === 'tr' ? '/en/' : '/';
  return `
  <a class="skip" href="#main">${escape(copy.skip)}</a>
  <header class="masthead">
    <div class="progress-bar" aria-hidden="true"></div>
    <div class="shell nav-shell">
      <a class="wordmark" href="${copy.path}" aria-label="MÇ Mustafa Çakı">
        <span class="monogram" aria-hidden="true">M<span>Ç</span></span>
        <span class="wordmark-name">Mustafa Çakı</span>
      </a>
      <nav id="site-nav" class="site-nav" aria-label="${escape(copy.navLabel)}">
        ${Object.entries(copy.nav).map(([id, label]) => `<a href="#${id}">${escape(label)}</a>`).join('')}
      </nav>
      <div class="nav-actions">
        <a class="language" data-language href="${href}" hreflang="${other}" lang="${other}" aria-label="${other.toUpperCase()} ${copy.otherLanguage}">${other.toUpperCase()}${arrow('↗')}</a>
        <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${escape(copy.menu)}" data-open-label="${escape(copy.menu)}" data-close-label="${escape(copy.closeMenu)}"><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

function hero(copy) {
  return `
    <section class="hero" id="top" aria-labelledby="name">
      <div class="shell hero-shell">
        <div class="hero-main">
          <figure class="hero-art" aria-hidden="true">
            <div class="hero-art-inner">
              <picture>
                <source media="(max-width: 700px)" srcset="/assets/wing-800.webp">
                <img src="/assets/wing.webp" alt="" width="1440" height="960" fetchpriority="high">
              </picture>
            </div>
            <span class="frame-mark frame-mark-top"></span><span class="frame-mark frame-mark-bottom"></span>
          </figure>
          <div class="hero-copy">
            <p class="eyebrow hero-role">${escape(copy.role)}</p>
            <h1 id="name"><span>Mustafa</span> <em>Çakı<span>.</span></em></h1>
            <p class="hero-line">${escape(copy.heroLine)}</p>
            <a class="hero-link" href="#work">${escape(copy.heroAction)}${arrow('↘')}</a>
          </div>
        </div>
        <div class="hero-bottom">
          <a href="#about" class="eyebrow scroll-link"><span class="scroll-glyph" aria-hidden="true">↓</span>${escape(copy.discover)}</a>
          <span class="eyebrow location">${escape(copy.place)}</span>
        </div>
      </div>
    </section>`;
}

function about(copy, lang) {
  const a = copy.about;
  return `
    <section id="about" class="section light" aria-labelledby="about-title">
      <div class="shell">
        <div class="about-grid">
          <div>
            ${sectionHeading(a, 'about-title')}
            <figure class="portrait" data-reveal>
              <img src="/assets/mustafa-caki.webp" alt="${escape(a.portrait)}" width="490" height="640" loading="lazy">
            </figure>
          </div>
          <div class="about-copy" data-reveal>
            ${a.paragraphs.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
            <p>${escape(a.turningPoint)}</p>
            <p class="statement">${escape(a.quote)}</p>
            ${external(`https://www.vertexishere.com/${lang}/mustafa-caki`, a.bio)}
          </div>
        </div>
        <div class="milestones" data-reveal>
          <h3 class="eyebrow">${escape(a.milestones)}</h3>
          <ol class="timeline">
            ${a.timeline.map(([year, title, body, href]) => `
            <li><span class="milestone-year">${escape(year)}</span><h4>${href ? external(href, title, 'milestone-link') : escape(title)}</h4><p>${escape(body)}</p></li>`).join('')}
          </ol>
        </div>
      </div>
    </section>`;
}

function work(copy) {
  const w = copy.work;
  return `
    <section id="work" class="section dark" aria-labelledby="work-title">
      <div class="shell">
        ${sectionHeading(w, 'work-title')}
        <div class="projects">
          <article class="project" data-reveal>
            <div class="project-art vertex-art" aria-hidden="true">
              <div class="project-grid"></div><div class="vertex-axis"></div>
              <div class="brand-ring"></div>
              <img src="/assets/vertex-logo.svg" alt="" width="126" height="126" loading="lazy">
            </div>
            <div class="project-body">
              <div class="project-title"><h3>Vertex</h3><p class="eyebrow">${escape(w.vertexRole)}</p></div>
              <p>${escape(w.vertexBody)}</p>
              <div class="project-links">${external(profiles.vertex, w.visitVertex)}</div>
            </div>
          </article>
          <article class="project" data-reveal>
            <div class="project-art cortex-art" aria-hidden="true">
              <div class="project-grid"></div><div class="cortex-orbits"></div>
              <img src="/assets/cortex-logo.png" alt="" width="116" height="116" loading="lazy">
            </div>
            <div class="project-body">
              <div class="project-title"><h3>Cortex</h3><p class="eyebrow">${escape(w.cortexRole)}</p></div>
              <p>${escape(w.cortexBody)}</p>
              <div class="project-links">
                ${external(profiles.cortex, w.visitCortex)}
                <div class="store-links" role="group" aria-label="${escape(w.downloadLinks)}">
                  ${external(profiles.appStore, 'App Store', 'store-link')}
                  ${external(profiles.play, 'Google Play', 'store-link')}
                </div>
              </div>
            </div>
          </article>
        </div>
        <article class="early-project" data-reveal>
          <h3>All Star</h3>
          <p>${escape(w.allStar)}</p>
          ${external(profiles.allStar, 'Google Play', 'store-link')}
        </article>
        <div class="figures" data-reveal>
          <a class="figure-source" href="${profiles.pendik}" aria-label="${escape(w.statsSource)}">Cortex ${arrow()}</a>
          <div><strong>100k+</strong><span>${escape(w.downloads)}</span></div>
          <div><strong>190+</strong><span>${escape(w.countries)}</span></div>
        </div>
      </div>
    </section>`;
}

function ideas(copy) {
  const i = copy.ideas;
  return `
    <section id="ideas" class="section light ideas" aria-labelledby="ideas-title">
      <div class="shell ideas-grid">
        ${sectionHeading(i, 'ideas-title')}
        <div class="notes" data-reveal>
          ${i.notes.map(([topic, title, question, paragraph]) => `
          <details class="note">
            <summary>
              <span class="eyebrow note-topic">${escape(topic)}</span>
              <span class="note-title">${escape(title)}</span>
              <span class="note-question">${escape(question)}</span>
              <span class="note-toggle" aria-hidden="true"></span>
            </summary>
            <p>${escape(paragraph)}</p>
          </details>`).join('')}
        </div>
      </div>
    </section>`;
}

function press(copy) {
  const p = copy.press;
  return `
    <section id="press" class="section light press" aria-labelledby="press-title">
      <div class="shell">
        <div class="press-heading">
          ${sectionHeading(p, 'press-title')}
          <div class="press-filters" role="group" aria-label="${escape(p.filterLabel)}" hidden>
            ${Object.entries(p.filters).map(([key, label]) => `<button type="button" data-filter="${key}" aria-controls="press-list" aria-pressed="${key === 'all'}">${escape(label)}</button>`).join('')}
          </div>
        </div>
        <ul class="press-list" id="press-list" data-reveal>
          ${p.items.map(({type, date, dateTime, source, title, href}) => `
          <li data-kind="${type}">
            <a href="${escape(href)}">
              <span class="press-source">${escape(source)}</span>
              <span class="press-title">${escape(title)}</span>
              <time datetime="${dateTime}">${escape(date)}</time>
              ${arrow()}
            </a>
          </li>`).join('')}
        </ul>
        <p class="sr-only" data-press-status role="status"></p>
      </div>
    </section>`;
}

function contact(copy) {
  const c = copy.contact;
  return `
    <footer id="contact" class="contact dark" aria-labelledby="contact-title">
      <div class="shell">
        <div class="contact-grid" data-reveal>
          ${sectionHeading(c, 'contact-title')}
          <div class="contact-copy">
            <p>${escape(c.body)}</p>
            ${external(profiles.linkedin, c.primary)}
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 Mustafa Çakı</span>
          <div class="socials">
            ${external(profiles.linkedin, 'LinkedIn', 'foot-link')}
            ${external(profiles.github, 'GitHub', 'foot-link')}
          </div>
          <a class="to-top" href="#top">${escape(c.toTop)}${arrow('↑')}</a>
        </div>
      </div>
    </footer>`;
}

const head = `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="/assets/icon.png" type="image/png">
  <link rel="stylesheet" href="/assets/fonts.css">
  <link rel="stylesheet" href="/assets/site.css">`;

export function render(lang, copy) {
  return `<!doctype html>
<html lang="${lang}">
<head>${head}${metadata(lang, copy)}
  <link rel="preload" href="/assets/fonts/instrument-serif-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script type="module" src="/assets/site.js"></script>
</head>
<body>
  ${header(lang, copy)}
  <main id="main" tabindex="-1">
    ${hero(copy)}
    ${about(copy, lang)}
    ${work(copy)}
    ${ideas(copy)}
    ${press(copy)}
  </main>
  ${contact(copy)}
</body>
</html>
`;
}

export function renderNotFound(copy, englishCopy) {
  return `<!doctype html>
<html lang="tr">
<head>${head}
  <title>404 — Mustafa Çakı</title>
  <meta name="robots" content="noindex">
</head>
<body class="dark">
  <main class="missing shell">
    <p class="eyebrow">404</p>
    <h1>${escape(copy.notFound[0])}</h1>
    <p lang="en">${escape(englishCopy.notFound[0])}</p>
    <div><a class="text-link" href="/">${escape(copy.notFound[1])}${arrow('→')}</a> <a class="text-link" href="/en/" lang="en">${escape(englishCopy.notFound[1])}${arrow('→')}</a></div>
  </main>
</body>
</html>
`;
}
