/* Media walls: every enquiry route goes to the short form on the page, carrying what the visitor chose (28 Dec 2026).
   mwEnquire(code, xsha) -> new block code. Run on the LIVE code; throws if anything it expects is missing. */
window.mwEnquire = function (c, X) {
  const B = 'href="/bookingform#media-wall"', log = [];
  const one = (a, b, n) => { const k = c.split(a).length - 1; if (k < 1 || (n && k !== n)) throw 'expected ' + (n || '1+') + ' got ' + k + ': ' + a.slice(0, 70); c = c.split(a).join(b); log.push(a.slice(0, 26) + ' x' + k); };
  // keep the link to the full form under the short form
  one('Prefer to tell us more? <a ' + B, 'Prefer to tell us more? <a data-full href="/bookingform%23media-wall"', 1);
  // style cards carry the style name
  let cards = 0;
  c = c.replace(/<a class="card"([^>]*)href="\/bookingform#media-wall"([^>]*)>([\s\S]*?)<h3>([^<]+)<\/h3>/g, (m, a, b, mid, h) => { cards++; return '<a class="card"' + a + 'href="#kc-book" data-qk="Style liked" data-qv="' + h.trim() + '" data-qs="style card"' + b + '>' + mid + '<h3>' + h + '</h3>'; });
  if (cards !== 5) throw 'cards ' + cards; log.push('cards 5');
  c = c.replace(/<a class="card cta"([^>]*)href="\/bookingform#media-wall"/, '<a class="card cta"$1href="#kc-book" data-qs="style card"');
  // price result
  let cb = 0; c = c.replace(/<a [^>]*id="kc-cb"[^>]*>/, m => { cb++; return m.replace(B, 'href="#kc-book" data-qk="Cost guide" data-qv="@price" data-qs="price guide"'); }); if (!cb) throw 'kc-cb';
  // hero: short form first, WhatsApp photo second, prices as a link
  let he = 0; c = c.replace(/<div class="acts"><a class="bt" href="\/bookingform#media-wall">Book a free design visit<\/a><a class="lnk" href="#kc-cost">See media wall prices<\/a><\/div>/, () => { he++;
    return '<div class="acts mwh"><a class="bt" href="#kc-book" data-qs="hero"><span>Book a free <span class="mwd">design </span>visit</span></a><a class="bt o" href="https://wa.me/447479219421?text=Hi%20ABJ%2C%20I%E2%80%99d%20like%20a%20media%20wall.%20Here%20is%20a%20photo%20of%20the%20wall%20and%20my%20TV%20size%3A">WhatsApp a photo</a><a class="lnk" href="#kc-cost">See media wall prices</a></div>'; }); if (!he) throw 'hero';
  // phone bar
  c = c.replace(/(<nav class="mbar"[\s\S]*?)href="https:\/\/wa\.me\/447479219421"/, '$1href="https://wa.me/447479219421?text=Hi%20ABJ%2C%20I%20have%20a%20question%20about%20a%20media%20wall%3A"');
  c = c.replace(/(<nav class="mbar"[\s\S]*?)href="\/bookingform#media-wall"/, '$1href="#kc-book" data-qs="phone bar"');
  // brochure: next step for people who have just opened it
const brq = '<script>/* brochure strip is added by script, so its next step is too */(function(){var n=0;(function w(){var p=document.querySelector("#kc .brc .brt p");if(p&&!p.querySelector(".brq")){p.insertAdjacentHTML("beforeend",\' Found one you like? <a class="brq" href="#kc-book" data-qk="Brochure" data-qv="Has looked at the brochure and found a style they like" data-ql="a style from the brochure" data-qs="brochure">Ask us about it</a>\');return}if(++n<60)setTimeout(w,250)})()})();<\/script>';
  // everything else that still points at the long form (header, menu, footer)
  const rest = c.split(B).length - 1; c = c.split(B).join('href="#kc-book"'); log.push('other ' + rest);
  c = c.replace('data-full href="/bookingform%23media-wall"', B);
  // form script that can carry notes + its styles
  let q = 0; c = c.replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/ishhussain5-rgb\/abj-social-media@[0-9a-f]+\/js\/abj-qb\.min\.js/g, () => { q++; return 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@' + X + '/js/abj-qb.min.js'; }); if (q !== 1) throw 'qb ' + q;
  const css = '<style id="mw-enq">#kc .qb-inc{margin:16px 0 0;font:400 13.5px/1.9 var(--sans);color:rgba(243,238,230,.78)}#kc .qb-inc span{display:inline-flex;align-items:center;gap:4px;margin:0 6px 4px 0;padding:1px 4px 1px 11px;border:1px solid rgba(201,169,110,.6);color:#F3EEE6}#kc .qb-inc button{border:0;background:none;color:#C9A96E;font-size:18px;line-height:1;padding:5px 7px;cursor:pointer}#kc .brq{color:inherit;border-bottom:1px solid var(--go,#C9A96E);white-space:nowrap}@media (min-width:1101px){#kc #kc-book figure,#kc #kc-book figure img{height:100%!important;object-fit:cover}#kc .qb-inc{max-width:none}#kc .qb{max-width:700px}#kc .qb .acts{flex-wrap:nowrap}#kc .qb .acts .bt{white-space:nowrap;padding-left:22px;padding-right:22px}}@media (max-width:760px){#kc .hero .mwh{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;align-items:center}#kc .hero .mwh .bt{padding-left:8px;padding-right:8px;text-align:center;justify-content:center;letter-spacing:.08em}#kc .hero .mwh .mwd{display:none}#kc .hero .mwh .lnk{grid-column:1/-1;justify-self:start}}</style>';
  const i = c.lastIndexOf('</style>'); c = c.slice(0, i + 8) + css + c.slice(i + 8) + '\n' + brq;
  window.__mwlog = log; return c;
};
