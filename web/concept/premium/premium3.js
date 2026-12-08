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
  var st = document.createElement('style'); st.id = 'abj-premium3-css'; st.textContent = css; document.head.appendChild(st);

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
