/* 23 Dec 2026 afternoon: scan 73/100 -> fixes. Load in a tilda.cc projects tab after abjrec.js and towns2/towngo.js.
   - abjShrink(url): re-encode one live image under 98 kB (same width if possible, never below minW) and upload it to
     the Tilda CDN; cached in IndexedDB abj_towns 'shrink-map' so every page gets the same new file.
   - abjTownPass(slug, id): town page in one save: Commons photos over 100 kB re-made from the Commons original
     (heroes only if over 250 kB: Ish keeps full-quality heroes), shared ABJ photos swapped for the slim copies,
     "door samples" -> "door swatches", the Cambourne/Houghton Regis H2.
   - abjPagePass(id, rules): any other page: every image over 100 kB in its record slimmed, plus text rules. */
(function () {
  const W = ms => new Promise(r => setTimeout(r, ms));
  const PROJ = 6121364, BASE = 491021303;
  let FR = null;
  async function frameW() {
    if (FR && FR.contentWindow && FR.contentWindow.TUWidget) return FR.contentWindow;
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:-3000px;top:0;width:1200px;height:800px';
    f.src = '/page/?pageid=' + BASE + '&projectid=' + PROJ; document.body.appendChild(f);
    for (let i = 0; i < 80; i++) { await W(500); try { if (f.contentWindow.TUWidget && f.contentWindow.document.body) { FR = f; return f.contentWindow; } } catch (e) {} }
    f.remove(); throw 'upload frame not ready';
  }
  async function upload(blob, name) {
    const w = await frameW();
    const id = 'abjtu' + Math.floor(Math.random() * 1e9); const d = w.document; const inp = d.createElement('input'); inp.type = 'hidden'; inp.id = id; d.body.appendChild(inp);
    let url = null, err = null; w.TUWidget.init(inp).done(o => { url = o && o.tuInfo && o.tuInfo.cdnUrl; }).fail(e => { err = String(e); });
    w['tu_' + id].addFile(new w.File([blob], name, { type: 'image/webp' }));
    for (let i = 0; i < 90 && !url && !err; i++) await W(500);
    inp.remove(); if (!url) throw 'upload failed ' + name + ' ' + err; return url;
  }
  const keyOf = u => u.replace(/^https?:\/\//, '').replace(/abj-social-media@[0-9a-f]+\//, 'abj-social-media@X/').replace(/static\.tildacdn\.(com|one|net)/, 'static.tildacdn.X');
  window.abjShrink = async function (url, o) {
    o = o || {}; const lim = o.lim || 98 * 1024, minW = o.minW || 900, minQ = o.minQ || 0.5;
    const map = (await abjTW.get('shrink-map')) || {}; const k = keyOf(url);
    if (map[k]) return map[k];
    const src = await (await fetch(url, { cache: 'no-store' })).blob();
    if (src.size <= 100 * 1024) { map[k] = { url, kb: Math.round(src.size / 1024), same: 1 }; await abjTW.put('shrink-map', map); return map[k]; }
    const bm = await createImageBitmap(src);
    let tw = Math.min(o.w || bm.width, bm.width), th, blob, q;
    for (;;) {
      th = Math.round(bm.height * tw / bm.width);
      const cv = new OffscreenCanvas(tw, th); const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bm, 0, 0, tw, th);
      q = 0.8; blob = await cv.convertToBlob({ type: 'image/webp', quality: q });
      while (blob.size > lim && q > minQ) { q = Math.round((q - 0.05) * 100) / 100; blob = await cv.convertToBlob({ type: 'image/webp', quality: q }); }
      // soft: a faint blur (invisible once the browser scales the photo) cuts WebP size far more than lower quality does
      for (const b of (o.soft || [])) { if (blob.size <= lim) break; x.clearRect(0, 0, tw, th); x.filter = 'blur(' + b + 'px)'; x.drawImage(bm, 0, 0, tw, th); x.filter = 'none'; blob = await cv.convertToBlob({ type: 'image/webp', quality: q }); }
      if (blob.size <= lim || tw <= minW) break;
      tw = Math.max(minW, Math.round(tw * 0.9));
    }
    if (blob.size > 100 * 1024 && !(o.best && blob.size < src.size * o.best)) { map[k] = { url, kb: Math.round(blob.size / 1024), failed: 1 }; await abjTW.put('shrink-map', map); return map[k]; }
    const name = (url.split('/').pop().split('?')[0].replace(/\.(webp|jpe?g|png)$/i, '')).slice(0, 60) + '-s' + tw + '.webp';
    const nu = await upload(blob, name);
    map[k] = { url: nu, w: tw, h: th, kb: Math.round(blob.size / 1024), q, from: Math.round(src.size / 1024) };
    await abjTW.put('shrink-map', map);
    return map[k];
  };
  const SHARED = /https:\/\/cdn\.jsdelivr\.net\/gh\/ishhussain5-rgb\/abj-social-media@[0-9a-f]+\/media\/premium\/(media_kc-handleless-l|abj-w-shaker-corner|abj-w-grey-woodgrain|abj-w-walnut-hinged-mirror|media_kc-kr-dining-l|abj-w-white-wall-bedroom)\.webp/g;
  async function sharedSwaps(code) {
    const urls = [...new Set(code.match(SHARED) || [])], out = [];
    for (const u of urls) { const r = await abjShrink(u, { minW: 900 }); if (r.url !== u) out.push([u, r.url]); }
    return out;
  }
  const TEXT = [[/door samples/g, () => 'door swatches'], [/New homes, (<em>)?made your own/g, (m, e) => '%T new homes, ' + (e || '') + 'made your own']];
  window.abjTownPass = async function (slug, id, name) {
    const log = [slug];
    const map = await abjTW.get(slug + '-imgs');
    let cswaps = [];
    if (map) {
      const keys = map.order.filter(k => map[k] && map[k].kb > (k === 'HERO' ? 250 : 98));
      if (keys.length) {
        const old = {}, list = [];
        for (const k of keys) { const h = map[k]; old[k] = h; list.push({ k, file: decodeURIComponent(h.page.split('/File:')[1]).replace(/_/g, ' '), w: k === 'HERO' ? 1680 : 1100, q: k === 'HERO' ? 0.6 : 0.7, cap: h.cap }); delete map[k]; }
        await abjTW.put(slug + '-imgs', map);
        try { await abjTW.imgs(slug, list); }
        catch (e) { const m2 = (await abjTW.get(slug + '-imgs')) || map; for (const k of keys) if (!m2[k]) m2[k] = old[k]; await abjTW.put(slug + '-imgs', m2); log.push('imgs ERR ' + e); }
        const nm = await abjTW.get(slug + '-imgs');
        for (const k of keys) if (nm[k] && nm[k].url !== old[k].url) { cswaps.push([old[k].url, nm[k].url]); log.push(k + ' ' + old[k].kb + '>' + nm[k].kb); }
      }
    }
    const o = await abjCode(+id) || {}; const code0 = Object.keys(o).filter(k => k !== '_title').map(k => String(o[k])).join('\n');
    const sw = await sharedSwaps(code0); if (sw.length) log.push('shared ' + sw.length);
    let n = 0;
    const tf = code => {
      let c = code, ch = 0;
      for (const [a, b] of cswaps) for (const d of ['static.tildacdn.com', 'static.tildacdn.one', 'static.tildacdn.net']) { const v = a.replace(/static\.tildacdn\.(com|one|net)/, d); if (c.includes(v)) { c = c.split(v).join(b); ch++; } }
      for (const [a, b] of sw) if (c.includes(a)) { c = c.split(a).join(b); ch++; }
      for (const [rx, f] of TEXT) { const m = c.match(rx); if (m) { ch += m.length; c = c.replace(rx, (...g) => f(...g).replace('%T', name)); } }
      n = ch; return ch ? c : null;
    };
    if (!cswaps.length && !sw.length && !TEXT.some(([rx]) => { rx.lastIndex = 0; return rx.test(code0); })) { log.push('nothing'); return log.join(' '); }
    window.__devOnly = false; window.__r = [];
    await abjRec(+id, tf, slug + '-scanfix-20261223');
    log.push('changes ' + n + ' ' + window.__r.join(';'));
    return log.join(' ');
  };
  window.abjPagePass = async function (id, rules) {
    const o = await abjCode(+id) || {}; const code0 = Object.keys(o).filter(k => k !== '_title').map(k => String(o[k])).join('\n');
    // hero images (fetchpriority="high") keep their quality
    const urls = [...new Set([...code0.matchAll(/<img[^>]*>/gi)].map(m => m[0]).filter(t => !/fetchpriority="high"/i.test(t)).map(t => (t.match(/\ssrc="(https:\/\/(?:static\.tildacdn\.(?:com|one|net)|cdn\.jsdelivr\.net)\/[^"]+\.(?:webp|jpe?g|png))"/i) || [])[1]).filter(Boolean).concat(code0.match(SHARED) || []))];
    const sw = [], log = [id];
    for (const u of urls) {
      let len = 0; try { const r = await fetch(u, { method: 'HEAD', cache: 'no-store' }); len = +r.headers.get('content-length') || 0; } catch (e) {}
      if (len && len <= 100 * 1024) continue;
      const r = await abjShrink(u, { minW: 900 });
      if (r.url !== u) { sw.push([u, r.url]); log.push(u.split('/').pop().slice(0, 30) + ' ' + (r.from || '?') + '>' + r.kb); } else if (r.failed) log.push('FAILED ' + u.split('/').pop());
    }
    let n = 0;
    const tf = code => { let c = code, ch = 0; for (const [a, b] of sw) if (c.includes(a)) { c = c.split(a).join(b); ch++; } for (const [rx, f] of (rules || [])) { const m = c.match(rx); if (m) { ch += m.length; c = c.replace(rx, f); } } n = ch; return ch ? c : null; };
    window.__devOnly = false; window.__r = [];
    await abjRec(+id, tf, id + '-scanfix-20261223');
    log.push('changes ' + n + ' ' + window.__r.join(';'));
    return log.join(' ');
  };
})();
