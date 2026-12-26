/* 26 Dec 2026: brochure captions still said "guide prices" after the prices were taken out of the brochures. abjTf1226(code) -> newCode|null */
window.abjTf1226 = function (c) {
  const R = [[' homes, with guide prices.', ' homes, with styles, materials and how we work.'], ['media walls, with guide prices and how we work.', 'media walls, with styles, materials and how we work.'],
    ['Styles, sizes, finishing touches and guide prices for bespoke media walls.', 'Styles, sizes and finishing touches for bespoke media walls.'],
    ['Bedroom styles, fitted wardrobes, interiors and guide prices.', 'Bedroom styles, fitted wardrobes and interiors.'], ['Kitchen styles, worktops, a featured project and guide prices.', 'Kitchen styles, worktops and a featured project.']];
  let o = c; for (const [a, b] of R) o = o.split(a).join(b);
  o = o.replace(/abj-social-media@[0-9a-f]{7,40}(\/web\/shared\/9e32e0671c\.js)/g, 'abj-social-media@6851ccec9eeb7081226cc0a4d2200894982503f4$1');
  return o === c ? null : o;
};
/* Tall portrait photo in .tw-sp stretched the section on desktop (14 town pages). */
window.abjTall1226 = function (c) {
  const A = '#kc .tw-sp figure img{width:100%;height:100%;object-fit:cover}';
  return c.includes(A) && !c.includes('.tw-sp figure img{position:absolute') ? c.replace(A, A + '\n@media (min-width:761px){#kc .tw-sp figure img{position:absolute;inset:0}}') : null;
};
window.TALL = [491180903, 491273503, 491319203, 492830203, 492857903, 492946603, 492979703, 493072903, 493119403, 493142303, 493205703, 493210103, 496384503, 496395603].map(String);
window.run1226 = async function (ids, tag, dry, W = 6) {
  const q = [...ids]; window.__r = []; window.__done = false; window.__devOnly = false;
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) { const id = String(q.shift());
    await abjRec(id, c => { let o = abjTf1226(c) || c; if (TALL.includes(id)) o = abjTall1226(o) || o; return o === c ? null : o; }, tag, dry); } }));
  window.__done = true;
};
