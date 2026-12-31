/* 31 Dec 2026: the scanner learns the appliances page (scale drawing, menu and footer links), the booking form button fix and the two newest test pages.
   healthAppl(code) -> new code, null if not the record or already done. */
window.healthAppl = o => {
  if (!/ hdfit:\[/.test(o) || / qbfit:\[/.test(o)) return null;
  const one = (s, a, b) => { if (s.split(a).length !== 2) throw 'anchor ' + a.slice(0, 50); return s.replace(a, () => b); };
  let c = one(o, "'/playrooms-peterborough','/trade'];", "'/playrooms-peterborough','/trade','/kitchen-appliances-peterborough'];");
  c = one(c, "var DEVP=[", "var DEVP=['/kitchen-appliances-peterborough-dev-a6w2','/meet-the-team-dev-m3k8',");
  c = one(c, "(!!d.querySelector('.mm-x a[href=\"/trade\"]')&&", "(!!d.querySelector('.mm-x a[href=\"/trade\"]')&&!!d.querySelector('.mm-x a[href=\"/kitchen-appliances-peterborough\"]')&&!!d.querySelector('.ft a[href=\"/kitchen-appliances-peterborough\"]')&&");
  c = one(c, " hdfit:['", " qbfit:['Booking form buttons may stick out on laptops','biz','Low','The third button can poke past the edge of the form.','Run abjTf1231b from web/concept/fix_1231b.js on the page.'],\n hdfit:['");
  c = one(c, "P.hdfit=!d.querySelector(", "P.qbfit=!d.querySelector('#kc form.qb')||[...d.querySelectorAll('style')].some(s=>s.textContent.includes('qbfit'));P.hdfit=!d.querySelector(");
  c = one(c, "if(P.hdfit===false)add(", "if(P.qbfit===false)add('qbfit',P.url,'button style not found');\n  if(P.hdfit===false)add(");
  return c.split('Home bars, libraries, playrooms or trade missing').join('Home bars, libraries, playrooms, appliances or trade missing');
};
