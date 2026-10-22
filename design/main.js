/* Raze Finance prototype: interactions.
   ?static  shows the page with all motion off.
   ?clean   hides the Options panel (for screenshots and client reviews).
   ?<group>=<id>  forces an option, e.g. ?hero=b */
(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var isStatic = document.documentElement.classList.contains('static');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll reveal: [data-reveal] fades up when it reaches 88% of the screen ---------- */
  var io = null;
  function watch(els) {
    if (isStatic || reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -12% 0px' });
    }
    els.forEach(function (el) { io.observe(el); });
  }
  watch($$('[data-reveal]'));

  /* ---------- option switcher (review tool, not part of the design) ----------
     Elements sharing data-vg="name" are alternatives; data-v is the option id.
     The choice is remembered per browser and can be forced with ?name=id. */
  (function () {
    var groups = {};
    $$('[data-vg]').forEach(function (el) { (groups[el.dataset.vg] = groups[el.dataset.vg] || []).push(el); });
    var names = Object.keys(groups);
    var panel = $('.review');
    if (!names.length || !panel) return;
    var params = new URLSearchParams(location.search);
    var body = $('.review__body', panel);
    var KEY = 'raze-opt-';
    function store(k, v) { try { if (v === undefined) return localStorage.getItem(KEY + k); localStorage.setItem(KEY + k, v); } catch (e) { return null; } }
    function choose(name, id, scroll) {
      var chosen = null;
      groups[name].forEach(function (el) { el.hidden = el.dataset.v !== id; if (!el.hidden) chosen = el; });
      if (!chosen) { chosen = groups[name].filter(function (el) { return el.hasAttribute('data-v-default'); })[0] || groups[name][0]; chosen.hidden = false; id = chosen.dataset.v; }
      $$('button', $('[data-review="' + name + '"]', body)).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.id === id)); });
      store(name, id);
      // an option hidden at load never got its reveal, so reveal it now
      var rev = $$('[data-reveal]', chosen); if (chosen.matches('[data-reveal]')) rev.push(chosen);
      rev.forEach(function (el) { el.classList.add('is-in'); });
      if (scroll) chosen.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    names.forEach(function (name) {
      var g = document.createElement('div');
      g.className = 'review__group';
      g.dataset.review = name;
      var t = document.createElement('b');
      t.textContent = name;
      g.appendChild(t);
      groups[name].forEach(function (el) {
        var b = document.createElement('button');
        b.textContent = el.dataset.vLabel || el.dataset.v;
        b.dataset.id = el.dataset.v;
        b.addEventListener('click', function () { choose(name, el.dataset.v, true); });
        g.appendChild(b);
      });
      body.appendChild(g);
      var def = groups[name].filter(function (el) { return el.hasAttribute('data-v-default'); })[0] || groups[name][0];
      choose(name, params.get(name) || store(name) || def.dataset.v, false);
    });
    var rt = $('.review__toggle', panel);
    rt.addEventListener('click', function () { rt.setAttribute('aria-expanded', String(rt.getAttribute('aria-expanded') !== 'true')); });
    panel.hidden = params.has('clean');
  })();

  /* ---------- add the project's own motion below (page load, hovers, special pieces) ---------- */
})();
