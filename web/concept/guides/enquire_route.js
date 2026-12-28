/* Any service page: send every enquiry button to the short form on the page (28 Dec 2026). Run on the LIVE code.
   enquireRoute(code, X, {hash:'kitchen', call:true, wa:'text'}) ; X = web-media-x commit with abj-qb.min.js that carries notes.
   Hero gets a second button: Call (call:true) or WhatsApp (wa). The link under the short form keeps going to the full form. */
window.enquireRoute = function (c, X, o) {
  const B = 'href="/bookingform#' + o.hash + '"', KEEP = 'href="/bookingform%23keep"', log = [];
  if (/id="enq-route"/.test(c)) throw 'already done';
  const k = c.split('Prefer to tell us more? <a ' + B).length - 1; if (k !== 1) throw 'full form link ' + k;
  c = c.replace('Prefer to tell us more? <a ' + B, 'Prefer to tell us more? <a ' + KEEP);
  let he = 0;
  c = c.replace(/<div class="acts"><a class="bt" href="\/bookingform#[a-z-]+">Book a free design visit<\/a>(<a class="lnk" href="#[^"]+">[^<]+<\/a>)<\/div>/, (m, l) => { he++;
    const two = o.call ? '<a class="bt o" href="tel:+441733686767">Call 01733 686767</a>' : '<a class="bt o" href="https://wa.me/447479219421?text=' + encodeURIComponent(o.wa) + '">WhatsApp a photo</a>';
    return '<div class="acts mwh"><a class="bt" href="#kc-book" data-qs="hero"><span>Book a free <span class="mwd">design </span>visit</span></a>' + two + l + '</div>'; });
  if (he !== 1) throw 'hero ' + he;
  c = c.replace(/(<nav class="mbar"[\s\S]*?)href="\/bookingform#[a-z-]+"/, '$1href="#kc-book" data-qs="phone bar"');
  log.push('buttons ' + (c.split(B).length - 1)); c = c.split(B).join('href="#kc-book"').replace(KEEP, B);
  let q = 0; c = c.replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/ishhussain5-rgb\/abj-social-media@[0-9a-f]+\/js\/abj-qb\.min\.js/g, () => { q++; return 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@' + X + '/js/abj-qb.min.js'; }); if (q !== 1) throw 'qb ' + q;
  const css = '<style id="enq-route">#kc .qb-inc{max-width:none;margin:16px 0 0;font:400 13.5px/1.9 var(--sans);color:rgba(243,238,230,.78)}#kc .qb-inc span{display:inline-flex;align-items:center;gap:4px;margin:0 6px 4px 0;padding:1px 4px 1px 11px;border:1px solid rgba(201,169,110,.6);color:#F3EEE6}#kc .qb-inc button{border:0;background:none;color:#C9A96E;font-size:18px;line-height:1;padding:5px 7px;cursor:pointer}@media (min-width:1101px){#kc #kc-book figure,#kc #kc-book figure img{height:100%!important;object-fit:cover}#kc .qb{max-width:700px}#kc .qb .acts{flex-wrap:nowrap}#kc .qb .acts .bt{white-space:nowrap;padding-left:22px;padding-right:22px}}@media (max-width:760px){#kc .hero .mwh{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;align-items:center}#kc .hero .mwh .bt{padding-left:6px;padding-right:6px;text-align:center;justify-content:center;letter-spacing:.06em;white-space:nowrap}#kc .hero .mwh .mwd{display:none}#kc .hero .mwh .lnk{grid-column:1/-1;justify-self:start}}</style>';
  const i = c.lastIndexOf('</style>'); c = c.slice(0, i + 8) + css + c.slice(i + 8);
  window.__enlog = log; return c;
};
