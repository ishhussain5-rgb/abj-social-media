/* ABJ PREMIUM service pages (8 Dec 2026, DEV first: Kitchens). Load after premium-all.js.
   - reviews: .qt with .pr-q figures shown one at a time (layout fixed in CSS from first paint, no shift)
   - cost tools: the budget planner (.bp.mini) opens from a link in the cost guide (.calc) instead of its own band
   - board-to-home band: chapter bar hidden, icons in the Cut/Edge/Make/Fit numbers
   - "how it works" steps: icons in the gold circles
   - tighter spacing on desktop so there is less scrolling */
(function () {
  if (window.__abjPages) return; window.__abjPages = 1;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = ''
  + '#kc .qt .pr-q{display:grid;grid-template-columns:1fr;grid-template-rows:auto auto 40px}#kc .qt .w::before{display:none!important}'
  + '#kc .qt .pr-q>figure{grid-area:2/1;margin:0;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility 0s linear .9s}'
  + '#kc .qt .pr-q:not(.pr-on)>figure:first-of-type,#kc .qt .pr-q>figure.cur{opacity:1;visibility:visible;transition:opacity .9s ease .25s,visibility 0s}'
  + '#kc .qt .pr-q h2{font:500 11px/1.4 "DM Sans",system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#C9A96E;margin:0 0 22px;grid-area:1/1;display:flex;align-items:center;gap:14px}#kc .qt .pr-q h2::before{content:"";width:28px;height:1px;background:#C9A96E}'
  + '#kc .qt .pr-qd{grid-area:3/1;align-self:end;display:flex;gap:10px}'
  + '#kc .qt .pr-qd button{width:34px;height:20px;padding:0;border:0;background:none;cursor:pointer;position:relative}'
  + '#kc .qt .pr-qd button::before{content:"";position:absolute;left:0;right:0;top:9px;height:1px;background:rgba(243,238,230,.3)}'
  + '#kc .qt .pr-qd button::after{content:"";position:absolute;left:0;top:9px;height:1px;width:0;background:#C9A96E}'
  + '#kc .qt .pr-qd button.cur::after{width:100%;transition:width 7s linear}'
  + '#kc .qt.pr-hold .pr-qd button.cur::after{transition:none}'
  + '#kc .qt .pr-qa{display:inline-block;margin-top:18px}'
  + '#kc .bp.mini{display:none}#kc .bp.mini.pr-open{display:block}'
  + '#kc .pr-bpl{display:inline-flex;align-items:center;gap:8px;margin-top:14px;background:none;border:0;padding:0 0 3px;cursor:pointer;color:inherit;font:500 11px/1.4 "DM Sans",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;border-bottom:1px solid #C9A96E}'
  + '#kc .b2h .b2c{display:none!important}'
  + '#kc .b2h .b2s>li,#kc .b2h .b2s>li *{opacity:1!important}#kc .b2h .b2s>li{color:inherit}'
  + '#kc .b2h .b2s>li>i.pr-ii{width:40px;height:40px;border-radius:50%;border:1px solid rgba(201,169,110,.7);color:#C9A96E!important;margin-bottom:12px;background:transparent}'
  + '#kc .b2h .b2s i.pr-ii,#kc .proc .ps .rv>i.pr-ii{display:flex!important;align-items:center;justify-content:center;font-size:0!important}'
  + '#kc .b2h .b2s i.pr-ii svg{width:20px;height:20px}#kc .proc .ps .rv>i.pr-ii svg{width:20px;height:20px}'
  + '@media (min-width:1025px){'
  +   '#kc .intro,#kc .proj,#kc .calc,#kc .d3c,#kc .proc,#kc .b2h,#kc .det,#kc .sty{padding-top:48px!important;padding-bottom:48px!important}'
  +   '#kc .csv .pl{height:clamp(420px,56vh,600px)!important;width:auto!important;aspect-ratio:9/16;justify-self:center}#kc .csv .pl video{height:100%!important;width:100%!important}'
  +   '#kc .qt,#kc .qt>img{max-height:clamp(420px,58vh,580px)}#kc .qt>img{object-fit:cover}'
  +   '#kc .bk>figure,#kc .bk>figure img{height:clamp(440px,60vh,600px)!important;min-height:0!important;object-fit:cover}'
  +   '#kc .bk>.t{min-height:0!important;padding-top:32px!important;padding-bottom:32px!important}'
  + '}';
  var st = document.createElement('style'); st.id = 'abj-pages-css'; st.textContent = css; document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function icon(el, key, size) { var I = window.abjIcons || {}; if (!el || !I[key] || el.querySelector('svg')) return; el.setAttribute('aria-hidden', 'true'); el.classList.add('pr-ii'); el.innerHTML = I[key]; }

  function quotes() {
    var sec = document.querySelector('#kc .qt'), box = sec && sec.querySelector('.pr-q'); if (!box) return;
    var figs = [].filter.call(box.children, function (c) { return c.tagName === 'FIGURE'; }); if (figs.length < 2) return;
    box.classList.add('pr-on'); var dots = document.createElement('div'); dots.className = 'pr-qd'; var i = 0, t = 0;
    figs.forEach(function (f, n) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show review ' + (n + 1) + ' of ' + figs.length); b.onclick = function () { go(n); }; dots.appendChild(b); });
    box.appendChild(dots);
    function go(n) { i = (n + figs.length) % figs.length;
      figs.forEach(function (f, k) { f.classList.toggle('cur', k === i); f.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      [].forEach.call(dots.children, function (b, k) { b.classList.remove('cur'); void b.offsetWidth; b.classList.toggle('cur', k === i); });
      clearTimeout(t); if (!calm) t = setTimeout(function () { go(sec.classList.contains('pr-hold') ? i : i + 1); }, 7000); }
    sec.addEventListener('mouseenter', function () { sec.classList.add('pr-hold'); });
    sec.addEventListener('mouseleave', function () { sec.classList.remove('pr-hold'); go(i); });
    go(0);
  }

  function budget() {
    var calc = document.querySelector('#kc .calc'), bp = document.querySelector('#kc .bp.mini'); if (!calc || !bp || calc.querySelector('.pr-bpl')) return;
    var anchor = [].filter.call(calc.querySelectorAll('a,button'), function (a) { return /choose the options yourself/i.test(a.textContent); })[0];
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pr-bpl'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', bp.id || (bp.id = 'pr-bp'));
    b.textContent = 'Have a budget in mind? Use the budget planner';
    b.onclick = function () { var o = !bp.classList.contains('pr-open'); bp.classList.toggle('pr-open', o); b.setAttribute('aria-expanded', o); if (o) bp.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); };
    var host = anchor ? anchor.parentNode : calc.querySelector('.w');
    var wrap = document.createElement('div'); wrap.appendChild(b);
    if (anchor) host.insertBefore(wrap, anchor.nextSibling); else host.appendChild(wrap);
  }

  function icons() {
    var keys = ['cut', 'edge', 'make', 'fit'];
    [].forEach.call(document.querySelectorAll('#kc .b2h .b2s>li>i'), function (el, n) { icon(el, keys[n]); });
    var pk = ['visit', '3d', 'measure', 'team'];
    [].forEach.call(document.querySelectorAll('#kc .proc .ps>.rv>i'), function (el, n) { icon(el, pk[n]); });
  }

  ready(function () { quotes(); budget(); icons(); });
})();
