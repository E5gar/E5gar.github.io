(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const progressBar = document.querySelector('.scroll-progress-bar');
  if (progressBar && (!CSS.supports || !CSS.supports('animation-timeline', 'scroll()'))) {
    const updateBar = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      progressBar.style.transform = 'scaleX(' + pct + ')';
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar, { passive: true });
    updateBar();
  }

  window.addEventListener('pagereveal', (e) => {
    if (!e.viewTransition || reduceMotion) return;
    e.viewTransition.ready
      .then(() => {
        document.documentElement.animate(
          { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0)'] },
          {
            duration: 380,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
  });

  if (typeof gsap !== 'undefined') {
    const plugins = [];
    if (typeof ScrollTrigger !== 'undefined') plugins.push(ScrollTrigger);
    if (typeof Flip !== 'undefined') plugins.push(Flip);
    if (typeof SplitText !== 'undefined') plugins.push(SplitText);
    if (plugins.length) gsap.registerPlugin(...plugins);
  }

  let lenisInstance = null;
  if (typeof Lenis !== 'undefined' && !reduceMotion) {
    lenisInstance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
    });
    window.__lenis = lenisInstance;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const rafLoop = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);
    }

    const modalTargets = [
      document.querySelector('#certViewer'),
      document.querySelector('#cuadernoViewer'),
      document.querySelector('#lightbox'),
      document.body,
    ].filter(Boolean);

    const syncModalScroll = () => {
      const locked =
        document.body.classList.contains('mobile-nav-active') ||
        Boolean(
          document.querySelector('.cert-viewer.active, .cuaderno-viewer.active, .lightbox.active')
        );
      if (locked) {
        lenisInstance.stop();
      } else {
        lenisInstance.start();
      }
    };

    const modalObserver = new MutationObserver(syncModalScroll);
    modalTargets.forEach((el) => {
      modalObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
    });
  }

  const scrollTopBtn = document.querySelector('#scrollTop');
  if (scrollTopBtn && !scrollTopBtn.querySelector('.scroll-top-ring')) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'scroll-top-ring');
    svg.setAttribute('viewBox', '0 0 48 48');
    svg.setAttribute('aria-hidden', 'true');
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', '24');
    circle.setAttribute('cy', '24');
    circle.setAttribute('r', '21.5');
    const circ = 2 * Math.PI * 21.5;
    circle.style.strokeDasharray = circ.toFixed(2);
    circle.style.strokeDashoffset = circ.toFixed(2);
    svg.appendChild(circle);
    scrollTopBtn.appendChild(svg);

    const updateRing = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
      circle.style.strokeDashoffset = (circ * (1 - pct)).toFixed(2);
    };
    if (lenisInstance) {
      lenisInstance.on('scroll', updateRing);
    } else {
      window.addEventListener('scroll', updateRing, { passive: true });
    }
    window.addEventListener('resize', updateRing, { passive: true });
    updateRing();
  }

  if (finePointer) {
    let rafPending = false;
    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.3;
    window.addEventListener(
      'pointermove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(() => {
            document.documentElement.style.setProperty('--pointer-x', mx + 'px');
            document.documentElement.style.setProperty('--pointer-y', my + 'px');
            rafPending = false;
          });
        }
      },
      { passive: true }
    );
  }

  const navList = document.querySelector('#navmenu > ul');
  if (navList) {
    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    navList.appendChild(indicator);

    const moveIndicator = (target) => {
      if (!target || window.innerWidth < 1200) {
        indicator.style.opacity = '0';
        return;
      }
      const listRect = navList.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      const cs = getComputedStyle(target);
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      const innerW = Math.max(18, rect.width - padL - padR);
      const innerX = rect.left - listRect.left + padL;
      indicator.style.width = innerW + 'px';
      indicator.style.transform = 'translateX(' + innerX + 'px)';
      indicator.style.opacity = '1';
    };

    const getActiveLink = () => navList.querySelector('a.active') || navList.querySelector('a');
    requestAnimationFrame(() => moveIndicator(getActiveLink()));

    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('mouseenter', () => moveIndicator(link));
    });
    navList.addEventListener('mouseleave', () => moveIndicator(getActiveLink()));

    const navObserver = new MutationObserver(() => moveIndicator(getActiveLink()));
    navList.querySelectorAll('a').forEach((link) => {
      navObserver.observe(link, { attributes: true, attributeFilter: ['class'] });
    });
    window.addEventListener('resize', () => moveIndicator(getActiveLink()));
    window.addEventListener('load', () => moveIndicator(getActiveLink()));
  }

  if (finePointer) {
    const glowSelector =
      '.skill-box, .portfolio-card, .reflection-item, .personal-info, .contact-form, .testimonial-item';
    document.querySelectorAll(glowSelector).forEach((card) => {
      card.classList.add('spotlight-card');
      if (!card.querySelector('.spotlight-glow')) {
        const glow = document.createElement('span');
        glow.className = 'spotlight-glow';
        glow.setAttribute('aria-hidden', 'true');
        card.appendChild(glow);
      }
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', e.clientX - rect.left + 'px');
          card.style.setProperty('--my', e.clientY - rect.top + 'px');
        },
        { passive: true }
      );
    });
  }

  if (finePointer && !reduceMotion) {
    const magSelector =
      '.btn-primary, .btn-outline, .btn-submit, #themeToggle, #scrollTop, .week-label, .week-nav-btn, .cert-badge, .libros-btn';
    document.querySelectorAll(magSelector).forEach((el) => {
      el.classList.add('magnetic-target');
      el.addEventListener('pointermove', (e) => {
        if (el.disabled) return;
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
        const clampedX = Math.max(-6, Math.min(6, dx));
        const clampedY = Math.max(-6, Math.min(6, dy));
        el.style.setProperty('--mag-x', clampedX.toFixed(2) + 'px');
        el.style.setProperty('--mag-y', clampedY.toFixed(2) + 'px');
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    });
  }

  if (typeof VanillaTilt !== 'undefined' && finePointer && !reduceMotion) {
    const initTilt = (selector, opts) => {
      const nodes = document.querySelectorAll(selector);
      if (nodes.length) VanillaTilt.init(Array.from(nodes), opts);
    };
    initTilt('.portfolio-card', {
      max: 5,
      speed: 450,
      glare: true,
      'max-glare': 0.12,
      scale: 1.01,
    });
    initTilt('.hero-image', {
      max: 7,
      speed: 500,
      glare: false,
    });
    initTilt('.about-image .media-placeholder', {
      max: 5,
      speed: 450,
      glare: true,
      'max-glare': 0.1,
    });
    initTilt('.libro-card', {
      max: 6,
      speed: 450,
      glare: true,
      'max-glare': 0.14,
    });
  }

  document.querySelectorAll('.section-title .title-shape path').forEach((path) => {
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !reduceMotion) {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: path.closest('.section-title'),
          start: 'top 86%',
          once: true,
        },
      });
    } else {
      path.style.strokeDashoffset = '0';
    }
  });

  const heroH2 = document.querySelector('#hero h2');
  if (
    heroH2 &&
    heroH2.textContent.trim().length > 0 &&
    typeof gsap !== 'undefined' &&
    typeof SplitText !== 'undefined' &&
    !reduceMotion
  ) {
    const split = new SplitText(heroH2, { type: 'words,chars' });
    gsap.from(split.chars, {
      opacity: 0,
      y: 26,
      rotateX: -40,
      stagger: 0.025,
      duration: 0.65,
      ease: 'back.out(1.4)',
      delay: 0.15,
    });
  }

  const animateCounter = (el) => {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2] || '';
    if (typeof gsap !== 'undefined' && !reduceMotion) {
      const obj = { val: 0 };
      el.textContent = '0' + suffix;
      gsap.to(obj, {
        val: target,
        duration: 1.25,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + suffix;
        },
      });
    }
  };

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !reduceMotion) {
    document.querySelectorAll('.hero-stats .stat-number').forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => animateCounter(el),
      });
    });

    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
      ScrollTrigger.create({
        trigger: skillsGrid,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          skillsGrid.querySelectorAll('.progress-value').forEach(animateCounter);
        },
      });
    }

    const heroSection = document.querySelector('#hero');
    const shape1 = document.querySelector('.hero-image .shape-1');
    const shape2 = document.querySelector('.hero-image .shape-2');
    if (heroSection && shape1 && shape2 && finePointer) {
      const x1 = gsap.quickTo(shape1, 'x', { duration: 0.8, ease: 'power3.out' });
      const y1 = gsap.quickTo(shape1, 'y', { duration: 0.8, ease: 'power3.out' });
      const x2 = gsap.quickTo(shape2, 'x', { duration: 1.0, ease: 'power3.out' });
      const y2 = gsap.quickTo(shape2, 'y', { duration: 1.0, ease: 'power3.out' });
      heroSection.addEventListener(
        'pointermove',
        (e) => {
          const rect = heroSection.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          x1(nx * 26);
          y1(ny * 26);
          x2(nx * -20);
          y2(ny * -20);
        },
        { passive: true }
      );
    }

    const aboutMedia = document.querySelector('.about-image .media-placeholder');
    if (aboutMedia) {
      gsap.fromTo(
        aboutMedia,
        { clipPath: 'inset(18% 0% 18% 0% round 1rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 1rem)',
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutMedia,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }

    document.querySelectorAll('.timeline').forEach((tl) => {
      const line = document.createElement('span');
      line.className = 'timeline-progress-line';
      line.setAttribute('aria-hidden', 'true');
      tl.appendChild(line);

      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: tl,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );

      tl.querySelectorAll('.timeline-item').forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 72%',
          once: true,
          onEnter: () => item.classList.add('is-lit'),
        });
      });
    });

    document.querySelectorAll('.reflection-item').forEach((card) => {
      const chips = card.querySelectorAll('.reflection-chips li');
      if (!chips.length) return;
      gsap.from(chips, {
        opacity: 0,
        y: 12,
        scale: 0.92,
        duration: 0.4,
        stagger: 0.045,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 82%',
          once: true,
        },
      });
    });
  }

  async function setupParticles() {
    if (reduceMotion || typeof tsParticles === 'undefined' || typeof loadSlim === 'undefined') {
      return;
    }
    const heroTarget = document.querySelector('#tsparticles-hero');
    const cuadernoTarget = document.querySelector('#tsparticles-cuaderno');
    const containerEl = heroTarget || cuadernoTarget;
    if (!containerEl) return;

    try {
      await loadSlim(tsParticles);
    } catch (e) {
      return;
    }

    const isCuaderno = Boolean(cuadernoTarget);
    let activeInstance = null;

    const buildOptions = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const particleColor = dark ? ['#ff8a4c', '#60a5fa'] : ['#c2410c', '#0f2943'];
      const linkColor = dark ? '#ff8a4c' : '#0f2943';
      return {
        fullScreen: { enable: false },
        fpsLimit: 60,
        detectRetina: true,
        particles: {
          number: {
            value: isCuaderno ? 20 : 28,
            density: { enable: true },
          },
          color: { value: particleColor },
          shape: { type: 'circle' },
          opacity: {
            value: isCuaderno ? { min: 0.14, max: 0.3 } : { min: 0.18, max: 0.42 },
          },
          size: {
            value: { min: 1.5, max: 3.2 },
          },
          links: {
            enable: true,
            distance: 135,
            color: linkColor,
            opacity: isCuaderno ? 0.12 : 0.18,
            width: 1,
          },
          move: {
            enable: true,
            speed: isCuaderno ? 0.45 : 0.75,
            direction: 'none',
            outModes: { default: 'bounce' },
          },
        },
        interactivity: {
          events: {
            onHover: {
              enable: finePointer,
              mode: 'grab',
            },
          },
          modes: {
            grab: {
              distance: 150,
              links: { opacity: 0.4 },
            },
          },
        },
      };
    };

    const mount = async () => {
      if (activeInstance && typeof activeInstance.destroy === 'function') {
        activeInstance.destroy();
        activeInstance = null;
      }
      activeInstance = await tsParticles.load({
        id: containerEl.id,
        options: buildOptions(),
      });
    };

    await mount();

    const themeObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === 'data-theme') {
          mount();
          break;
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
  }

  setupParticles();
})();