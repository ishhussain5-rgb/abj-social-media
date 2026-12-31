/* 31 Dec 2026 (Ish: yes): one pass over every live page. abjTf1231b(code) -> newCode|null
   1 menu row: + Appliances (short names on phones so five fit on one line)   2 footer, Rooms column: + Kitchen appliances
   3 booking form: the buttons stay inside the form at 1101-1559 px (they poked 8-49 px out; sideways scroll on /pl /lt /ru). */
window.QBFIT = '/*qbfit*/@media(min-width:1101px) and (max-width:1559px){#kc form.qb .acts{flex-wrap:wrap;gap:8px}#kc form.qb .acts .bt{flex:1 1 auto;padding-left:10px;padding-right:10px;letter-spacing:.06em;font-size:11px;min-width:0;white-space:nowrap}}/*mmx5*/@media(max-width:760px){#kc .mm .mm-x a{font-size:10.5px;letter-spacing:.03em}#kc .mm .mm-x a span{display:none}}';
window.abjTf1231b = c => {
  if (!c.includes('/*hdfit*/') || c.includes('/*qbfit*/')) return null;
  const one = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) throw 'anchor ' + n + ' ' + a.slice(0, 60); return s.replace(a, () => b); };
  let o = one(c, '<a href="/home-bars-peterborough">Home bars</a><a href="/home-libraries-peterborough">Home libraries</a><a href="/playrooms-peterborough">Playrooms</a><a href="/trade">Trade</a></div>', '<a href="/home-bars-peterborough"><span>Home </span>bars</a><a href="/home-libraries-peterborough">Libraries</a><a href="/playrooms-peterborough">Playrooms</a><a href="/kitchen-appliances-peterborough">Appliances</a><a href="/trade">Trade</a></div>');
  o = one(o, '<li><a href="/kitchen-fitters-peterborough">Kitchen fitters</a></li>', '<li><a href="/kitchen-fitters-peterborough">Kitchen fitters</a></li><li><a href="/kitchen-appliances-peterborough">Kitchen appliances</a></li>');
  const i = o.indexOf('/*hdfit*/'), j = o.indexOf('</style>', i); if (i < 0 || j < 0) throw 'hdfit style';
  /* translated pages have longer button text: no upper limit there */
  const q = /(Zadzwo\u0144|Skambinti|\u041f\u043e\u0437\u0432\u043e\u043d\u0438\u0442\u044c) 01733/.test(o) ? window.QBFIT.replace(' and (max-width:1559px)', '') : window.QBFIT;
  return o.slice(0, j) + q + o.slice(j);
};
window.run1231b = async function (ids, tag, W = 10) {
  const q = [...ids]; window.__r = []; window.__done = false; window.__devOnly = false; window.__t0 = Date.now();
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) await abjRec(String(q.shift()), abjTf1231b, tag); }));
  window.__done = true;
};
