/* Live check for town pages (run in a tab on abjkitchensandbedrooms.co.uk).
   abjTWcheck(['ramsey', ...]) -> one line per page: status, index, canonical, H1s, JSON-LD, form, DEV links,
   repeated photos (menu included; the room index keeps a thumbnail and a preview of the same photo, one shown per
   screen size, so those pairs are not counted), broken photos, in sitemap. */
window.abjTWcheck = async function (slugs) {
  const sm = await (await fetch('/sitemap.xml?nc=' + Date.now(), { cache: 'no-store' })).text();
  const out = [];
  for (const s of slugs) {
    const p = '/fitted-kitchens-bedrooms-' + s;
    try {
      const r = await fetch(p + '?nc=' + Date.now(), { cache: 'no-store' });
      const h = await r.text(); const d = new DOMParser().parseFromString(h, 'text/html');
      const rb = (d.querySelector('meta[name=robots]') || {}).content || '';
      const can = ((d.querySelector('link[rel=canonical]') || {}).href || '').split('/').pop();
      const ld = [...d.querySelectorAll('script[type="application/ld+json"]')].map(x => { try { JSON.parse(x.textContent); return 1; } catch (e) { return 0; } });
      const imgs = [...d.querySelectorAll('#kc img')].filter(i => !i.closest('.tw-idx,.yx-idx') && !/logo-roundel/.test(i.getAttribute('src') || ''));
      const srcs = imgs.map(i => (i.getAttribute('src') || '').split('?')[0]);
      const base = srcs.map(x => x.split('/').pop().replace(/^media_(l_)?/, '').replace(/^[0-9a-f]{7}-/, ''));
      const dup = base.filter((x, i) => x && base.indexOf(x) !== i);
      let bad = 0;
      await Promise.all([...new Set(srcs)].filter(Boolean).map(u => new Promise(res => { const im = new Image(); im.onload = () => res(); im.onerror = () => { bad++; res(); }; im.src = u; })));
      const dev = [...d.querySelectorAll('a[href]')].filter(a => /-dev-/.test(a.getAttribute('href'))).length;
      out.push(s + ': ' + r.status + (/noindex/.test(rb) ? ' NOINDEX' : ' index') + ' can:' + (can === p.slice(1) ? 'ok' : 'BAD(' + can + ')') + ' h1:' + d.querySelectorAll('h1').length +
        ' ld:' + ld.join('') + ' form:' + (d.querySelector('#kc-book form.qb') ? 1 : 0) + ' dev:' + dev + ' dup:' + dup.length + ' broken:' + bad + ' imgs:' + srcs.length + ' sitemap:' + (sm.includes(p + '<') ? 1 : 0));
    } catch (e) { out.push(s + ': ERR ' + e); }
  }
  return out.join('\n');
};
