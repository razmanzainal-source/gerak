/* ==========================================================================
   GERAK landing page — progressive enhancement only.
   No dependencies, no tracking, no network calls.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Language (BM default, EN optional, persisted locally)
     ------------------------------------------------------------------------ */
  const LANG_KEY = 'gerak-lang';
  const EN = {
    title: 'GERAK — You don’t have to be an athlete to start living healthier. | Offline-first wellness app',
    description:
      'Start with one small step. Track movement, protect your rest, calm your mind and understand your nutrition in GERAK — an offline-first wellness app. Free to start; GERAK Pro introductory price RM9.90, one-time payment.',
    ogTitle: 'GERAK — You don’t have to be an athlete to start living healthier.',
    ogDescription:
      'Start with one small step. Movement, rest, calm and nutrition in one app. GERAK Pro introductory price RM9.90, one-time payment.',
    twitterTitle: 'GERAK — You don’t have to be an athlete to start living healthier.',
    twitterDescription:
      'Offline-first wellness app for movement, rest and calm. Free to start. GERAK Pro introductory price RM9.90, one-time payment.',
  };

  const metaEls = {
    description: document.querySelector('meta[name="description"]'),
    ogTitle: document.querySelector('meta[property="og:title"]'),
    ogDescription: document.querySelector('meta[property="og:description"]'),
    twitterTitle: document.querySelector('meta[name="twitter:title"]'),
    twitterDescription: document.querySelector('meta[name="twitter:description"]'),
  };

  const MS = {
    title: document.title,
    description: metaEls.description ? metaEls.description.getAttribute('content') : '',
    ogTitle: metaEls.ogTitle ? metaEls.ogTitle.getAttribute('content') : '',
    ogDescription: metaEls.ogDescription ? metaEls.ogDescription.getAttribute('content') : '',
    twitterTitle: metaEls.twitterTitle ? metaEls.twitterTitle.getAttribute('content') : '',
    twitterDescription: metaEls.twitterDescription
      ? metaEls.twitterDescription.getAttribute('content')
      : '',
  };

  const textNodes = Array.from(document.querySelectorAll('[data-en]'));
  const altNodes = Array.from(document.querySelectorAll('[data-en-alt]'));
  const ariaNodes = Array.from(document.querySelectorAll('[data-en-aria-label]'));

  // Capture the original BM state once so switching back is lossless.
  textNodes.forEach((el) => {
    el.dataset.msHtml = el.innerHTML;
  });
  altNodes.forEach((el) => {
    el.dataset.msAlt = el.getAttribute('alt') || '';
  });
  ariaNodes.forEach((el) => {
    el.dataset.msAriaLabel = el.getAttribute('aria-label') || '';
  });

  const langButtons = Array.from(document.querySelectorAll('.lang-switch [data-lang]'));
  let currentLang = 'ms';
  let activeLightboxCard = null;
  let lightboxTrigger = null;

  function readStoredLang() {
    try {
      const stored = window.localStorage.getItem(LANG_KEY);
      return stored === 'en' ? 'en' : 'ms';
    } catch (err) {
      return 'ms';
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (err) {
      /* Storage can be unavailable in private modes — the toggle still works. */
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ms';
    const useEn = currentLang === 'en';
    const strings = useEn ? EN : MS;

    root.lang = useEn ? 'en' : 'ms';
    document.title = strings.title;

    if (metaEls.description) metaEls.description.setAttribute('content', strings.description);
    if (metaEls.ogTitle) metaEls.ogTitle.setAttribute('content', strings.ogTitle);
    if (metaEls.ogDescription) metaEls.ogDescription.setAttribute('content', strings.ogDescription);
    if (metaEls.twitterTitle) metaEls.twitterTitle.setAttribute('content', strings.twitterTitle);
    if (metaEls.twitterDescription) {
      metaEls.twitterDescription.setAttribute('content', strings.twitterDescription);
    }

    textNodes.forEach((el) => {
      // innerHTML is safe here: both sources are static strings from our own markup.
      el.innerHTML = useEn ? el.getAttribute('data-en') : el.dataset.msHtml;
    });

    altNodes.forEach((el) => {
      el.setAttribute('alt', useEn ? el.getAttribute('data-en-alt') : el.dataset.msAlt);
    });

    ariaNodes.forEach((el) => {
      el.setAttribute(
        'aria-label',
        useEn ? el.getAttribute('data-en-aria-label') : el.dataset.msAriaLabel
      );
    });

    langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === currentLang));
    });

    syncMenuLabel();
    syncLightboxLanguage();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang === 'en' ? 'en' : 'ms';
      if (next === currentLang) return;
      storeLang(next);
      applyLanguage(next);
    });
  });

  /* ------------------------------------------------------------------------
     Header: scrolled state + mobile menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navToggle = header ? header.querySelector('.nav-toggle') : null;
  const navLinks = document.getElementById('nav-links');

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  function menuLabel(open) {
    if (currentLang === 'en') return open ? 'Close menu' : 'Open menu';
    return open ? 'Tutup menu' : 'Buka menu';
  }

  function setMenu(open) {
    if (!header || !navToggle) return;
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', menuLabel(open));
  }

  function syncMenuLabel() {
    if (!header || !navToggle) return;
    navToggle.setAttribute('aria-label', menuLabel(header.classList.contains('nav-open')));
  }

  if (header && navToggle) {
    navToggle.addEventListener('click', () => {
      setMenu(!header.classList.contains('nav-open'));
    });

    if (navLinks) {
      navLinks.addEventListener('click', (event) => {
        if (event.target.closest('a')) setMenu(false);
      });
    }

    document.addEventListener('click', (event) => {
      if (!header.classList.contains('nav-open')) return;
      if (!header.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setMenu(false);
        navToggle.focus();
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > 980 && header.classList.contains('nav-open')) setMenu(false);
      },
      { passive: true }
    );
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' }
    );

    revealEls.forEach((el) => {
      const siblings = el.parentElement
        ? Array.from(el.parentElement.children).filter((child) => child.hasAttribute('data-reveal'))
        : [];
      const order = siblings.indexOf(el);
      if (order > 0) el.style.transitionDelay = `${Math.min(order, 4) * 70}ms`;
      revealObserver.observe(el);
    });

    // Safety net: anything still hidden after 4s (e.g. odd layout) is shown.
    window.setTimeout(() => {
      revealEls.forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) el.classList.add('is-visible');
      });
    }, 4000);
  }

  /* ------------------------------------------------------------------------
     Screenshot gallery arrows
     ------------------------------------------------------------------------ */
  const track = document.getElementById('gallery-track');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');

  if (track) {
    const scrollByCard = (direction) => {
      const card = track.querySelector('.gallery-card');
      const gap = parseFloat(window.getComputedStyle(track).columnGap || '18') || 18;
      const step = card ? card.getBoundingClientRect().width + gap : 240;
      track.scrollBy({
        left: direction * step,
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    };

    if (prevBtn) prevBtn.addEventListener('click', () => scrollByCard(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollByCard(1));

    track.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollByCard(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollByCard(-1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCount = document.getElementById('lightbox-count');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCards = Array.from(document.querySelectorAll('.js-lightbox'));
  let lightboxIndex = 0;

  function captionFor(card) {
    return currentLang === 'en' ? card.dataset.captionEn : card.dataset.captionMs;
  }

  function renderLightbox() {
    if (!lightboxCards.length || !lightbox) return;
    const card = lightboxCards[lightboxIndex];
    const caption = captionFor(card);
    activeLightboxCard = card;
    if (lightboxImg) {
      lightboxImg.src = card.dataset.full;
      lightboxImg.alt = caption;
    }
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCount) lightboxCount.textContent = `${lightboxIndex + 1} / ${lightboxCards.length}`;
  }

  function syncLightboxLanguage() {
    if (lightbox && lightbox.open && activeLightboxCard) renderLightbox();
  }

  function openLightbox(index) {
    if (!lightbox || !lightboxCards.length) return;
    lightboxTrigger =
      document.activeElement && document.activeElement.closest
        ? document.activeElement.closest('.js-lightbox')
        : null;
    lightboxIndex = (index + lightboxCards.length) % lightboxCards.length;
    renderLightbox();
    if (typeof lightbox.showModal === 'function') {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
    root.classList.add('lightbox-open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
    }
    root.classList.remove('lightbox-open');
  }

  function stepLightbox(direction) {
    if (!lightbox || !lightbox.open) return;
    lightboxIndex = (lightboxIndex + direction + lightboxCards.length) % lightboxCards.length;
    renderLightbox();
  }

  lightboxCards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index));
  });

  if (lightbox) {
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
      }
    });

    lightbox.addEventListener('close', () => {
      root.classList.remove('lightbox-open');
      activeLightboxCard = null;
      const trigger = lightboxTrigger || lightboxCards[lightboxIndex];
      lightboxTrigger = null;
      if (trigger) trigger.focus();
    });
  }

  /* ------------------------------------------------------------------------
     FAQ: one open answer at a time (still works without JS)
     ------------------------------------------------------------------------ */
  const faqDetails = Array.from(document.querySelectorAll('.faq-list details'));
  faqDetails.forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (!detail.open) return;
      faqDetails.forEach((other) => {
        if (other !== detail) other.open = false;
      });
    });
  });

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  applyLanguage(readStoredLang());
})();
