/* 31 Dec 2026: header wrapped onto two lines at 1366-1500 px after the brochure button went in (and ran off the edge at 1180).
   abjTfHdFit(code): one line at every width; below 1300 px the phone number gives way (it stays in the menu). */
window.HDFIT = '/*hdfit*/@media(min-width:761px){#kc #kc-hd nav a,#kc #kc-hd .hr a,#kc #kc-hd .lgt,#kc #kc-hd .mb{white-space:nowrap}#kc #kc-hd nav,#kc #kc-hd .hr,#kc #kc-hd .lg{flex-shrink:0}}@media(min-width:1001px) and (max-width:1559px){#kc #kc-hd nav{gap:clamp(13px,1.6vw,26px)}#kc #kc-hd .hr{gap:clamp(13px,1.5vw,24px)}#kc #kc-hd nav a,#kc #kc-hd .hr .ph,#kc #kc-hd .hr .lnk,#kc #kc-hd .hr .mb{letter-spacing:.095em}#kc #kc-hd .hr .hbro{letter-spacing:.08em}}@media(min-width:1001px) and (max-width:1299px){#kc #kc-hd .hr .ph{display:none}#kc #kc-hd nav a,#kc #kc-hd .hr .lnk,#kc #kc-hd .hr .mb{letter-spacing:.06em}}';
window.abjTfHdFit = c => {
  if (!c.includes('class="hbro"') || c.includes('/*hdfit*/')) return null;
  const i = c.indexOf('<style>#kc .hd .hr .hbro{'); if (i < 0) throw 'hbro style'; const j = c.indexOf('</style>', i);
  return c.slice(0, j) + window.HDFIT + c.slice(j);
};
window.runHdFit = async function (ids, tag, W = 8) {
  const q = [...ids]; window.__r = []; window.__done = false; window.__devOnly = false; window.__t0 = Date.now();
  await Promise.all(Array.from({ length: W }, async () => { while (q.length && !window.__stop) await abjRec(String(q.shift()), abjTfHdFit, tag); }));
  window.__done = true;
};
