/* "One team runs the whole job" band under the intro on kitchen pages (31 Dec 2026). oneCall(code, key). Every page has its own wording.
   Facts from the site's own FAQ: removal, plumbing, electrics, gas, plastering and flooring can be arranged and are priced on the quote; swatches come with the surveyor. */
window.OC = {
  kitchens: ['One number to ring', 'We line up the trades, so you don’t have to', 'Each job below can go on your quote with its own price. Your surveyor brings the colours to you as well.'],
  design: ['After the drawing', 'The design is only half of it', 'Tick what else the room needs and we put it in order, so nobody is waiting for anybody. Finishes come to your home to try in your own light.'],
  shaker: ['Beyond the cabinets', 'From bare wall to last brass handle', 'Older houses often need more than a new kitchen. We can bring in the other trades too, and the surveyor brings colour swatches to the first visit.'],
  handleless: ['A clean finish', 'Clean lines need everything behind them right', 'Sockets, pipes and lighting have to be in place first. Let us arrange that part, and see the finishes at home before you choose.']
};
window.oneCall = (c, key) => {
  if (c.includes('id="kc-oc"') || !OC[key]) return null;
  const a = '<section class="sty"', n = c.split(a).length - 1; if (n < 1) throw 'sty anchor ' + n;
  const [k, h, p] = OC[key], I = ['Old kitchen out', 'Plumbing', 'Electrics', 'Gas', 'Plastering', 'Flooring'];
  const css = '<style>#kc .oc{background:#EDE5DA;padding:clamp(28px,4.6vh,46px) 0}#kc .oc .g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:18px clamp(28px,5vw,90px);align-items:center}#kc .oc h2{margin:10px 0 0;font-size:clamp(25px,2.2vw,34px);line-height:1.18}#kc .oc p{margin:0;max-width:62ch}#kc .oc ul{grid-column:1/-1;list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border-top:1px solid rgba(14,27,26,.2)}#kc .oc li{padding:14px 10px 0 0;font:500 14.5px/1.35 var(--sans);color:#0E1B1A;white-space:nowrap}#kc .oc li:before{content:"";display:inline-block;width:7px;height:7px;margin-right:10px;background:#C9A96E;transform:rotate(45deg) translateY(-1px)}@media (max-width:900px){#kc .oc{padding:28px 0}#kc .oc .g{grid-template-columns:minmax(0,1fr);gap:10px}#kc .oc ul{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:6px}#kc .oc li{padding:11px 0 0;font-size:15px}}</style>';
  const s = '<!-- ABJ ONECALL -->' + css + '<section class="oc" id="kc-oc" aria-label="' + h.replace(/"/g, '') + '"><div class="w g"><div class="rv"><span class="kick">' + k + '</span><h2>' + h + '</h2></div><p class="rv">' + p + '</p><ul class="rv">' + I.map(x => '<li>' + x + '</li>').join('') + '</ul></div></section><!-- /ABJ ONECALL -->\n';
  return c.replace(a, () => s + a);
};
