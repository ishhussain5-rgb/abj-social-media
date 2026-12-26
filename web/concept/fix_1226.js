/* 26 Dec 2026: brochure captions still said "guide prices" after the prices were taken out of the brochures. abjTf1226(code) -> newCode|null */
window.abjTf1226 = function (c) {
  const R = [[' homes, with guide prices.', ' homes, with styles, materials and how we work.'], ['media walls, with guide prices and how we work.', 'media walls, with styles, materials and how we work.'],
    ['Styles, sizes, finishing touches and guide prices for bespoke media walls.', 'Styles, sizes and finishing touches for bespoke media walls.'],
    ['Bedroom styles, fitted wardrobes, interiors and guide prices.', 'Bedroom styles, fitted wardrobes and interiors.'], ['Kitchen styles, worktops, a featured project and guide prices.', 'Kitchen styles, worktops and a featured project.']];
  let o = c; for (const [a, b] of R) o = o.split(a).join(b);
  o = o.replace(/abj-social-media@[0-9a-f]{7,40}(\/web\/shared\/9e32e0671c\.js)/g, 'abj-social-media@6851ccec9eeb7081226cc0a4d2200894982503f4$1');
  return o === c ? null : o;
};
