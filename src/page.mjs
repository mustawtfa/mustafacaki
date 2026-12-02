import { languages, pathFor, profiles } from './content.mjs';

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
  <meta name="theme-color" content="#08090b">
  <link rel="canonical" href="${url}">
  ${Object.keys(languages).map((code) => `<link rel="alternate" hreflang="${code}" href="${origin + pathFor(code)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${new Intl.Locale(lang).maximize().baseName.replace(/-[A-Z][a-z]{3}/, '').replace('-', '_')}">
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
  return `
  <a class="skip" href="#main">${escape(copy.skip)}</a>
  <header class="masthead">
    <div class="progress-bar" aria-hidden="true"></div>
    <div class="shell nav-shell">
      <a class="wordmark" href="${copy.path}" aria-label="M Mustafa Çakı">
        <span class="monogram" aria-hidden="true">M</span>
        <span class="wordmark-name">Mustafa Çakı</span>
      </a>
      <nav id="site-nav" class="site-nav" aria-label="${escape(copy.navLabel)}">
        ${Object.entries(copy.nav).map(([id, label]) => `<a href="#${id}">${escape(label)}</a>`).join('')}
      </nav>
      <details class="language-picker">
        <summary class="language-trigger" aria-controls="language-panel" aria-label="${escape(languages[lang] + ' · ' + copy.languageMenu)}">
          <span class="language-globe" aria-hidden="true"></span>
          <span>${escape(languages[lang])}</span>
          <span class="language-chevron" aria-hidden="true"></span>
        </summary>
        <nav class="language-panel" id="language-panel" aria-label="${escape(copy.languageMenu)}">
          <ul class="language-list">
            ${Object.entries(languages).map(([code, name]) => `<li><a data-language href="${pathFor(code)}" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="page"' : ''}><bdi>${escape(name)}</bdi>${code === lang ? '<span aria-hidden="true">✓</span>' : ''}</a></li>`).join('')}
          </ul>
        </nav>
      </details>
      <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${escape(copy.menu)}" data-open-label="${escape(copy.menu)}" data-close-label="${escape(copy.closeMenu)}"><span></span><span></span></button>
    </div>
  </header>`;
}

function hero(copy) {
  return `
    <section class="hero" id="top" aria-labelledby="name">
      <div class="hero-stage">
        <div class="hero-art" aria-hidden="true">
          <picture>
            <source media="(max-width: 800px)" srcset="/assets/orkhon-mobile.webp">
            <img src="/assets/orkhon.webp" alt="" width="1440" height="960" fetchpriority="high">
          </picture>
        </div>
        <div class="shell hero-shell">
          <div class="hero-main">
            <div class="hero-copy">
              <p class="eyebrow hero-role">${escape(copy.role)}</p>
              <h1 id="name" lang="tr"><span>Mustafa</span> <em>Çakı<span>.</span></em></h1>
              <a class="hero-link" href="#work">${escape(copy.heroAction)}${arrow('↘')}</a>
            </div>
            <p class="hero-line">${escape(copy.heroLine)}</p>
          </div>
          <div class="hero-bottom">
            <a href="#about" class="eyebrow scroll-link"><span class="scroll-glyph" aria-hidden="true">↓</span>${escape(copy.discover)}</a>
            <span class="eyebrow location">${escape(copy.place)}</span>
          </div>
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
            ${external(`https://www.vertexishere.com/${lang === 'tr' ? 'tr' : 'en'}/mustafa-caki`, a.bio)}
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
  const products = ['Cortex', 'Ally', 'Mergen'];
  return `
    <section id="work" class="section dark" aria-labelledby="work-title">
      <div class="shell">
        <div class="vertex-intro" data-reveal>
          <img class="vertex-emblem" src="/assets/vertex-logo.svg" alt="" width="280" height="280" loading="lazy">
          <div class="vertex-copy">
            <p class="eyebrow vertex-role">${escape(copy.role)}</p>
            <h2 id="work-title">${display(w.heading)}</h2>
            <p class="vertex-description">${escape(w.vertexBody)}</p>
            ${external(profiles.vertex, w.visitVertex)}
          </div>
        </div>
        <div class="product-list">
          ${products.map((name, index) => {
            const [category, description] = w.products[index];
            return `<article class="product" data-reveal>
              <a href="${profiles[name.toLowerCase()]}">
                <p class="eyebrow">${escape(category)}</p>
                <h3>${name}</h3>
                <p class="product-description">${escape(description)}</p>
                ${arrow()}
              </a>
            </article>`;
          }).join('')}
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

const speakerPhoto = {
  filename: 'ozgurkon-portre.webp', width: 600, height: 600,
  credit: 'ÖzgürKon / Özgür Yazılım Derneği',
  license: 'https://creativecommons.org/licenses/by-sa/4.0/',
};
const pressPhotos = {
  [profiles.karaman]: { filename: 'vertex-ekibi.webp', width: 900, height: 506 },
  [profiles.tv]: { filename: 'pendikli-tv-ziyareti.webp', width: 900, height: 506 },
  [profiles.talkTr]: speakerPhoto,
  [profiles.talkEn]: speakerPhoto,
};

function pressItem({ type, date, dateTime, source, title, href }) {
  const photo = pressPhotos[href];
  return `
          <li class="press-item" data-kind="${type}"${photo ? ' data-photo' : ''}>
            <a class="press-link" href="${escape(href)}">
              ${photo ? `<span class="press-photo"><img src="/assets/${photo.filename}" alt="" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></span>` : ''}
              <span class="press-item-copy">
                <span class="press-meta"><span>${escape(source)}</span><time datetime="${dateTime}">${escape(date)}</time></span>
                <span class="press-title">${escape(title)}</span>
                ${arrow()}
              </span>
            </a>
            ${photo?.license ? `<p class="press-credit"><a href="${escape(href)}">${escape(photo.credit)}</a> · <a href="${photo.license}" lang="en">CC BY-SA 4.0</a></p>` : ''}
          </li>`;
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
          ${p.items.map(pressItem).join('')}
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

const head = (assets) => `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="/assets/icon.png?v=2" type="image/png">
  <link rel="stylesheet" href="${assets.fonts}">
  <link rel="stylesheet" href="${assets.style}">`;

export function render(lang, copy, assets) {
  return `<!doctype html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>
<head>${head(assets)}${metadata(lang, copy)}
  <link rel="preload" href="/assets/fonts/instrument-serif-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script type="module" src="${assets.script}"></script>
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

export function renderNotFound(copy, englishCopy, assets) {
  return `<!doctype html>
<html lang="tr">
<head>${head(assets)}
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
import { languages, pathFor, profiles } from './content.mjs';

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
  <meta name="theme-color" content="#08090b">
  <link rel="canonical" href="${url}">
  ${Object.keys(languages).map((code) => `<link rel="alternate" hreflang="${code}" href="${origin + pathFor(code)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${origin}/">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${new Intl.Locale(lang).maximize().baseName.replace(/-[A-Z][a-z]{3}/, '').replace('-', '_')}">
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
  return `
  <a class="skip" href="#main">${escape(copy.skip)}</a>
  <header class="masthead">
    <div class="progress-bar" aria-hidden="true"></div>
    <div class="shell nav-shell">
      <a class="wordmark" href="${copy.path}" aria-label="M Mustafa Çakı">
        <span class="monogram" aria-hidden="true">M</span>
        <span class="wordmark-name">Mustafa Çakı</span>
      </a>
      <nav id="site-nav" class="site-nav" aria-label="${escape(copy.navLabel)}">
        ${Object.entries(copy.nav).map(([id, label]) => `<a href="#${id}">${escape(label)}</a>`).join('')}
      </nav>
      <nav class="language-nav" aria-label="${escape(copy.languageMenu)}">
        <ul class="language-list">
          ${Object.entries(languages).map(([code, name]) => `<li><a data-language href="${pathFor(code)}" lang="${code}" hreflang="${code}" dir="auto"${code === lang ? ' aria-current="page"' : ''}>${escape(name)}</a></li>`).join('')}
        </ul>
      </nav>
      <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${escape(copy.menu)}" data-open-label="${escape(copy.menu)}" data-close-label="${escape(copy.closeMenu)}"><span></span><span></span></button>
    </div>
  </header>`;
}

function hero(copy) {
  return `
    <section class="hero" id="top" aria-labelledby="name">
      <div class="hero-stage">
        <div class="hero-art" aria-hidden="true">
          <picture>
            <source media="(max-width: 800px)" srcset="/assets/orkhon-mobile.webp">
            <img src="/assets/orkhon.webp" alt="" width="1440" height="960" fetchpriority="high">
          </picture>
        </div>
        <div class="shell hero-shell">
          <div class="hero-main">
            <div class="hero-copy">
              <p class="eyebrow hero-role">${escape(copy.role)}</p>
              <h1 id="name" lang="tr"><span>Mustafa</span> <em>Çakı<span>.</span></em></h1>
              <a class="hero-link" href="#work">${escape(copy.heroAction)}${arrow('↘')}</a>
            </div>
            <p class="hero-line">${escape(copy.heroLine)}</p>
          </div>
          <div class="hero-bottom">
            <a href="#about" class="eyebrow scroll-link"><span class="scroll-glyph" aria-hidden="true">↓</span>${escape(copy.discover)}</a>
            <span class="eyebrow location">${escape(copy.place)}</span>
          </div>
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
            ${external(`https://www.vertexishere.com/${lang === 'tr' ? 'tr' : 'en'}/mustafa-caki`, a.bio)}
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
  const products = ['Cortex', 'Ally', 'Mergen'];
  return `
    <section id="work" class="section dark" aria-labelledby="work-title">
      <div class="shell">
        <div class="vertex-intro" data-reveal>
          <img class="vertex-emblem" src="/assets/vertex-logo.svg" alt="" width="280" height="280" loading="lazy">
          <div class="vertex-copy">
            <p class="eyebrow vertex-role">${escape(copy.role)}</p>
            <h2 id="work-title">${display(w.heading)}</h2>
            <p class="vertex-description">${escape(w.vertexBody)}</p>
            ${external(profiles.vertex, w.visitVertex)}
          </div>
        </div>
        <div class="product-list">
          ${products.map((name, index) => {
            const [category, description] = w.products[index];
            return `<article class="product" data-reveal>
              <a href="${profiles[name.toLowerCase()]}">
                <p class="eyebrow">${escape(category)}</p>
                <h3>${name}</h3>
                <p class="product-description">${escape(description)}</p>
                ${arrow()}
              </a>
            </article>`;
          }).join('')}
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

const head = (assets) => `
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="/assets/icon.png?v=2" type="image/png">
  <link rel="stylesheet" href="${assets.fonts}">
  <link rel="stylesheet" href="${assets.style}">`;

export function render(lang, copy, assets) {
  return `<!doctype html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>
<head>${head(assets)}${metadata(lang, copy)}
  <link rel="preload" href="/assets/fonts/instrument-serif-normal-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script type="module" src="${assets.script}"></script>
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

export function renderNotFound(copy, englishCopy, assets) {
  return `<!doctype html>
<html lang="tr">
<head>${head(assets)}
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
