/* 23 Dec 2026 (Ish: no prices before the visit): take guide prices out of page text, FAQ schema, head code and
   page settings. Finance, payment terms (delivery/storage) and offer amounts are left alone.
   Load in a tilda.cc tab after abjrec.js. abjPriceFix(pageId, settings) -> log line. */
(function () {
  const P = '(?:£|&pound;)', Q = '(?:’|&rsquo;|\')', S = '(?:\\s|&nbsp;)+';
  const R = (s, f) => [new RegExp(s.replace(/£/g, P).replace(/’/g, Q).replace(/ /g, S), 'g'), f];
  const KIT = 'Every kitchen is made to measure, so we don’t give prices before seeing the room: our surveyor gives you a rough idea at the free design visit, and our designers then work out the real cost, fitting included.';
  const RULES = [
    R('(?:As a guide, )?[Aa] compact bespoke kitchen, made and fitted, starts from around £2,500[^.<"]*\\.(?: Larger kitchens with stone worktops, appliances and more storage cost more\\.)?', () => KIT),
    R('Our compact kitchens start from around £2,500 made and fitted, and a typical medium kitchen with quartz worktops comes to around £7,000 to £9,500\\.', () => 'Our kitchens are made to measure, so we price each one after the free design visit, with an itemised quote that includes fitting.'),
    R('Smaller hallway projects often start from around £1,500, while larger boot rooms and complex under-stair systems are quoted individually after the survey\\.', () => 'Every hallway, boot room and under-stair project is quoted individually after the free survey, because each one is designed around your space.'),
    R('As a guide, individual vanity units and basin cabinets can start from around £900, while a complete fitted bathroom furniture suite with worktops and storage is typically higher\\.', () => 'Bathroom furniture is made to measure, so it’s priced after the free survey, from a single vanity unit to a complete fitted suite.'),
    R('Upholstered headboards start from approximately £350, and fully bespoke bed frames from £800\\.', () => 'Headboards and bespoke bed frames are priced once we know the size, fabric and design you want.'),
    R('As a guide, one recent set of fitted utility cabinets with lift-up doors came to around £2,100 made and fitted\\.', () => 'Every utility room is priced after the free design visit, once we know the layout and finishes you want.'),
    // kitchen cost page
    R('A compact bespoke kitchen, made in our Peterborough workshop and fitted by our own team, starts from around £2,500\\.', () => 'A compact bespoke kitchen, made in our Peterborough workshop and fitted by our own team, is the simplest place to start.'),
    R('A typical medium kitchen with quartz worktops comes to around £7,000 to £9,500\\.', () => 'A medium kitchen with quartz worktops costs more, mainly because of the extra cabinets and the stone.'),
    R('Our compact kitchens start from around £2,500 made and fitted\\.', () => 'We price every kitchen after the free design visit, made and fitted.'),
    R('Compact from £2,500', () => 'Compact kitchens'),
    R('Medium £7,000(?:–|&ndash;|-)£9,500', () => 'Medium kitchens'),
    // media wall cost page
    R('A compact TV unit with shelves, made in our Peterborough workshop and fitted by our team, starts from around £1,000\\.', () => 'A compact TV unit with shelves, made in our Peterborough workshop and fitted by our team, is the simplest option.'),
    R('A compact TV unit with shelves, made and fitted, starts from around £1,000\\.', () => 'A compact TV unit with shelves, made and fitted, is the simplest place to start.'),
    R('Units either side of a chimney breast usually come to around £1,900 to £2,800, and a floor-to-ceiling wall around £2,500 to £3,500\\.', () => 'Units either side of a chimney breast cost more, and a floor-to-ceiling wall more again.'),
    R('Units either side of a chimney breast usually come to around £1,900 to £2,800, a floor-to-ceiling wall around £2,500 to £3,500, and a wall-to-wall media wall around £3,200 to £4,500\\.', () => 'Units either side of a chimney breast cost more than a single TV unit, a floor-to-ceiling wall more again, and a wall-to-wall media wall is the biggest job.'),
    R('A wall-to-wall design is around £3,200 to £4,500\\.', () => 'A wall-to-wall design is the largest job of all.'),
    R('From around £1,000 to £1,550 for a compact unit with shelving\\.', () => 'A compact unit with shelving.'),
    R('Around £1,900 to £2,800 for cupboards and shelves either side\\.', () => 'Cupboards and shelves either side.'),
    R('Around £2,500 to £3,500, floor to ceiling on one wall\\.', () => 'Floor to ceiling on one wall.'),
    R('Around £3,200 to £4,500, filling the whole wall\\.', () => 'Filling the whole wall.'),
    R('LED lighting from around £200, slatted panels from around £125\\.', () => 'LED lighting and slatted panels are optional extras.'),
    R('(LED lighting|Glass display doors|Slatted acoustic panels|Drawers):? from around £\\d[\\d,]*', (m, a) => a + ': optional extra'),
    R('From around £1,000(?![\\d,])', () => 'The simplest option'),
    R('Compact from <b>£2,500</b>', () => 'Priced <b>after the visit</b>'),
    R('Medium <b>£7,000(?:–|&ndash;|-)£9,500</b>', () => 'Itemised <b>quote</b>'),
    R('From around <b>£1,000</b>', () => 'Priced <b>after the visit</b>'),
    R(' ?Wardrobes start from around £1,400 and media walls from around £1,000\\.', () => ''),
  ];
  window.abjPriceRules = RULES;
  window.abjPriceApply = function (code) {
    let c = String(code), n = 0;
    for (const [rx, f] of RULES) { const m = c.match(rx); if (m) { n += m.length; c = c.replace(rx, f); } }
    return { c, n };
  };
  const W = ms => new Promise(r => setTimeout(r, ms));
  const post = (url, data) => fetch(url, { method: 'POST', body: new URLSearchParams(data), credentials: 'include' }).then(r => r.text());
  window.abjPriceFix = async function (pid, settings) {
    const log = [pid];
    // 1 settings (descriptions)
    if (settings) {
      td__showform__EditPageSettings(pid); let f = null;
      for (let i = 0; i < 30 && !f; i++) { await W(500); f = document.querySelector('#popup_pagesettings #formpageedit'); }
      if (!f) throw 'settings form'; await W(800);
      for (const [k, v] of Object.entries(settings)) { const e = f.querySelector('[name="' + k + '"]'); if (!e) throw 'field ' + k; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
      const btn = [...document.querySelectorAll('#popup_pagesettings .js-ps-popup-submit')].find(b => b.offsetParent) || document.querySelector('#popup_pagesettings .js-ps-popup-submit');
      btn.click(); await W(3500); try { closepopup(); } catch (e) {}
      log.push('settings ' + Object.keys(settings).length);
    }
    // 2 head code
    const hc = await post('/projects/get/getheadcode/', { comm: 'getheadcode', projectid: 6121364, pageid: pid, csrf: getCSRF() });
    let head = null; try { const j = JSON.parse(hc); head = (j.page && j.page.headcode) != null ? j.page.headcode : (j.headcode != null ? j.headcode : (j.data && j.data.headcode));
      // getheadcode returns the code HTML-escaped: unescape once before editing, or the saved head turns into visible text
      if (typeof head === 'string') head = head.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&'); } catch (e) { head = null; }
    if (typeof head === 'string' && /(£|&pound;)\d/.test(head)) {
      const { c, n } = abjPriceApply(head);
      let c2 = c.replace(/(<meta name="twitter:description" content=")[^"]*(£|&pound;)[^"]*(")/, (m, a, _, z) => a + (settings && settings.descr ? settings.descr.replace(/"/g, '&quot;') : 'Free design visit, then an itemised quote.') + z);
      if (c2 !== head) {
        const r = await post('/projects/submit/', { comm: 'editpageheadcode', projectid: 6121364, pageid: pid, headcode: c2, csrf: getCSRF() });
        log.push('head ' + n + ' ' + r.slice(0, 20));
        const left = (c2.replace(/(£|&pound;)6,000/g, '').match(/(£|&pound;)\d[\d,]*/g) || []);
        if (left.length) log.push('head left ' + left.join(','));
      }
    }
    // 3 records + publish
    let n3 = 0, left3 = [];
    window.__devOnly = false; window.__r = [];
    await abjRec(pid, code => { const { c, n } = abjPriceApply(code); n3 += n; return n ? c : null; }, 'noprice-' + pid + '-20261223');
    log.push('rec ' + n3 + ' ' + window.__r.join(';'));
    if (!/pub/.test(window.__r.join(';'))) {
      const r = await post('/page/publish/', { comm: 'pagepublish', pageid: pid, csrf: getCSRF(), returnjson: 'yes' });
      log.push('pub ' + r.slice(0, 20));
    }
    return log.join(' | ');
  };
})();
