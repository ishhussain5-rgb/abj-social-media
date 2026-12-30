/* 30 Dec 2026 (Ish: "put the link on the header and nicely please"): brochure button in the site header, on computers and phones.
   abjTfHdr(code) adds it; abjTf1230c = header button + the town page brochure rule (fix_1230b.js), so pages are republished once. */
window.abjTfHdr = c => {
  if (!c.includes('id="kc-hd"') || c.includes('class="hbro"')) return null;
  const a = '<div class="hr"><a class="ph"', n = c.split(a).length - 1; if (n !== 1) throw 'header anchor ' + n;
  const css = '<style>#kc .hd .hr .hbro{position:relative;display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px 0 12px;background:#C9A96E;color:#0E1B1A;border:1px solid #C9A96E;border-radius:2px;letter-spacing:.1em;text-transform:uppercase;font-weight:600;white-space:nowrap;transition:background .3s,color .3s}#kc .hd .hr .hbro:after{content:"";position:absolute;inset:-5px 0}#kc .hd .hr .hbro svg{width:15px;height:15px;flex:none;stroke:currentColor}@media (hover:hover){#kc .hd .hr .hbro:hover{background:#F3EEE6;color:#0E1B1A}}@media (max-width:1279px) and (min-width:761px){#kc .hd .hr .hbro{padding:0 11px 0 10px}}@media (max-width:760px){#kc .hd .hr{gap:14px}#kc .hd .hr .hbro{height:34px;padding:0 11px 0 9px;gap:7px;font-size:11px;letter-spacing:.06em}#kc .hd .hr .hbro svg{width:14px;height:14px}}</style>';
  const link = '<a class="hbro" href="https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@3a7025f/brochures/abj-brochure.pdf" target="_blank" rel="noopener" data-bro="abj-brochure" aria-label="Brochure: open the ABJ brochure (PDF)"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.2C10 4.7 7 4.2 3 4.5v13.8c4-.3 7 .2 9 1.7 2-1.5 5-2 9-1.7V4.5c-4-.3-7 .2-9 1.7zM12 6.2V20"/></svg>Brochure</a>';
  return c.replace(a, () => css + '<div class="hr">' + link + '<a class="ph"');
};
window.abjTf1230c = c => { const h = abjTfHdr(c) || c, b = (window.abjTf1230b && abjTf1230b(h)) || h; return b === c ? null : b; };
window.run1230c = async function (ids, tag, W = 8) {
  const q = [...ids]; window.__r = []; window.__done = false; window.__devOnly = false; window.__t0 = Date.now();
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) await abjRec(String(q.shift()), abjTf1230c, tag); }));
  window.__done = true;
};
