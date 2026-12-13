(function () {
  // Mobile menu
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Lightbox (per gallery group)
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var group = [], idx = 0;

  function show(i) {
    idx = (i + group.length) % group.length;
    var a = group[idx];
    lbImg.src = a.getAttribute('href');
    lbImg.alt = (a.querySelector('img') || {}).alt || '';
  }
  function open(g, i) {
    group = g; lb.hidden = false; document.body.style.overflow = 'hidden'; show(i);
  }
  function close() { lb.hidden = true; document.body.style.overflow = ''; lbImg.src = ''; }

  document.querySelectorAll('[data-gallery]').forEach(function (box) {
    var links = Array.prototype.slice.call(box.querySelectorAll('a'));
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) { e.preventDefault(); open(links, i); });
    });
  });
  document.querySelectorAll('[data-lb]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); open([a], 0); });
  });

  document.getElementById('lbX').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function () { show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
