(function () {
  'use strict';

  var chips = document.querySelectorAll('.filter-chip');
  var cards = document.querySelectorAll('.trip-card');
  var emptyState = document.getElementById('trip-empty-state');
  var form = document.getElementById('hero-search-form');
  var input = document.getElementById('search-input');
  var activeCategory = 'semua';

  function applyFilter() {
    var q = input ? input.value.trim().toLowerCase() : '';
    var visible = 0;
    cards.forEach(function (card) {
      var okCategory = activeCategory === 'semua' || card.dataset.category === activeCategory;
      var okQuery = !q || (card.dataset.keywords || '').indexOf(q) !== -1;
      var show = okCategory && okQuery;
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    if (emptyState) emptyState.classList.toggle('hidden', visible !== 0);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeCategory = chip.dataset.filter;
      chips.forEach(function (c) {
        var on = c === chip;
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
        c.classList.toggle('chip-on', on);
        c.classList.toggle('chip-off', !on);
      });
      applyFilter();
    });
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      applyFilter();
      var target = document.getElementById('paket-wisata');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (input) input.addEventListener('input', applyFilter);
})();
