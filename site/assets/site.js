const page = document.documentElement;
const header = document.querySelector('.masthead');
const nav = document.querySelector('#site-nav');
const menu = document.querySelector('.menu-toggle');
const mobile = matchMedia('(max-width: 800px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const artwork = hero.querySelector('.hero-art-inner');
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

const languagePicker = document.querySelector('.language-picker');
const languageLinks = [...languagePicker.querySelectorAll('[data-language]')];

function updateLanguageLink() {
  const id = location.hash.slice(1);
  const section = sections.find((element) => element.id === id);
  for (const link of languageLinks) link.hash = section ? location.hash : '';
}

updateLanguageLink();
addEventListener('hashchange', updateLanguageLink);

languagePicker.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !languagePicker.open) return;
  languagePicker.open = false;
  languagePicker.querySelector('summary').focus();
});

document.addEventListener('click', (event) => {
  if (!languagePicker.contains(event.target)) languagePicker.open = false;
});

let currentLink;
let framePending = false;

function updateScrollState() {
  framePending = false;
  const maximum = page.scrollHeight - innerHeight;
  const scroll = Math.max(0, scrollY);
  const probe = header.offsetHeight + innerHeight * .25;
  let nextLink;

  header.style.setProperty('--progress', maximum > 0 ? Math.min(scroll / maximum, 1) : 0);
  artwork.style.setProperty('--art-shift', reducedMotion.matches ? '0px' : `${Math.min(scroll * .075, hero.offsetHeight * .044)}px`);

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
reducedMotion.addEventListener('change', requestScrollUpdate);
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
