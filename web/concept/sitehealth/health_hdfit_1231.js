/* 31 Dec 2026: the scanner checks the header keeps to one line (hdfit CSS present). healthHdfit(code) -> new code, null if not the record or already done. */
window.healthHdfit = o => {
  if (!/ hbro:\[/.test(o) || / hdfit:\[/.test(o)) return null;
  const one = (s, a, b) => { if (s.split(a).length !== 2) throw 'anchor ' + a.slice(0, 50); return s.replace(a, () => b); };
  let c = one(o, " hbro:['", " hdfit:['Header may wrap onto two lines','biz','Medium','On laptops the menu, phone number and design visit button can break onto a second line.','Run abjTfHdFit from web/concept/fix_1231.js on the page.'],\n hbro:['");
  c = one(c, "P.hbro=!d.querySelector('#kc-hd')||", "P.hdfit=!d.querySelector('#kc-hd a.hbro')||[...d.querySelectorAll('style')].some(s=>s.textContent.includes('hdfit'));P.hbro=!d.querySelector('#kc-hd')||");
  c = one(c, "if(P.hbro===false)add(", "if(P.hdfit===false)add('hdfit',P.url,'one-line header style not found');\n  if(P.hbro===false)add(");
  return c;
};
