(function () {
  'use strict';

  const body = document.body;
  const header = document.querySelector('#header');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function toggleScrolled() {
    window.scrollY > 60 ? header.classList.add('scrolled') : header.classList.remove('scrolled');
  }
  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  const mobileNavToggleBtn = document.querySelector('#mobileNavToggle');
  function mobileNavToggle() {
    const open = body.classList.toggle('mobile-nav-active');
    const icon = mobileNavToggleBtn.querySelector('i');
    icon.classList.toggle('ri-menu-line', !open);
    icon.classList.toggle('ri-close-line', open);
    mobileNavToggleBtn.setAttribute('aria-expanded', String(open));
    mobileNavToggleBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToggle);
  }

  document.querySelectorAll('#navmenu a').forEach((link) => {
    link.addEventListener('click', () => {
      if (body.classList.contains('mobile-nav-active')) {
        mobileNavToggle();
      }
    });
  });

  document.querySelectorAll('.navmenu .toggle-dropdown').forEach((toggle) => {
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      this.closest('li').classList.toggle('active');
      this.closest('li').querySelector('ul').classList.toggle('dropdown-active');
      e.stopPropagation();
    });
  });

  const scrollTopBtn = document.querySelector('#scrollTop');
  function toggleScrollTop() {
    if (scrollTopBtn) {
      window.scrollY > 100
        ? scrollTopBtn.classList.add('active')
        : scrollTopBtn.classList.remove('active');
    }
  }
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (window.__lenis) {
        window.__lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.getAttribute('data-delay');
          if (delay) {
            el.style.transitionDelay = delay + 'ms';
          }
          el.classList.add('in-view');
          revealObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.progress-bar');
          bars.forEach((bar) => {
            bar.style.width = bar.getAttribute('data-value') + '%';
          });
          skillsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.skills-grid').forEach((el) => skillsObserver.observe(el));

  const lightbox = document.querySelector('#lightbox');
  const lightboxClose = document.querySelector('.lightbox-close');
  document.querySelectorAll('.preview-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      lightbox.classList.add('active');
    });
  });
  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('active');
  }
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });

  if (typeof gsap !== 'undefined' && typeof Flip !== 'undefined') {
    gsap.registerPlugin(Flip);
  }

  const filterButtons = document.querySelectorAll('.portfolio-filters button');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('filter-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('filter-active');
      btn.setAttribute('aria-pressed', 'true');
      const filter = btn.dataset.filter;
      const applyFilter = () => {
        portfolioItems.forEach((item) => {
          const cats = item.dataset.category.split(' ');
          item.classList.toggle('is-hidden', !(filter === '*' || cats.includes(filter)));
        });
      };

      if (typeof gsap !== 'undefined' && typeof Flip !== 'undefined' && !reduceMotion) {
        const state = Flip.getState(portfolioItems);
        applyFilter();
        Flip.from(state, {
          duration: 0.55,
          ease: 'power2.inOut',
          scale: true,
          stagger: 0.04,
          absoluteOnLeave: true,
          onEnter: (elements) =>
            gsap.fromTo(
              elements,
              { opacity: 0, scale: 0.9 },
              { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }
            ),
          onLeave: (elements) =>
            gsap.to(elements, { opacity: 0, scale: 0.9, duration: 0.32 }),
          onComplete: () => {
            if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
          },
        });
      } else {
        applyFilter();
      }
    });
  });

  const navLinks = document.querySelectorAll("#navmenu a[href^='#']");
  const sections = Array.from(navLinks)
    .filter((link) => link.getAttribute('href').length > 1)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = '#' + entry.target.id;
        const link = document.querySelector("#navmenu a[href='" + id + "']");
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((section) => spyObserver.observe(section));
})();

(function () {
  const viewer = document.querySelector('#certViewer');
  if (!viewer) return;
  const bodyEl = viewer.querySelector('.cert-viewer-body');
  const frame = viewer.querySelector('.cert-viewer-frame');
  const titleEl = viewer.querySelector('.cert-viewer-title');
  const downloadLink = viewer.querySelector('.cert-viewer-download');
  const newTabLink = viewer.querySelector('.cert-viewer-newtab');
  const closeBtn = viewer.querySelector('.cert-viewer-close');

  function openCert(src, title) {
    if (bodyEl) bodyEl.classList.add('is-loading-pdf');
    frame.src = src;
    frame.title = title || 'Certificado';
    titleEl.textContent = title || 'Certificado';
    downloadLink.setAttribute('href', src);
    newTabLink.setAttribute('href', src);
    viewer.classList.add('active');
  }
  function closeCert() {
    viewer.classList.remove('active');
    if (bodyEl) bodyEl.classList.remove('is-loading-pdf');
    frame.src = '';
  }

  frame.addEventListener('load', () => {
    if (bodyEl && frame.getAttribute('src')) {
      bodyEl.classList.remove('is-loading-pdf');
    }
  });

  document.querySelectorAll('.cert-badge').forEach((btn) => {
    btn.addEventListener('click', () => openCert(btn.dataset.cert, btn.dataset.title));
  });

  closeBtn.addEventListener('click', closeCert);
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer) closeCert();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCert();
  });
})();