/* 23 Dec 2026 small fixes from the site health scan. Load in a tilda.cc tab after abjrec.js and towngo.js. */
window.abjSmallFix = async function () {
  const L = await abjTW.get('live'), out = [];
  const rep = (a, b) => c => c.includes(a) ? c.split(a).join(b) : null;
  const jobs = [
    [L['stafford'], rep('Old town houses, <em>family homes</em>', 'Tudor timber, <em>family homes</em>'), 'stafford-h2'],
    [L['wallingford'], rep('Old town houses, <em>family homes</em>', 'Brick and timber, <em>riverside homes</em>'), 'wallingford-h2'],
    [L['long-sutton'], rep('Brick and rendered buildings on the east side of the Market Place, Long Sutton, with the church spire behind', 'Buildings on the east side of Long Sutton Market Place, with the church spire behind'), 'long-sutton-alt'],
    [30601906, rep('Sage green fitted wardrobes and shelving built under a sloping loft ceiling, made to measure in our Peterborough workshop', 'Sage green fitted wardrobes under a sloping loft ceiling, made in our Peterborough workshop'), 'home-alt'],
    [L['yaxley'], rep('class="yx-cr"', 'class="yx-cr tw-cr"'), 'yaxley-cr'],
    [491021303, rep('class="wh-cr"', 'class="wh-cr tw-cr"'), 'whittlesey-cr'],
  ];
  for (const [id, tf, tag] of jobs) {
    if (!id) { out.push(tag + ': no id'); continue; }
    window.__devOnly = false; window.__r = [];
    try { await abjRec(+id, tf, tag + '-20261223'); out.push(tag + ' ' + window.__r.join(';')); } catch (e) { out.push(tag + ' ERR ' + e); }
  }
  return out.join(' | ');
};
