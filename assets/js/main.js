(function () {
  'use strict';

  var toggle = document.getElementById('themeToggle');
  if (!toggle) return;

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function syncLabel() {
    var light = isLight();
    toggle.textContent = light ? 'Dark' : 'Light';
    toggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  }

  syncLabel();

  toggle.addEventListener('click', function () {
    var nextLight = !isLight();
    if (nextLight) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('eshan-theme', nextLight ? 'light' : 'dark');
    } catch (e) {}
    syncLabel();
  });
})();
