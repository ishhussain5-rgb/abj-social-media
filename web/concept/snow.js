/* ABJ snowfall (Dec 2026). Self-contained, no libraries.
   - Shows 1 Dec - 6 Jan only (switches itself off after Twelfth Night). ?snow=1 forces on, ?snow=0 forces off.
   - Starts ~1.5 s after the page has loaded, fades in, so it never affects page speed scores or LCP.
   - One fixed canvas, pointer-events:none: never blocks clicks, taps, scrolling or text selection.
   - Three depth layers (soft far flakes, mid flakes, near crystal flakes that slowly spin and twinkle),
     wind that drifts and follows the mouse, flakes that swirl away from the cursor, scroll gives a little lift.
   - Fewer flakes on phones, pauses when the tab is hidden, honours "reduce motion", capped pixel ratio.
   - Small snowflake button (bottom-left) turns it off/on; the choice is remembered in this browser.
   Undo: remove the <script src=".../snow.js"> line from the site HEAD and republish. */
(function () {
  'use strict';
  if (window.__abjSnow) return; window.__abjSnow = 1;
  var q = location.search, force = /[?&]snow=1/.test(q), never = /[?&]snow=0/.test(q);
  if (never) return;
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  var inSeason = (m === 11) || (m === 0 && day <= 6);
  if (!inSeason && !force) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce && !force) return;
  if (/^\/(abj-site-health|bookingform)/.test(location.pathname) && !force) return;

  var KEY = 'abjSnowOff';
  function getOff() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function setOff(v) { try { v ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch (e) {} }

  function start() {
    var W, H, DPR, cvs, ctx, flakes = [], raf = 0, running = false, alpha = 0, t0 = 0;
    var wind = 0, windTarget = 0, mouseX = -1e4, mouseY = -1e4, lastScroll = window.scrollY || 0, lift = 0;
    var phone = Math.min(screen.width, screen.height) < 700;

    cvs = document.createElement('canvas');
    cvs.setAttribute('aria-hidden', 'true');
    cvs.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9990;opacity:0;transition:opacity 2.2s ease';
    ctx = cvs.getContext('2d');

    /* pre-rendered sprites */
    /* each sprite gets a faint dark halo first, so white flakes still read on cream/white sections */
    function softDot(r, a) {
      var c = document.createElement('canvas'), s = Math.ceil(r * 3 + 4), g, h; c.width = c.height = s;
      var x = c.getContext('2d'), m = s / 2;
      h = x.createRadialGradient(m, m + r * 0.25, 0, m, m + r * 0.25, r * 1.45);
      h.addColorStop(0, 'rgba(14,27,26,' + a * 0.16 + ')'); h.addColorStop(1, 'rgba(14,27,26,0)');
      x.fillStyle = h; x.fillRect(0, 0, s, s);
      g = x.createRadialGradient(m, m, 0, m, m, r);
      g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(0.7, 'rgba(255,255,255,' + a * 0.92 + ')');
      g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, s, s); return c;
    }
    function crystal(r) {
      var s = Math.ceil(r * 2 + 12), c = document.createElement('canvas'); c.width = c.height = s;
      var x = c.getContext('2d'); x.translate(s / 2, s / 2);
      x.lineCap = 'round'; x.lineWidth = Math.max(1, r / 7);
      function arms() {
        for (var i = 0; i < 6; i++) {
          x.save(); x.rotate(i * Math.PI / 3);
          x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r);
          x.moveTo(0, -r * 0.55); x.lineTo(r * 0.26, -r * 0.78); x.moveTo(0, -r * 0.55); x.lineTo(-r * 0.26, -r * 0.78);
          x.moveTo(0, -r * 0.3); x.lineTo(r * 0.18, -r * 0.45); x.moveTo(0, -r * 0.3); x.lineTo(-r * 0.18, -r * 0.45);
          x.stroke(); x.restore();
        }
        x.beginPath(); x.arc(0, 0, r * 0.12, 0, Math.PI * 2); x.fill();
      }
      x.shadowColor = 'rgba(14,27,26,0.45)'; x.shadowBlur = r * 0.45; x.strokeStyle = x.fillStyle = 'rgba(255,255,255,0.9)'; arms();
      x.shadowColor = 'rgba(255,255,255,0.9)'; x.shadowBlur = r * 0.6; x.strokeStyle = x.fillStyle = 'rgba(255,255,255,0.95)'; arms();
      return c;
    }
    var spr = {
      far: [softDot(2.6, 0.6), softDot(3.3, 0.55)],
      mid: [softDot(3.6, 0.8), softDot(4.6, 0.75)],
      near: [crystal(9), crystal(12), crystal(15)]
    };

    function rand(a, b) { return a + Math.random() * (b - a); }
    function make(layer, anyY) {
      var f = { layer: layer, x: rand(-40, W + 40), y: anyY ? rand(-H, H) : rand(-60, -10), ph: rand(0, 6.28), rot: rand(0, 6.28) };
      if (layer === 0) { f.s = spr.far[(Math.random() * 2) | 0]; f.vy = rand(14, 26); f.sw = rand(4, 10); f.k = 0.35; f.a = rand(0.35, 0.6); }
      else if (layer === 1) { f.s = spr.mid[(Math.random() * 2) | 0]; f.vy = rand(28, 48); f.sw = rand(8, 18); f.k = 0.7; f.a = rand(0.55, 0.85); }
      else { f.s = spr.near[(Math.random() * 3) | 0]; f.vy = rand(42, 70); f.sw = rand(14, 26); f.k = 1; f.a = rand(0.6, 0.9); f.vr = rand(-0.6, 0.6); f.tw = rand(0, 6.28); }
      f.vx = 0; return f;
    }
    function size() {
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      cvs.width = Math.round(W * DPR); cvs.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var area = W * H, total = Math.round(Math.min(phone ? 70 : 150, Math.max(35, area / (phone ? 7000 : 9500))));
      var want = [Math.round(total * 0.5), Math.round(total * 0.36), Math.max(4, Math.round(total * 0.14))];
      var have = [0, 0, 0]; flakes.forEach(function (f) { have[f.layer]++; });
      for (var L = 0; L < 3; L++) { while (have[L] < want[L]) { flakes.push(make(L, true)); have[L]++; } }
      flakes = flakes.filter(function (f) { if (have[f.layer] > want[f.layer]) { have[f.layer]--; return false; } return true; });
    }

    var last = 0;
    function frame(ts) {
      raf = requestAnimationFrame(frame);
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016; last = ts;
      var t = ts / 1000;
      windTarget = Math.sin(t * 0.13) * 14 + Math.sin(t * 0.37 + 1.3) * 6 + (mouseX > -1e3 ? ((mouseX / W) - 0.5) * 36 : 0);
      wind += (windTarget - wind) * Math.min(1, dt * 0.8);
      lift *= Math.pow(0.04, dt);
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.ph += dt * (0.6 + f.k * 0.5);
        var dx = 0, dy = 0;
        if (mouseX > -1e3) {
          var ex = f.x - mouseX, ey = f.y - mouseY, dd = ex * ex + ey * ey, R = 110 * f.k + 30;
          if (dd < R * R && dd > 1) { var dist = Math.sqrt(dd), push = (1 - dist / R) * 260 * f.k; dx = ex / dist * push; dy = ey / dist * push; }
        }
        f.vx += ((wind * f.k + dx) - f.vx) * Math.min(1, dt * 2.5);
        f.x += (f.vx + Math.sin(f.ph) * f.sw) * dt;
        f.y += (f.vy * (0.85 + f.k * 0.15) - lift * f.k + dy * 0.6) * dt;
        if (f.y > H + 30 || f.x < -60 || f.x > W + 60) {
          var nf = make(f.layer, false);
          if (f.x < -60) { nf.x = W + 40; nf.y = rand(-20, H * 0.7); } else if (f.x > W + 60) { nf.x = -40; nf.y = rand(-20, H * 0.7); }
          flakes[i] = f = nf;
        }
        var a = f.a;
        if (f.layer === 2) { f.rot += f.vr * dt; f.tw += dt * 1.7; a *= 0.78 + 0.22 * Math.sin(f.tw); }
        ctx.globalAlpha = a;
        var s = f.s, hw = s.width / 2;
        if (f.layer === 2) { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.drawImage(s, -hw, -hw); ctx.restore(); }
        else ctx.drawImage(s, f.x - hw, f.y - hw);
      }
      ctx.globalAlpha = 1;
      if (alpha < 1 && ts - t0 > 50) { alpha = 1; cvs.style.opacity = '1'; }
    }
    function play() { if (running || getOff() || document.hidden) return; running = true; last = 0; t0 = performance.now(); raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    /* toggle button */
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:9991;width:38px;height:38px;border-radius:50%;' +
      'border:1px solid rgba(201,169,110,.55);background:rgba(14,27,26,.72);color:#F3EEE6;cursor:pointer;padding:0;' +
      'display:flex;align-items:center;justify-content:center;font:18px/1 system-ui,sans-serif;backdrop-filter:blur(6px);' +
      '-webkit-backdrop-filter:blur(6px);box-shadow:0 4px 14px rgba(0,0,0,.25);transition:transform .2s ease,opacity .3s ease;opacity:.85';
    btn.onmouseenter = function () { btn.style.transform = 'scale(1.08)'; btn.style.opacity = '1'; };
    btn.onmouseleave = function () { btn.style.transform = ''; btn.style.opacity = '.85'; };
    function label() {
      var off = getOff();
      btn.textContent = '❄';
      btn.style.color = off ? 'rgba(243,238,230,.45)' : '#F3EEE6';
      btn.setAttribute('aria-label', off ? 'Turn snow on' : 'Turn snow off');
      btn.title = off ? 'Let it snow' : 'Stop the snow';
    }
    btn.onclick = function () {
      var off = !getOff(); setOff(off); label();
      if (off) { cvs.style.opacity = '0'; setTimeout(function () { if (getOff()) { stop(); ctx.clearRect(0, 0, W, H); } }, 900); }
      else { cvs.style.opacity = '1'; play(); }
      try { window.gtag && gtag('event', 'snow_toggle', { state: off ? 'off' : 'on' }); } catch (e) {}
    };
    label();

    document.body.appendChild(cvs); document.body.appendChild(btn);
    size();
    /* keep the button clear of anything docked at the bottom (phone Call/WhatsApp/Book bar, January notice band) */
    function place() {
      var top = window.innerHeight;
      [].forEach.call(document.querySelectorAll('.mbar,#abj-dl.on'), function (el) {
        var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        if (!r.height || cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
        if (r.left < 70 && r.top > window.innerHeight - 240 && r.top < top) top = r.top;   /* only things under the button's corner */
      });
      var gap = window.innerHeight - top;
      btn.style.bottom = (gap > 0 ? gap + 10 : 14) + 'px';
    }
    place(); setInterval(place, 800); window.addEventListener('resize', place, { passive: true });
    window.addEventListener('resize', function () { size(); }, { passive: true });
    window.addEventListener('mousemove', function (e) { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });
    document.addEventListener('mouseleave', function () { mouseX = mouseY = -1e4; });
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0, v = y - lastScroll; lastScroll = y;
      lift = Math.max(-60, Math.min(140, lift + v * 0.9));
    }, { passive: true });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
    if (!getOff()) { play(); }
  }

  function later() { setTimeout(function () { (window.requestIdleCallback || setTimeout)(start, { timeout: 2000 }); }, 1500); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
})();
