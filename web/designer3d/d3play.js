/* ABJ designer card on the service pages (29 Dec 2026). Colour dots change the picture in place and carry the colour into the 3D designer;
   anyone with a design saved on this device is offered it back. Markup: section.d3p[data-room][data-name][data-look], .d3p-im img, .d3p-dots button[data-col][data-name]. */
(() => {
  const ev = a => { try { if (window.gtag) gtag('event', 'room_designer_3d', { action: a, room: 'card' }); } catch (e) {} };
  document.querySelectorAll('.d3p').forEach(s => {
    if (s.dataset.on) return; s.dataset.on = 1;
    const im = s.querySelector('.d3p-im img'), dots = [...s.querySelectorAll('.d3p-dots button')], out = s.querySelector('.d3p-out'), go = s.querySelector('.d3p-go'), room = s.dataset.room;
    const small = matchMedia('(max-width:760px)').matches, url = b => b.dataset.src + (small ? '-m' : '') + '.webp', links = [...s.querySelectorAll('a[href*="/design-your-room"]')];
    const base = new Map(links.map(a => [a, a.getAttribute('href')])), label = go.innerHTML; let mine = false, cur = 0;
    try { const o = JSON.parse(localStorage.getItem('abj_d3') || 'null'); mine = !!(o && o.mine && { k: 'kitchen', b: 'bedroom', w: 'wardrobe', m: 'mediawall' }[o.t] === room); } catch (e) {}
    if (mine) { go.innerHTML = '<span class="dk">Carry on with my ' + s.dataset.name + '</span><span class="mb">Carry on</span>'; go.setAttribute('href', base.get(go).replace(/#.*/, '#room=' + room + '&mine=1')); }
    let ready = false; const pre = () => { if (ready) return; ready = true; dots.forEach(b => { new Image().src = url(b); }); };
    dots.forEach((b, i) => { b.addEventListener('pointerenter', pre, { passive: true }); b.addEventListener('focus', pre);
      b.addEventListener('click', () => {
        const n = ++cur; dots.forEach(x => x.setAttribute('aria-pressed', x === b)); out.textContent = b.dataset.name;
        links.forEach(a => a.setAttribute('href', base.get(a).replace(/&(col|style)=[^&]*/g, '') + '&' + (b.dataset.q || 'col=' + b.dataset.col))); if (mine) { mine = false; go.innerHTML = label; }
        const t = new Image(); t.src = url(b); (t.decode ? t.decode() : Promise.resolve()).catch(() => {}).then(() => { if (n !== cur) return;
          const old = im.cloneNode(); old.className = 'd3p-old'; old.alt = ''; old.removeAttribute('loading'); im.after(old); im.removeAttribute('srcset'); im.src = t.src; im.alt = im.dataset.alt.replace('%', b.dataset.name.toLowerCase());
          requestAnimationFrame(() => requestAnimationFrame(() => { old.style.opacity = 0; })); setTimeout(() => old.remove(), 420); });
        ev('card_colour'); pre(); }); });
    go.addEventListener('click', () => ev(mine ? 'card_carry_on' : 'card_open'));
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); setTimeout(pre, 900); } }); io.observe(s); }
  });
})();
