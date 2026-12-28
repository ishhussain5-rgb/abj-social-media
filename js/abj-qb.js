/* ABJ quick booking (10 Dec 2026)
   1. Quick form (form.qb) inside each page's booking section (#kc-book): name, phone, postcode (+ room on general pages).
      Sends to web3forms with the same key and field names as the full booking form, so the site-wide
      fetch wrappers still record the lead (GA4 generate_lead, Meta) and hand it to ABJ Factory.
      The key comes from window.ABJ_QB.k, set in the page code (never stored in this public repo).
   2. Postcode check: postcodes.io lookup + distance from the showroom (PE1 2AZ); 100-mile service area.
   3. Full booking page (#abj-booking-form): tick the room from the link's #hash, open "more details" when a
      hidden optional field has an error. */
(function () {
  var C = window.ABJ_QB || {}, MAIL = 'info@abjkitchensandbedrooms.co.uk';
  var HOME = [52.593308, -0.257169], AREA = 100;
  var PC = /^\s*[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\s*\d[ABD-HJLNP-UW-Z]{2}\s*$/i;
  /* 14 Dec 2026: Polish, Lithuanian and Russian text for the quick forms on /pl, /lt and /ru (form data-lang).
     Emails to ABJ stay in English and say which language the customer used. */
  var L = {
    pl: { name: 'Polish', bad: 'Ten kod pocztowy wygląda na nieprawidłowy',
      near: '✓ Obsługujemy Twoją okolicę, tuż obok naszego salonu',
      area: function (m) { return '✓ Obsługujemy Twoją okolicę, około ' + m + ' mil od naszego salonu'; },
      out: function (m) { return 'To około ' + m + ' mil od nas, trochę poza naszym zwykłym obszarem ' + AREA + ' mil. Wyślij mimo to, a oddzwonimy, żeby to sprawdzić.'; },
      need: { n: 'Podaj swoje imię.', p: 'Podaj numer telefonu, pod którym możemy się z Tobą skontaktować.', c: 'Podaj pełny kod pocztowy albo zostaw to pole puste.', r: 'Wybierz, czego dotyczy wizyta.' },
      broken: 'Przepraszamy, formularz w tej chwili nie działa. Zadzwoń pod numer 01733 686767.', sending: 'Wysyłanie…',
      thanks: function (n) { return 'Dziękujemy, ' + n + '.'; },
      call: function (p) { return 'Zadzwonimy pod numer ' + p + ', żeby umówić bezpłatną wizytę projektową, zwykle w ciągu 2 godzin w dni robocze.'; },
      fail: 'Przepraszamy, nie udało się wysłać. Spróbuj ponownie lub zadzwoń pod numer 01733 686767.' },
    lt: { name: 'Lithuanian', bad: 'Šis pašto kodas atrodo neteisingas',
      near: '✓ Aptarnaujame jūsų vietovę, visai šalia mūsų salono',
      area: function (m) { return '✓ Aptarnaujame jūsų vietovę (iki salono apie ' + m + ' mi)'; },
      out: function (m) { return 'Iki mūsų salono apie ' + m + ' mi, šiek tiek už įprastos ' + AREA + ' mylių zonos. Vis tiek išsiųskite, o mes paskambinsime ir patikslinsime.'; },
      need: { n: 'Įrašykite savo vardą.', p: 'Įrašykite telefono numerį, kuriuo galime su jumis susisiekti.', c: 'Įrašykite visą pašto kodą arba palikite laukelį tuščią.', r: 'Pasirinkite, kam reikalingas vizitas.' },
      broken: 'Atsiprašome, forma šiuo metu neveikia. Skambinkite 01733 686767.', sending: 'Siunčiama…',
      thanks: function (n) { return 'Ačiū, ' + n + '.'; },
      call: function (p) { return 'Paskambinsime numeriu ' + p + ' ir susitarsime dėl nemokamo dizaino vizito, paprastai per 2 valandas darbo dienomis.'; },
      fail: 'Atsiprašome, nepavyko išsiųsti. Bandykite dar kartą arba skambinkite 01733 686767.' },
    ru: { name: 'Russian', bad: 'Похоже, этот почтовый индекс указан неверно',
      near: '✓ Мы работаем в вашем районе, совсем рядом с нашим шоурумом',
      area: function (m) { return '✓ Мы работаем в вашем районе, примерно в ' + m + ' милях от нашего шоурума'; },
      out: function (m) { return 'Это примерно в ' + m + ' милях от нас, немного за пределами нашей обычной зоны в ' + AREA + ' миль. Всё равно отправьте заявку, и мы перезвоним, чтобы уточнить.'; },
      need: { n: 'Укажите ваше имя.', p: 'Укажите номер телефона, по которому мы можем с вами связаться.', c: 'Укажите полный почтовый индекс или оставьте поле пустым.', r: 'Выберите, для чего нужен визит.' },
      broken: 'Извините, форма сейчас не работает. Позвоните нам: 01733 686767.', sending: 'Отправка…',
      thanks: function (n) { return 'Спасибо, ' + n + '.'; },
      call: function (p) { return 'Мы позвоним вам по номеру ' + p + ', чтобы договориться о бесплатном визите дизайнера, обычно в течение 2 часов в рабочие дни.'; },
      fail: 'Извините, отправить не удалось. Попробуйте ещё раз или позвоните: 01733 686767.' }
  };

  function miles(a, b, c, d) {
    var r = Math.PI / 180, x = Math.sin((c - a) * r / 2), y = Math.sin((d - b) * r / 2);
    var h = x * x + Math.cos(a * r) * Math.cos(c * r) * y * y;
    return 2 * 3958.8 * Math.asin(Math.sqrt(h));
  }
  function pcLookup(v, cb) {
    fetch('https://api.postcodes.io/postcodes/' + encodeURIComponent(v.replace(/\s+/g, '')))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || d.status !== 200 || !d.result) return cb('bad');
        cb('ok', Math.round(miles(HOME[0], HOME[1], d.result.latitude, d.result.longitude)));
      })
      .catch(function () { cb('err'); });
  }
  function pcText(state, mi, lg) {
    var T = L[lg];
    if (state === 'bad') return [T ? T.bad : 'That postcode doesn’t look right', 'no'];
    if (state !== 'ok') return ['', ''];
    if (T) return mi <= 1 ? [T.near, ''] : mi <= AREA ? [T.area(mi), ''] : [T.out(mi), 'no'];
    if (mi <= 1) return ['✓ We cover your area, just round the corner from our showroom', ''];
    if (mi <= AREA) return ['✓ We cover your area, about ' + mi + ' miles from our showroom', ''];
    return ['About ' + mi + ' miles away, a little outside our usual ' + AREA + '-mile area. Send it anyway and we’ll call to check.', 'no'];
  }
  window.ABJ_PC = { lookup: pcLookup, text: pcText,
    mi: function (r) { return Math.round(miles(HOME[0], HOME[1], r.latitude, r.longitude)); } };

  /* 1 + 2: quick form */
  [].forEach.call(document.querySelectorAll('form.qb'), function (f) {
    var q = function (s) { return f.querySelector(s); };
    var n = q('[name=name]'), p = q('[name=phone]'), c = q('[name=postcode]'), rm = q('[name=room]');
    var out = q('.qb-pc'), msg = q('.qb-msg'), btn = q('button[type=submit]'), t = 0;
    var lg = f.getAttribute('data-lang') || '', T = L[lg];
    [n, p, c, rm].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () { el.closest('.qb-f').classList.remove('bad'); el.removeAttribute('aria-invalid'); msg.hidden = true; });
      el.addEventListener('change', function () { el.closest('.qb-f').classList.remove('bad'); el.removeAttribute('aria-invalid'); });
    });
    c.addEventListener('input', function () {
      clearTimeout(t); out.textContent = ''; out.className = 'qb-pc';
      var v = c.value.trim(); if (!PC.test(v)) return;
      t = setTimeout(function () { pcLookup(v, function (s, mi) { var x = pcText(s, mi, lg); out.textContent = x[0]; out.className = 'qb-pc ' + x[1]; }); }, 450);
    });
    /* 28 Dec 2026: notes from the page (style tapped, guide price). Shown above the button and sent with the enquiry. */
    var N = {}, LB = {}, inc = null;
    f.abjNote = function (k, v, label) {
      if (v) { N[k] = v; LB[k] = label || v; } else delete N[k];
      var ks = Object.keys(N);
      if (!inc) { inc = document.createElement('p'); inc.className = 'qb-inc'; inc.setAttribute('aria-live', 'polite'); q('.acts').parentNode.insertBefore(inc, q('.acts')); }
      inc.textContent = ''; inc.hidden = !ks.length;
      if (!ks.length) return;
      inc.appendChild(document.createTextNode('We’ll include: '));
      ks.forEach(function (x) {
        var s = document.createElement('span'), b = document.createElement('button');
        s.textContent = LB[x]; b.type = 'button'; b.textContent = '×'; b.setAttribute('aria-label', 'Remove ' + LB[x]);
        b.addEventListener('click', function () { f.abjNote(x, ''); }); s.appendChild(b); inc.appendChild(s);
      });
    };
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (q('.qb-hp').checked) return;
      var bad = [];
      var mark = function (el) { el.closest('.qb-f').classList.add('bad'); el.setAttribute('aria-invalid', 'true'); bad.push(el); };
      if (n.value.trim().length < 2) mark(n);
      if (!/^[\d\s+()-]{7,}$/.test(p.value.trim())) mark(p);
      if (c.value.trim() && !PC.test(c.value)) mark(c);
      if (rm && !rm.value) mark(rm);
      if (bad.length && T) {
        msg.textContent = bad.map(function (el) { return T.need[el === n ? 'n' : el === p ? 'p' : el === c ? 'c' : 'r']; }).join(' ');
        msg.hidden = false; bad[0].focus(); return;
      }
      if (bad.length) {
        msg.textContent = 'Please add ' + (bad.indexOf(n) > -1 ? 'your name' : '') + (bad.indexOf(n) > -1 && bad.length > 1 ? ' and ' : '') +
          (bad.indexOf(p) > -1 ? 'a phone number we can reach you on' : bad.indexOf(c) > -1 ? 'a full postcode, or leave it blank' : bad.indexOf(rm) > -1 ? 'what the visit is for' : '') + '.';
        msg.hidden = false; bad[0].focus(); return;
      }
      if (!C.k) { msg.textContent = T ? T.broken : 'Sorry, the form isn’t working right now. Please call 01733 686767.'; msg.hidden = false; return; }
      var nm = n.value.trim(), ph = p.value.trim(), pc = c.value.trim().toUpperCase();
      var room = f.getAttribute('data-room') || rm.value;
      var body = ['Name: ' + nm, 'Phone: ' + ph, 'Postcode: ' + (pc || 'Not given'), 'Project: ' + room,
        'Sent from the quick form on ' + location.pathname].concat(Object.keys(N).map(function (k) { return k + ': ' + N[k]; })).concat(T ? ['Language: customer used the ' + T.name + ' page'] : []).join('\n');
      btn.disabled = true; var label = btn.textContent; btn.textContent = T ? T.sending : 'Sending…'; msg.hidden = true;
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: C.k, subject: 'New Enquiry - ' + room + ' (quick form)', from_name: 'ABJ Booking', replyto: MAIL,
          name: nm, phone: ph, address: pc, projects: room, heard_from: 'Website quick form', timing: 'Not asked (quick form)',
          notes: 'Quick form on ' + location.pathname + (T ? ' (' + T.name + ' page)' : '') + Object.keys(N).map(function (k) { return '. ' + k + ': ' + N[k]; }).join(''), call_time: 'Any time', message: body, botcheck: '' })
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (!(d && d.success === true)) throw 0;
        var ok = document.createElement('div'); ok.className = 'qb-ok'; ok.setAttribute('tabindex', '-1'); ok.setAttribute('role', 'status');
        var b = document.createElement('b'); b.textContent = T ? T.thanks(nm.split(' ')[0]) : 'Thank you, ' + nm.split(' ')[0] + '.';
        var s = document.createElement('span'); s.textContent = T ? T.call(ph) : 'We’ll call you on ' + ph + ' to arrange your free design visit, usually within 2 hours on weekdays.';
        ok.appendChild(b); ok.appendChild(s);
        f.parentNode.replaceChild(ok, f); ok.focus({ preventScroll: true });
      }).catch(function () {
        btn.disabled = false; btn.textContent = label;
        msg.textContent = T ? T.fail : 'Sorry, that didn’t send. Please try again or call 01733 686767.'; msg.hidden = false;
      });
    });
  });

  /* links to the quick form: <a href="#kc-book" data-qk="Style liked" data-qv="With a fire" data-qs="style card">.
     data-qv="@price" reads the cost guide result on the page. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#kc-book"]'), f = document.querySelector('#kc-book form.qb');
    if (!a || !f || !f.abjNote) return;
    var k = a.getAttribute('data-qk'), v = a.getAttribute('data-qv'), l = '';
    if (v === '@price') {
      var g = function (i) { var x = document.getElementById(i); return x ? x.textContent.trim() : ''; };
      l = g('kc-lo') && g('kc-hi') ? 'guide price ' + g('kc-lo') + ' to ' + g('kc-hi') : '';
      v = l ? g('kc-sum') + ' ' + l.charAt(0).toUpperCase() + l.slice(1) : '';
    }
    if (k && v) f.abjNote(k, v, l || a.getAttribute('data-ql'));
    try { if (window.gtag) window.gtag('event', 'cta_tap', { cta_type: 'book', cta_location: a.getAttribute('data-qs') || 'page', page_path: location.pathname }); } catch (x) {}
    if (window.matchMedia('(min-width:1000px)').matches) setTimeout(function () { var n = f.querySelector('[name=name]'); if (n && !n.value) n.focus({ preventScroll: true }); }, 700);
  });

  /* 3: full booking page */
  var bf = document.getElementById('abj-booking-form');
  if (bf) {
    var CH = { kitchen: 'Kitchen', bedroom: 'Bedroom', wardrobe: 'Wardrobe (Fitted/Sliding)', 'media-wall': 'Media Wall', worktops: 'Worktops',
      hallway: 'Hallway', office: 'Office Refit', hmo: 'HMO Renovation', utility: 'Utility Room', loft: 'Loft', 'living-room': 'Living Room',
      'under-stairs': 'Under-Stair Storage' };
    var OT = { panelling: 'Wall panelling', storage: 'Storage', bathroom: 'Bathroom furniture', upholstery: 'Upholstery' };
    var h = (location.hash || '').slice(1).toLowerCase();
    var tick = function (v) {
      var box = [].filter.call(bf.querySelectorAll('#abj-chips input'), function (i) { return i.value === v; })[0];
      if (box && !box.checked) { box.checked = true; box.dispatchEvent(new Event('change', { bubbles: true })); }
      return box;
    };
    if (CH[h]) tick(CH[h]);
    else if (OT[h] && tick('Other')) { var o = document.getElementById('abj-other'); if (o && !o.value) o.value = OT[h]; }
    bf.addEventListener('submit', function () {
      setTimeout(function () { var d = bf.querySelector('details.more'); if (d && d.querySelector('.err')) d.open = true; }, 0);
    });
  }
})();
