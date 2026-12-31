/* ==========================================================================
   Eshan Mehra — Interactive Layer
   - Bespoke subtle optical cellular drift canvas (replaces particles.js)
   - Scroll progress hairline & active section scroll-spy
   - Sticky nav glass elevation
   - Dark / Light theme persistence
   - Mobile drawer with focus & Escape handling
   - One-click email copy with visual feedback
   - Progressive scroll reveal
========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Theme Toggle
  ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('themeToggle');

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function updateThemeButton() {
    if (!themeToggle) return;
    var isLight = getTheme() === 'light';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    themeToggle.setAttribute('title', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }

  if (themeToggle) {
    updateThemeButton();
    themeToggle.addEventListener('click', function () {
      var next = getTheme() === 'light' ? 'dark' : 'light';
      if (next === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('eshan-theme', next);
      } catch (e) {}
      updateThemeButton();
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menuToggle');
  var menuClose = document.getElementById('menuClose');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var drawerBackdrop = document.getElementById('drawerBackdrop');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';

    if (open) {
      drawerBackdrop.hidden = false;
      requestAnimationFrame(function () {
        drawerBackdrop.classList.add('is-open');
      });
      if (menuClose) menuClose.focus();
    } else {
      drawerBackdrop.classList.remove('is-open');
      setTimeout(function () {
        if (!mobileDrawer.classList.contains('is-open')) {
          drawerBackdrop.hidden = true;
        }
      }, 240);
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(true);
    });
  }

  if (menuClose) {
    menuClose.addEventListener('click', function () {
      setDrawerOpen(false);
      if (menuToggle) menuToggle.focus();
    });
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', function () {
      setDrawerOpen(false);
    });
  }

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      setDrawerOpen(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  /* ------------------------------------------------------------------------
     3. Sticky Nav Elevation, Scroll Progress & Active Section Spy
  ------------------------------------------------------------------------ */
  var siteNav = document.getElementById('siteNav');
  var progressBar = document.getElementById('scrollProgress');
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav__links a, .mobile-drawer__links a')
  );
  var trackedSections = Array.prototype.slice.call(
    document.querySelectorAll('main section[id]')
  ).filter(function (sec) {
    return sec.id !== 'top';
  });

  function updateScrollState() {
    var scrollY = window.scrollY || window.pageYOffset || 0;

    if (siteNav) {
      siteNav.classList.toggle('is-scrolled', scrollY > 18);
    }

    if (progressBar) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(2) + '%';
    }

    var activeId = '';
    var offset = 150;
    for (var i = 0; i < trackedSections.length; i++) {
      var sec = trackedSections[i];
      if (sec.offsetTop - offset <= scrollY) {
        activeId = sec.id;
      }
    }

    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    navLinks.forEach(function (link) {
      var isMatch = activeId && link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('is-active', Boolean(isMatch));
    });
  }

  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(function () {
        updateScrollState();
        scrollTicking = false;
      });
    }
  }, { passive: true });
  updateScrollState();

  /* ------------------------------------------------------------------------
     4. Copy Email Buttons
  ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-email-btn').forEach(function (btn) {
    var resetTimer = null;
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-email') || 'emehra@broadinstitute.org';
      var label = btn.querySelector('.copy-label');

      function markCopied() {
        btn.classList.add('is-copied');
        if (label) label.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (label) label.textContent = 'Copy';
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(markCopied).catch(function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          markCopied();
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Progressive Scroll Reveal
  ------------------------------------------------------------------------ */
  var revealNodes = document.querySelectorAll('[data-reveal]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealNodes.length) {
    document.documentElement.classList.add('js-ready');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -36px 0px'
    });

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  /* ------------------------------------------------------------------------
     6. Subtle Optical Cellular Drift Canvas
     Calm, biology-inspired background field: soft drifting nodes & faint
     proximity filaments reminiscent of dark-field microscopy.
  ------------------------------------------------------------------------ */
  var canvas = document.getElementById('ambient-field');
  if (canvas && canvas.getContext && !prefersReducedMotion) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0;
    var height = 0;
    var nodes = [];
    var animId = null;

    function buildNodes() {
      var area = width * height;
      var count = Math.max(24, Math.min(62, Math.floor(area / 28000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        var isAccent = i % 5 === 0;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: isAccent ? 1.8 + Math.random() * 1.1 : 1.0 + Math.random() * 1.0,
          accent: isAccent,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      var isLight = getTheme() === 'light';
      var baseRgb = isLight ? '18, 28, 38' : '220, 234, 245';
      var accentRgb = isLight ? '20, 116, 105' : '99, 216, 198';
      var linkDist = 128;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      /* Faint proximity filaments */
      ctx.lineWidth = 0.75;
      for (var a = 0; a < nodes.length; a++) {
        var na = nodes[a];
        for (var b = a + 1; b < nodes.length; b++) {
          var nb = nodes[b];
          var dx = na.x - nb.x;
          var dy = na.y - nb.y;
          var distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            var dist = Math.sqrt(distSq);
            var alpha = (1 - dist / linkDist) * (isLight ? 0.06 : 0.075);
            var rgb = (na.accent || nb.accent) ? accentRgb : baseRgb;
            ctx.strokeStyle = 'rgba(' + rgb + ', ' + alpha.toFixed(4) + ')';
            ctx.beginPath();
            ctx.moveTo(na.x, na.y);
            ctx.lineTo(nb.x, nb.y);
            ctx.stroke();
          }
        }
      }

      /* Soft cellular points */
      for (var j = 0; j < nodes.length; j++) {
        var p = nodes[j];
        var pulse = 0.72 + 0.28 * Math.sin(time * 0.0008 + p.phase);
        var pointAlpha = (p.accent ? (isLight ? 0.24 : 0.30) : (isLight ? 0.12 : 0.15)) * pulse;
        ctx.fillStyle = 'rgba(' + (p.accent ? accentRgb : baseRgb) + ', ' + pointAlpha.toFixed(4) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(drawFrame);
    }

    resizeCanvas();
    animId = requestAnimationFrame(drawFrame);

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 180);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (animId) cancelAnimationFrame(animId);
        animId = null;
      } else if (!animId) {
        animId = requestAnimationFrame(drawFrame);
      }
    });
  }
})();
