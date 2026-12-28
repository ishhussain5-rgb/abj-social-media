/* ABJ guide articles in the new design.
   Tilda renders blog posts (/abjfeeds/tpost/...) itself, outside our page blocks. This script re-renders the
   post inside the new-design header, footer and theme, using the post's own title, date, author, image and text.
   It only runs on /tpost/ pages and only when switched on:
     - for go-live: put  <script>window.ABJ_POST_SKIN=true</script>  before this script in the site head,
       or load it as post-skin.js?on (same effect, fewer bytes; Tilda's site HEAD box holds at most 65,535 bytes)
     - to preview before then: add ?preview=new to any article URL (remembered for that browser), ?preview=old to stop.
   If anything goes wrong it leaves the original Tilda page untouched. */
(function () {
  if (!/\/tpost\//.test(location.pathname) || document.getElementById('kc')) return;
  var me = document.currentScript;
  if (me && /post-skin\.js\?on\b/.test(me.src)) window.ABJ_POST_SKIN = true;
  var q = location.search, on = window.ABJ_POST_SKIN === true;
  try {
    if (/preview=new/.test(q)) localStorage.setItem('abj_post_skin', '1');
    if (/preview=old/.test(q)) localStorage.removeItem('abj_post_skin');
    if (localStorage.getItem('abj_post_skin') === '1') on = true;
  } catch (e) {}
  if (!on) return;
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/post-skin\.js.*$/, '') ||
    'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@main/web/concept/';
  var BLOG = window.ABJ_POST_SKIN === true ? '/abjfeeds' : '/abjfeeds-dev-b2f8';
  var BOOK = window.ABJ_POST_SKIN === true ? '/bookingform' : '/bookingform-dev-k9b4';
  var de = document.documentElement;
  de.classList.add('abjpost-wait');
  var st = document.createElement('style');
  st.textContent = 'html.abjpost-wait #allrecords{opacity:0}';
  document.head.appendChild(st);
  var give = setTimeout(function () { de.classList.remove('abjpost-wait'); }, 9000);
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var tries = 0;
  (function wait() {
    var art = document.querySelector('.t-cms__page'), body = art && art.querySelector('.t-redactor__tte-view'), h1 = art && art.querySelector('h1');
    if (!art || !body || !h1) { if (++tries < 80) return setTimeout(wait, 100); de.classList.remove('abjpost-wait'); return; }
    fetch(BASE + (window.ABJ_POST_SKIN === true ? 'out-live/' : 'out/') + 'post-chrome.html').then(function (r) { return r.text(); }).then(function (html) {
      var title = h1.textContent.trim();
      var time = art.querySelector('time'), up = art.querySelector('.t-uptitle');
      var date = (time && time.textContent.trim()) || (up && up.textContent.trim()) || '';
      var au = art.querySelector('.k-lead a, a[rel=author]');
      var author = au ? '<a href="' + esc(au.getAttribute('href') || '#') + '">' + esc(au.textContent.trim()) + '</a>' : 'ABJ Kitchens &amp; Bedrooms';
      var md = document.querySelector('meta[name=description]');
      var lead = md ? md.getAttribute('content') : '';
      var imgEl = art.querySelector('.t-cms__page__image'), hero = '';
      if (imgEl) hero = imgEl.getAttribute('data-original') || ((getComputedStyle(imgEl).backgroundImage || '').match(/url\("?([^")]+)"?\)/) || [])[1] || '';
      if (!hero) { var k = document.querySelector('.k-hv img'); if (k) hero = k.getAttribute('src').replace('thb.tildacdn.com', 'static.tildacdn.com').replace(/\/-\/resize\/[^/]+\//, '/'); }
      var heroAlt = (document.querySelector('.k-hv img') || {}).alt || title;
      var b = body.cloneNode(true);
      b.querySelectorAll('[data-original]').forEach(function (i) { if (i.tagName === 'IMG') { i.src = i.getAttribute('data-original'); i.removeAttribute('data-original'); } });
      b.querySelectorAll('img').forEach(function (i) { i.loading = 'lazy'; i.removeAttribute('style'); i.classList.remove('t-img'); });
      b.querySelectorAll('script,style').forEach(function (s) { s.remove(); });
      /* 28 Dec 2026: a guide can carry its own booking band with the short form. The post body holds one hidden
         <div class="abj-book" data-k (form key) data-room data-h data-p data-img data-alt data-wa data-full>. */
      var bk = b.querySelector('.abj-book'), BD = bk ? bk.dataset : null;
      if (bk) bk.remove();
      var d = new DOMParser().parseFromString(html, 'text/html');
      var css = d.querySelector('style'), kc = d.getElementById('kc'), js = [].slice.call(d.querySelectorAll('script')).pop();
      if (!css || !kc || !js) throw new Error('chrome incomplete');
      d.querySelectorAll('link[rel=stylesheet],link[rel=preconnect]').forEach(function (l) { document.head.appendChild(l.cloneNode(true)); });
      var s2 = document.createElement('style'); s2.textContent = css.textContent +
        'html.abjnew #abjb-hd,html.abjnew #abjb-ft,html.abjnew #allrecords{display:none!important}'; document.head.appendChild(s2);
      kc.querySelectorAll('a[href="/abjfeeds-dev-b2f8"]').forEach(function (a) { a.setAttribute('href', BLOG); });
      kc.querySelectorAll('a[href="/bookingform-dev-k9b4"]').forEach(function (a) { a.setAttribute('href', BOOK); });
      /* related service pages for each guide (19 Nov 2026) - helps visitors and tells Google which page answers which search */
      var REL = {
        'how-to-choose-a-kitchen-fitter-peterborough': [['/kitchen-fitters-peterborough', 'Kitchen fitters in Peterborough'], ['/kitchen-design-peterborough', 'Kitchen design service']],
        'free-kitchen-design-survey': [['/kitchen-design-peterborough', 'Kitchen design in Peterborough'], ['/kitchen-showroom-peterborough', 'Visit our showroom']],
        'kitchen-renovation-timeline-peterborough': [['/kitchen-fitters-peterborough', 'Kitchen fitters in Peterborough'], ['/kitchen-cost-peterborough', 'Kitchen cost guide']],
        'quartz-vs-granite-worktops': [['/luxury-worktops-abj', 'Kitchen worktops'], ['/bespoke-kitchens', 'Bespoke kitchens in Peterborough']],
        'sliding-vs-hinged-wardrobes': [['/sliding-wardrobes', 'Sliding wardrobes'], ['/bespoke-wardrobes', 'Fitted wardrobes in Peterborough']],
        'fitted-wardrobes-sloping-ceilings': [['/fitted-wardrobes-sloping-ceilings', 'Fitted wardrobes for sloping ceilings'], ['/bespoke-wardrobes', 'Fitted wardrobes in Peterborough']],
        'under-stairs-storage-ideas': [['/under-stairs-storage', 'Under-stairs storage'], ['/bespoke-storage-solutions', 'Bespoke storage']],
        'media-wall-ideas-living-rooms': [['/media-walls', 'Media walls in Peterborough'], ['/media-wall-cost-peterborough', 'Media wall cost guide']]
      };
      var rel = REL[(location.pathname.split('/').pop() || '').toLowerCase()];
      var relHtml = (rel && window.ABJ_POST_SKIN === true) ? '<p class="prel" style="margin:28px 0 0;font-size:15px;line-height:1.7">Related: ' +
        rel.map(function (r) { return '<a href="' + r[0] + '" style="border-bottom:1px solid currentColor">' + esc(r[1]) + '</a>'; }).join(' &middot; ') + '</p>' : '';
      if (BD && BD.k) {
        var old = kc.querySelector('#kc-book');
        if (old) old.innerHTML = '<figure><img loading="lazy" src="' + esc(BD.img) + '" alt="' + esc(BD.alt) + '" style="object-position:50% 60%"></figure><div class="t rv"><span class="kick">Free design visit</span><h2>' + esc(BD.h) + '</h2><p>' + esc(BD.p) + '</p>' +
          '<form class="qb" novalidate data-room="' + esc(BD.room) + '" aria-label="Request a free design visit"><div class="qb-g"><label class="qb-f" for="qb-n"><span>Your name</span><input id="qb-n" name="name" type="text" autocomplete="name" placeholder="e.g. Sarah Johnson" required></label><label class="qb-f" for="qb-p"><span>Phone</span><input id="qb-p" name="phone" type="tel" autocomplete="tel" placeholder="07700 900123" inputmode="tel" required></label><label class="qb-f" for="qb-c"><span>Postcode</span><input id="qb-c" name="postcode" type="text" autocomplete="postal-code" placeholder="Optional" autocapitalize="characters"></label></div><p class="qb-pc" aria-live="polite"></p><input class="qb-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="acts"><button class="bt" type="submit">Request my free visit</button><a class="bt o" href="tel:+441733686767">Call 01733 686767</a><a class="bt o" href="' + esc(BD.wa) + '">WhatsApp photos</a></div><p class="qb-msg" role="alert" hidden></p><p class="qb-more">Prefer to tell us more? <a href="' + esc(BD.full) + '">Use the full booking form</a></p></form></div>';
        var mb = kc.querySelector('.mbar a[href="' + BOOK + '"]'); if (mb) { mb.setAttribute('href', '#kc-book'); mb.setAttribute('data-qs', 'phone bar'); }
      }
      var slot = kc.querySelector('#kc-post');
      slot.outerHTML = '<section class="cs pg" aria-label="' + esc(title) + '"><div class="t"><span class="kick">Guide' + (date ? ' &middot; ' + esc(date) : '') + '</span><h1>' + esc(title) + '</h1>' +
        (lead ? '<p>' + esc(lead) + '</p>' : '') + '<div class="pmeta">By ' + author + '</div></div>' +
        (hero ? '<figure><img src="' + esc(hero) + '" alt="' + esc(heroAlt) + '" fetchpriority="high"></figure>' : '') + '</section>' +
        '<section class="pbw"><div class="w"><article class="pbody" id="kc-pbody"></article><div class="pnav"><a class="lnk" href="' + BLOG + '">All guides</a><a class="bt d" href="' + (BD && BD.k ? '#kc-book' : BOOK) + '">Book a free design visit</a></div></div></section>';
      kc.querySelector('#kc-pbody').appendChild(document.importNode(b, true));
      if (relHtml) kc.querySelector('#kc-pbody').insertAdjacentHTML('beforeend', relHtml);
      de.classList.add('abjnew'); de.setAttribute('data-abjm-native', 'abjnew');
      document.body.insertBefore(document.importNode(kc, true), document.body.firstChild);
      (new Function(js.textContent.replace(/^\s*<script>|<\/script>\s*$/g, '')))();
      [].forEach.call(document.getElementById('kc').querySelectorAll('script'), function (x) { try { (new Function(x.textContent))(); } catch (e) {} });
      if (BD && BD.k) { window.ABJ_QB = { k: BD.k }; var qs = document.createElement('script'); qs.src = 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@427a782260bc5e091a0d2bd7444e483814d4b1bc/js/abj-qb.min.js'; document.body.appendChild(qs); }
      if (location.hash === '#kc-book') { var hb = document.getElementById('kc-book'); if (hb) hb.scrollIntoView(); }
      clearTimeout(give); de.classList.remove('abjpost-wait');
    }).catch(function (e) { clearTimeout(give); de.classList.remove('abjpost-wait'); if (window.console) console.warn('ABJ post skin', e); });
  })();
})();
