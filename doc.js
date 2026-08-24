/* ==========================================================================
   doc.js — reference document: mobile index, scrollspy, index filter
   ========================================================================== */

(function () {
  var sidebar = document.getElementById('sidebar');
  var scrim = document.getElementById('scrim');
  var toggle = document.getElementById('indexToggle');

  function closeIndex() {
    sidebar.classList.remove('open');
    scrim.classList.remove('show');
    if (toggle) { toggle.setAttribute('aria-expanded', 'false'); }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = sidebar.classList.toggle('open');
      scrim.classList.toggle('show', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  if (scrim) { scrim.addEventListener('click', closeIndex); }
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { closeIndex(); }
  });
  sidebar.addEventListener('click', function (ev) {
    if (ev.target.closest('a') && window.innerWidth <= 880) { closeIndex(); }
  });

  /* ---------- scrollspy ---------- */
  var items = [].slice.call(document.querySelectorAll('.nav-item'));
  var map = {};
  items.forEach(function (a) { map[a.dataset.target] = a; });
  var current = null;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var link = map[entry.target.id];
      if (!link || link === current) return;
      if (current) { current.classList.remove('active'); }
      link.classList.add('active');
      current = link;
      var box = link.getBoundingClientRect();
      if (box.top < 90 || box.bottom > window.innerHeight - 90) {
        link.scrollIntoView({ block: 'center' });
      }
    });
  }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

  document.querySelectorAll('.idea').forEach(function (el) { observer.observe(el); });

  /* ---------- index filter ---------- */
  var input = document.getElementById('filter');
  var count = document.getElementById('filterCount');
  var total = items.length;

  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (a) {
      var hit = !q || a.textContent.toLowerCase().indexOf(q) > -1;
      a.parentElement.classList.toggle('hidden', !hit);
      if (hit) { shown++; }
    });
    document.querySelectorAll('.nav-group').forEach(function (group) {
      group.classList.toggle('hidden', !group.querySelector('li:not(.hidden)'));
    });
    count.textContent = q ? shown + ' of ' + total + ' shown' : total + ' ideas';
  });
})();
