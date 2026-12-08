/* ---- premium.js ---- */
/* ABJ PREMIUM layer (7 Dec 2026, DEV preview). One deferred script, no content changes, SEO-neutral.
   1 grade: photos are swapped for graded files in the page code itself (media/premium), not here.
   2 calm: one notice at a time; January strip becomes a small corner card on desktop; quieter snow button.
   3 motion: smooth page-to-page cross-fade (View Transitions, header stays put), gentle reveal + slow settle of photos
     as they scroll into view, smooth anchor scrolling, next page fetched on hover (prefetch only, no prerender).
   4 type: balanced headings, no lone last words, kerning + smoothing on (lining figures kept: Cormorant old-style 1/0 read as i/o).
   Everything is off for prefers-reduced-motion except the typography. Undo: remove the script tag. */
(function () {
  if (window.__abjPremium) return; window.__abjPremium = 1;
  var de = document.documentElement, calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  de.classList.add('pr'); if (!calm) de.classList.add('pr-m');

  var css = ''
  /* 4 typography */
  + '#kc h1,#kc h2,#kc h3,#kc h4{text-wrap:balance;font-kerning:normal;text-rendering:optimizeLegibility}'
  + '#kc p,#kc li,#kc figcaption{text-wrap:pretty}'
  + '#kc .ws strong,#kc [class*="stat"]{font-variant-numeric:lining-nums proportional-nums}'
  + '#kc{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}'
  /* 5 craft: real 3D design visual under step 02 */
  + '#kc .pr-3d{display:inline-flex;align-items:center;gap:12px;margin-top:14px;color:#F3EEE6;text-decoration:none;font-size:11px;letter-spacing:.16em;text-transform:uppercase}'
  + '#kc .pr-3d img{width:84px;height:52px;object-fit:cover;border:1px solid rgba(201,169,110,.45);border-radius:2px;transition:transform .5s cubic-bezier(.2,.7,.2,1)}'
  + '#kc .pr-3d span{border-bottom:1px solid #C9A96E;padding-bottom:3px}'
  + '#kc .pr-3d:hover img{transform:scale(1.06)}#kc .pr-3d:hover span{color:#C9A96E}'
  /* 3 motion */
  + '@media (prefers-reduced-motion:no-preference){'
  +   '@view-transition{navigation:auto}'
  +   '::view-transition-old(root){animation:prOut .28s cubic-bezier(.4,0,1,1) both}'
  +   '::view-transition-new(root){animation:prIn .42s cubic-bezier(0,0,.2,1) .06s both}'
  +   '#kc-hd{view-transition-name:abj-hd}'
  +   '::view-transition-group(abj-hd){animation-duration:0s}'
  +   'html.pr-m{scroll-behavior:smooth}'
  + '}'
  + '@keyframes prOut{to{opacity:0}}@keyframes prIn{from{opacity:0;transform:translateY(8px)}}'
  + 'html.pr-m .pr-r{opacity:0;transform:translateY(18px);transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--pr-d,0s),transform 1.1s cubic-bezier(.2,.7,.2,1) var(--pr-d,0s)}'
  + 'html.pr-m .pr-r.pr-in{opacity:1;transform:none}'
  + 'html.pr-m .pr-z{overflow:hidden}'
  + 'html.pr-m .pr-z img{transform:scale(1.06);transition:transform 2.4s cubic-bezier(.2,.7,.2,1)}'
  + 'html.pr-m .pr-z.pr-in img{transform:scale(1)}'
  /* 2 calm */
  + 'button[aria-label$="snow off"],button[aria-label$="snow on"]{width:30px!important;height:30px!important;font-size:14px!important;opacity:.5!important;box-shadow:none!important;border-color:rgba(201,169,110,.35)!important}'
  + 'button[aria-label$="snow off"]:hover,button[aria-label$="snow on"]:hover{opacity:1!important}'
  + 'html.pr-ck button[aria-label$="snow off"],html.pr-ck button[aria-label$="snow on"]{opacity:0!important;pointer-events:none}'
  + '@media (min-width:1025px){'
  +   'html.pr #abj-dl{left:auto;right:28px;bottom:28px;width:300px;max-width:300px;flex-wrap:wrap;align-items:flex-start;gap:12px 10px;padding:18px 18px 16px 20px;border-radius:3px;background:rgba(14,27,26,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-color:rgba(201,169,110,.3);box-shadow:0 18px 50px rgba(0,0,0,.35);transform:translateY(14px)}'
  +   'html.pr #abj-dl.on{transform:none}'
  +   'html.pr #abj-dl .t{white-space:normal;flex:1 1 100%;padding-right:22px;font-size:13.5px;line-height:1.55;color:rgba(243,238,230,.86)}'
  +   'html.pr #abj-dl .t b{display:block;font:italic 400 20px/1.2 "Cormorant Garamond",Georgia,serif;color:#F3EEE6;margin-bottom:4px}'
  +   'html.pr #abj-dl a.c{background:transparent;color:#F3EEE6;border:0;border-bottom:1px solid #C9A96E;border-radius:0;padding:3px 0;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase}'
  +   'html.pr #abj-dl a.c:hover{background:transparent;color:#C9A96E}'
  +   'html.pr #abj-dl button{position:absolute;top:8px;right:8px;width:26px;height:26px;font-size:16px}'
  + '}';
  var st = document.createElement('style'); st.id = 'abj-premium-css'; st.textContent = css; if (!document.getElementById('abj-premium-inline')) document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    var kc = document.getElementById('kc'); if (!kc) return;

    /* 2 one notice at a time: cookie notice showing -> hide the snow button (the strip already hides itself) */
    function ck() { var c = document.getElementById('abj-ck'); de.classList.toggle('pr-ck', !!(c && c.offsetParent)); }
    ck(); setInterval(ck, 1500);

    /* 3 prefetch the next page on hover (HTML only, nothing runs; Chrome/Edge) */
    try {
      if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
        var sr = document.createElement('script'); sr.type = 'speculationrules';
        sr.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*\\?*' } }, { not: { href_matches: '/bookingform*' } }] }, eagerness: 'moderate' }] });
        document.head.appendChild(sr);
      }
    } catch (e) {}

    if (calm || !('IntersectionObserver' in window)) return;
    /* 3 reveal: headings, kickers, text blocks, cards and photos below the first screen */
    var vh = innerHeight, sel = 'h2,h3,.kick,p,figure,.card,li,img', seen = new Set(), items = [];
    [].forEach.call(kc.querySelectorAll(sel), function (el) {
      if (el.closest('.hero,#kc-hd,#kc-mm,header,nav,form,.abj-ch,[class*="marquee"]')) return;
      var host = el.tagName === 'IMG' ? (el.closest('figure,a,.card') || el.parentElement) : el;
      if (!host || seen.has(host)) return;
      for (var p = host.parentElement; p && p !== kc; p = p.parentElement) if (seen.has(p)) return;
      var r = host.getBoundingClientRect(); if (r.top < vh * 0.92 || r.height < 8) return;
      seen.add(host); items.push(host);
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add('pr-in'); io.unobserve(e.target); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) {
      var sib = el.parentElement ? [].indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--pr-d', (Math.min(sib, 5) * 0.07) + 's');
      el.classList.add('pr-r'); if (el.querySelector('img') && el.tagName !== 'P') el.classList.add('pr-z');
      io.observe(el);
    });
    /* safety: never leave anything hidden (print, odd browsers, very long pages) */
    addEventListener('beforeprint', function () { items.forEach(function (el) { el.classList.add('pr-in'); }); });
  });
})();

/* ---- premium2.js ---- */
/* ABJ PREMIUM round 2 (7 Dec 2026, DEV preview). Loaded after premium.js. SEO-neutral: no text is removed or hidden
   from the page code; the new finishes strip and thank-you steps are additions.
   2 reviews one at a time (homepage .rvw)      3 blur-up placeholders for graded photos (all pages)
   4 link/button details + gold keyboard focus  6 thank-you: what to have ready + showroom invite (booking page; preview with ?thanks=1; next steps already in its left panel)
   7 finishes strip after "Everywhere else in your home" (homepage)
   Off/instant for prefers-reduced-motion. Undo: remove the script tag. */
(function () {
  if (window.__abjPremium2) return; window.__abjPremium2 = 1;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CDN = 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@7a9ec67/';
  var LQ = null;

  var css = ''
  /* 4 details */
  + '#kc a.lnk{border-bottom-color:transparent!important;background-image:linear-gradient(currentColor,currentColor),linear-gradient(#C9A96E,#C9A96E);background-repeat:no-repeat;background-position:0 100%,0 100%;background-size:100% 1px,0 1px;transition:background-size .55s cubic-bezier(.2,.7,.2,1),color .3s;position:relative;padding-bottom:4px}'
  + '#kc a.lnk:hover,#kc a.lnk:focus-visible{background-size:100% 1px,100% 1px}'
  + '#kc a.lnk::after{content:"\\2192";position:absolute;right:-20px;top:50%;transform:translate(-6px,-55%);opacity:0;transition:opacity .35s,transform .45s cubic-bezier(.2,.7,.2,1);font-family:"DM Sans",system-ui,sans-serif;letter-spacing:0}'
  + '#kc a.lnk:hover::after,#kc a.lnk:focus-visible::after{opacity:1;transform:translate(0,-55%)}'
  + '#kc .bt{transition:background-color .35s,color .35s,box-shadow .45s cubic-bezier(.2,.7,.2,1)}'
  + '#kc .bt:hover{box-shadow:inset 0 0 0 1px #C9A96E,0 10px 30px rgba(14,27,26,.18)}'
  + '#kc a:focus-visible,#kc button:focus-visible,#kc summary:focus-visible,#kc input:focus-visible,#kc select:focus-visible,#kc textarea:focus-visible{outline:1px solid #C9A96E!important;outline-offset:4px!important;box-shadow:none}'
  + '#kc h1,#kc h2,#kc h3,#kc .ws strong{font-variant-numeric:lining-nums proportional-nums}'
  /* 3 blur-up */
  + 'img.pr-lq{background-size:cover;background-position:center;background-repeat:no-repeat;background-color:#16302C}'
  + 'html.pr-m img.pr-fade{opacity:0;transition:opacity .9s ease}html.pr-m img.pr-fade.pr-ld{opacity:1}'
  /* 2 reviews */
  /* layout set from the first paint (no shift when the script starts): one quote cell + a reserved row for the lines */
  + '#kc .rvw .rvg{display:grid!important;grid-template-columns:1fr!important;grid-template-rows:auto 48px;overflow:visible!important;gap:0!important;max-width:980px}'
  + '#kc .rvw .rvg>figure{grid-area:1/1;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility 0s linear .9s;border:0!important;padding:0!important;margin:0!important;width:auto!important;max-width:none!important;display:block!important;min-height:0!important;height:auto!important;transform:none!important}'
  + '#kc .rvw .rvg>figure>div{min-height:0!important}'
  + '#kc .rvw .rvg:not(.pr-on)>figure:first-of-type,#kc .rvw .rvg>figure.cur{opacity:1;visibility:visible;transition:opacity .9s ease .25s,visibility 0s}'
  + '#kc .rvw blockquote{font:italic 400 clamp(22px,2.6vw,34px)/1.35 "Cormorant Garamond",Georgia,serif!important;letter-spacing:-.005em;margin:14px 0 22px!important}'
  + '#kc .rvw figcaption{font-size:11px;letter-spacing:.18em;text-transform:uppercase}'
  + '#kc .pr-dots{grid-area:2/1;align-self:end;display:flex;gap:10px}'
  + '#kc .pr-dots button{width:34px;height:20px;padding:0;border:0;background:none;cursor:pointer;position:relative}'
  + '#kc .pr-dots button::before{content:"";position:absolute;left:0;right:0;top:9px;height:1px;background:rgba(27,35,33,.25)}'
  + '#kc .pr-dots button::after{content:"";position:absolute;left:0;top:9px;height:1px;width:0;background:#C9A96E}'
  + '#kc .pr-dots button.cur::after{width:100%;transition:width 7s linear}'
  + '#kc .rvw.pr-hold .pr-dots button.cur::after{width:100%;transition:none}'
  /* 7 finishes */
  + '#kc .pr-fin{padding:clamp(56px,7vw,96px) 0;background:#F3EEE6}'
  + '#kc .pr-fin .pr-fhd{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:clamp(22px,3vw,36px)}'
  + '#kc .pr-fin h2{margin:16px 0 0}'
  + '#kc .pr-fin .sub{max-width:360px;margin:0;color:#5a615f;font-size:15px;line-height:1.6}'
  + '#kc .pr-fin ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(10px,1.2vw,18px)}'
  + '#kc .pr-fin li{margin:0}'
  + '#kc .pr-fin figure{margin:0}'
  + '#kc .pr-fin .ph{overflow:hidden;aspect-ratio:4/5;background:#16302C}'
  + '#kc .pr-fin img{display:block;width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}'
  + '#kc .pr-fin li:hover img{transform:scale(1.07)}'
  + '#kc .pr-fin figcaption{margin-top:12px;font:italic 400 18px/1.25 "Cormorant Garamond",Georgia,serif;color:#1B2321}'
  + '#kc .pr-fin figcaption small{display:block;margin-top:4px;font:500 10.5px/1.4 "DM Sans",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8a8f8d}'
  + '@media (max-width:900px){#kc .pr-fin .pr-fhd{display:block}#kc .pr-fin .sub{margin-top:12px}'
  +   '#kc .pr-fin ul{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:20px;-webkit-overflow-scrolling:touch;margin:0 -20px;padding:0 20px 6px;scrollbar-width:none}#kc .pr-fin li:last-child{margin-right:20px}'
  +   '#kc .pr-fin ul::-webkit-scrollbar{display:none}#kc .pr-fin li{flex:0 0 42%;scroll-snap-align:start}}'
  /* 6 thank-you */
  + '#abj-ok .pr-next{margin:28px 0 6px;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;counter-reset:n;text-align:left}'
  + '#abj-ok .pr-next li{border-top:1px solid rgba(201,169,110,.55);padding-top:14px;counter-increment:n}'
  + '#abj-ok .pr-next li::before{content:"0" counter(n);display:block;font:italic 400 15px/1 "Cormorant Garamond",Georgia,serif;color:#C9A96E;margin-bottom:8px}'
  + '#abj-ok .pr-next b{display:block;font:400 21px/1.2 "Cormorant Garamond",Georgia,serif;margin-bottom:6px}'
  + '#abj-ok .pr-next span{display:block;font-size:13.5px;line-height:1.55;opacity:.85}'
  + '#abj-ok .pr-ready{margin:22px 0 0;padding:16px 18px;border:1px solid rgba(201,169,110,.35);font-size:13.5px;line-height:1.6;text-align:left}'
  + '#abj-ok .pr-ready b{font-weight:600}'
  + '#abj-ok .pr-show{margin:14px 0 22px;font-size:13px;opacity:.85;text-align:left}#abj-ok .pr-show a{color:inherit;border-bottom:1px solid #C9A96E;text-decoration:none;white-space:nowrap}'
  + '@media (max-width:760px){#abj-ok .pr-next{grid-template-columns:1fr;gap:14px}}';
  var st = document.createElement('style'); st.id = 'abj-premium2-css'; st.textContent = css; if (!document.getElementById('abj-premium-inline')) document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* 3 blur-up: placeholder behind graded photos that have not loaded yet, then a soft fade in */
  function blur(root) {
    if (!LQ) return;
    [].forEach.call((root || document).querySelectorAll('img'), function (img) {
      if (img.__prlq) return; img.__prlq = 1;
      var s = img.getAttribute('src') || img.getAttribute('data-src') || '', m = s.match(/media\/premium\/(.+\.webp)$/) || s.match(/hero\/premium\/(.+\.webp)$/);
      if (!m) return; var key = /hero\/premium/.test(s) ? 'hero/' + m[1] : m[1], d = LQ[key]; if (!d) return;
      if (img.complete && img.naturalWidth) return;          /* already on screen: nothing to do */
      img.classList.add('pr-lq'); img.style.backgroundImage = 'url(' + d + ')';
      img.classList.add('pr-fade');
      img.addEventListener('load', function () { img.classList.add('pr-ld'); setTimeout(function () { img.style.backgroundImage = ''; img.classList.remove('pr-lq'); }, 1000); }, { once: true });
    });
    var v = document.querySelector('.hero video'); if (v && !v.__prlq) { v.__prlq = 1;
      var k = innerWidth <= 760 ? 'hero/abj-home-sage-phone-poster.webp' : 'hero/abj-home-sage-wide-poster.webp';
      if (LQ[k] && /sage/.test(v.getAttribute('poster') || '')) { v.style.background = '#16302C url(' + LQ[k] + ') center/cover no-repeat'; } }
  }

  /* 2 reviews: one large quote at a time, slow cross-fade, lines to switch; pauses on hover/focus; no auto-advance for reduced motion */
  function reviews() {
    var sec = document.querySelector('#kc .rvw'), g = sec && sec.querySelector('.rvg'); if (!g) return;
    var figs = [].filter.call(g.children, function (c) { return c.tagName === 'FIGURE'; }); if (figs.length < 2) return;
    sec.classList.add('pr-one'); g.classList.add('pr-on'); g.removeAttribute('tabindex'); g.setAttribute('aria-label', 'Customer reviews'); g.setAttribute('aria-live', 'polite');
    figs.forEach(function (f) { f.classList.remove('pr-r'); f.classList.add('pr-in'); });
    var dots = el('div', 'pr-dots'), i = 0, t = 0;
    figs.forEach(function (f, n) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show review ' + (n + 1) + ' of ' + figs.length); b.onclick = function () { go(n, true); }; dots.appendChild(b); });
    g.appendChild(dots);
    function go(n, user) {
      i = (n + figs.length) % figs.length;
      figs.forEach(function (f, k) { f.classList.toggle('cur', k === i); f.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      [].forEach.call(dots.children, function (b, k) { b.classList.remove('cur'); void b.offsetWidth; b.classList.toggle('cur', k === i); });
      clearTimeout(t); if (!calm) t = setTimeout(function () { if (!sec.classList.contains('pr-hold')) go(i + 1); else go(i); }, 7000);
    }
    sec.addEventListener('mouseenter', function () { sec.classList.add('pr-hold'); });
    sec.addEventListener('mouseleave', function () { sec.classList.remove('pr-hold'); go(i); });
    sec.addEventListener('focusin', function () { sec.classList.add('pr-hold'); });
    sec.addEventListener('focusout', function () { sec.classList.remove('pr-hold'); });
    go(0);
  }

  /* 7 finishes strip: close-ups cropped from ABJ job photos not otherwise used on the homepage */
  function finishes() {
    var after = document.querySelector('#kc .rooms-more'); if (!after || document.querySelector('#kc .pr-fin')) return;
    var items = [
      ['finish-slats.webp', 'Timber slats', 'Lit from behind', 'Close-up of timber slat panelling with hidden LED lighting'],
      ['finish-shaker.webp', 'Painted Shaker', 'Kitchen doors', 'Close-up of navy painted Shaker kitchen doors with brass handles'],
      ['finish-glazed.webp', 'Glazed doors', 'Kitchen wall units', 'Close-up of glazed kitchen wall unit doors'],
      ['finish-sliding.webp', 'Wood-grain sliding', 'Wardrobe doors', 'Close-up of wood-grain sliding wardrobe doors with black frames'],
      ['finish-display.webp', 'Lit display', 'Glass-fronted shelving', 'Close-up of lit glass-fronted display shelving'],
      ['finish-mediaunit.webp', 'Handleless units', 'Media wall base', 'Close-up of a handleless media wall base unit with stone-effect top']
    ];
    var li = items.map(function (x) {
      return '<li><figure><div class="ph"><img src="' + CDN + 'media/premium/finish/' + x[0] + '" alt="' + x[3] + '" width="400" height="500" loading="lazy" decoding="async"></div>' +
        '<figcaption>' + x[1] + '<small>' + x[2] + '</small></figcaption></figure></li>';
    }).join('');
    var s = el('section', 'pr-fin', '<div class="w pr-fhd"><div><span class="kick">Finishes up close</span><h2>The details you’ll touch every day</h2></div>' +
      '<p class="sub">Doors, panels and lighting from rooms we have made and fitted. See and feel them in our showroom at Brassey Close.</p></div><div class="w"><ul>' + li + '</ul></div>');
    s.setAttribute('aria-label', 'Finishes up close');
    after.parentNode.insertBefore(s, after.nextSibling);
    blur(s);
    /* match the site's kicker and heading styles */
    var k0 = document.querySelector('#kc .rooms-more .kick'), h0 = document.querySelector('#kc .rooms-more h2');
    if (h0) { var hs = getComputedStyle(h0), h = s.querySelector('h2'); ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'color'].forEach(function (p) { h.style[p] = hs[p]; }); }
    if (k0) { var ks = getComputedStyle(k0), k = s.querySelector('.kick'); k.className = k0.className.replace(/\bpr-\S+/g, '').trim(); }
    if ('IntersectionObserver' in window && !calm) {
      [].forEach.call(s.querySelectorAll('li'), function (l, n) { l.classList.add('pr-r', 'pr-z'); l.style.setProperty('--pr-d', (n * 0.08) + 's'); });
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('pr-in'); io.unobserve(e.target); } }); }, { threshold: 0.1 });
      [].forEach.call(s.querySelectorAll('li'), function (l) { io.observe(l); });
    }
  }

  /* 6 thank-you: what happens next, what to have ready, showroom. ?thanks=1 shows a preview without sending anything */
  function thanks() {
    var ok = document.getElementById('abj-ok'); if (!ok || ok.querySelector('.pr-ready')) return;
    var p = ok.querySelector('p');
    var ready = el('p', 'pr-ready', '<b>Helpful to have ready:</b> a few photos of the room, rough measurements if you have them, and any pictures of styles you like.');
    var show = el('p', 'pr-show', 'Prefer to see finishes first? Our showroom at 3 Brassey Close, Peterborough is open Monday to Friday 8am–6pm and Saturday 10am–2pm. ' +
      '<a href="https://maps.google.com/?q=ABJ+Kitchens+%26+Bedrooms,+3+Brassey+Close,+Peterborough+PE1+2AZ" target="_blank" rel="noopener">Get directions</a>');
    if (p) { p.parentNode.insertBefore(ready, p.nextSibling); ready.parentNode.insertBefore(show, ready.nextSibling); }
    if (/[?&]thanks=1/.test(location.search)) {
      var bf = document.getElementById('kc-bf'), nm = document.getElementById('abj-okname'), ph = document.getElementById('abj-okphone');
      if (nm) nm.textContent = 'Ish'; if (ph) ph.textContent = '07700 900123';
      if (bf) { bf.classList.add('done'); setTimeout(function () { ok.scrollIntoView({ block: 'center' }); }, 400); }
    }
  }

  ready(function () {
    thanks(); reviews(); finishes();
    fetch(CDN + 'web/concept/premium/lqip.json').then(function (r) { return r.json(); }).then(function (j) { LQ = j; blur(); }).catch(function () {});
  });
})();

/* ---- premium3.js ---- */
/* ABJ PREMIUM round 3 (7 Dec 2026, DEV preview; Ish feedback on round 2).
   a header readable over the hero film (soft top shade, larger nav text, scales on wide screens)
   b service chooser: the 10 buttons become an even grid with small line icons
   c carousels loop: "next" on the last card goes back to the first, "previous" on the first goes to the end
   d workshop section: Cut/Edge/Make/Fit text list folded into the film's chapter bar (icons), process steps get icons
     and one short line each
   e less scrolling on desktop: tighter section spacing, media capped to the screen height, duplicate brochure band
     hidden (the brochure link stays in the intro), finishes strip shorter.
   Homepage-only rules are scoped to html.pr-home. No headings or links are removed from the page code. */
(function () {
  if (window.__abjPremium3) return; window.__abjPremium3 = 1;
  var de = document.documentElement;
  var home = /^\/(home-dev-r7m3k)?\/?$/.test(location.pathname);
  if (home) de.classList.add('pr-home');

  var I = function (p) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var ICONS = {
    'kitchen': I('<rect x="3" y="9" width="18" height="11" rx="1"/><path d="M3 13h18M8 9V6.5a1.5 1.5 0 0 1 3 0V9M14 9V6.5a1.5 1.5 0 0 1 3 0V9M8.5 16.5h2M13.5 16.5h2"/>'),
    'bedroom': I('<path d="M3 18V8M21 18v-5a3 3 0 0 0-3-3H10v5M3 15h18M3 13.5h7"/><circle cx="6.5" cy="11.5" r="1.5"/>'),
    'wardrobes': I('<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M12 3v18M10 11v2M14 11v2M6 21v1M18 21v1"/>'),
    'living room': I('<path d="M4 11V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><path d="M3 12a1.5 1.5 0 0 1 3 0v2h12v-2a1.5 1.5 0 0 1 3 0v5H3z"/><path d="M5 17v2M19 17v2"/>'),
    'hallway or stairs': I('<path d="M3 20h4v-4h4v-4h4V8h4V4h2"/><path d="M3 20h18"/>'),
    'home office': I('<rect x="7" y="4" width="11" height="7" rx="1"/><path d="M12.5 11v2M10 13h5M3 15h18M5 15v5M19 15v5"/>'),
    'utility or boot room': I('<rect x="5" y="3" width="14" height="18" rx="1.5"/><circle cx="12" cy="13" r="4"/><path d="M8 6h3M15.5 6h.5"/>'),
    'bathroom': I('<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>'),
    'rental or hmo': I('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14" r="1.6"/><path d="M12 15.6V18"/>'),
    'office or business': I('<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h6v12H14M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1M9 21v-3"/>'),
    'cut': I('<circle cx="12" cy="12" r="8"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3M9 9l6 6M15 9l-6 6"/>'),
    'edge': I('<rect x="3" y="8" width="18" height="8" rx="1"/><path d="M3 8l2-3h16l-2 3M21 8v8"/>'),
    'make': I('<path d="M4 20l7-7M14 4l6 6-3 3-6-6z"/><path d="M11 7l-2 2"/>'),
    'fit': I('<path d="M4 20V9l8-5 8 5v11z"/><path d="M9 20v-6h6v6"/>'),
    'visit': I('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    '3d': I('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'),
    'measure': I('<rect x="2.5" y="8" width="19" height="8" rx="1"/><path d="M6 8v3M9.5 8v4M13 8v3M16.5 8v4M20 8v3"/>'),
    'team': I('<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.5A4.5 4.5 0 0 1 21 19"/>')
  };

  window.abjIcons = ICONS;

  var css = ''
  /* a header over the hero film */
  + '.pr-scrim{position:absolute;left:0;right:0;top:0;height:clamp(160px,22vh,260px);background:linear-gradient(180deg,rgba(9,16,15,.62) 0%,rgba(9,16,15,.32) 45%,rgba(9,16,15,0) 100%);z-index:1;pointer-events:none}'
  + '#kc .hero>.w{position:relative;z-index:2}'
  + '@media (min-width:1025px){'
  +   '#kc-hd a,#kc-hd button{font-size:clamp(12.5px,.74vw,15px)!important;letter-spacing:.16em;text-shadow:0 1px 14px rgba(0,0,0,.35)}'
  +   '#kc-hd a.lg{font-size:clamp(16px,.95vw,19px)!important;letter-spacing:0;text-shadow:none}'
  + '}'
  /* b chooser grid */
  + '#kc .ch-c{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px!important}'
  + '#kc .ch-c>button{display:flex!important;align-items:center;gap:10px;min-height:64px;padding:10px 14px!important;border-radius:4px!important;text-align:left;line-height:1.25!important;justify-content:flex-start;transition:border-color .3s,background-color .3s,color .3s,transform .35s cubic-bezier(.2,.7,.2,1)}'
  + '#kc .ch-c>button svg{flex:0 0 auto;color:#C9A96E}'
  + '#kc .ch-c>button:hover{border-color:#C9A96E!important;background:rgba(201,169,110,.08)!important;transform:translateY(-2px)}'
  + '@media (max-width:1180px){#kc .ch-c{grid-template-columns:repeat(3,minmax(0,1fr))}}'
  + '@media (max-width:640px){#kc .ch-c{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px!important}#kc .ch-c>button{min-height:54px;font-size:14px!important;padding:8px 12px!important}}'
  /* d workshop */
  + 'html.pr-home #kc .ws .b2s{display:none!important}'
  + '#kc .ws .b2c .pr-ci{display:inline-flex;vertical-align:-6px;margin-right:8px;color:#C9A96E}'
  + '#kc .ws>.w>.rv>i.pr-ii{display:flex!important;align-items:center;justify-content:center;font-size:0!important}'
  + '#kc .ws>.w>.rv>i.pr-ii svg{width:20px;height:20px}'
  /* finishes as a second tab of "Everywhere else in your home" */
  + '#kc .pr-finbox.pr-fin{padding:0!important;background:none!important}'
  + '#kc .pr-tabs{display:flex;gap:26px;margin-top:14px}'
  + '#kc .pr-tabs button{background:none;border:0;padding:4px 0;cursor:pointer;font:500 11px/1.4 "DM Sans",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8a8f8d;border-bottom:1px solid transparent;transition:color .3s,border-color .3s}'
  + '#kc .pr-tabs button[aria-selected="true"]{color:#1B2321;border-bottom-color:#C9A96E}'
  + '#kc .pr-tabs button:hover{color:#1B2321}'
  + 'html.pr-fintab #kc .rooms-more button[data-d]{visibility:hidden}#kc .rooms-more .rail[hidden],#kc .pr-finbox[hidden]{display:none!important}'
  + 'html.pr-home #kc .brc{display:none!important}'
  /* workshop band now shows a finished-rooms reel: no Cut/Edge/Make/Fit chapter bar */
  + 'html.pr-home #kc .ws .b2c,html.pr-home #kc .ws .b2v [class*="prog"],html.pr-home #kc .ws .b2v [class*="bar"]{display:none!important}'
  /* calmer motion (Ish: too much jitter): small lift, quicker fade, no slow photo zoom */
  + 'html.pr-m .pr-r{transform:translateY(8px)!important;transition:opacity .6s ease var(--pr-d,0s),transform .7s cubic-bezier(.2,.7,.2,1) var(--pr-d,0s)!important}'
  + 'html.pr-m .pr-r.pr-in{transform:none!important}'
  + 'html.pr-m .pr-z img,html.pr-m .pr-z.pr-in img{transform:none!important;transition:none!important}'
  + 'html.pr-m img.pr-fade{transition:opacity .35s ease!important}'
  /* e less scrolling (desktop) */
  + '@media (min-width:1025px){'
  +   'html.pr-home #kc .intro{padding-top:40px!important;padding-bottom:40px!important}'
  +   'html.pr-home #kc .chs{padding-top:48px!important;padding-bottom:48px!important}'
  +   'html.pr-home #kc .rooms:not(.rooms-more) .pan{height:clamp(420px,56vh,600px)!important}'
  +   'html.pr-home #kc .rooms:not(.rooms-more) .pan>a,html.pr-home #kc .rooms:not(.rooms-more) .pan img{height:100%!important}'
  +   'html.pr-home #kc .csv .pl{height:clamp(420px,56vh,600px)!important;width:auto!important;aspect-ratio:9/16;justify-self:center}'
  +   'html.pr-home #kc .csv .pl video{height:100%!important;width:100%!important}'
  +   'html.pr-home #kc .fp figure.big,html.pr-home #kc .fp figure.big img{height:clamp(440px,60vh,620px)!important;object-fit:cover}'
  +   'html.pr-home #kc .fp .tx{height:auto!important}'
  +   'html.pr-home #kc .fp .sm2 figure,html.pr-home #kc .fp .sm2 img{height:clamp(150px,20vh,220px)!important;object-fit:cover}'
  +   'html.pr-home #kc .rooms-more{padding-bottom:40px!important}'
  +   'html.pr-home #kc .rooms-more .rail img{height:clamp(300px,40vh,420px)!important;object-fit:cover}'
  +   'html.pr-home #kc .pr-fin{padding:44px 0 52px!important}'
  +   'html.pr-home #kc .pr-fin .ph{aspect-ratio:1/1!important}'
  +   'html.pr-home #kc .ws .ws-a,html.pr-home #kc .ws .b2v{height:clamp(440px,60vh,620px)!important;min-height:0!important}'
  +   'html.pr-home #kc .ws .b2v video,html.pr-home #kc .ws .b2v img{height:100%!important;object-fit:cover}'
  +   'html.pr-home #kc .ws>.w{padding-top:36px!important;padding-bottom:44px!important}'
  +   'html.pr-home #kc .rvw{padding-top:64px!important;padding-bottom:64px!important}'
  +   'html.pr-home #kc .gd{padding-bottom:56px!important}'
  +   'html.pr-home #kc .bk>figure,html.pr-home #kc .bk>figure img{height:clamp(440px,60vh,600px)!important;min-height:0!important;object-fit:cover}'
  +   'html.pr-home #kc .bk>.t{min-height:0!important;padding-top:32px!important;padding-bottom:32px!important}'
  +   'html.pr-home #kc .bk>.t>*{margin-top:0}html.pr-home #kc .bk>.t p.fin{max-width:none!important;margin-top:18px!important}'
  +   'html.pr-home #kc .det{padding-top:40px!important;padding-bottom:40px!important}'
  + '}';
  var st = document.createElement('style'); st.id = 'abj-premium3-css'; st.textContent = css; if (!document.getElementById('abj-premium-inline')) document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  /* b icons on chooser buttons (also when the chooser redraws for its next question) */
  function chips(root) {
    [].forEach.call((root || document).querySelectorAll('#kc .ch-c>button'), function (b) {
      if (b.querySelector('svg')) return; var k = b.textContent.trim().toLowerCase(), ic = ICONS[k];
      if (ic) b.insertAdjacentHTML('afterbegin', ic);
    });
  }

  /* c loop any rail with previous/next buttons */
  function loops() {
    [].forEach.call(document.querySelectorAll('#kc button[data-d]'), function (btn) {
      if (btn.__prloop) return; btn.__prloop = 1;
      var sec = btn.closest('section') || document, rail = sec.querySelector('.rail'); if (!rail) return;
      new MutationObserver(function () { if (btn.disabled) btn.disabled = false; btn.removeAttribute('aria-disabled'); btn.classList.remove('off', 'dis', 'disabled'); })
        .observe(btn, { attributes: true }); btn.disabled = false;
      btn.addEventListener('click', function (e) {
        var dir = +btn.getAttribute('data-d'), max = rail.scrollWidth - rail.clientWidth;
        if (dir > 0 && rail.scrollLeft >= max - 6) { e.preventDefault(); e.stopImmediatePropagation(); rail.scrollTo({ left: 0, behavior: 'smooth' }); }
        else if (dir < 0 && rail.scrollLeft <= 6) { e.preventDefault(); e.stopImmediatePropagation(); rail.scrollTo({ left: max, behavior: 'smooth' }); }
      }, true);
    });
  }

  /* d workshop: icons in the film's chapter bar and on the process steps, one short line each */
  function workshop() {
    var ws = document.querySelector('#kc .ws'); if (!ws || ws.__pr3) return; ws.__pr3 = 1;
    [].forEach.call(ws.querySelectorAll('.b2c *'), function (el) {
      if (el.children.length) return; var t = el.textContent.trim().toLowerCase().replace(/^0\d\s*/, '');
      if (ICONS[t] && !el.querySelector('svg')) el.insertAdjacentHTML('afterbegin', '<span class="pr-ci">' + ICONS[t].replace('width="22" height="22"', 'width="16" height="16"') + '</span>');
    });
    var steps = ws.querySelectorAll(':scope>.w>.rv'), keys = ['visit', '3d', 'measure', 'team'],
      lines = ['Free, at your home, at a time that suits you.', 'See your room in 3D, with an itemised quote.', 'Built to order in our Peterborough workshop.', 'Fitted by the team that made it, with a minimum 12-month guarantee.'];
    [].forEach.call(steps, function (s, n) {
      if (n > 3) return; var ii = s.querySelector(':scope>i'); if (ii) { ii.setAttribute('aria-hidden', 'true'); ii.classList.add('pr-ii'); ii.innerHTML = ICONS[keys[n]]; }
      var p = s.querySelector('p'); if (p) { p.setAttribute('data-full', p.textContent); p.textContent = lines[n]; }
    });
  }

  /* finishes: move the strip into the "Everywhere else" section behind a second tab */
  function mergeFinishes() {
    var more = document.querySelector('#kc .rooms-more'), fin = document.querySelector('#kc section.pr-fin');
    if (!more || !fin) return; var rail = more.querySelector('.rail'), h2 = more.querySelector('h2'), ul = fin.querySelector('ul');
    if (!rail || !h2 || !ul) return;
    var box = document.createElement('div'); box.className = 'pr-finbox pr-fin'; box.hidden = true; box.id = 'pr-finbox'; box.setAttribute('role', 'tabpanel');
    box.appendChild(ul); rail.parentNode.insertBefore(box, rail.nextSibling); fin.parentNode.removeChild(fin);
    rail.id = rail.id || 'pr-rail'; rail.setAttribute('role', 'tabpanel');
    var tabs = document.createElement('div'); tabs.className = 'pr-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Show rooms or finishes');
    tabs.innerHTML = '<button type="button" role="tab" aria-selected="true" aria-controls="' + rail.id + '">Rooms</button><button type="button" role="tab" aria-selected="false" aria-controls="pr-finbox">Finishes up close</button>';
    h2.parentNode.insertBefore(tabs, h2.nextSibling);
    var b = tabs.querySelectorAll('button');
    function show(f) { b[0].setAttribute('aria-selected', !f); b[1].setAttribute('aria-selected', f); rail.hidden = f; box.hidden = !f; de.classList.toggle('pr-fintab', f);
      if (f) [].forEach.call(box.querySelectorAll('.pr-r'), function (x) { x.classList.add('pr-in'); }); }
    b[0].onclick = function () { show(false); }; b[1].onclick = function () { show(true); };
  }

  ready(function () {
    if (home) mergeFinishes();
    var hero = document.querySelector('#kc .hero'); if (hero && !hero.querySelector('.pr-scrim')) { var sc = document.createElement('div'); sc.className = 'pr-scrim'; hero.insertBefore(sc, hero.querySelector('.w')); }
    chips(); loops(); if (home) workshop();
    var ch = document.querySelector('#kc .chs'); if (ch) new MutationObserver(function () { chips(ch); }).observe(ch, { childList: true, subtree: true });
  });
})();
