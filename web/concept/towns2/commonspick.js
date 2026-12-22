// Photo picker helpers for town pages. Run on a commons.wikimedia.org tab:
//   eval(await (await fetch('https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/main/web/concept/towns2/commonspick.js?nc='+Date.now())).text())
// abjCands(key, cats, queries, mustRegex) -> window.__C[key] = [{t, w, h, th}] (files >= window.__minW wide)
// abjSheet(key, from, n) -> draws a contact sheet of thumbnails with index numbers for screenshots.
(function () {
  window.__C = window.__C || {}; window.__minW = window.__minW || 1200;
  const API = '/w/api.php?format=json&origin=*&';
  const j = async q => (await fetch(API + q)).json();
  async function catFiles(cat) {
    const out = []; let cont = '';
    for (let i = 0; i < 3; i++) {
      const r = await j('action=query&list=categorymembers&cmtype=file&cmlimit=200&cmtitle=' + encodeURIComponent('Category:' + cat) + cont);
      (r.query ? r.query.categorymembers : []).forEach(m => out.push(m.title));
      if (!r.continue) break; cont = '&cmcontinue=' + encodeURIComponent(r.continue.cmcontinue);
    }
    return out;
  }
  async function search(q) {
    const r = await j('action=query&list=search&srnamespace=6&srlimit=100&srsearch=' + encodeURIComponent(q));
    return r.query ? r.query.search.map(s => s.title) : [];
  }
  async function info(titles) {
    const out = [];
    for (let i = 0; i < titles.length; i += 50) {
      const r = await j('action=query&prop=imageinfo&iiprop=size|url|mime&iiurlwidth=320&titles=' + encodeURIComponent(titles.slice(i, i + 50).join('|')));
      for (const p of Object.values((r.query && r.query.pages) || {})) {
        const ii = p.imageinfo && p.imageinfo[0]; if (!ii || !/jpeg|png|webp/.test(ii.mime)) continue;
        out.push({ t: p.title, w: ii.width, h: ii.height, th: ii.thumburl });
      }
    }
    return out;
  }
  window.abjCands = async function (key, cats, queries, must) {
    const seen = new Set(), titles = [];
    const add = l => l.forEach(t => { if (!seen.has(t)) { seen.add(t); titles.push(t); } });
    for (const c of cats || []) add(await catFiles(c));
    for (const q of queries || []) add(await search(q));
    const re = must ? new RegExp(must, 'i') : null;
    let list = await info(titles.filter(t => !re || re.test(t)));
    list = list.filter(x => x.w >= window.__minW && x.w >= x.h * 0.6 && !/map|plan|logo|coat of arms|diagram|\.svg/i.test(x.t));
    list.sort((a, b) => titles.indexOf(a.t) - titles.indexOf(b.t));
    window.__C[key] = list; return key + ' ' + list.length;
  };
  window.abjSheet = async function (key, from, n) {
    const L = (window.__C[key] || []).slice(from, from + n);
    document.body.style.margin = 0; document.body.innerHTML = '<div id=sh style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));width:100vw;box-sizing:border-box;gap:4px;padding:4px;background:#fff;font:10px/1.2 sans-serif"></div>';
    const sh = document.getElementById('sh');
    L.forEach((x, i) => { const d = document.createElement('div'); d.innerHTML = '<img src="' + x.th + '" style="width:100%;height:92px;object-fit:cover;display:block"><div style="height:13px;overflow:hidden;white-space:nowrap">' + (from + i) + ' ' + x.t.replace(/^File:/, '').replace(/</g, '') + '</div>'; sh.appendChild(d); });
    window.scrollTo(0, 0);
    await Promise.all([...sh.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 8000); })));
    return L.length;
  };
  window.abjNames = (key, idx) => idx.map(i => { const x = window.__C[key][i]; return i + ' ' + x.w + ' ' + encodeURIComponent(x.t.replace(/^File:/, '')).replace(/%/g, '@'); }).join(' || ');
})();
