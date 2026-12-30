/* 30 Dec 2026: one pass over every live page. abjTf1230(code) -> newCode|null
   1 menu: small row "Home bars / Home libraries / Playrooms / Trade" under the numbered list
   2 footer, More column: the same four links   3 the 2027 main brochure (web-media-s @3a7025f, shared layer script web-shared @a5e2298)
   4 footer year keeps itself up to date. Legal text is not touched. */
window.abjTf1230 = function (c) {
  if (!c.includes('id="kc-hd"') || c.includes('class="mm-x"')) return null;
  const one = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw 'anchor ' + n + ' ' + a; return s.replace(a, () => b); };
  const X = [['/home-bars-peterborough', 'Home bars'], ['/home-libraries-peterborough', 'Home libraries'], ['/playrooms-peterborough', 'Playrooms'], ['/trade', 'Trade']];
  let o = one(c, 'About ABJ</a></li></ol>', 'About ABJ</a></li></ol>\n  <style>#kc .mm .mm-x{display:flex;flex-wrap:wrap;gap:0 30px;margin:4px 0 0}#kc .mm .mm-x a{font:500 11.5px/1.4 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:#C9A96E;padding:8px 0;white-space:nowrap}#kc .mm .mm-x a:hover{color:#F3EEE6}@media (max-width:760px){#kc .mm .mm-x{gap:0;justify-content:space-between;margin:8px 0 10px}#kc .mm .mm-x a{padding:15px 0;font-size:11px;letter-spacing:.05em}}</style><div class="mm-x">' + X.map(([h, t]) => '<a href="' + h + '">' + t + '</a>').join('') + '</div>');
  const li = i => '<li><a href="' + X[i][0] + '">' + (i === 1 ? 'Libraries' : X[i][1]) + '</a></li>';
  o = one(o, '>Wall panelling</a></li></ul>', '>Wall panelling</a></li>' + li(0) + li(1) + '</ul>');
  o = one(o, '>HMO fit-outs</a></li></ul>', '>HMO fit-outs</a></li>' + li(2) + li(3) + '</ul>');
  o = o.split('abj-social-media@fb26e45/brochures/').join('abj-social-media@3a7025f/brochures/')
    .split('d="Kitchens, wardrobes, bedrooms and media walls, with styles, materials and how we work.",n=10,').join('d="Every room we make, from kitchens to home bars, plus how it all works and a grid to sketch your own.",n=16,')
    .replace(/abj-social-media@[0-9a-f]{7,40}(\/web\/shared\/9e32e0671c\.js)/g, 'abj-social-media@a5e22982851738230c4b7ad08aec84790eb8698d$1');
  if (o.split('&copy; 2026 AB').length === 2) o = o.replace('&copy; 2026 AB', '&copy; <span id="abj-yr">2026</span><script>document.getElementById("abj-yr").textContent=new Date().getFullYear()</script> AB');
  if (/fb26e45\/brochures/.test(o)) throw 'old brochure left';
  return o;
};
window.run1230 = async function (ids, tag, dry, W = 6) {
  const q = [...ids]; window.__r = []; window.__done = false; window.__devOnly = false;
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) await abjRec(String(q.shift()), abjTf1230, tag, dry); }));
  window.__done = true;
};
