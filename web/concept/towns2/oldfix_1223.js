/* 23 Dec 2026: the 19 older location pages (original set + Whittlesey + Yaxley) still share sentences with each other.
   abjOldPlan() finds every sentence used on more than one of them and plans a page-only version (town name worked in);
   abjOldApply(slug) writes it to the live record (sentences split by inline tags are skipped and logged).
   Load in a tilda.cc tab after abjrec.js. Facts and figures are untouched. */
(function () {
  const IDS = { 'stamford': 150457663, 'bourne': 150783143, 'oundle': 150775693, 'market-deeping': 150780073, 'ely': 150786283, 'st-ives': 150785703, 'huntingdon': 150784883, 'spalding': 150784123, 'wisbech': 150786943, 'oakham': 204575403, 'cambridge': 241181303, 'grantham': 150787653, 'kettering': 381513103, 'corby': 381513003, 'st-neots': 381512903, 'march-whittlesey-chatteris': 381737503, 'yaxley': 491101903, 'whittlesey': 491021303, 'kings-lynn': 381738003 };
  const NAME = { 'stamford': 'Stamford', 'bourne': 'Bourne', 'oundle': 'Oundle', 'market-deeping': 'Market Deeping', 'ely': 'Ely', 'st-ives': 'St Ives', 'huntingdon': 'Huntingdon', 'spalding': 'Spalding', 'wisbech': 'Wisbech', 'oakham': 'Oakham', 'cambridge': 'Cambridge', 'grantham': 'Grantham', 'kettering': 'Kettering', 'corby': 'Corby', 'st-neots': 'St Neots', 'march-whittlesey-chatteris': 'March', 'yaxley': 'Yaxley', 'whittlesey': 'Whittlesey', 'kings-lynn': 'King\u2019s Lynn' };
  const PROT = /^(Interest-free finance is available|AB Joinery|Ideal Sales|Finance is available|The rate offered|Photos from Wikimedia|How finance works)/;
  const sents = html => {
    const d = new DOMParser().parseFromString('<div>' + html + '</div>', 'text/html');
    d.querySelectorAll('script,style,form,.fin,.ft').forEach(x => x.remove());
    const out = new Set();
    d.querySelectorAll('p,li,h1,h2,h3,dd,dt,blockquote,figcaption,summary,span,b,small').forEach(el => {
      if (el.querySelector('p,li,div')) return;
      el.textContent.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/).forEach(z => { z = z.trim(); if (z.split(' ').length >= 3 && /[.!?]$/.test(z) && !PROT.test(z)) out.add(z); });
    });
    return out;
  };
  const PRE = ['For %s homes, ', 'In %s, ', 'For %s, '];
  const lc = s => /^(I|ABJ|We’re|Peterborough|Brassey|Our|Call)\b/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
  function localise(z, t, i) {
    const end = z.slice(-1), body = z.slice(0, -1), w = z.split(' ').length;
    if (end === '?') return body + ((/ in /.test(body) && w <= 5) ? ' from ' : ' in ') + t + '?';
    if (/your home/.test(body)) return body.replace('your home', 'your ' + t + ' home') + end;
    if (/^We /.test(body)) return 'In ' + t + ', we ' + body.slice(3) + end;
    if (w <= 6 && !/ in /.test(body)) return body + ' in ' + t + end;
    if (/^Call 01733 686767/.test(body)) return body.replace('Call 01733 686767', 'From ' + t + ', call 01733 686767') + end;
    return PRE[i % PRE.length].replace('%s', t) + lc(body) + end;
  }
  const rx = z => new RegExp(z.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/’/g, '(?:’|&rsquo;)').replace(/‘/g, '(?:‘|&lsquo;)').replace(/&/g, '(?:&|&amp;)').replace(/–/g, '(?:–|&ndash;)').replace(/—/g, '(?:—|&mdash;)').replace(/£/g, '(?:£|&pound;)').replace(/é/g, '(?:é|&eacute;)').replace(/ /g, '(?:\\s|&nbsp;)+'), 'g');
  const esc = s => s.replace(/&(?!amp;|rsquo;|lsquo;|ndash;|mdash;|pound;|eacute;|nbsp;)/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&rdquo;');
  window.abjOldPlan = async function () {
    const S = {}, C = {};
    for (const [s, id] of Object.entries(IDS)) {
      const o = await abjCode(id) || {}; const html = Object.keys(o).filter(k => k !== '_title').map(k => String(o[k])).join('\n');
      S[s] = [...sents(html)]; S[s].forEach(z => { C[z] = (C[z] || 0) + 1; });
    }
    const plan = {};
    for (const s of Object.keys(IDS)) { let i = 0; plan[s] = S[s].filter(z => C[z] > 1).map(z => [z, localise(z, NAME[s], i++)]); }
    window.__oldplan = plan; return plan;
  };
  window.abjOldApply = async function (s) {
    const P = window.__oldplan[s]; let found = 0, miss = [];
    const tf = code => { let c = code, ch = 0; for (const [z, n] of P) { const r = rx(z); if (r.test(c)) { c = c.replace(rx(z), () => esc(n)); ch++; } } return ch ? c : null; };
    // count across all records first (for the log)
    const o = await abjCode(IDS[s]) || {}; const all = Object.keys(o).filter(k => k !== '_title').map(k => String(o[k])).join('\n');
    for (const [z] of P) { if (rx(z).test(all)) found++; else miss.push(z.slice(0, 50)); }
    window.__devOnly = false; window.__r = [];
    await abjRec(IDS[s], tf, s + '-oldunique-20261223');
    return s + ' ' + found + '/' + P.length + ' ' + window.__r.join(';') + (miss.length ? ' | missed: ' + miss.join(' / ') : '');
  };
})();
