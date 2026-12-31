/* ==========================================================================
   eshanmehra.xyz
   - Original particles.js network (theme-aware)
   - Fluid scroll reveal, section hairline draw-in & optical image parallax
   - Sticky nav elevation & active section indicator
   - Light / Dark theme toggle
========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function isLightTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  /* ------------------------------------------------------------------------
     1. Original Particles.js Configuration (Theme-Aware)
  ------------------------------------------------------------------------ */
  function initParticles() {
    if (typeof window.particlesJS !== 'function') return;

    var container = document.getElementById('particles-js');
    if (!container) return;

    if (window.pJSDom && window.pJSDom.length) {
      window.pJSDom.forEach(function (instance) {
        if (instance && instance.pJS && instance.pJS.fn && instance.pJS.fn.vendors) {
          instance.pJS.fn.vendors.destroypJS();
        }
      });
      window.pJSDom = [];
    }
    container.innerHTML = '';

    var light = isLightTheme();
    var color = light ? '#000000' : '#ffffff';

    window.particlesJS('particles-js', {
      particles: {
        color: { value: color },
        line_linked: {
          color: color,
          distance: 100,
          width: 1.2,
          opacity: light ? 0.22 : 0.6
        },
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 900
          }
        },
        shape: {
          type: 'circle'
        },
        opacity: {
          value: light ? 0.14 : 0.05,
          random: false
        },
        size: {
          value: 2,
          random: true
        },
        move: {
          enable: !prefersReducedMotion,
          speed: 0.65,
          direction: 'none',
          random: false,
          straight: false,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: false },
          onclick: { enable: false },
          resize: true
        }
      },
      retina_detect: true
    });
  }

  initParticles();

  /* ------------------------------------------------------------------------
     2. Theme Toggle
  ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('themeToggle');

  function syncThemeLabel() {
    if (!themeToggle) return;
    var light = isLightTheme();
    themeToggle.textContent = light ? 'Dark' : 'Light';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }

  syncThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var nextLight = !isLightTheme();
      if (nextLight) {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('eshan-theme', nextLight ? 'light' : 'dark');
      } catch (e) {}
      syncThemeLabel();
      initParticles();
    });
  }

  /* ------------------------------------------------------------------------
     3. Fluid Entrance & Scroll Reveal Choreography
  ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.add('is-loaded');
      });
    });

    /* Hairline dividers draw across as each section arrives */
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.04,
      rootMargin: '0px 0px -30px 0px'
    });

    document.querySelectorAll('[data-section]').forEach(function (sec) {
      sectionObserver.observe(sec);
    });

    /* Elements glide smoothly into optical focus */
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add('is-visible');
          revealObserver.unobserve(el);

          if (el.matches('a.work-card')) {
            var stagger = parseFloat(el.style.getPropertyValue('--stagger')) || 0;
            setTimeout(function () {
              el.classList.add('is-settled');
            }, 900 + stagger * 75);
          }
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -36px 0px'
    });

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     4. Smooth Optical Image Parallax & Active Nav State
  ------------------------------------------------------------------------ */
  var topbar = document.getElementById('topbar');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.topbar__nav a'));
  var trackedSections = Array.prototype.slice.call(document.querySelectorAll('[data-section]'));

  var parallaxItems = prefersReducedMotion
    ? []
    : Array.prototype.slice.call(document.querySelectorAll('.parallax-media')).map(function (wrap) {
        return {
          wrap: wrap,
          img: wrap.querySelector('img'),
          current: 0,
          target: 0
        };
      }).filter(function (item) {
        return Boolean(item.img);
      });

  function updateNavAndTargets() {
    var scrollY = window.scrollY || window.pageYOffset || 0;

    if (topbar) {
      topbar.classList.toggle('is-scrolled', scrollY > 12);
    }

    var activeId = '';
    var offset = 150;
    for (var i = 0; i < trackedSections.length; i++) {
      if (trackedSections[i].offsetTop - offset <= scrollY) {
        activeId = trackedSections[i].id;
      }
    }
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    navLinks.forEach(function (link) {
      link.classList.toggle('is-active', Boolean(activeId && link.getAttribute('href') === '#' + activeId));
    });

    var vh = window.innerHeight || 800;
    for (var j = 0; j < parallaxItems.length; j++) {
      var item = parallaxItems[j];
      var rect = item.wrap.getBoundingClientRect();
      if (rect.bottom > -120 && rect.top < vh + 120) {
        var progress = (rect.top + rect.height * 0.5) / vh - 0.5;
        item.target = Math.max(-14, Math.min(14, progress * -24));
      }
    }
  }

  var parallaxAnimating = false;
  function tickParallax() {
    var needsMore = false;
    for (var i = 0; i < parallaxItems.length; i++) {
      var item = parallaxItems[i];
      var diff = item.target - item.current;
      if (Math.abs(diff) > 0.05) {
        item.current += diff * 0.12;
        needsMore = true;
      } else {
        item.current = item.target;
      }
      item.img.style.transform = 'translate3d(0, ' + item.current.toFixed(2) + 'px, 0) scale(1.09)';
    }

    if (needsMore) {
      requestAnimationFrame(tickParallax);
    } else {
      parallaxAnimating = false;
    }
  }

  function onScroll() {
    updateNavAndTargets();
    if (parallaxItems.length && !parallaxAnimating) {
      parallaxAnimating = true;
      requestAnimationFrame(tickParallax);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
})();
