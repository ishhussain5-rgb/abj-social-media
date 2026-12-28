/* 28 Dec 2026: premium versions of Gallery, FAQ, case studies and Booking for the TEST pages, built from the LIVE code.
   Needs abjRec/abjCode. lp.build(kind, liveCode, financeDevCode, aboutLiveCode) -> code. Save only to DEV ids; same output goes live later. */
window.lp = (function () {
  const CDN = 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@d23e7211413a11fc292bc64993a49e4861e7c39c/';
  const must = (ok, m) => { if (!ok) throw 'lp: ' + m; };
  function block(fin) { // premium scripts + compact footer, copied from the finished Finance page
    const a = fin.indexOf('<!-- ABJ PREMIUM'), e = '<!-- /ABJ FOOTER COMPACT -->', b = fin.indexOf(e);
    must(a > 0 && b > a, 'finance block'); return fin.slice(a, b + e.length);
  }
  function defer(fin) { const m = fin.match(/<script>\/\* ABJ HERO DEFER v2[\s\S]*?<\/script>/); must(m, 'defer'); return m[0]; }
  function hero(c, fin, k, cap) {
    const m = c.match(/<section class="ih"[\s\S]*?<\/section>/); must(m, 'ih section');
    const g = (re, n) => { const x = m[0].match(re); must(x, n); return x[0]; };
    const label = g(/aria-label="[^"]*"/, 'label'), kick = g(/<span class="kick">[\s\S]*?<\/span>/, 'kick'), h1 = g(/<h1>[\s\S]*?<\/h1>/, 'h1'),
      p = g(/<p>[\s\S]*?<\/p>/, 'p'), acts = g(/<div class="acts">[\s\S]*?<\/div>/, 'acts'), u = CDN + k + '/hero/abj-' + k + '-glide-';
    const s = '<section class="hero hm sm" ' + label + '>\n <video class="on" data-abjdefer="1" loop="" data-cap="' + cap + '" data-mp="' + u + 'phone-poster.webp" muted playsinline preload="none" poster="' + u +
      'wide-poster.webp"><source media="(max-width:760px)" data-abjsrc="' + u + 'phone.mp4"><source data-abjsrc="' + u + 'wide.mp4"></video>' + defer(fin) +
      '\n <div class="w">\n  ' + kick + '\n  ' + h1 + '\n  ' + p + '\n  ' + acts + '\n </div>\n <span class="cap">' + cap + '</span>\n</section>';
    return c.replace(m[0], () => s);
  }
  function premium(c, fin, about) {
    must(!/<!-- ABJ PREMIUM/.test(c), 'already premium'); const A = '<!-- /ABJ A11Y -->'; must(c.split(A).length === 2, 'a11y anchor');
    c = c.replace(A, () => A + '\n' + block(fin));
    // the shared FOOTFIT fights the compact footer: use the About page's inline copy, where its desktop rules are parked
    const F = /<!-- ABJ FOOTFIT[\s\S]*?<!-- \/ABJ FOOTFIT -->/, f = about.match(F); must(f && /99999px/.test(f[0]) && F.test(c), 'footfit');
    return c.replace(F, () => f[0]);
  }
  const NEW = {
    'kc-fq0': [
      ['Will you fit a kitchen I\u2019ve bought somewhere else?', 'Not usually. We design, make and fit our own furniture. If we do agree to fit one bought elsewhere, our guarantee doesn\u2019t cover that kitchen.'],
      ['Do you replace kitchen doors on their own?', 'No, we don\u2019t offer a doors-only service. If your kitchen needs more than new fronts, we can design a full replacement around the room you have.']],
    'kc-fq2': [['Will you hang my TV on the media wall?', 'Yes, on any media wall we\u2019ve built. We don\u2019t offer TV mounting as a separate job.']]
  };
  const BOOK = [
    ['Can you give me a price before you visit?', 'Not an exact one. The surveyor gives you a rough idea at the free visit, and your full price, fitting included, comes with the design. For an early steer, try the <a href="/budget-planner">Budget Planner</a>.'],
    ['How far from Peterborough do you travel?', 'Up to 100 miles, and further for larger projects. You can check your town on our <a href="/areas-we-cover">areas we cover</a> page.'],
    ['Do I need an appointment to see the showroom?', 'No, you can walk in Monday to Friday 8am to 6pm, or Saturday 10am to 2pm. If you\u2019d like time with a designer, ring 01733 686767 first.'],
    ['Can I see colours and finishes at home?', 'Yes. Our surveyor brings swatches to your visit, so you can look at them in your own light.'],
    ['Does anyone at ABJ speak Polish, Lithuanian or Russian?', 'Yes, our team speaks all three. There are short pages in <a href="/pl">Polish</a>, <a href="/lt">Lithuanian</a> and <a href="/ru">Russian</a> too.']];
  const item = q => '<details><summary>' + q[0] + '</summary><div class="a"><p>' + q[1] + '</p></div></details>';
  function faq(c) {
    for (const id in NEW) { const re = new RegExp('(<div class="fqg rv" id="' + id + '">[\\s\\S]*?)(</div>\\s*(?=<div class="fqg|</div>))'); must(re.test(c), id); c = c.replace(re, (m, a, b) => a + NEW[id].map(item).join('') + b); }
    const a = c.indexOf('<div class="fq">'); must(a > 0, 'fq');
    c = c.slice(0, a) + '<div class="fq">\n  <div class="fqg rv" id="kc-fq5"><span class="kick">Before you book</span>' + BOOK.map(item).join('') + '</div>' + c.slice(a + 16);
    c = c.replace('<a href="#kc-fq0">', '<a href="#kc-fq5">Before you book</a><a href="#kc-fq0">');
    const m = c.match(/<script type="application\/ld\+json">(\{"@context": "https:\/\/schema\.org", "@type": "FAQPage"[\s\S]*?)<\/script>/); must(m, 'faq schema');
    const j = JSON.parse(m[1]), t = s => s.replace(/<[^>]+>/g, ''), Q = q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: t(q[1]) } });
    j.mainEntity = BOOK.map(Q).concat(j.mainEntity, NEW['kc-fq0'].map(Q), NEW['kc-fq2'].map(Q));
    c = c.replace(m[0], () => '<script type="application/ld+json">' + JSON.stringify(j) + '</' + 'script>');
    const css = '<style id="faq-2col">@media (min-width:1025px){#kc .fqw{display:block}#kc .fqn{position:static;display:flex;flex-wrap:nowrap;align-items:center;gap:10px 26px;margin:0 0 26px;max-width:none}#kc .fqn a{white-space:nowrap}#kc .fq{display:grid;grid-template-columns:1fr 1fr;gap:26px clamp(40px,5vw,90px);align-items:start;max-width:none}#kc .fq .fqg{margin:0}#kc .fq summary{padding:13px 0;font-size:clamp(18px,1.35vw,23px)}#kc .fq .a{padding-bottom:16px}}</style>';
    return c.replace('<!-- ABJ PREMIUM', () => css + '\n<!-- ABJ PREMIUM');
  }
  return {
    build(kind, live, fin, about) {
      let c = premium(live, fin, about);
      if (kind === 'gallery') c = hero(c, fin, 'gallery', 'Two living rooms by ABJ');
      if (kind === 'faq') c = faq(hero(c, fin, 'faq', 'Lit shelving and a built-in fire, made by ABJ'));
      return c;
    }
  };
})();
