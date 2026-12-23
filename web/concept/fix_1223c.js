/* 23 Dec 2026 evening, scan 90/100 -> last image pass. Needs abjrec.js, towns2/towngo.js and fix_1223b.js (abjShrink).
   abjImgPass(id): every photo in the page record still over 100 kB is re-saved under 98 kB from the live file
   (heroes: never below 1000 px wide or WebP quality 0.4; other photos: 600 px / 0.45), and any <img> without
   width/height gets its real size. One save per page, only when something changed. */
(function () {
  const dimsOf = u => new Promise(res => { const im = new Image(); im.onload = () => res([im.naturalWidth, im.naturalHeight]); im.onerror = () => res(null); im.src = u; setTimeout(() => res(null), 15000); });
  window.abjImgPass = async function (id) {
    const o = await abjCode(+id) || {}; const code0 = Object.keys(o).filter(k => k !== '_title').map(k => String(o[k])).join('\n');
    const tags = [...code0.matchAll(/<img[^>]*>/gi)].map(m => m[0]);
    const seen = new Set(), sw = [], log = [id];
    for (const t of tags) {
      const u = (t.match(/\ssrc="(https:\/\/(?:static\.tildacdn\.(?:com|one|net)|cdn\.jsdelivr\.net)\/[^"]+\.(?:webp|jpe?g|png))"/i) || [])[1];
      if (!u || seen.has(u)) continue; seen.add(u);
      let len = 0; try { const r = await fetch(u, { method: 'HEAD', cache: 'no-store' }); len = +r.headers.get('content-length') || 0; } catch (e) {}
      if (!len || len <= 100 * 1024) continue;
      const hero = /fetchpriority="high"/i.test(t) || /-hero-/.test(u);
      const r = await abjShrink(u, hero ? { minW: 1000, minQ: 0.4 } : { minW: 600, minQ: 0.45 });
      if (r.url !== u) { sw.push([u, r.url]); log.push((hero ? 'H ' : '') + u.split('/').pop().slice(0, 28) + ' ' + Math.round(len / 1024) + '>' + r.kb + ' w' + r.w); }
      else log.push('STILL ' + u.split('/').pop().slice(0, 28) + ' ' + Math.round(len / 1024));
    }
    const dm = {};
    for (const m of code0.matchAll(/<img(?![^>]*\swidth=)[^>]*?\ssrc="(https?:[^"]+)"/g)) { let u = m[1]; for (const [a, b] of sw) if (u === a) u = b; if (!dm[u]) dm[u] = await dimsOf(u); }
    let n = 0;
    const tf = code => {
      let c = code, ch = 0;
      for (const [a, b] of sw) if (c.includes(a)) { c = c.split(a).join(b); ch++; }
      c = c.replace(/<img(?![^>]*\swidth=)([^>]*?)\ssrc="(https?:[^"]+)"/g, (all, pre, u) => { const d = dm[u]; if (!d) return all; ch++; return '<img width="' + d[0] + '" height="' + d[1] + '"' + pre + ' src="' + u + '"'; });
      n = ch; return ch ? c : null;
    };
    if (!sw.length && !Object.keys(dm).length) { log.push('nothing'); return log.join(' '); }
    window.__devOnly = false; window.__r = [];
    await abjRec(+id, tf, id + '-img2-20261223');
    log.push('changes ' + n + ' ' + window.__r.join(';'));
    return log.join(' ');
  };
})();
