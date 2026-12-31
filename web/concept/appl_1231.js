/* 31 Dec 2026: appliances page FAQ - customers may supply their own appliances as long as they fit the measurements (Ish, 31 Dec). */
window.abjTfAppl = c => {
  const a = 'No. If you would rather buy your own, tell your designer the exact models before the drawings are signed off, because every housing is made around them.',
        b = 'No, you are welcome to supply your own. They do have to fit the measurements in your design, so give your designer the exact models before the drawings are signed off.';
  if (!c.includes(a)) return null; return c.split(a).join(b);
};
