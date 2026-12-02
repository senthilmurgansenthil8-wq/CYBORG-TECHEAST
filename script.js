/**
 * CYBORG — Beyond Human Limits
 * script.js — All client-side behaviour
 *
 * Functions (all called at the bottom of DOMContentLoaded):
 *  1. initNavScroll()      — sticky nav background on scroll
 *  2. initHamburger()      — mobile menu open/close
 *  3. initActiveNav()      — highlight active section link
 *  4. initScrollReveal()   — fade-in elements on scroll
 *  5. initCounters()       — animated stat counters
 *  6. initPointerGlow()    — cursor glow effect (desktop only)
 *  7. initSmoothScroll()   — smooth anchor scrolling
 *  8. initFooterYear()     — inject current year in footer
 */

document.addEventListener('DOMContentLoaded', () => {

  // Detect reduced-motion preference once; used as a guard in every function
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─────────────────────────────────────────────
  // 1. initNavScroll
  // Toggles .navbar--scrolled on the header when the user scrolls past 80px.
  // Uses a passive scroll listener to avoid blocking the main thread.
  // ─────────────────────────────────────────────
  function initNavScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        navbar.classList.add('navbar--scrolled');
      } else {
        navbar.classList.remove('navbar--scrolled');
      }
    }, { passive: true });
  }

  // ─────────────────────────────────────────────
  // 2. initHamburger
  // Opens and closes the mobile navigation overlay.
  // Updates aria-expanded / aria-label on the button.
  // Animates the three hamburger spans into an × on open.
  // Closes automatically when any overlay link is clicked.
  // ─────────────────────────────────────────────
  function initHamburger() {
    const hamburger = document.querySelector('.nav__hamburger');
    const overlay   = document.querySelector('.nav__overlay');
    if (!hamburger || !overlay) return;

    const spans = hamburger.querySelectorAll('span');

    // Helper: apply the × shape to the hamburger spans
    function openSpans() {
      if (spans[0]) { spans[0].style.transform = 'rotate(45deg) translateY(7px)'; }
      if (spans[1]) { spans[1].style.opacity   = '0'; }
      if (spans[2]) { spans[2].style.transform = 'rotate(-45deg) translateY(-7px)'; }
    }

    // Helper: reset the hamburger spans to their natural state
    function closeSpans() {
      if (spans[0]) { spans[0].style.transform = ''; }
      if (spans[1]) { spans[1].style.opacity   = ''; }
      if (spans[2]) { spans[2].style.transform = ''; }
    }

    // Helper: close the overlay and reset all state
    function closeOverlay() {
      overlay.classList.remove('nav__overlay--open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Open navigation');
      document.body.classList.remove('body--no-scroll');
      closeSpans();
    }

    // Toggle on hamburger click
    hamburger.addEventListener('click', () => {
      overlay.classList.toggle('nav__overlay--open');
      const isOpen = overlay.classList.contains('nav__overlay--open');
      hamburger.setAttribute('aria-expanded', isOpen.toString());
      hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('body--no-scroll');
      if (isOpen) {
        openSpans();
      } else {
        closeSpans();
      }
    });

    // Close when any link inside the overlay is clicked
    const overlayLinks = overlay.querySelectorAll('.nav__link');
    overlayLinks.forEach((link) => {
      link.addEventListener('click', closeOverlay);
    });
  }

  // ─────────────────────────────────────────────
  // 3. initActiveNav
  // Uses IntersectionObserver to highlight the nav link
  // that corresponds to the section currently in the viewport.
  // ─────────────────────────────────────────────
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        // Remove active class from every link
        navLinks.forEach((link) => link.classList.remove('nav__link--active'));

        // Add active class to the matching link
        const matchingLink = document.querySelector(
          `.nav__link[href="#${entry.target.id}"]`
        );
        if (matchingLink) {
          matchingLink.classList.add('nav__link--active');
        }
      });
    }, {
      threshold: 0,
      rootMargin: '-40% 0px -55% 0px'
    });

    sections.forEach((section) => observer.observe(section));
  }

  // ─────────────────────────────────────────────
  // 4. initScrollReveal
  // Fades in elements with .reveal-element when they enter the viewport.
  // Once revealed, the observer stops watching the element.
  // Skips animation entirely when reduced-motion is preferred.
  // ─────────────────────────────────────────────
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal-element');
    if (!revealEls.length) return;

    // Skip animation for reduced-motion users — show everything immediately
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    revealEls.forEach((el) => observer.observe(el));
  }

  // ─────────────────────────────────────────────
  // 5. initCounters
  // Animates numeric stat values from 0 to their data-target.
  // Triggers once per stat block when it enters the viewport.
  // Uses easeOutQuart for a natural deceleration curve.
  // ─────────────────────────────────────────────
  function initCounters() {

    // Easing function: fast start, smooth stop
    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    // rAF-driven counter loop
    function animateCounter(el, target, prefix, suffix, duration) {
      const startTime = performance.now();

      function tick(now) {
        const elapsed  = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = easeOutQuart(progress);
        el.textContent = prefix + Math.round(eased * target) + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    }

    const statBlocks = document.querySelectorAll('.stat-block');
    if (!statBlocks.length) return;

    // Skip animation for reduced-motion users — show final values immediately
    if (prefersReducedMotion) {
      statBlocks.forEach((block) => {
        const valueEl = block.querySelector('.stat__value');
        if (!valueEl) return;
        const target = parseInt(valueEl.dataset.target, 10);
        if (isNaN(target)) return;
        const suffix = valueEl.dataset.suffix || '';
        const prefix = valueEl.dataset.prefix || '';
        valueEl.textContent = prefix + target + suffix;
      });
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const valueEl = entry.target.querySelector('.stat__value');
        if (!valueEl) return;

        const target = parseInt(valueEl.dataset.target, 10);
        if (isNaN(target)) return;

        const suffix = valueEl.dataset.suffix || '';
        const prefix = valueEl.dataset.prefix || '';

        animateCounter(valueEl, target, prefix, suffix, 2000);

        // Unobserve so the counter only runs once
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    statBlocks.forEach((block) => observer.observe(block));
  }

  // ─────────────────────────────────────────────
  // 6. initPointerGlow
  // Updates --mouse-x and --mouse-y CSS custom properties on
  // mousemove so the radial gradient in body::before follows
  // the cursor. Throttled to requestAnimationFrame.
  // Skipped on touch devices and when reduced-motion is preferred.
  // ─────────────────────────────────────────────
  function initPointerGlow() {
    // Skip for users who prefer reduced motion or are on touch devices
    if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;

    let rafPending = false;

    document.addEventListener('mousemove', (e) => {
      if (rafPending) return;
      rafPending = true;

      // Capture the event coordinates before the async rAF callback
      const clientX = e.clientX;
      const clientY = e.clientY;

      requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', clientX + 'px');
        document.documentElement.style.setProperty('--mouse-y', clientY + 'px');
        rafPending = false;
      });
    }, { passive: true });
  }

  // ─────────────────────────────────────────────
  // 7. initSmoothScroll
  // Intercepts clicks on all anchor links that target an id
  // and uses window.scrollTo with smooth behaviour, offset
  // by the fixed navbar height so the section headline is not
  // hidden behind the bar.
  // Also wires up the back-to-top button in the footer.
  // ─────────────────────────────────────────────
  function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        const targetId = href ? href.slice(1) : '';

        // Skip pure "#" with no id
        if (!targetId) return;

        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        e.preventDefault();

        // Offset by navbar height so section heading is not hidden
        const navbar    = document.getElementById('navbar');
        const navHeight = navbar ? navbar.offsetHeight : 80;

        window.scrollTo({
          top: targetEl.offsetTop - navHeight,
          behavior: 'smooth'
        });
      });
    });

    // Back-to-top button in the footer
    const toTopBtn = document.querySelector('.footer__totop');
    if (toTopBtn) {
      toTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // ─────────────────────────────────────────────
  // 8. initFooterYear
  // Writes the current four-digit year into .footer__year so
  // the copyright notice is always up to date.
  // ─────────────────────────────────────────────
  function initFooterYear() {
    const yearEl = document.querySelector('.footer__year');
    if (!yearEl) return;
    yearEl.textContent = new Date().getFullYear();
  }

  // ── Wire everything ──────────────────────────
  initNavScroll();
  initHamburger();
  initActiveNav();
  initScrollReveal();
  initCounters();
  initPointerGlow();
  initSmoothScroll();
  initFooterYear();

});
