const page = document.documentElement;
const header = document.querySelector('.masthead');
const nav = document.querySelector('#site-nav');
const menu = document.querySelector('.menu-toggle');
const mobile = matchMedia('(max-width: 1050px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const stage = hero.querySelector('.hero-stage');
const heroCopy = hero.querySelector('.hero-copy');
const heroFooter = hero.querySelector('.hero-bottom');
const navLinks = [...nav.querySelectorAll('a')];
const sections = navLinks.map((link) => document.getElementById(link.hash.slice(1)));

function toggleMenu(open) {
  nav.toggleAttribute('data-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? menu.dataset.closeLabel : menu.dataset.openLabel);
}

menu.addEventListener('click', () => toggleMenu(!nav.hasAttribute('data-open')));

nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !nav.hasAttribute('data-open')) return;

  toggleMenu(false);
  const section = document.getElementById(link.hash.slice(1));
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !nav.hasAttribute('data-open')) return;

  toggleMenu(false);
  menu.focus();
});

document.addEventListener('click', (event) => {
  if (nav.hasAttribute('data-open') && !header.contains(event.target)) toggleMenu(false);
});

mobile.addEventListener('change', () => toggleMenu(false));
page.classList.add('enhanced');

const languageLinks = [...document.querySelectorAll('[data-language]')];

function updateLanguageLink() {
  const id = location.hash.slice(1);
  const section = sections.find((element) => element.id === id);
  for (const link of languageLinks) link.hash = section ? location.hash : '';
}

updateLanguageLink();
addEventListener('hashchange', updateLanguageLink);

function phase(progress, start, end) {
  const fraction = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

let lastHeroProgress;

function updateHero(scroll) {
  if (reducedMotion.matches) return;

  const travel = hero.offsetHeight - stage.offsetHeight;
  const progress = travel > 0 ? Math.min(1, scroll / travel) : 0;
  if (progress === lastHeroProgress) return;
  lastHeroProgress = progress;
  const exit = phase(progress, .04, .42);
  const line = phase(progress, .33, .56) * (1 - phase(progress, .71, .94));
  hero.style.setProperty('--scene-progress', phase(progress, 0, 1));
  hero.style.setProperty('--hero-exit', exit);
  hero.style.setProperty('--hero-line', line);
  hero.style.setProperty('--hero-handoff', phase(progress, .76, 1));
  heroCopy.toggleAttribute('data-away', exit > .97);
  heroFooter.toggleAttribute('data-away', exit > .97);
}

function syncMotion() {
  page.classList.toggle('has-scroll-scene', !reducedMotion.matches);
  if (reducedMotion.matches) {
    lastHeroProgress = undefined;
    hero.removeAttribute('style');
    heroCopy.removeAttribute('data-away');
    heroFooter.removeAttribute('data-away');
  }
}

syncMotion();

let currentLink;
let framePending = false;

function updateScrollState() {
  framePending = false;
  const maximum = page.scrollHeight - innerHeight;
  const scroll = Math.max(0, scrollY);
  const probe = header.offsetHeight + innerHeight * .25;
  let nextLink;

  header.style.setProperty('--progress', maximum > 0 ? Math.min(scroll / maximum, 1) : 0);
  header.toggleAttribute('data-scrolled', scroll > 18);
  updateHero(scroll);

  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= probe) nextLink = navLinks[index];
  }

  if (scroll > 0 && scroll >= maximum - 2) nextLink = navLinks.at(-1);
  if (currentLink === nextLink) return;

  currentLink?.removeAttribute('aria-current');
  nextLink?.setAttribute('aria-current', 'location');
  currentLink = nextLink;
}

function requestScrollUpdate() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(updateScrollState);
}

addEventListener('scroll', requestScrollUpdate, { passive: true });
addEventListener('resize', requestScrollUpdate);
reducedMotion.addEventListener('change', () => {
  syncMotion();
  requestScrollUpdate();
});
new ResizeObserver(requestScrollUpdate).observe(document.body);
updateScrollState();

if (typeof IntersectionObserver !== 'undefined' && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('awaiting-view');
      observer.unobserve(target);
    }
  }, { threshold: .08 });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    if (element.getBoundingClientRect().top < innerHeight) continue;
    element.classList.add('awaiting-view');
    observer.observe(element);
  }

  page.classList.add('motion');
}

const filters = document.querySelector('.press-filters');
const filterButtons = [...filters.querySelectorAll('button')];
const archive = [...document.querySelectorAll('#press-list li')];
const status = document.querySelector('[data-press-status]');

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;

  for (const option of filterButtons) option.setAttribute('aria-pressed', String(option === button));

  let visible = 0;
  for (const item of archive) {
    item.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== item.dataset.kind;
    if (!item.hidden) visible++;
  }

  status.textContent = `${button.textContent} · ${visible}`;
  requestScrollUpdate();
});

filters.hidden = false;
