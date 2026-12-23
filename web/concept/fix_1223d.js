/* fix_1223d.js (23 Dec 2026): "Large HTML" fix.
   Blocks of CSS/JS that are identical on many pages are served once from jsDelivr (web/shared/<sha10>.css|js,
   exact byte copies of the live inline blocks, checked by SHA-256 before use) instead of being inlined on every page.
   <style>X</style> -> <link rel="stylesheet" href=...>, <script>X</script> -> <script src=...></script>
   (same place in the page, so load order is unchanged). Optional: csso-minify the inline styles that are left
   (restructure off, so rules are never merged or reordered). Needs abjrec.js. */
(function () {
  const REF = 'bd96df6';
  const IDS = ['2bfcc52aca.css', 'd7b4fe9cf7.css', '76c987a096.css', '936df0c1b9.js', '90c9e0cb61.js', 'fab9015c28.css',
    '96afe67833.css', 'e3183c9d0a.css', '031cc3c4e4.css', '0a9281a89e.css', '335c3b0a45.css', 'c7893ea56d.js'];
  const base = 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@' + REF + '/web/shared/';
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
  let SH = null;
  async function shared() {
    if (SH) return SH;
    const out = [];
    for (const f of IDS) {
      const t = await (await fetch(base + f, { cache: 'no-store' })).text();
      if (!(await sha(t)).startsWith(f.split('.')[0])) throw 'hash mismatch ' + f;
      out.push({ f, t, css: f.endsWith('.css'), url: base + f });
    }
    return (SH = out);
  }
  async function csso() {
    if (window.csso) return window.csso;
    await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/csso@5.0.5/dist/csso.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return window.csso;
  }
  window.abjSlimPage = async function (id, opt) {
    opt = opt || {};
    const S = await shared(); const C = opt.minify ? await csso() : null;
    let n = 0, saved = 0;
    const tf = code => {
      let c = code;
      for (const b of S) {
        let i;
        while ((i = c.indexOf(b.t)) >= 0) {
          const tag = b.css ? 'style' : 'script';
          const open = c.lastIndexOf('<' + tag, i), gt = c.indexOf('>', open);
          const close = '</' + tag + '>';
          if (open < 0 || gt + 1 !== i || c.substr(i + b.t.length, close.length).toLowerCase() !== close) break;
          const attrs = c.slice(open + tag.length + 1, gt).trim();
          if (!b.css && /\bsrc=/.test(attrs)) break;
          const rep = b.css ? '<link rel="stylesheet" href="' + b.url + '">' : '<script src="' + b.url + '"' + (attrs ? ' ' + attrs : '') + '></script>';
          saved += (i + b.t.length + close.length - open) - rep.length;
          c = c.slice(0, open) + rep + c.slice(i + b.t.length + close.length); n++;
        }
      }
      if (C) c = c.replace(/<style([^>]*)>([\s\S]*?)<\/style>/g, (m, a, css) => {
        if (css.length < 2000) return m;
        let o; try { o = C.minify(css, { restructure: false }).css; } catch (e) { return m; }
        if (!o || o.length >= css.length) return m;
        saved += css.length - o.length; n++; return '<style' + a + '>' + o + '</style>';
      });
      return c === code ? null : c;
    };
    window.__r = [];
    await abjRec(+id, tf, id + '-slim-20261223');
    return 'n ' + n + ' saved ' + Math.round(saved / 1024) + 'k ' + (window.__r || []).join(';');
  };
})();
