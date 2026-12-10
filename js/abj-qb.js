/* ABJ quick booking (10 Dec 2026)
   1. Quick form (form.qb) inside each page's booking section (#kc-book): name, phone, postcode (+ room on general pages).
      Sends to web3forms with the same key and field names as the full booking form, so the site-wide
      fetch wrappers still record the lead (GA4 generate_lead, Meta) and hand it to ABJ Factory.
      The key comes from window.ABJ_QB.k, set in the page code (never stored in this public repo).
   2. Postcode check: postcodes.io lookup + distance from the showroom (PE1 2AZ); 80-mile service area.
   3. Full booking page (#abj-booking-form): tick the room from the link's #hash, open "more details" when a
      hidden optional field has an error. */
(function () {
  var C = window.ABJ_QB || {}, MAIL = 'info@abjkitchensandbedrooms.co.uk';
  var HOME = [52.593308, -0.257169], AREA = 80;
  var PC = /^\s*[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]?\s*\d[ABD-HJLNP-UW-Z]{2}\s*$/i;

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
  function pcText(state, mi) {
    if (state === 'bad') return ['That postcode doesn’t look right', 'no'];
    if (state !== 'ok') return ['', ''];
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
    [n, p, c, rm].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', function () { el.closest('.qb-f').classList.remove('bad'); el.removeAttribute('aria-invalid'); msg.hidden = true; });
      el.addEventListener('change', function () { el.closest('.qb-f').classList.remove('bad'); el.removeAttribute('aria-invalid'); });
    });
    c.addEventListener('input', function () {
      clearTimeout(t); out.textContent = ''; out.className = 'qb-pc';
      var v = c.value.trim(); if (!PC.test(v)) return;
      t = setTimeout(function () { pcLookup(v, function (s, mi) { var x = pcText(s, mi); out.textContent = x[0]; out.className = 'qb-pc ' + x[1]; }); }, 450);
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (q('.qb-hp').checked) return;
      var bad = [];
      var mark = function (el) { el.closest('.qb-f').classList.add('bad'); el.setAttribute('aria-invalid', 'true'); bad.push(el); };
      if (n.value.trim().length < 2) mark(n);
      if (!/^[\d\s+()-]{7,}$/.test(p.value.trim())) mark(p);
      if (c.value.trim() && !PC.test(c.value)) mark(c);
      if (rm && !rm.value) mark(rm);
      if (bad.length) {
        msg.textContent = 'Please add ' + (bad.indexOf(n) > -1 ? 'your name' : '') + (bad.indexOf(n) > -1 && bad.length > 1 ? ' and ' : '') +
          (bad.indexOf(p) > -1 ? 'a phone number we can reach you on' : bad.indexOf(c) > -1 ? 'a full postcode, or leave it blank' : bad.indexOf(rm) > -1 ? 'what the visit is for' : '') + '.';
        msg.hidden = false; bad[0].focus(); return;
      }
      if (!C.k) { msg.textContent = 'Sorry, the form isn’t working right now. Please call 01733 686767.'; msg.hidden = false; return; }
      var nm = n.value.trim(), ph = p.value.trim(), pc = c.value.trim().toUpperCase();
      var room = f.getAttribute('data-room') || rm.value;
      var body = ['Name: ' + nm, 'Phone: ' + ph, 'Postcode: ' + (pc || 'Not given'), 'Project: ' + room,
        'Sent from the quick form on ' + location.pathname].join('\n');
      btn.disabled = true; var label = btn.textContent; btn.textContent = 'Sending…'; msg.hidden = true;
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: C.k, subject: 'New Enquiry - ' + room + ' (quick form)', from_name: 'ABJ Booking', replyto: MAIL,
          name: nm, phone: ph, address: pc, projects: room, heard_from: 'Website quick form', timing: 'Not asked (quick form)',
          notes: 'Quick form on ' + location.pathname, call_time: 'Any time', message: body, botcheck: '' })
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (!(d && d.success === true)) throw 0;
        var ok = document.createElement('div'); ok.className = 'qb-ok'; ok.setAttribute('tabindex', '-1'); ok.setAttribute('role', 'status');
        var b = document.createElement('b'); b.textContent = 'Thank you, ' + nm.split(' ')[0] + '.';
        var s = document.createElement('span'); s.textContent = 'We’ll call you on ' + ph + ' to arrange your free design visit, usually within 2 hours on weekdays.';
        ok.appendChild(b); ok.appendChild(s);
        f.parentNode.replaceChild(ok, f); ok.focus({ preventScroll: true });
      }).catch(function () {
        btn.disabled = false; btn.textContent = label;
        msg.textContent = 'Sorry, that didn’t send. Please try again or call 01733 686767.'; msg.hidden = false;
      });
    });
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
