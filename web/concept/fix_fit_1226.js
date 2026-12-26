/* fit-1226 (26 Dec 2026, Ish approved): adds towns2/fit_1226.css once to the record that holds the booking section.
   Needs abjRec and window.FIT (the css text). fitRun(ids, dry) -> window.__r */
window.fitTf = c => {
  if (!/class="bk"/.test(c)) return null;
  const css = '<style>/*fit-1226*/' + FIT.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n+/g, '\n').trim() + '</style>';
  const old = /\n?<style>\/\*fit-1226\*\/[\s\S]*?<\/style>/;
  return old.test(c) ? c.replace(old, () => '\n' + css) : c.replace(/\s*$/, () => '\n' + css);
};
window.fitRun = (ids, dry) => { const q = ids.slice(); window.__r = []; window.__fin = 0;
  Promise.all([...Array(5)].map(async () => { while (q.length) await abjRec(q.shift(), window.fitTf, 'fit-20261226', dry); })).then(() => window.__fin = 1); };
