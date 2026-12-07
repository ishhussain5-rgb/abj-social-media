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
  + 'button[aria-label$="snow off"],button[aria-label$="snow on"]{width:30px!important;height:30px!important;font-size:14px!important;left:18px!important;bottom:18px!important;opacity:.5!important;box-shadow:none!important;border-color:rgba(201,169,110,.35)!important}'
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
  var st = document.createElement('style'); st.id = 'abj-premium-css'; st.textContent = css; document.head.appendChild(st);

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
