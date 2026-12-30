/* 30 Dec 2026: town pages without their own brochure offered the bedroom catalogue ("bedrooms" is in every town address).
   They now fall through to the main ABJ brochure. Towns with their own brochure are caught earlier and do not change. */
window.abjTf1230b = c => {
  const a = '\nelse if(/media-wall|alcove', g = '\nelse if(/fitted-kitchens-bedrooms-/.test(lp)&&!tw){}';
  if (c.includes(g) || c.split(a).length !== 2) return null;
  return c.replace(a, () => g + a);
};
window.run1230b = async function (ids, tag, W = 8) {
  const q = [...ids]; window.__r = []; window.__done = false; window.__devOnly = false; window.__t0 = Date.now();
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) await abjRec(String(q.shift()), abjTf1230b, tag); }));
  window.__done = true;
};
