/* EFILYM demo store: header, bag (localStorage), drawer, cards, delivery dates. No payments, nothing is sent. */
(function () {
  var E = window.EFILYM;
  var KEY = 'efilym-bag-v1';
  var byId = {};
  E.products.forEach(function (p) { byId[p.id] = p; });

  function rs(n) { return 'Rs ' + Math.round(n).toLocaleString('en-PK'); }
  function img(name, large) { return 'img/' + name + (large ? '-l' : '') + '.webp'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- storage ---------- */
  function load(k, fallback) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: bag lives for this page only */ } }
  var bag = load(KEY, []).filter(function (l) { return l && byId[l.id]; });
  bag.forEach(function (l) { l.q = Math.max(1, Math.min(9, Math.floor(+l.q) || 1)); l.size = String(l.size || ''); });   /* a bad saved quantity must not break the totals */

  function lineKey(l) { return l.id + '|' + (l.size || ''); }
  function totals() {
    var sub = 0, n = 0;
    bag.forEach(function (l) { sub += byId[l.id].p * l.q; n += l.q; });
    var delivery = sub === 0 || sub >= E.freeOver ? 0 : E.delivery;
    return { sub: sub, n: n, delivery: delivery, total: sub + delivery, toFree: Math.max(0, E.freeOver - sub) };
  }
  var listeners = [];
  function changed() { save(KEY, bag); listeners.forEach(function (f) { f(); }); paintCount(); paintDrawer(); }

  function add(id, size, q) {
    var k = id + '|' + (size || '');
    var found = bag.filter(function (l) { return lineKey(l) === k; })[0];
    if (found) found.q = Math.min(9, found.q + (q || 1)); else bag.push({ id: id, size: size || '', q: q || 1 });
    changed(); bump();
  }
  function setQ(k, q) {
    bag.forEach(function (l) { if (lineKey(l) === k) l.q = Math.max(1, Math.min(9, q)); });
    changed();
  }
  var lastRemoved = null;
  function remove(k) {
    var i = -1;
    bag.forEach(function (l, j) { if (lineKey(l) === k) i = j; });
    if (i < 0) return;
    lastRemoved = { line: bag[i], at: i };
    bag.splice(i, 1); changed();
  }
  function undo() {
    if (!lastRemoved) return;
    bag.splice(lastRemoved.at, 0, lastRemoved.line); lastRemoved = null; changed();
  }
  function clear() { bag = []; lastRemoved = null; changed(); }

  /* ---------- delivery dates ---------- */
  var BIG = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi'];
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); if (x.getDay() === 0) x.setDate(x.getDate() + 1); return x; }
  function fmt(d) { return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function window_(city, express) {
    var now = new Date();
    var fast = BIG.indexOf(city) >= 0;
    var a = express ? 1 : (fast ? 2 : 3), b = express ? 2 : (fast ? 4 : 6);
    return fmt(addDays(now, a)) + ' to ' + fmt(addDays(now, b));
  }
  function getCity() { return load('efilym-city', 'Lahore'); }
  function setCity(c) { save('efilym-city', c); }

  /* ---------- header + drawer ---------- */
  var COLS = ['hoodies', 'shoes', 'tech', 'watches', 'skincare', 'perfume'];
  function header() {
    var bar = document.querySelector('[data-e-bar]');
    if (!bar) return;
    var here = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
    bar.innerHTML =
      '<a class="e-mark" href="index.html" aria-label="EFILYM home">EFILYM</a>' +
      '<nav class="e-nav" aria-label="Collections">' + COLS.map(function (c) {
        return '<a href="' + c + '.html"' + (here === c ? ' aria-current="page"' : '') + '>' + E.collections[c].short + '</a>';
      }).join('') + '</nav>' +
      '<button class="e-bagbtn" type="button" data-e-open-bag aria-haspopup="dialog">Bag <b data-e-count>0</b></button>';
    if (!bar.hasAttribute('data-e-static')) {
      var solid = function () { bar.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.5 || bar.hasAttribute('data-e-solid')); };
      solid(); window.addEventListener('scroll', solid, { passive: true });
    }
    var skip = document.createElement('a'); skip.className = 'e-skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  var drawer, scrim, lastFocus;
  function buildDrawer() {
    scrim = document.createElement('div'); scrim.className = 'e-scrim';
    drawer = document.createElement('aside');
    drawer.className = 'e-drawer'; drawer.setAttribute('role', 'dialog'); drawer.setAttribute('aria-modal', 'true'); drawer.setAttribute('aria-labelledby', 'e-bag-title'); drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = '<div class="e-drawer__head"><h2 id="e-bag-title">Your bag</h2><button class="e-x" type="button" data-e-close aria-label="Close bag">&times;</button></div><div class="e-drawer__body" data-e-dbody></div><div class="e-drawer__foot" data-e-dfoot></div>';
    drawer.inert = true;
    document.body.appendChild(scrim); document.body.appendChild(drawer);
    scrim.addEventListener('click', closeBag);
    drawer.addEventListener('click', function (e) { if (e.target.closest('[data-e-close]')) closeBag(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeBag();
      if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
        var f = drawer.querySelectorAll('a[href],button:not([disabled])');
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-e-open-bag]');
      if (o) { e.preventDefault(); openBag(); }
    });
    bindLines(drawer);
  }
  function openBag() {
    lastFocus = document.activeElement;
    paintDrawer();
    drawer.inert = false; drawer.setAttribute('aria-hidden', 'false');
    drawer.classList.add('is-open'); scrim.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { var x = drawer.querySelector('[data-e-close]'); x && x.focus(); }, 60);
  }
  function closeBag() {
    drawer.classList.remove('is-open'); scrim.classList.remove('is-open');
    drawer.inert = true; drawer.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus();
  }

  function freeBar(t) {
    var pct = Math.min(100, (t.sub / E.freeOver) * 100);
    var msg = t.toFree > 0 ? 'Add ' + rs(t.toFree) + ' more for free delivery.' : 'Your delivery is free.';
    return '<div class="e-free" aria-live="polite">' + msg + '<div class="e-free__track"><div class="e-free__fill" style="--f:' + (pct / 100) + '"></div></div></div>';
  }
  function linesHTML() {
    var undoHTML = lastRemoved ? '<div class="e-undo" role="status"><span>Removed ' + esc(byId[lastRemoved.line.id].t) + '.</span><button class="e-link" type="button" data-e-undo>Undo</button></div>' : '';
    return undoHTML + bag.map(function (l) {
      var p = byId[l.id], k = lineKey(l);
      return '<div class="e-line-item"><a href="product.html#' + p.id + '" tabindex="-1" aria-hidden="true"><img src="' + img(p.img[0]) + '" alt=""></a><div><h3><a href="product.html#' + p.id + '">' + esc(p.t) + '</a></h3><p>' + esc(p.col) + (l.size ? ' · Size ' + esc(l.size) : '') + '</p>' +
        '<div class="e-step" role="group" aria-label="Quantity of ' + esc(p.t) + '"><button type="button" data-e-q="' + k + '" data-d="-1" aria-label="One fewer"' + (l.q <= 1 ? ' disabled' : '') + '>&minus;</button><output aria-live="polite">' + l.q + '</output><button type="button" data-e-q="' + k + '" data-d="1" aria-label="One more"' + (l.q >= 9 ? ' disabled' : '') + '>+</button></div>' +
        '<div><button class="e-link" type="button" data-e-rm="' + k + '">Remove</button></div></div><div class="e-line-item__price">' + rs(p.p * l.q) + '</div></div>';
    }).join('');
  }
  function sumHTML(t) {
    return '<div class="e-sum"><div><span>Subtotal</span><span>' + rs(t.sub) + '</span></div><div><span>Delivery</span><span>' + (t.delivery ? rs(t.delivery) : 'Free') + '</span></div><div class="is-total"><span>Total</span><span>' + rs(t.total) + '</span></div></div>';
  }
  function emptyHTML() {
    return '<div class="e-bag-empty"><p>Your bag is empty.</p><ul>' + COLS.map(function (c) { return '<li><a href="' + c + '.html">Shop ' + E.collections[c].short + '</a></li>'; }).join('') + '</ul></div>';
  }
  function paintDrawer() {
    if (!drawer) return;
    var t = totals();
    var body = drawer.querySelector('[data-e-dbody]'), foot = drawer.querySelector('[data-e-dfoot]');
    drawer.querySelector('#e-bag-title').textContent = 'Your bag' + (t.n ? ' (' + t.n + ')' : '');
    if (!bag.length) { body.innerHTML = (lastRemoved ? linesHTML() : '') + emptyHTML(); foot.innerHTML = ''; return; }
    body.innerHTML = freeBar(t) + linesHTML();
    foot.innerHTML = sumHTML(t) + '<a class="e-btn e-btn--wide" href="checkout.html">Checkout · ' + rs(t.total) + '</a><a class="e-btn e-btn--ghost e-btn--wide" href="cart.html">View bag</a><p class="e-note">Cash on delivery available. 7-day free returns.</p>';
  }
  function bindLines(root) {
    root.addEventListener('click', function (e) {
      var q = e.target.closest('[data-e-q]'), r = e.target.closest('[data-e-rm]'), u = e.target.closest('[data-e-undo]');
      if (q) { var k = q.getAttribute('data-e-q'); var l = bag.filter(function (x) { return lineKey(x) === k; })[0]; if (l) setQ(k, l.q + (+q.getAttribute('data-d'))); }
      if (r) remove(r.getAttribute('data-e-rm'));
      if (u) undo();
    });
  }
  function paintCount() {
    var n = totals().n;
    document.querySelectorAll('[data-e-count]').forEach(function (b) { b.textContent = n; });
  }
  function bump() {
    document.querySelectorAll('.e-bagbtn').forEach(function (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  }

  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'e-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------- product cards ---------- */
  function card(p, opts) {
    opts = opts || {};
    var quick = p.sizes ? '' : '<button class="e-quick" type="button" data-e-add="' + p.id + '" aria-label="Add ' + esc(p.t) + ' to bag">Add to bag</button>';
    return '<article class="e-card-wrap" data-type="' + esc(p.type) + '"><a class="e-card" href="product.html#' + p.id + '"><div class="e-card__img"><img src="' + img(p.img[0]) + '" alt="' + esc(p.t) + '" loading="lazy">' + (p.img[1] ? '<img src="' + img(p.img[1]) + '" alt="" loading="lazy">' : '') + '</div>' +
      '<div class="e-card__meta"><span>' + esc(p.t) + '</span><span>' + rs(p.p) + '</span></div>' +
      '<div class="e-card__sub">' + esc(opts.sub === 'spec' ? p.spec : p.col) + '</div></a>' + quick + '</article>';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-e-add]');
    if (!a) return;
    e.preventDefault();
    add(a.getAttribute('data-e-add'), a.getAttribute('data-size') || '', 1);
    toast('Added ' + byId[a.getAttribute('data-e-add')].t + ' to your bag');
  });

  /* Collection grid with chips + sort. band = {after, html} */
  function grid(root, c, opts) {
    opts = opts || {};
    var items = E.products.filter(function (p) { return p.c === c; });
    var types = ['All'].concat(items.map(function (p) { return p.type; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var chipsEl = root.querySelector('[data-e-chips]'), gridEl = root.querySelector('[data-e-grid]'), sortEl = root.querySelector('[data-e-sort]'), countEl = root.querySelector('[data-e-countlabel]');
    var state = { type: 'All', sort: 'featured' };
    chipsEl.innerHTML = types.map(function (t) { return '<button class="e-chip" type="button" aria-pressed="' + (t === 'All') + '" data-t="' + esc(t) + '">' + esc(t) + '</button>'; }).join('');
    function paint() {
      var list = items.filter(function (p) { return state.type === 'All' || p.type === state.type; });
      if (state.sort === 'low') list = list.slice().sort(function (a, b) { return a.p - b.p; });
      if (state.sort === 'high') list = list.slice().sort(function (a, b) { return b.p - a.p; });
      var html = list.map(function (p) { return card(p, opts); });
      if (opts.band && state.type === 'All' && state.sort === 'featured' && html.length > opts.band.after) html.splice(opts.band.after, 0, opts.band.html);
      gridEl.innerHTML = html.join('') || '<p class="e-empty">Nothing here yet. Try another filter.</p>';
      countEl.textContent = list.length + (list.length === 1 ? ' item' : ' items');
    }
    chipsEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]'); if (!b) return;
      state.type = b.getAttribute('data-t');
      chipsEl.querySelectorAll('[data-t]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      paint();
    });
    sortEl.addEventListener('change', function () { state.sort = sortEl.value; paint(); });
    paint();
  }

  function onChange(f) { listeners.push(f); }

  window.EStore = { E: E, byId: byId, rs: rs, img: img, esc: esc, bag: function () { return bag; }, add: add, setQ: setQ, remove: remove, undo: undo, clear: clear, totals: totals, openBag: function () { openBag(); }, toast: toast, card: card, grid: grid, onChange: onChange, linesHTML: linesHTML, sumHTML: sumHTML, freeBar: freeBar, emptyHTML: emptyHTML, bindLines: bindLines, deliveryWindow: window_, getCity: getCity, setCity: setCity, load: load, save: save, lineKey: lineKey };

  function boot() { header(); buildDrawer(); paintCount(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
