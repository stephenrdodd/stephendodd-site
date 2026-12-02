(function () {
  var doc = document.documentElement;
  doc.classList.add('js');

  // Mobile menu
  var burger = document.querySelector('.burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = doc.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.querySelector('.visually-hidden').textContent = open ? 'Close Menu' : 'Open Menu';
    });
  }

  // Entrance animations (fade / scale-up when scrolled into view)
  var animated = document.querySelectorAll('.fade, .scale-up');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -5% 0px' });
    animated.forEach(function (el) { io.observe(el); });
  } else {
    animated.forEach(function (el) { el.classList.add('in'); });
  }

  // Lightbox for project galleries
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  if (!items.length) return;
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Image viewer');
  lb.innerHTML =
    '<button class="lb-close" aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M1 1l18 18M19 1L1 19"/></svg></button>' +
    '<button class="lb-prev" aria-label="Previous image"><svg width="11" height="20" viewBox="0 0 9 16"><polyline points="7.3,14.7 2.5,8 7.3,1.2"/></svg></button>' +
    '<img alt="">' +
    '<button class="lb-next" aria-label="Next image"><svg width="11" height="20" viewBox="0 0 9 16"><polyline points="1.6,1.2 6.5,7.9 1.6,14.7"/></svg></button>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), idx = 0, lastFocus = null;

  function show(i) {
    idx = (i + items.length) % items.length;
    img.src = items[idx].getAttribute('data-full');
    img.alt = items[idx].querySelector('img').alt;
    // preload neighbours
    [idx + 1, idx - 1].forEach(function (n) {
      var p = new Image(); p.src = items[(n + items.length) % items.length].getAttribute('data-full');
    });
  }
  function open(i) { lastFocus = document.activeElement; show(i); lb.classList.add('open'); lb.querySelector('.lb-close').focus(); }
  function close() { lb.classList.remove('open'); if (lastFocus) lastFocus.focus(); }

  items.forEach(function (it, i) { it.addEventListener('click', function () { open(i); }); });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
