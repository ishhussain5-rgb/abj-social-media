/* Town page fixes after the 23 Dec 2026 site health scan. Run on the Tilda projects tab after towngo.js + abjrec.js.
   abjTownFix(slug, id, o) does, for one live town page, with a single publish at the end:
   1. Page settings: shorter meta description (all town pages) and a shorter title when it is over 60 characters;
      head code (breadcrumb + X card) rebuilt to match.
   2. Hero over 200 kB: re-encoded from the same Commons file at the same width (aim 200 kB, min quality 0.5; Ish OK'd 23 Dec);
      kept as it was if the new file is not smaller.
   3. Record: the "What we make" index kept every photo twice in the HTML (phone thumbs + desktop preview). The preview
      is now built from the thumbs by the page script, so each photo is in the HTML once. width/height added to <img> tags.
   Old record backed up by abjRec; old settings/head in IndexedDB abj_towns 'fix1223-before-<slug>'.
   abjTownFixAll(list) runs a list, resumable (done map in abj_towns 'townfix__done'). */
(function () {
  const W = ms => new Promise(r => setTimeout(r, ms));
  const SITE = 'https://abjkitchensandbedrooms.co.uk/';
  const post = async (u, b) => (await fetch(u, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' }, body: Object.entries(b).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&') })).text();
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const OLDJS = "P=document.querySelectorAll('#kc .tw-pv img');if(!A.length||!P.length)return;";
  const NEWJS = "F=document.querySelector('#kc .tw-pv');if(F&&!F.querySelector('img'))A.forEach(function(a,i){var m=a.querySelector('img');if(m){var p=document.createElement('img');p.alt='';p.loading='lazy';p.src=m.getAttribute('src');if(!i)p.className='on';F.appendChild(p)}});var P=document.querySelectorAll('#kc .tw-pv img');if(!A.length||!P.length)return;";
  const FIG = /<figure class="tw-pv rv" aria-hidden="true">(?:<img[^>]*>)+<\/figure>/;
  const dims = window.__abjDims = window.__abjDims || {};
  const getDims = url => dims[url] ? Promise.resolve(dims[url]) : new Promise(res => { const im = new Image(); im.onload = () => { dims[url] = [im.naturalWidth, im.naturalHeight]; res(dims[url]); }; im.onerror = () => res(null); im.src = url; setTimeout(() => res(null), 15000); });
  let TW2 = null;
  async function tw2() {
    if (TW2) return TW2;
    let s = await (await fetch('https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/main/web/concept/towns2/towngo.js?nc=' + Date.now())).text();
    const a = 'lim = hero ? 230000 : 100000, minW = hero ? 1600 : 720, minQ = hero ? 0.56 : 0.5';
    if (!s.includes(a)) throw 'towngo encoder line changed';
    s = s.replace(a, 'lim = hero ? 200000 : 100000, minW = hero ? 1366 : 720, minQ = hero ? 0.5 : 0.5').replace('window.abjTW = {', 'window.abjTW2 = {');
    eval(s); TW2 = window.abjTW2; return TW2;
  }
  const descr = n => 'Bespoke kitchens, wardrobes, bedrooms and media walls for ' + n + ' homes. Made in Peterborough, fitted by our own team. Free design visit.';
  window.abjTownFix = async function (slug, id, o) {
    o = o || {}; const log = [];
    // 1 settings
    td__showform__EditPageSettings(+id); let f = null;
    for (let i = 0; i < 30 && !f; i++) { await W(500); f = document.querySelector('#popup_pagesettings #formpageedit'); }
    if (!f) throw 'settings form'; await W(800);
    const val = n => (f.querySelector('[name="' + n + '"]') || {}).value;
    const before = { title: val('title'), descr: val('descr'), meta_title: val('meta_title'), meta_descr: val('meta_descr'), fb_title: val('fb_title'), fb_descr: val('fb_descr') };
    const m = /^(?:Fitted )?Kitchens, Wardrobes & Bedrooms (.+) \| ABJ$/.exec(before.title || '');
    if (!m) { try { closepopup(); } catch (e) {} throw 'title not standard: ' + before.title; }
    const n = m[1];
    let title = 'Fitted Kitchens, Wardrobes & Bedrooms ' + n + ' | ABJ'; if (title.length > 60) title = 'Kitchens, Wardrobes & Bedrooms ' + n + ' | ABJ';
    const d = descr(n);
    const set = (k, v) => { const e = f.querySelector('[name="' + k + '"]'); if (!e) throw 'field ' + k; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    set('title', title); set('meta_title', title); set('fb_title', title); set('descr', d); set('meta_descr', d); set('fb_descr', d);
    const btn = [...document.querySelectorAll('#popup_pagesettings .js-ps-popup-submit')].find(b => b.offsetParent) || document.querySelector('#popup_pagesettings .js-ps-popup-submit');
    btn.click(); await W(3500); try { closepopup(); } catch (e) {}
    // head
    const j = JSON.parse(await post('/projects/get/getheadcode/', { comm: 'getheadcode', projectid: '6121364', pageid: String(id), csrf: getCSRF() }));
    const ta = document.createElement('textarea'); ta.innerHTML = j.page.headcode; const oldHead = ta.value;
    await abjTW.put('fix1223-before-' + slug, { id, settings: before, head: oldHead });
    if (/BreadcrumbList/.test(oldHead) && oldHead.length < 2000) {
      const nm = title.replace(/ \| ABJ$/, ''), url = SITE + 'fitted-kitchens-bedrooms-' + slug;
      const head = '<!-- ABJ ' + nm.replace(/&/g, 'and') + ': breadcrumb (Service and FAQ schema are in the page block) -->\n<script type="application/ld+json">' +
        JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: nm, item: url }] }) +
        '</script>\n<meta name="twitter:title" content="' + esc(title) + '">\n<meta name="twitter:description" content="' + esc(d) + '">\n';
      const r = await post('/projects/submit/', { comm: 'editpageheadcode', projectid: '6121364', pageid: String(id), headcode: head, csrf: getCSRF() });
      log.push('head ' + r.trim().slice(0, 4));
    } else log.push('head kept');
    log.push('title ' + title.length + ' descr ' + d.length);
    // 2 hero
    const swaps = []; let map = await abjTW.get(slug + '-imgs');
    if (map && map.HERO && map.HERO.kb > 200 && map.HERO.page) {
      const old = map.HERO; const T = await tw2(); await abjTW.put('fix1223-hero-' + slug, old);
      delete map.HERO; await abjTW.put(slug + '-imgs', map);
      try { await T.imgs(slug, [{ k: 'HERO', file: decodeURIComponent(old.page.split('/File:')[1]).replace(/_/g, ' '), cap: old.cap, w: old.w || 1680, q: 0.6 }]); }
      catch (e) { const m2 = (await abjTW.get(slug + '-imgs')) || map; m2.HERO = old; await abjTW.put(slug + '-imgs', m2); throw 'hero ' + e; }
      map = await abjTW.get(slug + '-imgs');
      if (map.HERO.kb >= old.kb) { log.push('hero kept ' + old.kb + 'k (new ' + map.HERO.kb + 'k)'); map.HERO = old; await abjTW.put(slug + '-imgs', map); }
      else { swaps.push([old.url, map.HERO.url]); log.push('hero ' + old.kb + '>' + map.HERO.kb + 'k'); }
    }
    // 3 record
    const byUrl = {}; if (map) for (const k of Object.keys(map)) { const v = map[k]; if (v && v.url && v.w) byUrl[v.url] = [v.w, v.h]; }
    const cobj = await abjCode(+id) || {}; const code0 = Object.keys(cobj).filter(k => k !== '_title').map(k => String(cobj[k])).join('\n'); const srcs = [...new Set([...code0.matchAll(/<img[^>]*?\ssrc="([^"]+)"/g)].map(x => x[1]))];
    for (const s of srcs) { let u = s; for (const [a, b] of swaps) if (u === a) u = b; if (!byUrl[u] && /^https?:/.test(u)) await getDims(u); }
    let heroSwapped = false; const oldHero = swaps.length ? (await abjTW.get('fix1223-hero-' + slug)) : null;
    const tf = code => {
      let c = code, ch = 0;
      for (const [a, b] of swaps) for (const d of ['static.tildacdn.com', 'static.tildacdn.one', 'static.tildacdn.net']) { const v = a.replace(/static\.tildacdn\.(com|one|net)/, d); if (c.includes(v)) { c = c.split(v).join(b); ch++; heroSwapped = true; } }
      if (FIG.test(c) && c.includes(OLDJS)) { c = c.replace(FIG, '<figure class="tw-pv rv" aria-hidden="true"></figure>').replace(OLDJS, NEWJS); ch++; }
      c = c.replace(/<img(?![^>]*\swidth=)([^>]*?)\ssrc="([^"]+)"/g, (all, pre, u) => { const dm = byUrl[u] || dims[u]; if (!dm) return all; ch++; return '<img width="' + dm[0] + '" height="' + dm[1] + '"' + pre + ' src="' + u + '"'; });
      if (window.abjHubLink) { const h = window.abjHubLink(c); if (h) { c = h; ch++; } }
      return ch ? c : null;
    };
    window.__devOnly = false; window.__r = [];
    await abjRec(+id, tf, slug + '-fix-20261223');
    let r = window.__r.join(';');
    if (swaps.length && !heroSwapped) { const m3 = await abjTW.get(slug + '-imgs'); m3.HERO = oldHero; await abjTW.put(slug + '-imgs', m3); r += ' | hero not found in record, map restored'; }
    if (!/saved pub/.test(r)) { const q = await post('/page/publish/', { comm: 'pagepublish', pageid: String(id), csrf: getCSRF(), returnjson: 'yes' }); r += ' | settings-only pub ' + q.includes('publishonepage'); }
    return log.join(', ') + ' | ' + r;
  };
  window.abjTownFixAll = async function (list) {
    const out = window.__fixlog = window.__fixlog || [];
    for (const [slug, id] of list) {
      const done = (await abjTW.get('townfix__done')) || {}; if (done[slug]) continue;
      try { const r = await abjTownFix(slug, id); out.push(slug + ': ' + r); done[slug] = 1; await abjTW.put('townfix__done', done); }
      catch (e) { out.push(slug + ' ERR ' + String(e).slice(0, 140)); }
      await W(1200);
    }
    out.push('ALL done');
  };
})();
