/* Any service page: send every enquiry button to the short form on the page (28 Dec 2026). Run on the LIVE code.
   enquireRoute(code, X, {hash:'kitchen', call:true, wa:'text'}) ; X = web-media-x commit with abj-qb.min.js that carries notes.
   o.cards: style cards carry their name (skip: names left out). o.price: the cost guide result carries its price.
   o.bro: [sentence, link text] added to the brochure strip, worded per page (no sentence repeated across pages).
   Hero gets a second button: Call (call:true) or WhatsApp (wa). The link under the short form keeps going to the full form. */
window.enquireRoute = function (c, X, o) {
  const B = 'href="/bookingform#' + o.hash + '"', KEEP = 'href="/bookingform%23keep"', log = [];
  if (/id="enq-route"/.test(c)) throw 'already done';
  const k = c.split('Prefer to tell us more? <a ' + B).length - 1; if (k !== 1) throw 'full form link ' + k;
  c = c.replace('Prefer to tell us more? <a ' + B, 'Prefer to tell us more? <a ' + KEEP);
  if (o.cards) {
    let n = 0;
    c = c.replace(/<a class="card"([^>]*)href="\/bookingform#[a-z-]+"([^>]*)>([\s\S]*?)<h3>([^<]+)<\/h3>/g, (m, a, b, mid, h) => { const t = h.trim(); n++;
      return '<a class="card"' + a + 'href="#kc-book"' + ((o.skip || []).includes(t) ? '' : ' data-qk="Style liked" data-qv="' + t + '"') + ' data-qs="style card"' + b + '>' + mid + '<h3>' + h + '</h3>'; });
    if (n !== o.cards) throw 'cards ' + n; log.push('cards ' + n);
  }
  if (o.price) { let p = 0; c = c.replace(/<a [^>]*id="kc-cb"[^>]*>/, m => { p++; return m.replace(B, 'href="#kc-book" data-qk="Cost guide" data-qv="@price" data-qs="price guide"'); }); if (p !== 1 || !/data-qv="@price"/.test(c)) throw 'price'; }
  let he = 0;
  c = c.replace(/<div class="acts"><a class="bt" href="\/bookingform#[a-z-]+">Book a free design visit<\/a>(<a class="lnk" href="#[^"]+">[^<]+<\/a>)<\/div>/, (m, l) => { he++;
    const two = o.call ? '<a class="bt o" href="tel:+441733686767">Call 01733 686767</a>' : '<a class="bt o" href="https://wa.me/447479219421?text=' + encodeURIComponent(o.wa) + '">WhatsApp a photo</a>';
    return '<div class="acts mwh"><a class="bt" href="#kc-book" data-qs="hero"><span>Book a free <span class="mwd">design </span>visit</span></a>' + two + l + '</div>'; });
  if (he !== 1) throw 'hero ' + he;
  c = c.replace(/(<nav class="mbar"[\s\S]*?)href="\/bookingform#[a-z-]+"/, '$1href="#kc-book" data-qs="phone bar"');
  log.push('buttons ' + (c.split(B).length - 1)); c = c.split(B).join('href="#kc-book"').replace(KEEP, B);
  let q = 0; c = c.replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/ishhussain5-rgb\/abj-social-media@[0-9a-f]+\/js\/abj-qb\.min\.js/g, () => { q++; return 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@' + X + '/js/abj-qb.min.js'; }); if (q !== 1) throw 'qb ' + q;
  const css = '<style id="enq-route">#kc .bk .t .qb p.qb-inc{max-width:none;margin:4px 0 -6px;font:400 13px/1.7 var(--sans);color:rgba(243,238,230,.78)}#kc .qb-inc span{display:inline-flex;align-items:center;gap:4px;margin:0 6px 4px 0;padding:1px 4px 1px 11px;border:1px solid rgba(201,169,110,.6);color:#F3EEE6}#kc .qb-inc button{border:0;background:none;color:#C9A96E;font-size:18px;line-height:1;padding:5px 7px;cursor:pointer}@media (min-width:1101px){#kc #kc-book figure,#kc #kc-book figure img{height:100%!important;object-fit:cover}#kc .qb{max-width:700px}#kc .qb .acts{flex-wrap:nowrap}#kc .qb .acts .bt{white-space:nowrap;padding-left:22px;padding-right:22px}}@media (max-width:760px){#kc .hero .mwh{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;align-items:center}#kc .hero .mwh .bt{padding-left:6px;padding-right:6px;text-align:center;justify-content:center;letter-spacing:.06em;white-space:nowrap}#kc .hero .mwh .mwd{display:none}#kc .hero .mwh .lnk{grid-column:1/-1;justify-self:start}}</style>';
  const i = c.lastIndexOf('</style>'); c = c.slice(0, i + 8) + css + c.slice(i + 8);
  if (o.bro) {
    const html = ' ' + o.bro[0] + ' <a class="brq" href="#kc-book" data-qk="Brochure" data-qv="Has looked at the brochure and found something they like" data-ql="something from the brochure" data-qs="brochure">' + o.bro[1] + '</a>';
    c = c.replace('<style id="enq-route">', '<style id="enq-route">#kc .brq{color:inherit;border-bottom:1px solid var(--go,#C9A96E);white-space:nowrap}');
    const j = c.indexOf('</style>', c.indexOf('id="enq-route"')) + 8;
    c = c.slice(0, j) + '\n<script>/* brochure strip is added by script, so its next step is too */(function(){var n=0,h=' + JSON.stringify(html).replace(/<\//g, '<\\/') + ';(function w(){var p=document.querySelector("#kc .brc .brt p");if(p&&!p.querySelector(".brq")){p.insertAdjacentHTML("beforeend",h);return}if(++n<60)setTimeout(w,250)})()})();<\/script>' + c.slice(j);
  }
  window.__enlog = log; return c;
};

window.ENQ = {
  kitchen: { hash: 'kitchen', call: true, cards: 6, skip: ['The details'], price: true, bro: ['Spotted a door or layout you would like at home?', 'Tell us which'] },
  wardrobe: { hash: 'wardrobe', wa: 'Hi ABJ, I’d like fitted wardrobes. Here is a photo of the wall and rough sizes:', cards: 6, price: true, bro: ['Is there a finish in there with your name on it?', 'Let us know'] },
  bedroom: { hash: 'bedroom', wa: 'Hi ABJ, I’d like a fitted bedroom. Here is a photo of the room:', cards: 6, price: true, bro: ['If one of the rooms feels right, we can design around it.', 'Show us the one'] }
};
