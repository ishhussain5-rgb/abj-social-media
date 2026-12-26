/* Town rewrite. rwHash(text) keys the old text node; rwApply(code, map) swaps text nodes {hash:new}, keeps the finance sentence, rebuilds FAQPage JSON-LD.
   Returns null when nothing in this record matches; matched hashes are added to rwApply.hit (a Set). */
(function () {
  const ta = document.createElement('textarea');
  const dec = s => { ta.innerHTML = s; return ta.value; };
  const nz = s => dec(s).replace(/\s+/g, ' ').trim();
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const FIN = 'Interest-free finance is available on projects over £6,000 with a 50% deposit, subject to status.';
  window.rwHash = s => { s = s.replace(/\s+/g, ' ').trim(); let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  window.rwApply = function (code, map) {
    const hit = window.rwApply.hit = window.rwApply.hit || new Set(); let n = 0;
    const parts = code.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->)/i);
    for (let i = 0; i < parts.length; i += 2) {
      parts[i] = parts[i].replace(/>([^<>]+)(?=<)/g, (m, t) => {
        const o = nz(t); if (!o) return m; const h = rwHash(o); const v = map[h]; if (v == null) return m;
        hit.add(h); n++;
        const a = t.match(/^\s*/)[0], b = t.match(/\s*$/)[0];
        return '>' + a + esc(v) + (o.endsWith(FIN) && !v.includes(FIN) ? ' ' + FIN : '') + b;
      });
    }
    let out = parts.join('');
    /* FAQ schema from the visible questions */
    if (n && /"FAQPage"/.test(out)) {
      const qs = [...out.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)].map(x => [nz(x[1].replace(/<[^>]+>/g, ' ')), nz(x[2].replace(/<[^>]+>/g, ' '))]).filter(x => x[0] && x[1]);
      if (!qs.length) throw 'no visible FAQs';
      let done = 0;
      out = out.replace(/(<script[^>]*application\/ld\+json[^>]*>)([\s\S]*?)(<\/script>)/gi, (m, a, j, b) => {
        if (!/"FAQPage"/.test(j)) return m;
        const o = JSON.parse(j); const list = Array.isArray(o) ? o : (o['@graph'] || [o]);
        const f = list.find(x => x['@type'] === 'FAQPage'); if (!f) return m;
        f.mainEntity = qs.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })); done++;
        return a + JSON.stringify(o).replace(/</g, '\\u003c') + b;
      });
      if (!done) throw 'FAQ schema not rebuilt';
    }
    return n ? out : null;
  };
})();
