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
  +   '#kc .qt{max-height:none!important;min-height:clamp(420px,58vh,580px)}#kc .qt>img{height:0!important;min-height:100%!important;max-height:none!important;object-fit:cover}#kc .qt .w{padding-top:clamp(44px,7vh,88px)!important;padding-bottom:clamp(44px,7vh,88px)!important}#kc .qt .pr-q blockquote{font-size:clamp(22px,1.55vw,30px)!important;line-height:1.34!important}'
  +   '#kc .bk>figure,#kc .bk>figure img{height:clamp(440px,60vh,600px)!important;min-height:0!important;object-fit:cover}'
  +   '#kc .bk>.t{min-height:0!important;padding-top:32px!important;padding-bottom:32px!important}'
  + '}';
  /* film band on desktop: the vertical reel sits large in the middle of a wide stage, with the previous and next features
     either side as dimmed cards (stills from the film, click to jump), so the band has no empty gap */
  css += '@media (min-width:1025px){'
  + '#kc #kc-film .w{grid-template-columns:minmax(300px,.8fr) minmax(0,1.6fr) minmax(280px,.78fr)!important;gap:clamp(32px,3vw,60px)!important}'
  + '#kc #kc-film .pl{--fh:clamp(440px,66vh,600px);position:relative;width:100%!important;max-width:none!important;aspect-ratio:auto!important;height:var(--fh);overflow:hidden;background:transparent!important}'
  + '#kc #kc-film .pl>video{position:relative;z-index:2;display:block;height:100%!important;width:calc(var(--fh)*9/16)!important;max-width:none;margin:0 auto;object-fit:cover;border-radius:3px;box-shadow:0 24px 70px rgba(0,0,0,.55),0 0 0 1px rgba(201,169,110,.18)}'
  + '#kc #kc-film .pr-sc{position:absolute;z-index:1;top:9%;height:82%;width:calc(var(--fh)*.82*9/16);padding:0;border:0;border-radius:3px;cursor:pointer;background:#0E1B1A center/cover no-repeat;opacity:.72;filter:saturate(.92);transition:opacity .5s ease,filter .5s ease,transform .6s cubic-bezier(.2,.7,.2,1)}'
  + '#kc #kc-film .pr-sc:hover,#kc #kc-film .pr-sc:focus-visible{opacity:1;filter:none}#kc #kc-film .pr-sc:focus-visible{outline:2px solid #C9A96E;outline-offset:3px}'
  + '#kc figure img[role=button]{cursor:zoom-in}#kc figure img[role=button]:focus-visible{outline:2px solid #C9A96E!important;outline-offset:-4px!important}'
  + '#kc #kc-film .pr-sc.p{right:calc(50% + var(--fh)*9/32 + 20px);-webkit-mask-image:linear-gradient(90deg,transparent,#000 30%);mask-image:linear-gradient(90deg,transparent,#000 30%)}'
  + '#kc #kc-film .pr-sc.n{left:calc(50% + var(--fh)*9/32 + 20px);-webkit-mask-image:linear-gradient(270deg,transparent,#000 30%);mask-image:linear-gradient(270deg,transparent,#000 30%)}'
  + '#kc #kc-film .pr-sc.p:hover{transform:translateX(-4px)}#kc #kc-film .pr-sc.n:hover{transform:translateX(4px)}'
  + '}';
  /* featured-project photos open in a viewer (same as the homepage, fp_lightbox.html) */
  css += "#kc .fp figure{cursor:zoom-in}#kc .fp figure img{transition:transform .6s ease}#kc .fp figure:hover img{transform:scale(1.03)}#kc .fp figure:focus-visible{outline:2px solid #C9A96E;outline-offset:3px}.abj-lb{position:fixed;inset:0;z-index:2147483000;display:none;align-items:center;justify-content:center;background:rgba(14,27,26,.9);padding:24px}.abj-lb.op{display:flex}.abj-lb figure{margin:0;display:flex;flex-direction:column;align-items:center;max-width:min(92vw,1100px)}.abj-lb img{display:block;max-width:100%;max-height:calc(100vh - 150px);width:auto;height:auto;object-fit:contain;box-shadow:0 24px 70px rgba(0,0,0,.5)}.abj-lb figcaption{margin-top:16px;font-size:11px;line-height:1.5;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:#F3EEE6;text-align:center}.abj-lb button{position:absolute;width:48px;height:48px;border:1px solid rgba(243,238,230,.35);border-radius:50%;background:rgba(14,27,26,.6);color:#F3EEE6;font-size:26px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;font-family:inherit}.abj-lb button:hover,.abj-lb button:focus-visible{border-color:#C9A96E;color:#C9A96E;outline:none}.abj-lb .x{top:20px;right:20px}.abj-lb .pv{left:20px;top:50%;transform:translateY(-50%)}.abj-lb .nx{right:20px;top:50%;transform:translateY(-50%)}@media (max-width:760px){.abj-lb .pv,.abj-lb .nx{top:auto;bottom:20px;transform:none}.abj-lb img{max-height:calc(100vh - 190px)}}";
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

  function filmStage() {
    var pl = document.querySelector('#kc #kc-film .pl'), v = pl && pl.querySelector('video'); if (!v || pl.querySelector('.pr-sc')) return;
    var src = v.currentSrc || v.src || v.getAttribute('src') || ([].map.call(v.querySelectorAll('source'), function (x) { return x.getAttribute('src') || x.getAttribute('data-abjsrc') || ''; }).join(' ')) || '', G = 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@';
    var FILMS = {
      'abj-kitchens-film': [G + '7537ee3/films/premium/kitchens-ch/ch', [[0, 'Pop-up extractor'], [2.77, 'Pull-out coffee station'], [5.33, 'Pull-out larder'], [7.99, 'Wicker basket drawers'], [10.54, 'Under-lit worktops'], [13.34, 'Hidden tray storage'], [15.95, 'A drawer within a drawer']]],
      'abj-wardrobes-film': [G + '70118bb/films/premium/wardrobes-ch/ch', [[0, 'Sliding mirrored doors'], [3.41, 'Full-height hinged doors'], [6.07, 'Pull-down hanging rail'], [8.73, 'Internal drawers'], [12.5, 'Smooth sliding doors']]],
      'abj-bedrooms-film': [G + '67c3b46/films/bedrooms-ch/ch', [[0, 'Sliding wardrobe by the door'], [2.79, 'Drawers under the bed'], [5.59, 'Hanging space behind the doors'], [8.38, 'Drawers inside the wardrobe'], [11.18, 'Oak shelves for books']]],
      'abj-mediawalls-film': [G + 'aee957d/mediawalls/ch/ch', [[0, 'Recessed TV above a long fire'], [2.86, 'Storage either side'], [4.05, 'Fluted doors'], [6.66, 'Marble-effect panel, oak slats'], [9.02, 'Floating unit with a long fire'], [12.27, 'Oak slat detail']]],
      'abj-worktops-film': [G + '8295ee5/worktops/ch/ch', [[0, 'Marble-effect island'], [2.15, 'Waterfall edge'], [4.81, 'Undermounted sink'], [7.47, 'Drainer grooves'], [9.99, 'Black sparkle finish'], [12.5, 'Marble-effect, slim edge'], [13.91, 'Samples in our showroom']]],
      'abj-storage-film': [G + 'fc92dd4/storage/ch/ch', [[0, 'A pantry behind flat doors'], [4.38, 'Shelving, floor to ceiling'], [7.59, 'Shelves spaced to suit'], [10.6, 'Coffee and tea station'], [13.53, 'Drawers inside the cupboard'], [16.46, 'Closed, it disappears']]],
      'abj-office-film': [G + '1171489/office/ch/ch', [[0, 'Built-in desk with shelving'], [2.86, 'Wall-to-wall desktop'], [5.52, 'Open shelves above'], [8.18, 'Desk set into a slatted wall'], [12.5, 'A study nook in the kitchen']]],
      'abj-decors-film': [G + '35b1357/decors/ch3/ch', [[0, 'Oak slats between gloss panels'], [2.79, 'Fluted doors around an oak niche'], [5.59, 'Fluted panels cut to a sloped ceiling']]]
    };
    var key = Object.keys(FILMS).filter(function (k) { return src.indexOf(k + '.mp4') > -1; })[0]; if (!key) return;
    var B = FILMS[key][0], ch = FILMS[key][1];
    function card(cls) { var b = document.createElement('button'); b.type = 'button'; b.className = 'pr-sc ' + cls; pl.appendChild(b); return b; }
    var P = card('p'), N = card('n'), cur = -1;
    ch.forEach(function (c, k) { var im = new Image(); im.src = B + (k + 1) + '.webp'; });   /* preload the stills so the side cards are never empty */
    function idx() { var t = v.currentTime || 0, i = 0; for (var k = 0; k < ch.length; k++) if (t >= ch[k][0] - 0.05) i = k; return i; }
    function set(b, k) { b.dataset.k = k; b.style.backgroundImage = 'url("' + B + (k + 1) + '.webp")'; b.setAttribute('aria-label', 'Play part ' + (k + 1) + ' of ' + ch.length + ': ' + ch[k][1]); }
    function upd() { var i = idx(); if (i === cur) return; cur = i; set(P, (i + ch.length - 1) % ch.length); set(N, (i + 1) % ch.length); }
    function go() { v.currentTime = ch[+this.dataset.k][0] + 0.05; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
    P.onclick = go; N.onclick = go;
    v.addEventListener('timeupdate', upd); v.addEventListener('seeked', upd); upd();
  }

  function fpViewer() {
(function () {
  var root = document.querySelector('#kc .fp');
  if (!root || root.__abjLb || document.querySelector('.abj-lb')) return; root.__abjLb = 1;
  var figs = [].slice.call(root.querySelectorAll('figure')).filter(function (f) { return f.querySelector('img'); });
  if (!figs.length) return;
  var lb = document.createElement('div');
  lb.className = 'abj-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
  lb.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="x" type="button" aria-label="Close">&times;</button>' +
    '<button class="pv" type="button" aria-label="Previous photo">&lsaquo;</button>' +
    '<button class="nx" type="button" aria-label="Next photo">&rsaquo;</button>';
  document.body.appendChild(lb);
  var k = document.querySelector('#kc .kick'); if (k) lb.style.fontFamily = getComputedStyle(k).fontFamily;
  var im = lb.querySelector('img'), cap = lb.querySelector('figcaption'), btns = [].slice.call(lb.querySelectorAll('button')), cur = 0, last = null, h2 = root.querySelector('h2');
  function show(i) {
    cur = (i + figs.length) % figs.length;
    var s = figs[cur].querySelector('img'), fc = figs[cur].querySelector('figcaption');
    im.src = s.currentSrc || s.src; im.alt = s.alt || '';
    cap.textContent = (fc ? fc.textContent : (h2 ? h2.textContent : '')) + '  ·  ' + (cur + 1) + ' / ' + figs.length;
  }
  function open(i) { last = document.activeElement; show(i); lb.classList.add('op'); document.documentElement.style.overflow = 'hidden'; btns[0].focus(); }
  function close() { lb.classList.remove('op'); document.documentElement.style.overflow = ''; if (last && last.focus) last.focus(); }
  figs.forEach(function (f, i) {
    // the button role goes on the img, not the figure: a <figure> with a <figcaption> may not take role="button"
    // (axe aria-allowed-role, Lighthouse "accessibility tree is not well-formed"); clicking anywhere on the figure still opens
    var t = f.querySelector('img') || f;
    t.setAttribute('tabindex', '0'); t.setAttribute('role', 'button');
    t.setAttribute('aria-label', 'View larger photo: ' + (t.alt || ''));
    f.addEventListener('click', function () { open(i); });
    t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
  });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lb.firstChild) close(); });
  btns[0].addEventListener('click', close);
  btns[1].addEventListener('click', function () { show(cur - 1); });
  btns[2].addEventListener('click', function () { show(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('op')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') { e.preventDefault(); var j = btns.indexOf(document.activeElement); btns[(j + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus(); }
  });
})();
  }

  ready(function () { quotes(); budget(); icons(); fpViewer(); stage(); });
  /* the film stage is desktop-only: build it when the page is wide enough, also after load and when the window is widened */
  function stage() { try { if (window.matchMedia && matchMedia('(min-width:1025px)').matches) filmStage(); } catch (e) {} }
  window.addEventListener('load', stage);
  try { var mq = matchMedia('(min-width:1025px)'); if (mq.addEventListener) mq.addEventListener('change', stage); else if (mq.addListener) mq.addListener(stage); } catch (e) {}
})();
