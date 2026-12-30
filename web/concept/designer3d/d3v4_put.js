/* Designer v4 + service-page card (29 Dec 2026). Run in a Tilda tab after abjrec.js.
   d3Page(fromCode): designer page code = live code with the designer block swapped. d3Card(code, cardHtml): replaces the ABJ D3CTA block and puts it straight after the "Find your style" section. */
window.d3Page = (live, block) => { const a = live.indexOf('<!-- ABJ DESIGNER3D -->'), e = '<!-- /ABJ DESIGNER3D -->', b = live.indexOf(e); if (a < 0 || b < a) throw 'no designer block'; return live.slice(0, a) + block.trim() + live.slice(b + e.length); };
window.d3Card = (code, card) => {
  const e = '<!-- /ABJ D3CTA -->', a = code.indexOf('<!-- ABJ D3CTA -->'), b = code.indexOf(e); if (a < 0 || b < a) throw 'no card';
  const old = code.slice(a, b + e.length), extra = [...old.matchAll(/<script src="[^"]+"[^>]*><\/script>/g)].map(m => m[0]).filter(s => !/d3play\.js/.test(s));
  const pick = re => (old.match(re) || ['', ''])[1]; card = card.replace('{{H2}}', () => pick(/<h2>([\s\S]*?)<\/h2>/)).replace('{{NOTE}}', () => pick(/class="d3c-n">([\s\S]*?)<\/p>/)); if (/\{\{|<h2><\/h2>|d3c-n"><\/p>/.test(card)) throw 'no heading or note';
  const css = [...old.matchAll(/<link rel="stylesheet"[^>]*>/g)].map(m => m[0]).join('\n'); card = card.replace('<style id="d3p-css">', css + '\n<style id="d3p-css">'); /* the card's base styles come from a shared file */
  let c = code.slice(0, a) + code.slice(b + e.length), i = c.indexOf('id="kc-styles"'); if (i < 0) throw 'no styles section';
  const x = c.indexOf('</section>', i); if (x < 0) throw 'no end'; const at = x + 10;
  return c.slice(0, at) + '\n' + card.trim().replace('</section>\n<!-- /ABJ D3CTA -->', extra.join('\n') + '\n</section>\n<!-- /ABJ D3CTA -->') + c.slice(at);
};
