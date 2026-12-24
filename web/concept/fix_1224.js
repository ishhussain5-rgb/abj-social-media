/* fix_1224.js (24 Dec 2026): Screaming Frog follow-ups. Needs abjrec.js.
   abjAltPass(id): every <img alt=""> with a known ABJ photo gets a short description of the photo.
   abjD3Links(id): /design-your-room?room=... -> /design-your-room#room=... (one designer address; designer reads both, @1e4f0d0 on web-shared).
   abjLang(id, code): sets <html lang> on the PL/LT/RU pages (Tilda has one site-wide language). */
(function () {
  const ALT = [
    ['kc-shaker', 'Shaker kitchen made by ABJ'], ['kc-run', 'Fitted kitchen run made by ABJ'],
    ['kc-kr-dining', 'Kitchen and dining area made by ABJ'], ['kc-inframe', 'In-frame kitchen made by ABJ'],
    ['kc-handleless', 'Handleless kitchen made by ABJ'], ['kitchens-t-kingsroad', 'ABJ kitchen on Kings Road, Peterborough'],
    ['w-sliding-walnut', 'Walnut sliding wardrobes made by ABJ'], ['w-sliding-white', 'White sliding wardrobes made by ABJ'],
    ['w-white-wall-bed', 'White fitted wardrobes around a bed, made by ABJ'], ['w-walkin-oak', 'Oak walk-in wardrobe made by ABJ'],
    ['w-walkin-shelves', 'Walk-in wardrobe shelving made by ABJ'], ['w-navy-overbed', 'Navy fitted bedroom with overbed storage, made by ABJ'],
    ['w-shaker-corner', 'Shaker corner wardrobe made by ABJ'], ['w-walnut-hinged', 'Walnut hinged wardrobes made by ABJ'],
    ['w-grey-woodgrain', 'Grey woodgrain wardrobes made by ABJ'],
    ['mediawalls-t-timber', 'Timber media wall made by ABJ'], ['mediawalls-t-display', 'Media wall with display shelving, made by ABJ'],
    ['office-t-home', 'Fitted home office made by ABJ'], ['storage-t-pantry', 'Fitted pantry storage made by ABJ'],
    ['b-slatted-dark', 'Dark slatted fitted bedroom made by ABJ'], ['b-sage-loft', 'Sage green loft bedroom made by ABJ'],
    ['b-classic-grey', 'Classic grey fitted bedroom made by ABJ'], ['b-fluted-cashmere', 'Cashmere fluted fitted bedroom made by ABJ']
  ];
  window.abjAltPass = async function (id) {
    let n = 0; const miss = [];
    const tf = code => {
      const c = code.replace(/<img\b[^>]*>/g, tag => {
        if (!/\salt=""/.test(tag)) return tag;
        const src = (tag.match(/\s(?:data-original|src)="([^"]+)"/) || [])[1] || '';
        if (!src) return tag;
        const hit = ALT.find(([k]) => src.indexOf(k) >= 0);
        if (!hit) { miss.push(src.split('/').pop().slice(0, 40)); return tag; }
        n++; return tag.replace(/\salt=""/, ' alt="' + hit[1] + '"');
      });
      return c === code ? null : c;
    };
    window.__r = [];
    await abjRec(+id, tf, id + '-alt-20261224');
    return 'n ' + n + (miss.length ? ' MISS ' + [...new Set(miss)].join(',') : '') + ' ' + (window.__r || []).join(';');
  };
  window.abjD3Links = async function (id) {
    let n = 0;
    const tf = code => { if (code.indexOf('design-your-room?room=') < 0) return null; n += code.split('design-your-room?room=').length - 1; return code.split('design-your-room?room=').join('design-your-room#room='); };
    window.__r = [];
    await abjRec(+id, tf, id + '-d3hash-20261224');
    return 'n ' + n + ' ' + (window.__r || []).join(';');
  };
  window.abjLang = async function (id, lang) {
    let done = false;
    const tag = '<script>document.documentElement.lang=' + JSON.stringify(lang) + ';</script>';
    const tf = code => { if (done || code.indexOf(tag) >= 0) { done = true; return null; } if (code.indexOf('<style') < 0 && code.indexOf('<div') < 0) return null; done = true; return tag + '\n' + code; };
    window.__r = [];
    await abjRec(+id, tf, id + '-lang-20261224');
    return (window.__r || []).join(';');
  };
})();
