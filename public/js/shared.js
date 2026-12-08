/* ================================================
   Dimensione Dolce — Shared JS
   Loaded with defer on every page.
   ================================================ */

/* 1. Header scroll effect
   ------------------------------------------------ */
const hdr = document.getElementById('hdr');
if (hdr) {
  const isHomepage = /^\/(en\/?)?(index\.html)?$/.test(window.location.pathname);
  const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

  const updateHeaderState = () => {
    const scrolled = window.scrollY > 60;
    hdr.classList.toggle('is-scrolled', scrolled);
    hdr.classList.toggle('is-home-hidden', isHomepage && isMobile() && window.scrollY < 30);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('resize', updateHeaderState, { passive: true });
}

/* 1b. Homepage: swap the large logo for the header logo on scroll
   ------------------------------------------------ */
const heroLogo = document.querySelector('.hero__logo-full');
if (hdr && heroLogo) {
  new IntersectionObserver(([entry]) => {
    hdr.classList.toggle('is-hero-logo', entry.isIntersecting);
  }, { rootMargin: '-64px 0px 0px 0px' }).observe(heroLogo);

  // Shift (in em, so it holds at any font size) that centers the two link groups as one
  const centerLinks = () => {
    const width = (side) => {
      const links = hdr.querySelectorAll('.hdr__nav--' + side + ' .hdr__link');
      const last = links[links.length - 1];
      return last ? last.offsetLeft + last.offsetWidth - links[0].offsetLeft : 0;
    };
    const left = width('left'), right = width('right');
    if (!left || !right) return;
    const style = getComputedStyle(hdr.querySelector('.hdr__link'));
    const trailing = parseFloat(style.letterSpacing) || 0;
    hdr.style.setProperty('--hdr-shift', (left - right + trailing) / 2 / parseFloat(style.fontSize) + 'em');
  };
  centerLinks();
  if (document.fonts) document.fonts.ready.then(centerLinks);
  window.addEventListener('resize', centerLinks, { passive: true });
}

/* 2. Mobile sidebar
   ------------------------------------------------ */
const hdrBurger  = document.getElementById('hdrBurger');
const mobSidebar = document.getElementById('mobSidebar');
const mobOverlay = document.getElementById('mobOverlay');
const mobClose   = document.getElementById('mobClose');

if (hdrBurger && mobSidebar) {
  function openMob() {
    hdrBurger.classList.add('is-open');
    mobSidebar.classList.add('is-open');
    if (mobOverlay) mobOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeMob() {
    hdrBurger.classList.remove('is-open');
    mobSidebar.classList.remove('is-open');
    if (mobOverlay) mobOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  hdrBurger.addEventListener('click', () => {
    mobSidebar.classList.contains('is-open') ? closeMob() : openMob();
  });
  if (mobClose)   mobClose.addEventListener('click', closeMob);
  if (mobOverlay) mobOverlay.addEventListener('click', closeMob);

  mobSidebar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMob);
  });
}

/* 2b. Category bar: mark the section on screen and keep its link visible
   ------------------------------------------------ */
document.querySelectorAll('.menu-nav').forEach((nav) => {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  let current = null, queued = false;
  const update = () => {
    queued = false;
    if (!nav.offsetParent) return;
    const line = nav.getBoundingClientRect().bottom + 80;
    const reached = links.filter((a) => {
      const section = document.getElementById(a.hash.slice(1));
      return section && section.getBoundingClientRect().top <= line;
    });
    const next = reached[reached.length - 1] || null;
    if (next === current) return;
    if (current) current.removeAttribute('aria-current');
    current = next;
    if (!current) return;
    current.setAttribute('aria-current', 'true');
    nav.scrollTo({ left: current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2, behavior: 'smooth' });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  update();
});

/* 3. Gallery drag-to-scroll
   ------------------------------------------------ */
const galTrack = document.getElementById('galTrack');
const galFill  = document.getElementById('galProgressFill') || document.getElementById('galFill');

if (galTrack) {
  let isDragging = false, startX, scrollStart, hasDragged = false;

  function updateProgress() {
    if (!galFill) return;
    const max = galTrack.scrollWidth - galTrack.clientWidth;
    galFill.parentElement.style.visibility = max > 1 ? '' : 'hidden';
    if (max <= 1) return;
    const pct   = galTrack.scrollLeft / max;
    const fillW = Math.max(20, (galTrack.clientWidth / galTrack.scrollWidth) * 100);
    const travel = 100 - fillW;
    galFill.style.width     = fillW + '%';
    galFill.style.transform = `translateX(${pct * travel * (100 / fillW)}%)`;
  }

  galTrack.addEventListener('scroll', () => updateProgress(), { passive: true });
  galTrack.addEventListener('mousedown', (e) => {
    isDragging = true; hasDragged = false;
    startX = e.pageX - galTrack.offsetLeft;
    scrollStart = galTrack.scrollLeft;
    galTrack.classList.add('is-dragging');
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return; e.preventDefault();
    const walk = (e.pageX - galTrack.offsetLeft - startX) * 1.5;
    if (Math.abs(walk) > 5) hasDragged = true;
    galTrack.scrollLeft = scrollStart - walk;
  });
  window.addEventListener('mouseup', () => {
    if (!isDragging) return; isDragging = false;
    galTrack.classList.remove('is-dragging');
  });
  galTrack.addEventListener('click', (e) => {
    if (hasDragged) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  updateProgress();
  window.addEventListener('resize', updateProgress, { passive: true });
}

/* 4. Custom cursor (desktop + fine pointer only)
   ------------------------------------------------ */
const cursorDot = document.getElementById('cursorDot');
if (cursorDot && window.matchMedia('(min-width:769px) and (pointer:fine)').matches) {
  document.addEventListener('mousemove', e => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top  = e.clientY + 'px';
    if (!cursorDot.classList.contains('is-visible')) cursorDot.classList.add('is-visible');
  });
  document.addEventListener('mouseleave', () => cursorDot.classList.remove('is-visible'));
  document.querySelectorAll('a, button, .gal__item, .cs-gal__item').forEach(el => {
    el.addEventListener('mouseenter', () => cursorDot.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursorDot.classList.remove('is-hovering'));
  });
}

/* 5. Scroll reveal
   ------------------------------------------------ */
const reveals = document.querySelectorAll('.rv');
if (reveals.length) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-v'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => obs.observe(el));
}

/* 6. Page transition
   ------------------------------------------------ */
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) return;
  link.addEventListener('click', (e) => {
    const target = new URL(href, window.location.href);
    if (target.hash && target.pathname === window.location.pathname) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    const nextUrl = new URL(href, window.location.origin);
    // Cambiando lingua si resta nella stessa sezione della pagina.
    if (link.classList.contains('lang-switch__link') && !nextUrl.hash) nextUrl.hash = window.location.hash;
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((value, key) => {
      if (key.startsWith('sanity-') || key === 'preview') {
        nextUrl.searchParams.set(key, value);
      }
    });
    setTimeout(() => { window.location.href = nextUrl.toString(); }, 300);
  });
});

window.addEventListener('pageshow', (e) => {
  document.body.classList.remove('is-leaving');
  if (e.persisted) {
    document.querySelectorAll('.rv').forEach(el => el.classList.add('is-v'));
  }
});

// Cookie banner
const cookieBanner = document.querySelector('.cookie-banner');
const cookieBtn = document.querySelector('.cookie-banner__btn');
if (cookieBanner && cookieBtn) {
  if (!localStorage.getItem('dd_cookie_consent')) {
    setTimeout(() => cookieBanner.classList.add('is-visible'), 1000);
  }
  cookieBtn.addEventListener('click', () => {
    localStorage.setItem('dd_cookie_consent', 'accepted');
    cookieBanner.classList.remove('is-visible');
  });
}
