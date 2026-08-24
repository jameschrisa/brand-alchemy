/* ==========================================================================
   study.js — the study deck
   Cards render from window.IDEAS. Order, bookmarks and theme persist locally.
   ========================================================================== */

(function () {
  var IDEAS = window.IDEAS || [];
  var ORDER_KEY = 'alchemy:order';
  var MARK_KEY = 'alchemy:bookmarks';

  var deck = document.getElementById('deck');
  var empty = document.getElementById('empty');
  var search = document.getElementById('search');
  var sectionFilter = document.getElementById('sectionFilter');
  var onlyMarked = document.getElementById('onlyMarked');
  var shuffleBtn = document.getElementById('shuffleBtn');
  var resetBtn = document.getElementById('resetBtn');
  var flipAllBtn = document.getElementById('flipAllBtn');
  var counter = document.getElementById('counter');

  var byId = {};
  IDEAS.forEach(function (idea) { byId[idea.n] = idea; });

  var marks = window.Store.get(MARK_KEY, []) || [];
  var markSet = {};
  marks.forEach(function (n) { markSet[n] = true; });

  /* ---------- order ---------- */
  function defaultOrder() { return IDEAS.map(function (i) { return i.n; }); }

  function loadOrder() {
    var saved = window.Store.get(ORDER_KEY, null);
    if (!Array.isArray(saved)) { return defaultOrder(); }
    var seen = {};
    var order = saved.filter(function (n) {
      if (!byId[n] || seen[n]) { return false; }
      seen[n] = true;
      return true;
    });
    defaultOrder().forEach(function (n) { if (!seen[n]) { order.push(n); } });
    return order;
  }

  function saveOrder() {
    var order = [].slice.call(deck.querySelectorAll('.card')).map(function (c) {
      return Number(c.dataset.n);
    });
    window.Store.set(ORDER_KEY, order);
  }

  /* ---------- icons ---------- */
  var ICON_BOOKMARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>';
  var ICON_HANDLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.1" fill="currentColor" stroke="none"/></svg>';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function cardHTML(idea) {
    var marked = markSet[idea.n] ? ' marked' : '';
    return '' +
      '<article class="card' + marked + '" data-n="' + idea.n + '" data-section="' + esc(idea.sectionId) + '">' +
        '<div class="card-inner">' +

          '<div class="face face-front">' +
            '<div class="card-top">' +
              '<span class="card-num">' + pad(idea.n) + '</span>' +
              '<span class="card-sec">' + esc(idea.roman) + ' &middot; ' + esc(idea.section) + '</span>' +
              '<span class="card-tools">' +
                '<button class="tool bookmark" type="button" aria-pressed="' + (markSet[idea.n] ? 'true' : 'false') + '" aria-label="Bookmark idea ' + idea.n + '" title="Bookmark">' + ICON_BOOKMARK + '</button>' +
                '<button class="tool handle" type="button" aria-label="Reorder idea ' + idea.n + '. Use left and right arrow keys to move." title="Drag to reorder">' + ICON_HANDLE + '</button>' +
              '</span>' +
            '</div>' +
            '<div class="card-body">' +
              '<h2 class="card-title">' + esc(idea.title) + '</h2>' +
              '<p class="card-essence">' + esc(idea.essence) + '</p>' +
            '</div>' +
            '<div class="card-foot">' +
              '<button class="flipbtn" type="button" data-flip>Show detail</button>' +
              '<span class="card-hint">Front</span>' +
            '</div>' +
          '</div>' +

          '<div class="face face-back">' +
            '<div class="card-top">' +
              '<span class="card-num">' + pad(idea.n) + '</span>' +
              '<span class="card-sec">' + esc(idea.title) + '</span>' +
            '</div>' +
            '<div class="card-body">' +
              '<div class="card-block"><span class="label">What it means</span><p>' + esc(idea.meaning) + '</p></div>' +
              '<div class="card-block"><span class="label">How it is used</span><p>' + esc(idea.practice) + '</p></div>' +
              '<div class="card-moves">' +
                '<div class="card-move"><span class="label">Default</span><p>' + esc(idea.def) + '</p></div>' +
                '<div class="card-move alt"><span class="label">Alchemical</span><p>' + esc(idea.alchemy) + '</p></div>' +
              '</div>' +
            '</div>' +
            '<div class="card-foot">' +
              '<button class="flipbtn" type="button" data-flip>Back to front</button>' +
              '<span class="card-hint">Detail</span>' +
            '</div>' +
          '</div>' +

        '</div>' +
      '</article>';
  }

  function render() {
    var order = loadOrder();
    deck.innerHTML = order.map(function (n) { return cardHTML(byId[n]); }).join('');
  }

  /* ---------- filtering ---------- */
  function applyFilters() {
    var q = search.value.trim().toLowerCase();
    var sec = sectionFilter.value;
    var only = onlyMarked.classList.contains('on');
    var shown = 0;

    [].slice.call(deck.querySelectorAll('.card')).forEach(function (card) {
      var idea = byId[card.dataset.n];
      var hay = (idea.title + ' ' + idea.essence + ' ' + idea.meaning + ' ' + idea.practice + ' ' +
                 idea.def + ' ' + idea.alchemy + ' ' + idea.section).toLowerCase();
      var hit = (!q || hay.indexOf(q) > -1) &&
                (!sec || card.dataset.section === sec) &&
                (!only || markSet[idea.n]);
      card.classList.toggle('hidden', !hit);
      if (hit) { shown++; }
    });

    empty.classList.toggle('hidden', shown > 0);
    var total = IDEAS.length;
    counter.textContent = (shown === total ? total + ' cards' : shown + ' of ' + total + ' cards') +
                          ' \u00b7 ' + marks.length + ' bookmarked';
  }

  /* ---------- interactions ---------- */
  deck.addEventListener('click', function (ev) {
    var flip = ev.target.closest('[data-flip]');
    if (flip) {
      flip.closest('.card').classList.toggle('flipped');
      return;
    }
    var mark = ev.target.closest('.bookmark');
    if (mark) {
      var card = mark.closest('.card');
      var n = Number(card.dataset.n);
      if (markSet[n]) {
        delete markSet[n];
        marks = marks.filter(function (x) { return x !== n; });
      } else {
        markSet[n] = true;
        marks.push(n);
      }
      card.classList.toggle('marked', !!markSet[n]);
      card.querySelectorAll('.bookmark').forEach(function (b) {
        b.setAttribute('aria-pressed', markSet[n] ? 'true' : 'false');
      });
      window.Store.set(MARK_KEY, marks);
      applyFilters();
    }
  });

  /* ---------- pointer based reordering (mouse, pen and touch) ---------- */
  var dragged = null;

  function visibleCards() {
    return [].slice.call(deck.querySelectorAll('.card:not(.hidden)'));
  }

  function endDrag() {
    if (!dragged) return;
    dragged.classList.remove('dragging');
    deck.querySelectorAll('.over').forEach(function (c) { c.classList.remove('over'); });
    dragged = null;
    saveOrder();
  }

  deck.addEventListener('pointerdown', function (ev) {
    var handle = ev.target.closest('.handle');
    if (!handle) return;
    ev.preventDefault();
    dragged = handle.closest('.card');
    dragged.classList.add('dragging');
    try { handle.setPointerCapture(ev.pointerId); } catch (e) {}
  });

  deck.addEventListener('pointermove', function (ev) {
    if (!dragged) return;
    ev.preventDefault();
    var el = document.elementFromPoint(ev.clientX, ev.clientY);
    var target = el && el.closest ? el.closest('.card') : null;
    if (!target || target === dragged || target.classList.contains('hidden')) return;

    deck.querySelectorAll('.over').forEach(function (c) { c.classList.remove('over'); });
    target.classList.add('over');

    var box = target.getBoundingClientRect();
    var after = (ev.clientY - box.top) > box.height / 2;
    deck.insertBefore(dragged, after ? target.nextSibling : target);
  });

  deck.addEventListener('pointerup', endDrag);
  deck.addEventListener('pointercancel', endDrag);

  /* keyboard reordering from the handle */
  deck.addEventListener('keydown', function (ev) {
    var handle = ev.target.closest('.handle');
    if (!handle) return;
    if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
    ev.preventDefault();
    var card = handle.closest('.card');
    var list = visibleCards();
    var i = list.indexOf(card);
    if (ev.key === 'ArrowLeft' && i > 0) {
      deck.insertBefore(card, list[i - 1]);
    } else if (ev.key === 'ArrowRight' && i < list.length - 1) {
      deck.insertBefore(card, list[i + 1].nextSibling);
    } else {
      return;
    }
    saveOrder();
    card.querySelector('.handle').focus();
  });

  /* ---------- controls ---------- */
  search.addEventListener('input', applyFilters);
  sectionFilter.addEventListener('change', applyFilters);

  onlyMarked.addEventListener('click', function () {
    var on = onlyMarked.classList.toggle('on');
    onlyMarked.setAttribute('aria-pressed', String(on));
    applyFilters();
  });

  shuffleBtn.addEventListener('click', function () {
    var cards = [].slice.call(deck.querySelectorAll('.card'));
    for (var i = cards.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = cards[i]; cards[i] = cards[j]; cards[j] = tmp;
    }
    cards.forEach(function (c) { c.classList.remove('flipped'); deck.appendChild(c); });
    saveOrder();
    applyFilters();
  });

  resetBtn.addEventListener('click', function () {
    window.Store.remove(ORDER_KEY);
    render();
    applyFilters();
  });

  flipAllBtn.addEventListener('click', function () {
    var cards = visibleCards();
    var anyFront = cards.some(function (c) { return !c.classList.contains('flipped'); });
    cards.forEach(function (c) { c.classList.toggle('flipped', anyFront); });
    flipAllBtn.textContent = anyFront ? 'Hide all detail' : 'Show all detail';
  });

  /* ---------- section filter options ---------- */
  (function buildSections() {
    var seen = {};
    IDEAS.forEach(function (idea) {
      if (seen[idea.sectionId]) return;
      seen[idea.sectionId] = true;
      var opt = document.createElement('option');
      opt.value = idea.sectionId;
      opt.textContent = idea.roman + '. ' + idea.section;
      sectionFilter.appendChild(opt);
    });
  })();

  render();
  applyFilters();

  if (!window.Store.available) {
    var note = document.getElementById('storeNote');
    if (note) { note.textContent = 'Storage is blocked in this browser context, so your order and bookmarks will reset when the page closes.'; }
  }
})();
