/* 25 Dec 2026 mistake audit fixes. abjTf1225(path, code) -> new code (pure function, no page access). Not for legal pages.
   Runner: abj1225([[pageid, path], ...]) in a Tilda tab after abjrec.js; resumable through localStorage 'fx1225'. */
(function () {
  const HCSS = '<style id="abj-hd1l">@media(min-width:1000px) and (max-width:1340px){#kc .hd .w{gap:18px}#kc .hd nav{gap:clamp(12px,1.5vw,22px)}#kc .hd nav a,#kc .hd .hr a,#kc .hd .lgt{white-space:nowrap}#kc .hd .hr{gap:clamp(12px,1.5vw,20px)}#kc .hd nav a,#kc .hd .hr .ph,#kc .hd .hr .lnk{letter-spacing:.08em}}</style>';
  const AP = "(?:’|&rsquo;|&#8217;|')";
  const h = s => { let n = 7; for (const c of s) n = (n * 31 + c.charCodeAt(0)) >>> 0; return n; };
  window.abjLog1225 = {};
  window.abjTf1225 = function (path, code) {
    let c = code; const L = [];
    const rep = (o, n, tag) => { const k = c.split(o).length - 1; if (k) { c = c.split(o).join(n); L.push(tag + 'x' + k); } return k; };
    const rx = (re, n, tag) => { let k = 0; c = c.replace(re, function () { k++; return typeof n === 'function' ? n.apply(null, arguments) : n; }); if (k) L.push(tag + 'x' + k); return k; };
    /* page layer: brochures, hidden price notes, old radius note */
    rep('abj-social-media@218c78f/brochures/', 'abj-social-media@fb26e45/brochures/', 'bro');
    rep('@bd96df6/web/shared/c7893ea56d.js', '@1af08b0/web/shared/9e32e0671c.js', 'shared');
    rx(/\n\[\/compact from\/i,[^\n]*\],(?=\n)/g, '', 'p1'); rx(/\n\[\/medium\.\*7,000\/i,[^\n]*\],(?=\n)/g, '', 'p2'); rx(/\n\[\/from around £\/i,[^\n]*\],(?=\n)/g, '', 'p3');
    rep('[/80-mile/i,"80-mile radius","We design, make and fit within about 80 miles', '[/100-mile/i,"100-mile radius","We design, make and fit within about 100 miles', 'r80');
    if (!c.includes('abj-hd1l')) rx(/<div class="hd" id="kc-hd"/, m => HCSS + m, 'hd');
    /* wording */
    rx(/\ban 100-mile/g, 'a 100-mile', 'an'); rep('<b>80 mi</b><span>Around Peterborough', '<b>100 mi</b><span>Around Peterborough', '80');
    rx(/Just moved in in /g, 'Just moved to ', 'in'); rx(/Home offices built in in /g, 'Built-in home offices in ', 'in');
    if (path === '/pl') { rep('Do 80 mil od', 'Do 100 mil od', '80'); rep('w 103 opiniach', 'w ponad 100 opiniach', 'rv'); }
    if (path === '/lt') { rep('Iki 80 mylių', 'Iki 100 mylių', '80'); rep('iš 103 Google atsiliepimų', 'iš daugiau nei 100 Google atsiliepimų', 'rv'); }
    if (path === '/ru') { rep('До 80 миль', 'До 100 миль', '80'); rep('по 103 отзывам', 'по более чем 100 отзывам', 'rv'); }
    if (path === '/bespoke-kitchens') rep("King's Road", 'Kings Road', 'kr');
    if (path === '/utility-boot-rooms-peterborough') {
      rep('Plumbing and electrics for appliances are arranged separately.', 'If you need plumbing or electrics for the appliances, we can arrange those too and price them on your quote.', 'pl');
      rep('Plumbing and electrical connections are arranged separately. We plan the cabinets around where the water, waste and sockets are, and can recommend trades if you need them.', 'We can arrange it for you. The plumbing and electrical connections are listed and priced on your quote, and we plan the cabinets around where the water, waste and sockets are.', 'pl');
    }
    if (path === '/project-media-walls-park-road-peterborough') rep('shows typical price ranges, and after', 'explains what moves the price up or down, and after', 'pr');
    /* reviews: word for word from Google (checked 25 Dec 2026) */
    rx(/ABJ (?:Kitchens and Bedrooms (?:Ltd )?)?designed and fitted (?:me )?a lovely kitchen with quality units and (?:a )?quartz worktop\. Great attention to detail\. (?=The finished)/g, 'ABJ Kitchens and Bedrooms Ltd designed and fitted me a lovely kitchen with quality units and quartz worktop. Great attention to detail. &hellip; ', 'olga');
    rep('MRM Rich', 'M Rich', 'mrich');
    if (path === '/flexible-finance') rep('From the first custom kitchen design consultation right through to installation, ABJ were exceptional.', 'Very happy with our bespoke kitchen from ABJ Kitchens and Bedrooms Ltd. The whole process was smooth and professional from start to finish.', 'rvf');
    if (path === '/about-abj') {
      rep('both designed and installed by ABJ. The entire experience was seamless and stress-free.', 'both designed and installed by ABJ Kitchens and Bedrooms. &hellip; I honestly couldn&rsquo;t be happier with the results.', 'rva');
      rep('I am so happy we chose ABJ for our fitted wardrobes. The work is so clean and was completed in three days. They made sure everything was done perfectly.', 'I am so happy we chose ABJ kitchen and bedrooms for our fitted wardrobes. Kestava has done a phenomenal job. His work is so clean and completed in 3 days.', 'rva');
      rx(/exactly the way we envisioned it: beautifully made, super practical, and it saves so much room space\./g, 'exactly the way we envisioned it. &hellip; They really listened to our ideas and turned our dream into reality with great attention to detail and quality craftsmanship.', 'rva');
    }
    if (/oakham/.test(path)) rep('From the office team and designers to the manufacturing and fitting teams, everyone was professional,', 'Everyone we dealt with, from the office team and designers to the manufacturing and fitting teams, was professional,', 'rvo');
    if (/-cambridge$/.test(path)) {
      rep('Absolutely delighted with my new built-in wardrobe and utility room. The entire experience, from consultation through to installation, was seamless and stress-free.', 'The entire experience, from the initial design consultation with Laila to the final installation, was seamless and stress-free.', 'rvc');
      rx(/Fantastic service from start to finish\. Our custom media wall has completely transformed our living room\. The craftsmanship is top-notch and the team couldn(?:’|&rsquo;|')t have been more professional\./g, 'I recently had ABJ Kitchens and Bedrooms design and install two bespoke media walls in my home, and I couldn&rsquo;t be happier with the results! From the initial consultation to the final installation, the entire process was seamless and highly professional.', 'rvc');
      rep('ABJ have been a wonderful company to work with. They designed, manufactured and installed our made-to-measure wardrobes beautifully.', 'ABJ really have been a wonderful company to work with. &hellip; Their communication has been clear and responsive throughout.', 'rvc');
    }
    /* town pages: claims we cannot back up. Each line uses the town, the distance and its own villages. */
    if (/fitted-kitchens-bedrooms-/.test(path)) {
      const vm = c.match(/nearby villages including ([^.<"]{5,260})/); const V = vm ? vm[1].split(/, | and /).map(s => s.trim()).filter(Boolean) : [];
      const k = h(path), v1 = V.length ? V[k % V.length] : '', v2 = V.length > 1 ? V[(k + 1 + (k >>> 5) % (V.length - 1)) % V.length] : '';
      const far = (T, N, i) => { const o = [
        N ? `No, it is about ${N} miles in a straight line, well inside the 100 miles we cover, and ${T} jobs get full days set aside so the fitting is never rushed.` : `No, it is well inside the 100 miles we cover, and ${T} jobs get full days set aside so the fitting is never rushed.`,
        N ? `Not at all. We cover 100 miles around Peterborough and ${T} is about ${N} miles away; your fitting days are fixed once the design is approved.` : `Not at all. We cover 100 miles around Peterborough and ${T} is well inside that; your fitting days are fixed once the design is approved.`];
        if (v1) o.push(
        `No. ${T} is ${N ? N + ' miles or so from Brassey Close' : 'well within our 100-mile area'}, and we agree the visit and the fitting days with you in advance, whether you live in the town or out at ${v1}.`,
        `No, ${T} is comfortably within our 100-mile area${N ? ' at roughly ' + N + ' miles' : ''}, and so is ${v1}. We book the fitting as full days on site.`,
        `No, homes in ${T} and ${v1} are inside our 100-mile area${N ? ', at around ' + N + ' miles' : ''}, and one team stays with the job until it is finished.`);
        return o[i % o.length]; };
      rx(/No, our team covers the (\d+) or so miles to ([^.<"]{2,40}?) regularly, and we plan visits and fitting so the job is done right\./g, (m, N, T) => far(T, N, k >>> 3), 'reg');
      rx(/No, we regularly travel to ([^.<"]{2,40}?) for design visits and fitting days, and we plan the fitting so the job is done properly without rushing\./g, (m, T) => far(T, 0, k >>> 3), 'reg');
      rx(/No, we cover ([^.<"]{2,40}?) and villages like ([^.<"]{2,40}?) regularly, planning each fitting so it(?:’|&rsquo;|')s done properly\./g, (m, T, v) => `No, ${T} and villages like ${v} are inside our 100-mile area, and we plan each fitting so it is done properly.`, 'reg');
      rx(/These are the ([^.<"]{2,40}?) homes we design for most often\./g, (m, T) => { const o = [`Pick the ${T} home closest to yours and see where we would start.`, `Here are the kinds of home you will find around ${T}, and what we would change first.`];
        if (v1 && v2 && v1 !== v2) o.push(`Whether you live in ${T} itself or out at ${v1}, one of these will look familiar.`, `Older house or newer estate, ${v1} or ${v2}: here is where we would begin.`, `From ${v1} to ${v2}, each type of house needs something different.`);
        return o[(k >>> 4) % o.length]; }, 'most');
      rx(/From ([^.<"]{2,40}?) to the centre of ([^.<"]{2,40}?), these are the homes we see most\./g, (m, v, T) => [
        `From ${v} to the centre of ${T}, find the home that looks like yours.`,
        `Homes change a lot between ${v} and the centre of ${T}; here are ideas for each kind.`,
        `In ${v}, ${T} or in between, start with the house most like your own.`,
        `Here is what we would suggest for homes around ${T}, ${v} included.`][(k >>> 4) % 4], 'most');
      rep('and that’s where most of our work is', 'and those are the homes we design for here', 'most'); rep('and that&rsquo;s where most of our work is', 'and those are the homes we design for here', 'most');
      rx(/and most of our Kempston jobs start with the same question: how do we/g, 'and the question is usually the same: how do we', 'most');
      rep('Villages around Cambridge we regularly visit', 'Villages around Cambridge we cover', 'reg');
    }
    window.abjLog1225[path] = L.join(' ');
    return c === code ? null : c;
  };
  window.abj1225 = async function (list, workers) {
    const S = localStorage, K = 'fx1225'; const done = new Set((S.getItem(K) || '').split(',')); const q = list.filter(x => !done.has(x[0]));
    window.__q1225 = q; window.__w1225 = 0;
    const run = async () => { while (q.length && !window.__stop1225) { const [id, path] = q.shift(); const n0 = window.__r.length; await window.abjRec(id, c => window.abjTf1225(path, c), 'audit-20261225');
      const mine = window.__r.filter(s => s.startsWith(id + ':')).pop() || ''; if (/saved pub|nothing matched/.test(mine)) { done.add(id); try { S.setItem(K, [...done].join(',')); } catch (e) {} } else if (/ERR/.test(mine)) (window.__bad1225 = window.__bad1225 || []).push([id, path, mine]); } window.__w1225++; };
    await Promise.all(Array.from({ length: workers || 3 }, run));
  };
})();
