// TegalSec blog — copy kode, label bahasa, pencarian
(function () {
  'use strict';

  // ---- label bahasa + tombol salin di blok kode ----
  document.querySelectorAll('.content pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    var lang = (code && code.getAttribute('data-lang')) || '';
    pre.setAttribute('data-lang', lang ? lang : 'sh');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'code-copy'; b.textContent = 'copy';
    b.addEventListener('click', function () {
      var text = (code || pre).innerText;
      var done = function () { b.textContent = 'tersalin'; setTimeout(function () { b.textContent = 'copy'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done);
    });
    pre.appendChild(b);
  });

  // ---- link eksternal di artikel buka tab baru ----
  document.querySelectorAll('.content a[href^="http"]').forEach(function (a) {
    if (a.hostname !== location.hostname) { a.target = '_blank'; a.rel = 'noopener'; }
  });

  // ---- pencarian ----
  var q = document.getElementById('q');
  var list = document.getElementById('results');
  if (!q || !list) return;
  var stat = document.getElementById('search-stat');
  var data = null;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var mark = function (s, terms) {
    var out = esc(s);
    terms.forEach(function (t) {
      if (!t) return;
      out = out.replace(new RegExp('(' + esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
    });
    return out;
  };
  var run = function () {
    var v = q.value.trim().toLowerCase();
    var url = new URL(location.href);
    if (v) url.searchParams.set('q', v); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    if (!v) { list.innerHTML = ''; stat.textContent = ''; return; }
    if (!data) { stat.textContent = 'loading...'; return; }
    var terms = v.split(/\s+/);
    var res = [];
    data.forEach(function (p) {
      var title = p.t.toLowerCase(), meta = (p.c.concat(p.g)).join(' ').toLowerCase(), body = (p.s + ' ' + p.x).toLowerCase();
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var t = terms[i], s = 0;
        if (title.indexOf(t) > -1) s += 10;
        if (meta.indexOf(t) > -1) s += 5;
        if (body.indexOf(t) > -1) s += 1;
        if (!s) return;
        score += s;
      }
      res.push([score, p]);
    });
    res.sort(function (a, b) { return b[0] - a[0] || (a[1].d < b[1].d ? 1 : -1); });
    stat.textContent = res.length + ' hasil untuk "' + v + '"';
    list.innerHTML = res.slice(0, 50).map(function (r) {
      var p = r[1];
      return '<li><time>' + esc(p.d) + '</time><div><h3><a href="' + esc(p.u) + '">' + mark(p.t, terms) + '</a></h3>' +
        '<p>' + mark(p.s.slice(0, 180), terms) + '</p><div class="meta"><span>' + esc(p.a || '') + '</span>' +
        p.c.map(function (c) { return '<span class="tag">' + esc(c.toLowerCase().replace(/\s+/g, '-')) + '</span>'; }).join('') + '</div></div></li>';
    }).join('');
  };
  fetch(list.getAttribute('data-index')).then(function (r) { return r.json(); }).then(function (d) { data = d; run(); });
  var t0;
  q.addEventListener('input', function () { clearTimeout(t0); t0 = setTimeout(run, 120); });
  var init = new URL(location.href).searchParams.get('q');
  if (init) q.value = init;
})();
