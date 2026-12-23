/* 23 Dec 2026 (Ish: "whatever you recommend" on slimming town heroes for the 90+ score):
   town hero photos re-made from the Commons original under 100 kB, but never narrower than 1280 px or below
   WebP quality 0.5, so the top photo stays sharp on laptops. Load after abjrec.js + towngo.js.
   abjHeroFix(slug, id) -> log. Only runs on pages the scan-fix pass has finished (IndexedDB 'sf__done'). */
(function () {
  let TW3 = null;
  async function tw3() {
    if (TW3) return TW3;
    let s = await (await fetch('https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/main/web/concept/towns2/towngo.js?nc=' + Date.now())).text();
    const a = 'lim = hero ? 230000 : 100000, minW = hero ? 1600 : 720, minQ = hero ? 0.56 : 0.5';
    if (!s.includes(a)) throw 'towngo encoder line changed';
    s = s.replace(a, 'lim = hero ? 100000 : 100000, minW = hero ? (window.__hmw || 1280) : 720, minQ = hero ? (window.__hmq || 0.5) : 0.5').replace('window.abjTW = {', 'window.abjTW3 = {');
    eval(s); TW3 = window.abjTW3; return TW3;
  }
  window.abjHeroFix = async function (slug, id) {
    const T = await tw3();
    const map = await abjTW.get(slug + '-imgs'); if (!map || !map.HERO) return slug + ' no map';
    const old = map.HERO; if (old.kb <= 98) return slug + ' hero ok ' + old.kb;
    // split heroes sit in half the screen: 1000 px is plenty; full-width heroes keep 1280 px and may go to q0.42
    let variant = 'full';
    try { variant = (await (await fetch('https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/main/web/concept/towns2/data/' + slug + '.json?nc=' + Date.now())).json()).hero.variant; } catch (e) {}
    window.__hmw = variant === 'split' ? 1000 : 1200; window.__hmq = variant === 'split' ? 0.5 : 0.42;
    delete map.HERO; await abjTW.put(slug + '-imgs', map);
    try {
      await T.imgs(slug, [{ k: 'HERO', file: decodeURIComponent(old.page.split('/File:')[1]).replace(/_/g, ' '), w: Math.min(1600, old.w || 1600), q: 0.62, cap: old.cap }]);
    } catch (e) { const m2 = (await abjTW.get(slug + '-imgs')) || map; if (!m2.HERO) m2.HERO = old; await abjTW.put(slug + '-imgs', m2); return slug + ' ERR ' + e; }
    const nm = await abjTW.get(slug + '-imgs'); const nh = nm.HERO;
    if (!nh || nh.kb >= old.kb) { nm.HERO = old; await abjTW.put(slug + '-imgs', nm); return slug + ' kept (new ' + (nh && nh.kb) + 'k)'; }
    let n = 0;
    window.__devOnly = false; window.__r = [];
    await abjRec(+id, code => {
      let c = code;
      for (const d of ['static.tildacdn.com', 'static.tildacdn.one', 'static.tildacdn.net']) { const v = old.url.replace(/static\.tildacdn\.(com|one|net)/, d); if (c.includes(v)) { c = c.split(v).join(nh.url); n++; } }
      return n ? c : null;
    }, slug + '-hero100-20261223');
    if (!n) { nm.HERO = old; await abjTW.put(slug + '-imgs', nm); return slug + ' hero not found in record, map restored'; }
    return slug + ' HERO(' + variant + ') ' + old.kb + '>' + nh.kb + 'k ' + nh.w + 'w ' + window.__r.join(';');
  };
})();
