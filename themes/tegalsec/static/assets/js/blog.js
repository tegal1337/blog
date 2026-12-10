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


  // ---- progress baca & tombol ke atas ----
  var bar = document.querySelector('.read-progress span');
  var top = document.querySelector('.to-top');
  var art = document.querySelector('.content');
  var onScroll = function () {
    var y = window.scrollY;
    if (top) top.classList.toggle('show', y > 700);
    if (bar && art) {
      var r = art.getBoundingClientRect(), start = r.top + y - 80, end = start + r.height - window.innerHeight * .6;
      bar.style.width = Math.max(0, Math.min(1, (y - start) / Math.max(1, end - start))) * 100 + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // ---- widget discord (data live) ----
  var nf = function (n) { return Number(n).toLocaleString('id-ID'); };
  var dc = document.getElementById('w-discord');
  if (dc) {
    var k = function (n) { return dc.querySelector('[data-k="' + n + '"]'); };
    fetch('https://discord.com/api/v10/invites/' + dc.dataset.invite + '?with_counts=true')
      .then(function (r) { return r.json(); }).then(function (d) {
        if (d.approximate_member_count) k('members').textContent = nf(d.approximate_member_count);
        if (d.approximate_presence_count) k('online').textContent = nf(d.approximate_presence_count);
        if (d.guild && d.guild.name) k('name').textContent = d.guild.name;
        if (d.guild && d.guild.icon) {
          var ic = dc.querySelector('.w-icon'), im = document.createElement('img');
          im.src = 'https://cdn.discordapp.com/icons/' + d.guild.id + '/' + d.guild.icon + '.png?size=80'; im.alt = '';
          ic.innerHTML = ''; ic.appendChild(im);
        }
      }).catch(function () {});
    fetch('https://discord.com/api/guilds/' + dc.dataset.guild + '/widget.json')
      .then(function (r) { return r.json(); }).then(function (w) {
        var box = k('avatars'); box.innerHTML = '';
        var ms = (w.members || []), max = 14;
        ms.slice(0, max).forEach(function (m) {
          var im = document.createElement('img');
          im.src = m.avatar_url; im.alt = ''; im.title = m.username; im.loading = 'lazy';
          box.appendChild(im);
        });
        if (ms.length > max) { var s = document.createElement('span'); s.className = 'more'; s.textContent = '+' + (ms.length - max); box.appendChild(s); }
        if (!ms.length) box.innerHTML = '<span class="faint">sepi... ayo ramaikan</span>';
        var ch = (w.channels || []).sort(function (a, b) { return a.position - b.position; });
        if (ch.length) {
          var out = k('channels'); out.innerHTML = '';
          ch.forEach(function (c) { var sp = document.createElement('span'); sp.textContent = c.name.replace(/^[^a-z0-9]+/i, ''); out.appendChild(sp); out.appendChild(document.createTextNode(' ')); });
        }
      }).catch(function () { var box = k('avatars'); if (box) box.innerHTML = '<span class="faint">gagal memuat</span>'; });
  }

  // ---- widget github ----
  var gh = document.getElementById('w-github');
  if (gh) {
    var org = gh.dataset.org;
    fetch('https://api.github.com/orgs/' + org).then(function (r) { return r.json(); }).then(function (o) {
      if (o.public_repos) gh.querySelector('[data-k="repos"]').textContent = o.public_repos;
    }).catch(function () {});
    fetch('https://api.github.com/orgs/' + org + '/repos?sort=pushed&per_page=10&type=sources')
      .then(function (r) { return r.json(); }).then(function (rs) {
        if (!Array.isArray(rs) || !rs.length) return;
        var ul = gh.querySelector('[data-k="list"]'); ul.innerHTML = '';
        rs.filter(function (r) { return !r.fork && !r.archived && r.name !== '.github'; }).slice(0, 4).forEach(function (r) {
          var li = document.createElement('li'), a = document.createElement('a'), st = document.createElement('span');
          a.href = r.html_url; a.textContent = r.name; a.target = '_blank'; a.rel = 'noopener';
          if (r.description) a.title = r.description;
          st.className = 'st'; st.textContent = '★ ' + r.stargazers_count;
          li.appendChild(a); li.appendChild(st); ul.appendChild(li);
        });
      }).catch(function () {});
  }

  // ---- embed instagram dimuat saat terlihat ----
  var igs = document.querySelectorAll('.ig-item iframe[data-src]');
  if (igs.length) {
    var load = function (f) { f.src = f.getAttribute('data-src'); f.removeAttribute('data-src'); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } }); }, { rootMargin: '200px' });
      igs.forEach(function (f) { io.observe(f); });
    } else igs.forEach(load);
  }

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
