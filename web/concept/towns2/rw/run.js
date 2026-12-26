/* Load in the Tilda tab opened with #RW<keys>. runB(slugs, tag, dry, workers): applies window.BT[slug] to page PK[slug][0]. Misses land in window.__m. */
(() => {
  const frag = (location.hash.startsWith('#RW') ? location.hash : '#' + (performance.getEntriesByType('navigation')[0].name.split('#')[1] || '')).slice(3);
  window.PK = JSON.parse(atob(frag.replace(/-/g, '+').replace(/_/g, '/')));
  const so = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { try { return so.call(this, k, v); } catch (e) {} };
  window.runB = async function (list, tag, dry, W = 5) {
    const q = [...list]; window.__r = []; window.__m = {}; window.__done = false; window.__devOnly = false;
    const work = async () => { while (q.length && !window.__stop) { const s = q.shift(); const [pid, k] = PK[s]; const m = {}; for (const i in BT[s]) m[k[i]] = BT[s][i];
      const hit = new Set(); await abjRec(pid, c => { rwApply.hit = hit; return rwApply(c, m); }, tag, dry);
      const miss = Object.keys(BT[s]).filter(i => !hit.has(k[i])); if (miss.length) window.__m[s] = miss; } };
    await Promise.all(Array.from({ length: W }, work)); window.__done = true;
  };
})();
