/* =========================================================
   PERSONAL E-PORTFOLIO — Vanilla JavaScript
   Features:
   1. Responsive hamburger navigation menu
   2. Dark Mode / Light Mode toggle (persisted)
   3. Animated skill progress bars
   4. Typing animation in hero
   5. Smooth scrolling navigation + active indicator
   6. Contact form validation (front-end demo, no backend)
   7. Scroll-to-top button
   8. Project filtering by category
   9. Interactive project details modal
   10. Scroll-triggered reveal animations
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HEADER_OFFSET = 80;

  const isPlaceholderUrl = (url) => {
    if (!url) return true;
    const u = url.trim();
    return u === '#' || u.startsWith('[') || u.includes('Add project URL') || u.includes('example.com');
  };

  /* =====================================================
     2. DARK MODE / LIGHT MODE TOGGLE
     ===================================================== */
  const THEME_KEY = 'portfolio-theme';
  const root = document.documentElement;
  const themeToggle = $('#themeToggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const dark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(dark));
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      const icon = themeToggle.querySelector('i');
      if (icon) icon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* =====================================================
     1. RESPONSIVE HAMBURGER NAVIGATION MENU
     ===================================================== */
  const navToggle = $('#navToggle');
  const navLinks = $('#navLinks');
  const header = $('#site-header');

  function closeMobileMenu() {
    if (!navLinks) return;
    navLinks.classList.remove('open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    if (navToggle) navToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Close menu after choosing a link
    $$('.nav-link', navLinks).forEach((link) => link.addEventListener('click', closeMobileMenu));

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMobileMenu();
        navToggle.focus();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.classList.contains('open')) return;
      if (navLinks.contains(e.target) || navToggle.contains(e.target)) return;
      closeMobileMenu();
    });
  }

  /* =====================================================
     5. SMOOTH SCROLLING NAVIGATION
     ===================================================== */
  function smoothScrollTo(target) {
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') {
      // Prevent jumping for placeholder "#" links handled separately
      if (link.matches('[data-action="view-project"], [data-action="view-details"]')) return;
      e.preventDefault();
      return;
    }
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      smoothScrollTo(target);
      // Update URL without jumping
      history.replaceState(null, '', href);
    }
  });

  /* =====================================================
     Active navigation indicator
     ===================================================== */
  const navLinkEls = $$('.nav-link');
  const sectionIds = navLinkEls
    .map((l) => l.getAttribute('href'))
    .filter((h) => h && h.startsWith('#'))
    .map((h) => h.slice(1));

  const sectionEls = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveLink(id) {
    navLinkEls.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + id);
    });
  }

  if ('IntersectionObserver' in window && sectionEls.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: `-${HEADER_OFFSET}px 0px -55% 0px`, threshold: 0 }
    );
    sectionEls.forEach((s) => navObserver.observe(s));
  }

  /* =====================================================
     10. SCROLL-TRIGGERED REVEAL ANIMATIONS
     ===================================================== */
  const revealEls = $$('.reveal');
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* =====================================================
     3. ANIMATED SKILL PROGRESS BARS
     ===================================================== */
  const progressBars = $$('.progress-bar');

  function animateBar(bar) {
    const level = Math.max(0, Math.min(100, parseInt(bar.getAttribute('data-level'), 10) || 0));
    bar.style.width = level + '%';
    const wrap = bar.closest('.progress');
    if (wrap) wrap.setAttribute('aria-valuenow', String(level));
  }

  if (progressBars.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      progressBars.forEach(animateBar);
    } else {
      const barObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateBar(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      progressBars.forEach((b) => barObserver.observe(b));
    }
  }

  /* =====================================================
     4. TYPING ANIMATION IN HERO
     ===================================================== */
  const typingEl = $('#typing');
  const typingStrings = [
    'Computer Engineering Graduate',
    'Aspiring Web Developer',
    'Technology Enthusiast',
    'Future IT Professional'
  ];

  function startTyping() {
    if (!typingEl) return;
    if (prefersReducedMotion) {
      typingEl.textContent = typingStrings[0];
      return;
    }
    let stringIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const TYPE_SPEED = 70;
    const DELETE_SPEED = 40;
    const HOLD = 1400;

    function tick() {
      const current = typingStrings[stringIndex];
      if (!deleting) {
        typingEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, HOLD);
          return;
        }
      } else {
        typingEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          stringIndex = (stringIndex + 1) % typingStrings.length;
        }
      }
      setTimeout(tick, deleting ? DELETE_SPEED : TYPE_SPEED);
    }
    tick();
  }

  /* =====================================================
     8. PROJECT FILTERING BY CATEGORY
     ===================================================== */
  const filterButtons = $$('.filter-btn');
  const projectCards = $$('.project-card');
  const noProjects = $('#noProjects');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

      let visible = 0;
      projectCards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(/\s+/).filter(Boolean);
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) visible++;
      });
      if (noProjects) noProjects.hidden = visible !== 0;
    });
  });

  /* =====================================================
     9. INTERACTIVE PROJECT DETAILS MODAL
     ===================================================== */
  const modal = $('#projectModal');
  const modalImage = $('#modalImage');
  const modalCategory = $('#modalCategory');
  const modalTitle = $('#modalTitle');
  const modalDescription = $('#modalDescription');
  const modalTech = $('#modalTech');
  const modalContribution = $('#modalContribution');
  const modalViewProject = $('#modalViewProject');
  const modalCloseBtn = modal ? $('.modal-close', modal) : null;
  let lastFocused = null;

  function openModal(card) {
    if (!modal || !card) return;
    lastFocused = document.activeElement;

    const title = card.getAttribute('data-title') || '';
    const desc = card.getAttribute('data-description') || '';
    const tech = card.getAttribute('data-tech') || '';
    const contribution = card.getAttribute('data-contribution') || '';
    const image = card.getAttribute('data-image') || '';
    const category = card.getAttribute('data-category') || '';
    const url = card.getAttribute('data-url') || '';

    if (modalImage) { modalImage.src = image; modalImage.alt = title ? 'Screenshot: ' + title : 'Project image'; }
    if (modalCategory) modalCategory.textContent = category.replace(/-/g, ' ').replace(/\s+/g, ' ');
    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = desc;
    if (modalTech) {
      modalTech.innerHTML = '';
      tech.split(',').map((t) => t.trim()).filter(Boolean).forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        modalTech.appendChild(li);
      });
    }
    if (modalContribution) modalContribution.textContent = contribution;

    if (modalViewProject) {
      if (isPlaceholderUrl(url)) {
        modalViewProject.hidden = true;
      } else {
        modalViewProject.hidden = false;
        modalViewProject.href = url;
      }
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  // Wire project buttons
  projectCards.forEach((card) => {
    const detailsBtn = $('[data-action="view-details"]', card);
    const viewBtn = $('[data-action="view-project"]', card);

    if (detailsBtn) detailsBtn.addEventListener('click', (e) => { e.preventDefault(); openModal(card); });

    if (viewBtn) {
      viewBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const url = card.getAttribute('data-url') || '';
        if (isPlaceholderUrl(url)) {
          // No external URL yet — open details so the button is never a dead end.
          openModal(card);
        } else {
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      });
    }
  });

  if (modal) {
    $$('[data-close-modal]', modal).forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

    // Basic focus trap
    modal.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
        .filter((el) => !el.hidden && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* =====================================================
     6. CONTACT FORM VALIDATION (front-end demo, no backend)
     ===================================================== */
  const form = $('#contactForm');
  const formStatus = $('#formStatus');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    if (input) input.classList.toggle('invalid', Boolean(message));
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validateField(input) {
    const errorEl = document.getElementById(input.id + 'Error');
    const value = input.value.trim();
    let message = '';

    if (input.required && value === '') {
      message = 'This field is required.';
    } else if (input.type === 'email' && value !== '' && !emailRegex.test(value)) {
      message = 'Please enter a valid email address.';
    } else if (input.minLength && value.length > 0 && value.length < input.minLength) {
      message = `Please enter at least ${input.minLength} characters.`;
    }

    setError(input, errorEl, message);
    return message === '';
  }

  if (form) {
    const fields = $$('input, textarea', form);

    fields.forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      fields.forEach((input) => { if (!validateField(input)) valid = false; });

      if (formStatus) {
        formStatus.className = 'form-status';
        if (!valid) {
          formStatus.classList.add('error');
          formStatus.textContent = 'Please correct the highlighted fields and try again.';
        } else {
          formStatus.classList.add('success');
          formStatus.textContent =
            'Front-end demonstration: your message passed validation, but this site has no backend, so nothing was sent or stored. ' +
            'Connect a backend or use a service to actually receive messages.';
          form.reset();
        }
      }
    });
  }

  /* =====================================================
     7. SCROLL-TO-TOP BUTTON
     ===================================================== */
  const scrollTopBtn = $('#scrollTopBtn');

  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 10);
    if (scrollTopBtn) scrollTopBtn.hidden = window.scrollY < 400;
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* =====================================================
     Footer year
     ===================================================== */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Init ---------- */
  initTheme();
  startTyping();
  onScroll();
})();
