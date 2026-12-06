/* =========================================================================
   Marzenia na Głos: lekki skrypt wspólny dla wszystkich stron
   1. Menu mobilne
   2. Logo z fallbackiem tekstowym
   3. Placeholdery dla brakujących zdjęć
   4. Lightbox galerii (podgląd zdjęć)
   5. Drukowanie ridera
   6. Bieżący rok w stopce
   ========================================================================= */
(function () {
  'use strict';

  /* 1. Menu mobilne ------------------------------------------------------ */
  var toggle = document.querySelector('.nav__toggle');
  var navList = document.getElementById('nav-list');

  function setNav(open) {
    if (!toggle) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Zamknij' : 'Menu';
    document.body.classList.toggle('nav-open', open);
  }

  if (toggle && navList) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    // Zamknij menu po kliknięciu linku (np. #kontakt na tej samej stronie)
    navList.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* Wspólna obsługa: czy obrazek się wczytał, czy go brakuje */
  function whenImage(img, onOk, onMissing) {
    if (img.complete) {
      if (img.naturalWidth > 0 || img.naturalHeight > 0) onOk(); else onMissing();
      return;
    }
    img.addEventListener('load', onOk, { once: true });
    img.addEventListener('error', onMissing, { once: true });
  }

  /* 2. Logo: pokazujemy plik, jeśli istnieje; inaczej zostaje nazwa tekstowa */
  document.querySelectorAll('.brand').forEach(function (brand) {
    var logo = brand.querySelector('.brand__logo');
    if (!logo) return;
    whenImage(logo, function () { brand.classList.add('has-logo'); }, function () { logo.remove(); });
  });

  /* 3. Placeholdery: brakujące zdjęcie zamienia się w opis z data-placeholder */
  document.querySelectorAll('[data-placeholder] > img').forEach(function (img) {
    var box = img.parentElement;
    whenImage(img, function () {}, function () {
      box.classList.add('is-empty');
      if (box.tagName === 'A') {
        box.setAttribute('tabindex', '-1');
        box.setAttribute('aria-hidden', 'true');
      }
    });
  });

  /* 4. Lightbox galerii ---------------------------------------------------- */
  var dialog = null;
  var current = { items: [], index: 0 };

  function buildDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Podgląd zdjęcia');
    dialog.innerHTML =
      '<div class="lightbox__inner">' +
        '<div class="lightbox__bar"><span class="lightbox__count"></span>' +
        '<button type="button" class="lightbox__btn" data-lb="close">Zamknij</button></div>' +
        '<div class="lightbox__figure"><img class="lightbox__img" alt=""></div>' +
        '<div class="lightbox__footer"><p class="lightbox__caption"></p>' +
        '<div class="lightbox__nav">' +
          '<button type="button" class="lightbox__btn" data-lb="prev">Poprzednie</button>' +
          '<button type="button" class="lightbox__btn" data-lb="next">Następne</button>' +
        '</div></div>' +
      '</div>';
    document.body.appendChild(dialog);

    dialog.addEventListener('click', function (e) {
      var action = e.target.getAttribute('data-lb');
      if (action === 'close' || e.target === dialog) dialog.close();
      if (action === 'prev') show(current.index - 1);
      if (action === 'next') show(current.index + 1);
    });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current.index - 1);
      if (e.key === 'ArrowRight') show(current.index + 1);
    });
  }

  function show(index) {
    var items = current.items;
    if (!items.length) return;
    current.index = (index + items.length) % items.length;
    var link = items[current.index];
    var thumb = link.querySelector('img');
    var caption = link.closest('.gallery__item');
    caption = caption ? caption.querySelector('.gallery__caption') : null;

    var img = dialog.querySelector('.lightbox__img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    dialog.querySelector('.lightbox__caption').textContent = caption ? caption.textContent.trim() : '';
    dialog.querySelector('.lightbox__count').textContent = (current.index + 1) + ' / ' + items.length;

    var single = items.length < 2;
    dialog.querySelector('.lightbox__nav').hidden = single;
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('.gallery__link');
    if (!link || link.classList.contains('is-empty')) return;
    if (typeof HTMLDialogElement === 'undefined') return; // stara przeglądarka: otwórz zdjęcie normalnie
    e.preventDefault();
    if (!dialog) buildDialog();
    var gallery = link.closest('.gallery');
    current.items = Array.prototype.filter.call(
      gallery.querySelectorAll('.gallery__link'),
      function (a) { return !a.classList.contains('is-empty'); }
    );
    show(current.items.indexOf(link));
    dialog.showModal();
  });

  /* 4a. Portrety z obrotem (O nas): obrót tylko wtedy, gdy są oba zdjęcia */
  var noHover = window.matchMedia && window.matchMedia('(hover: none)').matches;
  document.querySelectorAll('.flip').forEach(function (flip) {
    var front = flip.querySelector('.flip__face:not(.flip__face--back) > img');
    var back = flip.querySelector('.flip__face--back > img');
    if (!front || !back) return;
    if (back.loading === 'lazy') back.loading = 'eager'; // tył i tak jest poza widokiem, ładujemy go od razu
    whenImage(back, function () {
      whenImage(front, function () {
        flip.classList.add('is-flippable');
        flip.setAttribute('tabindex', '0');
        if (noHover) {
          flip.addEventListener('click', function () { flip.classList.toggle('is-flipped'); });
        }
      }, function () {});
    }, function () {});
  });

  /* 4b. Przełącznik wersji (np. stage plot optimum / minimum) --------------
     Bez JS widać oba panele; z JS widać tylko wybrany. */
  document.querySelectorAll('[data-version-switch]').forEach(function (group) {
    var scope = group.closest('section') || document;
    var buttons = group.querySelectorAll('[data-version]');
    var panels = scope.querySelectorAll('[data-version-panel]');

    function select(version) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-version') === version)); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-version-panel') !== version; });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-version')); });
    });
    group.hidden = false;
    select(buttons[0].getAttribute('data-version'));
  });

  /* 5. Drukowanie ridera (przycisk z atrybutem data-print) ---------------- */
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });

  /* 6. Bieżący rok w stopce ------------------------------------------------ */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
