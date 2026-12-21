/* Town pages go-live helper (21 Dec 2026). Run in the Tilda projects tab (tilda.cc/projects/?projectid=6121364)
   after abjrec.js. Nothing secret lives here: the quick form key stays in the page code it is copied from.
   abjTW.imgs(slug, list)  list: [{k:'HERO', file:'X.jpg', w:1680, q:.74, cap:'...'}, ...] (+ og:true on one item)
       Commons API -> canvas -> webp (OG: 1200x630 jpeg) -> Tilda uploader (in a hidden editor iframe).
       Map kept in IndexedDB abj_towns/<slug>-imgs (survives reloads).
   abjTW.go(slug, {commit, title, descr})  builds the page from web/concept/towns2/<slug>.html @commit:
       placeholders filled, quick form + its style copied from live Whittlesey (491021303), page duplicated from it,
       settings (title, description, SEO/OG, address, canonical, OG image), HEAD breadcrumb + twitter tags,
       record saved (backup in abj_svc_bak via abjRec) and that one page published. Returns the new page id. */
(function () {
  const W = ms => new Promise(r => setTimeout(r, ms));
  const BASE = 491021303, PROJ = 6121364, SITE = 'https://abjkitchensandbedrooms.co.uk/';
  const db = (mode, fn) => new Promise((res, rej) => { const o = indexedDB.open('abj_towns', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv');
    o.onsuccess = () => { const t = o.result.transaction('kv', mode); const q = fn(t.objectStore('kv')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }; o.onerror = () => rej(o.error); });
  const get = k => db('readonly', s => s.get(k)).then(v => v ? JSON.parse(v) : null);
  const put = (k, v) => db('readwrite', s => s.put(JSON.stringify(v), k));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const strip = v => (v || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  async function frame(url, test) {
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:-3000px;top:0;width:1200px;height:800px';
    f.src = url; document.body.appendChild(f);
    for (let i = 0; i < 80; i++) { await W(500); try { if (test(f.contentWindow)) return f; } catch (e) {} }
    f.remove(); throw 'frame not ready ' + url;
  }
  async function upload(w, blob, name, type) {
    const id = 'abjtu' + Math.floor(Math.random() * 1e9); const d = w.document; const inp = d.createElement('input'); inp.type = 'hidden'; inp.id = id; d.body.appendChild(inp);
    let url = null, err = null; w.TUWidget.init(inp).done(o => { url = o && o.tuInfo && o.tuInfo.cdnUrl; }).fail(e => { err = String(e); });
    w['tu_' + id].addFile(new w.File([blob], name, { type }));
    for (let i = 0; i < 90 && !url && !err; i++) await W(500);
    inp.remove(); if (!url) throw 'upload failed ' + name + ' ' + err; return url;
  }
  async function commons(file) {
    const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1920&titles=' + encodeURIComponent('File:' + file);
    const p = Object.values((await (await fetch(api)).json()).query.pages)[0];
    if (!p.imageinfo) throw 'no file ' + file;
    const ii = p.imageinfo[0], em = ii.extmetadata || {};
    const bm = await createImageBitmap(await (await fetch(ii.thumburl, { mode: 'cors' })).blob());
    return { bm, page: ii.descriptionurl, artist: strip(em.Artist && em.Artist.value), lic: strip(em.LicenseShortName && em.LicenseShortName.value), licurl: strip(em.LicenseUrl && em.LicenseUrl.value) };
  }
  window.abjTW = {
    get, put,
    async imgs(slug, list) {
      const fr = await frame('/page/?pageid=' + BASE + '&projectid=' + PROJ, w => typeof w.TUWidget !== 'undefined' && w.document.body);
      const w = fr.contentWindow; const map = (await get(slug + '-imgs')) || { order: [] }; const log = [];
      try {
        for (const it of list) {
          if (map[it.k]) { log.push(it.k + ' kept'); continue; }
          const c = await commons(it.file);
          // Encode under 100 kB (the site health checker's limit): step the quality down, then the width.
          // Heroes keep their quality (Ish kept full-quality heroes in Nov): they aim for 230 kB and never go below q0.56.
          const hero = it.k === 'HERO', lim = hero ? 230000 : 100000, minW = hero ? 1600 : 720, minQ = hero ? 0.56 : 0.5;
          let tw = Math.min(it.w || 1100, c.bm.width), th, blob, q;
          for (;;) {
            th = Math.round(c.bm.height * tw / c.bm.width);
            const cv = new OffscreenCanvas(tw, th); const x = cv.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c.bm, 0, 0, tw, th);
            q = it.q || 0.74; blob = await cv.convertToBlob({ type: 'image/webp', quality: q });
            while (blob.size > lim && q > minQ) { q = Math.round((q - 0.06) * 100) / 100; blob = await cv.convertToBlob({ type: 'image/webp', quality: q }); }
            if (blob.size <= lim || tw <= minW) break;
            tw = Math.max(minW, Math.round(tw * 0.86));
          }
          const url = await upload(w, blob, slug + '-' + it.k.toLowerCase() + '-' + tw + '.webp', 'image/webp');
          map[it.k] = { url, w: tw, h: th, kb: Math.round(blob.size / 1024), cap: it.cap, page: c.page, artist: c.artist, lic: c.lic, licurl: c.licurl };
          if (!map.order.includes(it.k)) map.order.push(it.k);
          if (it.og && !map.OG) {
            const sh = Math.round(c.bm.width * 630 / 1200), sy = Math.max(0, Math.round((c.bm.height - sh) * (it.ogy == null ? 0.45 : it.ogy)));
            const oc = new OffscreenCanvas(1200, 630); const ox = oc.getContext('2d'); ox.imageSmoothingQuality = 'high';
            if (sh <= c.bm.height) ox.drawImage(c.bm, 0, sy, c.bm.width, sh, 0, 0, 1200, 630);
            else { const sw = Math.round(c.bm.height * 1200 / 630); ox.drawImage(c.bm, Math.round((c.bm.width - sw) / 2), 0, sw, c.bm.height, 0, 0, 1200, 630); }
            const ob = await oc.convertToBlob({ type: 'image/jpeg', quality: 0.84 });
            map.OG = { url: await upload(w, ob, 'og-abj-' + slug + '.jpg', 'image/jpeg') };
          }
          await put(slug + '-imgs', map);
          log.push(it.k + ' ' + tw + 'x' + th + ' ' + Math.round(blob.size / 1024) + 'k');
        }
      } finally { fr.remove(); }
      return log.join(' | ');
    },
    async build(slug, commit) {
      const map = await get(slug + '-imgs'); if (!map) throw 'no images for ' + slug;
      // raw.githubusercontent, not jsDelivr: jsDelivr refuses commits once the repo passes 50 MB
      let m = await (await fetch('https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/' + commit + '/web/concept/towns2/' + slug + '.html', { cache: 'no-store' })).text();
      if (!m.includes('<main>')) throw 'html not found';
      for (const k of map.order) m = m.split('{{' + k + '}}').join(map[k].url);
      const used = map.order.filter(k => m.includes(map[k].url) || k === 'HERO');
      const cr = used.map(k => { const x = map[k]; return '<a href="' + esc(x.page) + '" target="_blank" rel="noopener">' + esc(x.cap).replace(/'/g, '&rsquo;') + '</a>' + (x.artist ? ' by ' + esc(x.artist) : '') + ' (' + (x.licurl ? '<a href="' + esc(x.licurl) + '" target="_blank" rel="noopener">' + esc(x.lic) + '</a>' : esc(x.lic)) + ')'; }).join('; ');
      m = m.replace('{{CREDITS}}', cr);
      const base = Object.entries(await abjCode(BASE)).filter(([k]) => k !== '_title')[0][1];
      const bs = base.indexOf('<section class="bk"'), be = base.indexOf('</section>', bs), bsec = base.slice(bs, be);
      const form = bsec.slice(bsec.indexOf('<form class="qb"'), bsec.indexOf('</form>') + 7);
      const qs = base.lastIndexOf('<style', bs), qstyle = base.slice(qs, base.indexOf('</style>', qs) + 8);
      if (!form.startsWith('<form') || !qstyle.includes('.qb')) throw 'form/style not found in base';
      m = m.replace('{{QBSTYLE}}', qstyle).replace('{{QBFORM}}', form);
      if (/\{\{[A-Z0-9]+\}\}/.test(m)) throw 'placeholder left: ' + m.match(/\{\{[A-Z0-9]+\}\}/)[0];
      if (m.includes('Photos from Wikimedia Commons: .')) throw 'no credits';
      const a = base.indexOf('<style id="abj-town-'), b = base.indexOf('</main>') + 7; if (a < 0) throw 'base marker';
      let code = base.slice(0, a) + m.trim() + base.slice(b);
      code = code.replace(/<!-- ABJ [^(]*\(DEV, new standard\)/, '<!-- ABJ ' + slug + ' (DEV, new standard)');
      if ((code.match(/<h1/g) || []).length !== 1) throw 'h1 count';
      if (/href="[^"]*-dev-[^"]*"/.test(code)) throw 'dev link';
      return { code, og: map.OG && map.OG.url };
    },
    async go(slug, o) {
      const { code, og } = await this.build(slug, o.commit);
      const done = (await get('live')) || {};
      if (done[slug]) throw slug + ' already live as ' + done[slug];
      // 1 duplicate
      const id = await new Promise(res => td__ajax({ url: '/projects/submit/', dataToSend: { comm: 'dublicatepage', pageid: BASE, csrf: getCSRF() }, ui: { ctext: 'dup' }, onSuccess: a => res(a), onError: () => res('err') }));
      if (!(+id > 0)) throw 'duplicate failed ' + id;
      done[slug] = +id; await put('live', done);
      // 2 settings
      td__showform__EditPageSettings(+id); let f = null;
      for (let i = 0; i < 30 && !f; i++) { await W(500); f = document.querySelector('#popup_pagesettings #formpageedit'); }
      if (!f) throw 'settings form';
      await W(800);
      const url = SITE + 'fitted-kitchens-bedrooms-' + slug;
      const set = (n, v) => { const e = f.querySelector('[name="' + n + '"]'); if (!e) throw 'field ' + n; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
      set('title', o.title); set('descr', o.descr); set('meta_title', o.title); set('meta_descr', o.descr); set('fb_title', o.title); set('fb_descr', o.descr);
      set('alias', 'fitted-kitchens-bedrooms-' + slug); set('link_canonical', url); if (og) set('fb_img', og);
      const btn = [...document.querySelectorAll('#popup_pagesettings .js-ps-popup-submit')].find(b => b.offsetParent) || document.querySelector('#popup_pagesettings .js-ps-popup-submit');
      btn.click(); await W(3500);
      try { closepopup(); } catch (e) {}
      // 3 HEAD code
      const hf = await frame('/projects/editheadcode/?projectid=' + PROJ + '&pageid=' + id, w => w.ace && w.document.querySelector('.ace_editor'));
      const hw = hf.contentWindow, nm = o.title.replace(/ \| ABJ$/, '');
      const head = '<!-- ABJ ' + nm.replace(/&/g, 'and') + ': breadcrumb (Service and FAQ schema are in the page block) -->\n<script type="application/ld+json">' +
        JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: nm, item: url }] }) +
        '</script>\n<meta name="twitter:title" content="' + esc(o.title) + '">\n<meta name="twitter:description" content="' + esc(o.descr) + '">\n';
      hw.ace.edit(hw.document.querySelector('.ace_editor')).setValue(head, -1);
      [...hw.document.querySelectorAll('textarea')].filter(t => /ABJ |BreadcrumbList/.test(t.value)).forEach(t => { t.value = head; });
      hw.document.querySelector('.js-btn-save').click(); await W(3000); hf.remove();
      // 4 record + publish
      window.__devOnly = false; window.__r = [];
      await abjRec(+id, old => old.includes('<main>') ? code : null, slug + '-golive-' + new Date().toISOString().slice(0, 10).replace(/-/g, ''));
      const r = window.__r.join(';');
      if (!/saved pub/.test(r)) throw 'save/publish: ' + r;
      return id + ' ' + r;
    },
    // Re-encode a live page's photos under 100 kB: same Commons files, new uploads, URLs swapped in the saved record
    // (abjRec backs the old record up first). keys: which photos (default: every one over 100 kB).
    async relight(slug, id, keys) {
      const map = await get(slug + '-imgs'); if (!map) throw 'no images for ' + slug;
      keys = keys || map.order.filter(k => map[k] && map[k].kb > (k === 'HERO' ? 250 : 98));
      if (!keys.length) return 'nothing over 100 kB';
      const old = {}, list = [];
      for (const k of keys) { const h = map[k]; old[k] = h; list.push({ k, file: decodeURIComponent(h.page.split('/File:')[1]).replace(/_/g, ' '), w: k === 'HERO' ? 1680 : 1100, q: k === 'HERO' ? 0.6 : 0.7, cap: h.cap }); delete map[k]; }
      await put(slug + '-imgs', map);
      try { await this.imgs(slug, list); }
      catch (e) { const m2 = (await get(slug + '-imgs')) || map; for (const k of keys) if (!m2[k]) m2[k] = old[k]; await put(slug + '-imgs', m2); throw e; }
      const nm = await get(slug + '-imgs'); const swaps = keys.map(k => [old[k].url, nm[k].url]);
      window.__devOnly = false; window.__r = [];
      await abjRec(+id, code => { let c = code, n = 0; for (const [a, b] of swaps) if (c.includes(a)) { c = c.split(a).join(b); n++; } return n ? c : null; }, slug + '-relight-' + new Date().toISOString().slice(0, 10).replace(/-/g, ''));
      return keys.map(k => k + ' ' + old[k].kb + '>' + nm[k].kb + 'k').join(' ') + ' | ' + window.__r.join(';');
    },
    rehero(slug, id) { return this.relight(slug, id, ['HERO']); },
    async checkSettings(id) {
      td__showform__EditPageSettings(+id); let f = null;
      for (let i = 0; i < 30 && !f; i++) { await W(500); f = document.querySelector('#popup_pagesettings #formpageedit'); }
      await W(800); const g = n => (f.querySelector('[name="' + n + '"]') || {}).value || '';
      const out = [g('alias'), g('link_canonical').split('/').pop(), g('meta_title').slice(0, 40), g('fb_img').split('/').pop()].join(' | ');
      try { closepopup(); } catch (e) {} return out;
    }
  };
})();
