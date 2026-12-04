/**
 * Saksham Rajpoot — Developer Portfolio Runtime
 * Purposeful 2D interactions only: theme persistence, mobile drawer,
 * scrollspy navigation, project filters, copy-email, and accessible lightbox.
 */
(function () {
  'use strict';

  function getStoredTheme() {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* ignore storage errors in private contexts */
    }
  }

  function initTheme() {
    var toggle = document.getElementById('themeToggle');
    var root = document.documentElement;
    var sunIcon = document.getElementById('themeIconSun');
    var moonIcon = document.getElementById('themeIconMoon');

    function applyTheme(theme) {
      root.setAttribute('data-theme', theme);
      if (toggle) {
        var isDark = theme === 'dark';
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute(
          'aria-label',
          isDark ? 'Switch to light theme' : 'Switch to dark theme'
        );
      }
      if (sunIcon && moonIcon) {
        var dark = theme === 'dark';
        sunIcon.style.display = dark ? 'block' : 'none';
        moonIcon.style.display = dark ? 'none' : 'block';
      }
    }

    var current = root.getAttribute('data-theme') || getStoredTheme() || 'light';
    applyTheme(current);

    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        storeTheme(next);
      });
    }
  }

  function initMobileMenu() {
    var menuToggle = document.getElementById('menuToggle');
    var drawer = document.getElementById('mobileDrawer');
    if (!menuToggle || !drawer) return;

    function closeDrawer(returnFocus) {
      drawer.setAttribute('hidden', '');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      if (returnFocus) {
        menuToggle.focus();
      }
    }

    function openDrawer() {
      drawer.removeAttribute('hidden');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close navigation menu');
    }

    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeDrawer(false);
      } else {
        openDrawer();
      }
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeDrawer(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hasAttribute('hidden')) {
        closeDrawer(true);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !drawer.hasAttribute('hidden')) {
        closeDrawer(false);
      }
    });
  }

  function initScrollSpy() {
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-link[href^="#"], .mobile-nav-link[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    function updateActive() {
      var scrollPos = window.scrollY + 120;
      var activeId = sections[0].getAttribute('id');

      sections.forEach(function (sec) {
        if (scrollPos >= sec.offsetTop) {
          activeId = sec.getAttribute('id');
        }
      });

      navLinks.forEach(function (link) {
        var href = link.getAttribute('href');
        var isMatch = href === '#' + activeId;
        link.classList.toggle('active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    var ticking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            updateActive();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    updateActive();
  }

  function initProjectFilters() {
    var buttons = document.querySelectorAll('.filter-btn[data-filter]');
    var grid = document.getElementById('projectsGrid');
    var cards = document.querySelectorAll('.project-card[data-categories]');
    var statusEl = document.getElementById('filterStatus');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        var visibleCount = 0;

        buttons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });

        if (grid) {
          grid.classList.toggle('is-filtered', filter !== 'all');
        }

        cards.forEach(function (card) {
          var cats = (card.getAttribute('data-categories') || '').split(/\s+/);
          var match = filter === 'all' || cats.indexOf(filter) !== -1;
          card.classList.toggle('is-hidden', !match);
          if (match) visibleCount += 1;
        });

        if (statusEl) {
          statusEl.textContent =
            'Showing ' + visibleCount + (visibleCount === 1 ? ' project' : ' projects');
        }
      });
    });
  }

  function initCopyEmail() {
    var copyBtn = document.getElementById('copyEmailBtn');
    var feedback = document.getElementById('copyFeedback');
    if (!copyBtn || !feedback) return;

    var email = copyBtn.getAttribute('data-email') || 'sakshamrajpoot094@gmail.com';
    var timerId = null;

    function showSuccess() {
      feedback.textContent = 'Copied ' + email + ' to clipboard.';
      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(function () {
        feedback.textContent = '';
      }, 4000);
    }

    function fallbackCopy() {
      var ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      document.body.removeChild(ta);
      if (copied) {
        showSuccess();
      } else {
        feedback.textContent = 'Copy manually: ' + email;
      }
    }

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showSuccess, fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  function initLightbox() {
    var dialog = document.getElementById('screenshotDialog');
    var dialogImg = document.getElementById('lightboxImg');
    var dialogCaption = document.getElementById('lightboxCaption');
    var closeBtn = document.getElementById('lightboxClose');
    var triggers = document.querySelectorAll('.gallery-trigger');

    if (!dialog || !dialogImg || !triggers.length) return;

    var lastTrigger = null;

    function closeLightbox() {
      if (dialog.open) {
        dialog.close();
      }
      if (lastTrigger) {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = btn.querySelector('img');
        var src = btn.getAttribute('data-src') || (img && (img.currentSrc || img.src));
        if (!src) return;
        var altText = btn.getAttribute('data-alt') || (img && img.alt) || '';
        lastTrigger = btn;
        dialogImg.src = src;
        dialogImg.alt = altText;
        if (dialogCaption) {
          dialogCaption.textContent = btn.getAttribute('data-caption') || altText;
        }
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        closeLightbox();
      }
    });

    dialog.addEventListener('cancel', function () {
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });
  }

  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;

    function toggleBtn() {
      btn.classList.toggle('visible', window.scrollY > 450);
    }

    window.addEventListener('scroll', toggleBtn, { passive: true });
    toggleBtn();

    btn.addEventListener('click', function () {
      var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  initTheme();
  initMobileMenu();
  initScrollSpy();
  initProjectFilters();
  initCopyEmail();
  initLightbox();
  initBackToTop();
})();
