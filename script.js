/**
 * Abhishek Mandal — Civil Engineering Portfolio Interactions
 * Pure Vanilla JavaScript (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Preloader Dismissal */
  const loader = document.getElementById('page-loader');
  const hideLoader = () => {
    if (loader && !loader.classList.contains('is-hidden')) {
      loader.classList.add('is-hidden');
    }
  };
  window.addEventListener('load', () => setTimeout(hideLoader, 240));
  setTimeout(hideLoader, 1200);

  /* 2. Dynamic Footer Year */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 3. Toast Notification Helper */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('visible');
    }, 3400);
  }

  /* 4. Sticky Navbar & Back-to-Top Visibility */
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScrollUI() {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', y > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', y > 450);
    }
  }
  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* 5. Mobile Navigation Toggle */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileNav.classList.toggle('open', open);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* 6. Active Navbar Section Indicator */
  const sections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-link');

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            allNavLinks.forEach((link) => {
              const href = link.getAttribute('href');
              link.classList.toggle('active', href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* 7. Scroll Reveal Animations */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 8. Verified Numerical Counters (509 MW, 4 Languages) */
  const counterEls = document.querySelectorAll('.counter[data-target]');
  function animateCounter(el) {
    const target = Number(el.dataset.target);
    if (!Number.isFinite(target)) return;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = String(target);
      }
    }
    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && counterEls.length) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* 9. Subtle Hero Focus Ticker */
  const tickerEl = document.getElementById('hero-typed-role');
  const engineeringFocuses = [
    'Pumped Storage Hydropower Studies',
    'ArcGIS & QGIS Catchment Analysis',
    'Topographic & Bridge Site Surveying',
    'Sustainable Civil Infrastructure'
  ];
  if (tickerEl && !prefersReducedMotion) {
    let focusIndex = 0;
    setInterval(() => {
      focusIndex = (focusIndex + 1) % engineeringFocuses.length;
      tickerEl.style.opacity = '0';
      setTimeout(() => {
        tickerEl.textContent = engineeringFocuses[focusIndex];
        tickerEl.style.opacity = '1';
      }, 220);
    }, 3400);
  }

  /* 10. Featured Case Study Visual Switcher & Lightbox */
  const projectVisuals = {
    plant: {
      src: 'assets/images/placeholder-hydropower-plant.svg',
      alt: 'Visual placeholder for 509 MW pumped storage hydropower plant layout',
      tag: 'PLACEHOLDER 01 / 05',
      title: 'Hydropower Plant — Preliminary Component Layout'
    },
    reservoir: {
      src: 'assets/images/placeholder-reservoir-river.svg',
      alt: 'Visual placeholder for Syarpu Lake upper reservoir and Bheri River lower basin',
      tag: 'PLACEHOLDER 02 / 05',
      title: 'Reservoir & River — Syarpu Lake and Bheri River System'
    },
    gis: {
      src: 'assets/images/placeholder-gis-mapping.svg',
      alt: 'Visual placeholder for ArcGIS and QGIS catchment delineation mapping',
      tag: 'PLACEHOLDER 03 / 05',
      title: 'GIS Mapping — ArcGIS & QGIS Spatial Layers'
    },
    topo: {
      src: 'assets/images/placeholder-topographic-map.svg',
      alt: 'Visual placeholder for project topographic contour map',
      tag: 'PLACEHOLDER 04 / 05',
      title: 'Topographic Map — Terrain Contours & Site Survey'
    },
    elevation: {
      src: 'assets/images/placeholder-elevation-terrain.svg',
      alt: 'Visual placeholder for Elevation-Area-Volume and terrain analysis plots',
      tag: 'PLACEHOLDER 05 / 05',
      title: 'Elevation / Terrain Analysis — E-A-V & Profile Study'
    }
  };

  const viewerMainImg = document.getElementById('viewer-main-img');
  const viewerTag = document.getElementById('viewer-tag');
  const viewerTitle = document.getElementById('viewer-title');
  const viewerTabs = document.querySelectorAll('.viewer-tab');
  const thumbBtns = document.querySelectorAll('.thumb-btn');
  let activeVisualKey = 'plant';

  function selectProjectVisual(key) {
    const item = projectVisuals[key];
    if (!item || !viewerMainImg) return;
    activeVisualKey = key;

    viewerMainImg.style.opacity = '0.35';
    setTimeout(() => {
      viewerMainImg.src = item.src;
      viewerMainImg.alt = item.alt;
      viewerMainImg.style.opacity = '1';
    }, 120);

    if (viewerTag) viewerTag.textContent = item.tag;
    if (viewerTitle) viewerTitle.textContent = item.title;

    viewerTabs.forEach((tab) => {
      const isMatch = tab.dataset.visual === key;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    thumbBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.visual === key);
    });
  }

  viewerTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectProjectVisual(tab.dataset.visual));
  });

  thumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectProjectVisual(btn.dataset.visual));
  });

  /* Lightbox Modal */
  const lightbox = document.getElementById('visual-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const openLightboxBtn = document.getElementById('open-lightbox-btn');
  const closeLightboxBtn = document.getElementById('close-lightbox-btn');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');

  function openLightbox() {
    const item = projectVisuals[activeVisualKey];
    if (!lightbox || !item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    closeLightboxBtn?.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    openLightboxBtn?.focus();
  }

  openLightboxBtn?.addEventListener('click', openLightbox);
  viewerMainImg?.addEventListener('click', openLightbox);
  closeLightboxBtn?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('open')) {
      closeLightbox();
    }
  });

  /* 11. Technical Skills Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      skillCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* 12. Copy Phone & Email Buttons */
  const copyButtons = document.querySelectorAll('.copy-btn[data-copy]');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = 'Copied';
        showToast(`Copied to clipboard: ${value}`);
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        showToast(`Contact detail: ${value}`);
      }
    });
  });

  /* 13. Social Placeholder Buttons (Transparent & Never Dead) */
  const socialBtns = document.querySelectorAll('.social-btn[data-social]');
  const socialHint = document.getElementById('social-hint');
  socialBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const platform = btn.dataset.social;
      const msg = `${platform} placeholder: add your verified ${platform} URL in index.html when ready.`;
      if (socialHint) {
        socialHint.textContent = msg;
      }
      showToast(msg);
    });
  });

  /* 14. Contact Form Validation & Functional Mailto Composition */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const msgInput = document.getElementById('contact-message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = msgInput.value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !emailValid || message.length < 5) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = 'Please provide your name, a valid email address, and a brief message.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hello Abhishek,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
      );
      const mailtoUrl = `mailto:mdlabhishek0708@gmail.com?subject=${subject}&body=${body}`;

      formFeedback.className = 'form-feedback is-success';
      formFeedback.innerHTML =
        `Opening your email client to send this message to <strong>mdlabhishek0708@gmail.com</strong>. ` +
        `If your browser did not open a mail app, <a href="${mailtoUrl}" style="text-decoration:underline;font-weight:600;">click here to retry</a> or email directly.`;

      window.location.href = mailtoUrl;
      showToast('Draft prepared for mdlabhishek0708@gmail.com');
    });
  }
});

