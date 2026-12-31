/* 31 Dec 2026: appliances page, brand block. One box per brand (the old pairs left a stray "AND" on phones).
   Official logo files go inside the <li> as <img alt="Brand"> once ABJ supplies them. */
window.abjTfBrands = c => {
  const a = '<div class="facts"><span><b>Bosch</b> and <b>Neff</b></span><span><b>Siemens</b> and <b>AEG</b></span><span><b>Samsung</b> and <b>Rangemaster</b></span><span>Other makes on request</span></div>';
  if (c.includes('class="brg"')) return null; if (c.split(a).length !== 2) return null;
  const css = '<style>#kc .brg{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--hair);border:1px solid var(--hair)}#kc .brg li{margin:0;padding:0 10px;height:96px;display:flex;align-items:center;justify-content:center;background:#F8F5EF;font:400 27px/1 var(--serif,"Cormorant Garamond",serif);color:var(--ink);text-align:center}#kc .brg li:before{content:none}#kc .brg img{max-width:76%;max-height:38px;width:auto;height:auto;object-fit:contain}#kc .brn{margin:14px 0 0;font:500 11.5px/1.5 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}@media(max-width:760px){#kc .brg{margin-top:28px}#kc .brg li{height:72px;padding:0 4px;font-size:clamp(16.5px,4.7vw,21px)}#kc .brg img{max-height:28px;max-width:82%}#kc .brn{font-size:11px}}</style>';
  const li = ['Bosch', 'Neff', 'Siemens', 'AEG', 'Samsung', 'Rangemaster'].map(b => '<li>' + b + '</li>').join('');
  return c.replace(a, () => css + '<ul class="brg" aria-label="Appliance brands we supply">' + li + '</ul><p class="brn">Other makes on request</p>');
};
