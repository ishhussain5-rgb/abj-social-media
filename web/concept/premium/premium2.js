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
  var st = document.createElement('style'); st.id = 'abj-premium2-css'; st.textContent = css; document.head.appendChild(st);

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
