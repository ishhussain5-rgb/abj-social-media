/* 1 Jan 2027 (Ish: yes): one pass over every live page. abjTf0101(code, pid, UP) -> newCode|null
   customer street names out of text, addresses and file names; new brochure files; repeated cost lines reworded; cropped photos without old graphics; /offers wording; Lithuanian phone buttons. */
window.PIN0101 = { bro: '46a881f', ph: '46a881f7abf5577bc0ccfc0a291b9fc785342c1a', sh: 'add524f3ce11edd0ed31b94637b37471119a1540' };
window.STREET = [
  ['/case-study-kings-road-kitchen-peterborough', '/case-study-open-plan-kitchen-peterborough'],
  ['/project-media-walls-park-road-peterborough', '/project-media-walls-peterborough'],
  ['Bar wall from the Kings Road kitchen', 'Dark bar wall with lit shelves'],
  ['Kings Road Kitchen Case Study, Peterborough', 'Open-Plan Kitchen Case Study, Peterborough'],
  ['Kings Road Project: Open-Plan', 'Open-Plan'], ['Kings Road project: open-plan', 'Open-plan'],
  ['Kings Road Project: Handleless', 'Handleless'],
  ['The Kings Road kitchen in brief', 'This kitchen in brief'], ['Kings Road in photos', 'The finished kitchen in photos'],
  ['See the Kings Road kitchen in 20 seconds', 'See this kitchen in 20 seconds'], ['Play the Kings Road kitchen video', 'Play the kitchen video'],
  ['Video of the Kings Road open-plan', 'Video of an open-plan'], ['Case study: Kings Road kitchen', 'Case study: open-plan kitchen'],
  ['Project: Kings Road kitchen, Peterborough', 'Project: open-plan kitchen, Peterborough'],
  ['ABJ kitchen on Kings Road, Peterborough', 'ABJ kitchen in Peterborough'],
  ['Kings Road kitchen', 'Open-plan kitchen'], ['Kings Road photo gallery', 'Kitchen photo gallery'], ['Kings Road open-plan', 'Open-plan'],
  ['>Kings Road project</a> in Peterborough', '>open-plan kitchen project</a> in Peterborough'],
  ['on Kings Road, Peterborough', 'in Peterborough'], ['Kings Road, Peterborough', 'Peterborough'], ['ABJ Kings Road case study', 'ABJ open-plan kitchen case study'],
  ['case studies (kings-road, handleless)', 'case studies (open plan, handleless)'], ['pages/kings-road.html', 'pages/case-study'], ['project-park-road.html', 'project-media-walls'],
  ['Media Walls Project, Park Road, Peterborough', 'Media Walls Project in Peterborough'], ['Two Bespoke Media Walls, Park Road, Peterborough', 'Two Bespoke Media Walls, Peterborough'],
  ['on Park Road, Peterborough', 'in Peterborough'], ['The Park Road project in brief', 'The project in brief'], ['Park Road in photos', 'Both media walls in photos'],
  ['Park Road photo gallery', 'Media wall photo gallery'], ['Park Road media walls', 'Media walls'], ['Park Road, Peterborough', 'Peterborough']];
window.streetOut = c => {
  for (const [a, b] of STREET) c = c.split(a).join(b);
  return c.replace(/abj-social-media@[0-9a-f]{7,40}\/projects\/park-road\/park-road-/g, 'abj-social-media@' + PIN0101.ph + '/projects/media-walls/media-walls-');
};
const Q_A = 'Your exact price comes with your 3D design after a free home visit.', Q_B = 'A guide worked out from our recent quotes, not a quote.', Q_C = 'A guide based on recent quotes, not a quote.',
  Q_D = /A rough guide worked out from our recent quotes for fitted furniture we(?:&rsquo;|’)ve made and fitted, not a quote\./g, Q_E = 'Book a visit or send a few photos on WhatsApp.', Q_F = 'We measure the room and talk through what you want.';
window.LINES = {
  73195791: [[Q_A, 'We confirm the real price with your 3D design, once we have measured the wall.'], [Q_B, 'Based on panelling we have priced recently. It is a guide, not a quote.']],
  73279037: [[Q_A, 'The firm figure follows your free visit and 3D design.'], [Q_C, 'Guide figures from media walls we have quoted recently, not an offer.']],
  73279381: [[Q_A, 'You get the actual price with the 3D drawing, after we have been to measure.'], [Q_B, 'Drawn from office furniture we have quoted lately, as a guide only.'], [Q_D, 'A rough idea taken from office furniture we have made before. It is not a quote.']],
  73280437: [[Q_A, 'Once we have measured and drawn it in 3D, you will have the exact figure.'], [Q_C, 'A starting point based on wardrobes we have priced lately. Your quote may differ.']],
  73297273: [[Q_A, 'After a free visit we draw the kitchen in 3D and price that exact design.'], [Q_C, 'Guide only: it comes from kitchens we have quoted recently.']],
  73297487: [[Q_A, 'We visit free of charge, draw the room in 3D, then give you the final price.'], [Q_C, 'Figures are a guide, taken from bedrooms we have priced recently.']],
  73340083: [[Q_A, 'The final figure is set once your hallway has been measured and drawn in 3D.'], [Q_B, 'Taken from recent hallway jobs to give you a feel for cost, not a fixed price.'], [Q_D, 'A rough idea based on hallway furniture we have built, rather than a quote.']],
  73372439: [[Q_A, 'A free visit and a 3D drawing turn this into a firm price.'], [Q_B, 'These come from storage we have quoted recently and are only a guide.'], [Q_D, 'Think of this as a rough range, based on storage we have made and fitted.']],
  152105513: [[Q_A, 'We price the finished 3D design, which follows a free visit to your bathroom.'], [Q_B, 'A ballpark from recent bathroom furniture quotes, not the final price.'], [Q_D, 'This is a rough range from bathroom units we have made, not a set price.']],
  377674203: [[Q_A, 'Sloping rooms need measuring first, so the firm price comes with the 3D design.'], [Q_C, 'An estimate from recent loft and eaves jobs, not a quote.']],
  377674303: [[Q_A, 'We measure under the stairs for free, then price the 3D design.'], [Q_B, 'A ballpark based on under-stairs jobs we have priced. Treat it as a guide.'], [Q_D, 'A rough range, judged from under-stairs storage we have already fitted.']],
  377674503: [[Q_A, 'The exact figure arrives with your 3D design, once the opening has been measured.'], [Q_C, 'An estimate from sliding wardrobes we have quoted recently, for guidance only.'], ['Send a photo of the wall on WhatsApp or book a visit.', 'WhatsApp us a picture of the opening, or arrange for us to measure it.']],
  377674603: [[Q_A, 'Your final price is worked out from the 3D design we draw after visiting you.'], [Q_C, 'A guide built from walk-in wardrobes we have priced before, not a final figure.']],
  377674903: [[Q_A, 'Alcoves are rarely square, so we measure for free before giving you the final price.'], [Q_B, 'Guide only, based on alcove units we have quoted in recent months.'], [Q_D, 'This rough range comes from alcove units we have already made and fitted.']],
  389698703: [[Q_A, 'The price you pay is set from your own 3D design, following a free visit.'], [Q_F, 'We take the sizes and go through your ideas with you.']],
  73545333: [[Q_B, 'Worked out from recent worktop prices. Yours will be quoted separately.']],
  381512303: [[Q_E, 'Pick a time for a visit, or WhatsApp us some photos of the room.']],
  381737303: [[Q_E, 'Choose a visit date, or send your kitchen photos by WhatsApp.']],
  381737403: [[Q_E, 'Arrange a visit, or message us a few pictures on WhatsApp first.']],
  389763803: [[Q_E, 'Ask for a visit, or show us the kitchen in photos on WhatsApp.']],
  383065903: [[Q_F, 'We measure up and find out how you cook and what you need.']],
  383066003: [[Q_F, 'We measure the wall and ask about your TV, fire and sockets.'], ['Everything is made to your room in our own workshop.', 'Your media wall is built to size in our Peterborough workshop.']],
  343215603: [['Designed, manufactured and installed by ABJ, with no subcontracted furniture', 'ABJ from start to finish, using our own designers, workshop and fitters']],
  74160025: [['<b>82</b><span>Projects to explore', '<b>75</b><span>Photos to explore']],
  343764303: [['New offers coming in January', 'New offers coming soon'], [/January(?:&rsquo;|’|')s offers are on their way/g, 'New offers are on their way'], [/January(?:&rsquo;|’|')s kitchen offer/g, 'The next kitchen offer'], [/January(?:&rsquo;|’|')s bedroom offer/g, 'The next bedroom offer']]
};
/* UP = {cab,white,med,navy,grey: {1280:[url,w,h], 720:[url,w,h]}} from the Tilda uploader */
window.photosOut = (c, UP) => {
  const P = { cab: ['tild6663-3266-4030-b035-396639363637', 'Cabinet52.jpg', ['tila6331-3266-4036-b965-323133666237/Cabinet52-m720.webp', 'tila6663-3961-4265-b764-373238623764/Cabinet52-w940.webp']], white: ['tild3737-6633-4066-a662-333162373038', 'abj-white-handleless.jpg', []], med: ['tild3761-3562-4439-b837-386439613861', 'abj-med36.jpg', []], navy: ['tild3231-3637-4438-a666-613162656437', 'abj-kitchen-navy-cop.jpg', []], grey: ['tild6639-3330-4666-b839-323935633032', 'BespokeKitchens473.jpg', ['tila6264-3566-4238-a362-633862303633/BespokeKitchens473-m.webp', 'tila6437-6635-4132-a433-393235303430/BespokeKitchens473-w.webp']] };
  const bare = u => u.replace('https://static.tildacdn.net/', '');
  for (const k in P) {
    const [id, f, small] = P[k], L = UP[k][1280], M = UP[k][720];
    c = c.replace(new RegExp('https://thb\\.tildacdn\\.com/' + id + '/-/resize/\\d+x/-/format/webp/' + f.replace('.', '\\.'), 'g'), M[0]);
    small.forEach((s, i) => { c = c.split(s).join(bare(i ? L[0] : M[0])); });
    c = c.split(id + '/' + f).join(bare(L[0]));
    for (const v of [L, M]) c = c.replace(new RegExp('<img width="(\\d+)" height="\\d+"([^>]*?src="' + v[0].replace(/[.]/g, '\\.') + '")', 'g'), (m, w, r) => '<img width="' + w + '" height="' + Math.round(w * v[2] / v[1]) + '"' + r);
  }
  return c;
};
window.abjTf0101 = (code, pid, UP) => {
  let c = streetOut(code);
  c = c.split('abj-social-media@3a7025f/brochures/').join('abj-social-media@' + PIN0101.bro + '/brochures/').replace(/abj-social-media@[0-9a-f]{7,40}(\/web\/shared\/9e32e0671c\.js)/g, 'abj-social-media@' + PIN0101.sh + '$1');
  for (const [a, b] of (LINES[pid] || [])) { const n = typeof a === 'string' ? c.split(a).join(b) : c.replace(a, b); if (n === c && !c.includes(b)) throw 'line ' + String(a).slice(0, 40); c = n; }
  if (UP) c = photosOut(c, UP);
  if (c.includes('Skambinti 01733') && !c.includes('/*ltb*/')) { const i = c.indexOf('/*hdfit*/'); if (i < 0) throw 'lt style'; c = c.slice(0, i) + '/*ltb*/@media(max-width:760px){#kc form.qb .acts{grid-template-columns:9fr 11fr!important}#kc form.qb .acts .bt.o{font-size:10px;letter-spacing:.01em;padding-left:4px;padding-right:4px}}' + c.slice(i); }
  if (/Kings Road|Park Road|kings-road|park-road/.test(c)) throw 'street left ' + c.match(/.{25}(?:Kings Road|Park Road|kings-road|park-road).{15}/)[0];
  return c === code ? null : c;
};
window.run0101 = async (ids, tag, UP, W = 10) => {
  const q = ids.map(String); window.__r = []; window.__done = false; window.__devOnly = false; window.__t0 = Date.now();
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) { const p = q.shift(); await abjRec(p, c => abjTf0101(c, p, UP), tag); } }));
  window.__done = true;
};
