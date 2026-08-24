/* ==========================================================================
   site.js — shared behaviour: storage guard, theme toggle
   ========================================================================== */

/* localStorage is unavailable in some embedded contexts and in private mode.
   Every call goes through this guard so the pages degrade to session-only. */
window.Store = (function () {
  var ok = false;
  try {
    var k = '__alchemy_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    ok = true;
  } catch (e) { ok = false; }

  var memory = {};

  return {
    available: ok,
    get: function (key, fallback) {
      try {
        var raw = ok ? window.localStorage.getItem(key) : memory[key];
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      var raw = JSON.stringify(value);
      try {
        if (ok) { window.localStorage.setItem(key, raw); } else { memory[key] = raw; }
      } catch (e) { memory[key] = raw; }
    },
    remove: function (key) {
      try {
        if (ok) { window.localStorage.removeItem(key); }
      } catch (e) {}
      delete memory[key];
    }
  };
})();

window.THEME_KEY = 'alchemy:theme';

(function () {
  function apply(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) { meta.setAttribute('content', theme === 'dark' ? '#131210' : '#FBFAF8'); }
  }

  function current() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      apply(next);
      window.Store.set(window.THEME_KEY, next);
      btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    });
  });
})();
