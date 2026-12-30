/* 30 Dec 2026: the scanner checks the BROCHURE button in the header. healthHbro(code) -> new code, null if not the record or already done. */
window.healthHbro = o => {
  if (!/ navnew:\[/.test(o) || / hbro:\[/.test(o)) return null;
  const one = (s, a, b) => { if (s.split(a).length !== 2) throw 'anchor ' + a.slice(0, 50); return s.replace(a, () => b); };
  let c = one(o, " navnew:['", " hbro:['Brochure button missing from the header','biz','Low','Visitors would struggle to find the brochure.','Run abjTfHdr from web/concept/fix_1230c.js on the page.'],\n navnew:['");
  c = one(c, "P.navNew=!d.querySelector('#kc-hd')||", "P.hbro=!d.querySelector('#kc-hd')||d.querySelectorAll('#kc-hd a.hbro').length===1;P.navNew=!d.querySelector('#kc-hd')||");
  c = one(c, "if(P.navNew===false)add(", "if(P.hbro===false)add('hbro',P.url,'header button not found');\n  if(P.navNew===false)add(");
  return c;
};
