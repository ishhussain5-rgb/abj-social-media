/* Builds the home bar / library / playroom / trade pages (30 Dec 2026). Run in the Tilda tab after abjrec.js.
   abjRM.build(base, key, commit) -> {code, meta}: base = live Shaker page code (form key, finance wording and shared CSS come from it).
   abjRM.dev(key, commit, base) duplicates the DEV Shaker page (stays noindex), sets title/address, saves and publishes it. */
(function () {
  const W = ms => new Promise(r => setTimeout(r, ms)), RAW = c => 'https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/' + c + '/web/concept/rooms/out/';
  const cut = (s, a, b, inc) => { const i = s.indexOf(a); if (i < 0) throw 'no ' + a.slice(0, 40); const j = s.indexOf(b, i); if (j < 0) throw 'no end ' + b; return s.slice(i, j + (inc ? b.length : 0)); };
  window.abjRM = {
    ids: {},
    async build(base, key, commit) {
      const g = u => fetch(u, { cache: 'no-store' }).then(r => { if (!r.ok) throw u + r.status; return r.text(); });
      const meta = JSON.parse(await g(RAW(commit) + 'meta.json'))[key]; let m = await g(RAW(commit) + key + '.html');
      const ms = base.indexOf('<main>'), me = base.indexOf('</main>') + 7, main = base.slice(ms, me);
      const bk = main.indexOf('<section class="bk"'), qi = main.lastIndexOf('<style', bk), qs = main.slice(qi, main.indexOf('</style>', qi) + 8);
      if (!qs.includes('.qb')) throw 'qb style';
      const fin = cut(main, '<p class="fin">', '</p>', true);
      const d3 = cut(main, '<!-- ABJ D3CTA -->', '<!-- /ABJ D3CTA -->');
      const keep = [cut(d3, '<link rel="stylesheet"', '>', true)].concat(d3.match(/<script src="[^"]+"[^>]*><\/script>/g) || []).join('\n');
      m = m.split('{{QBSTYLE}}').join(qs).split('{{FIN}}').join(fin).split('{{D3KEEP}}').join(keep);
      if (m.includes('{{')) throw 'placeholder';
      let tail = base.slice(me);
      tail = tail.replace(/(<h2[^>]*>)[^<]*Shaker[^<]*(<\/h2>)/, '$1' + meta.foot + '$2').split('/bookingform#kitchen').join('#kc-book');
      let head = base.slice(0, ms).replace(/<!-- ABJ [^>]*-->/, '<!-- ABJ ' + key + ' page: source web/concept/rooms/gen.py -->').split('/bookingform#kitchen').join('#kc-book');
      const code = (head + m.trim() + tail).replace(/abj-social-media@[0-9a-f]+\/js\/abj-qb\.min\.js/g, 'abj-social-media@427a782260bc5e091a0d2bd7444e483814d4b1bc/js/abj-qb.min.js');
      if ((code.match(/<h1/g) || []).length !== 1) throw 'h1'; if (/Shaker kitchen<\/h2>/.test(tail)) throw 'footer';
      return { code, meta, keep };
    },
    async live(key, commit, base, dup, tf, og) {
      let { code, meta } = await this.build(base, key, commit); const SITE = 'https://abjkitchensandbedrooms.co.uk/';
      if (/-dev-[a-z0-9]{4}/.test(code) || /DEV \(/.test(code)) throw 'dev left'; code = tf(code) || code;
      const id = this.live_[key] || +(await new Promise(res => td__ajax({ url: '/projects/submit/', dataToSend: { comm: 'dublicatepage', pageid: dup, csrf: getCSRF() }, ui: { ctext: 'dup' }, onSuccess: a => res(a), onError: () => res('err') })));
      if (!(id > 0)) throw 'dup'; this.live_[key] = id;
      td__showform__EditPageSettings(id); let f = null;
      for (let i = 0; i < 30 && !f; i++) { await W(500); f = document.querySelector('#popup_pagesettings #formpageedit'); }
      if (!f) throw 'settings'; await W(800); const url = SITE + meta.alias, t = meta.title;
      const set = (n, v) => { const e = f.querySelector('[name="' + n + '"]'); if (!e) throw 'field ' + n; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
      set('title', t); set('descr', meta.desc); set('meta_title', t); set('meta_descr', meta.desc); set('fb_title', t); set('fb_descr', meta.desc); set('alias', meta.alias); set('link_canonical', url); set('fb_img', og + key + '.jpg');
      (([...document.querySelectorAll('#popup_pagesettings .js-ps-popup-submit')].find(b => b.offsetParent)) || document.querySelector('#popup_pagesettings .js-ps-popup-submit')).click(); await W(3500); try { closepopup(); } catch (e) {}
      const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;'), nm = t.replace(/ \| ABJ$/, '').replace(/ \| .*$/, '');
      const head = '<!-- ABJ ' + nm.replace(/&/g, 'and') + ': breadcrumb (Service and FAQ schema are in the page block) -->\n<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: nm, item: url }] }) + '</script>\n<meta name="twitter:title" content="' + esc(t) + '">\n<meta name="twitter:description" content="' + esc(meta.desc) + '">\n';
      const fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;left:-3000px;top:0;width:1200px;height:800px'; fr.src = '/projects/editheadcode/?projectid=6121364&pageid=' + id; document.body.appendChild(fr); let ok = 0;
      for (let i = 0; i < 80 && !ok; i++) { await W(500); try { ok = fr.contentWindow.ace && fr.contentDocument.querySelector('.ace_editor'); } catch (e) {} } if (!ok) throw 'head editor';
      const hw = fr.contentWindow, old = hw.ace.edit(hw.document.querySelector('.ace_editor')).getValue(); this.oldhead = old;
      hw.ace.edit(hw.document.querySelector('.ace_editor')).setValue(head, -1); [...hw.document.querySelectorAll('textarea')].filter(x => /BreadcrumbList/.test(x.value)).forEach(x => { x.value = head; });
      hw.document.querySelector('.js-btn-save').click(); await W(3000); fr.remove();
      window.__devOnly = false; window.__r = []; await abjRec(id, o => o.includes('<main>') ? code : null, 'rooms-live-20261230');
      return key + ' ' + id + ' ' + window.__r.join(';');
    },
    live_: {},
    async dev(key, commit, base, dup) {
      const { code, meta } = await this.build(base, key, commit); let id = this.ids[key];
      if (!id) {
        id = await new Promise(res => td__ajax({ url: '/projects/submit/', dataToSend: { comm: 'dublicatepage', pageid: dup, csrf: getCSRF() }, ui: { ctext: 'dup' }, onSuccess: a => res(a), onError: () => res('err') }));
        if (!(+id > 0)) throw 'dup ' + id; id = this.ids[key] = +id;
        td__showform__EditPageSettings(id); let f = null;
        for (let i = 0; i < 30 && !f; i++) { await W(500); f = document.querySelector('#popup_pagesettings #formpageedit'); }
        if (!f) throw 'settings'; await W(800);
        const set = (n, v) => { const e = f.querySelector('[name="' + n + '"]'); if (!e) throw 'field ' + n; e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
        const t = meta.title + ' DEV (private test - do not delete)';
        set('title', t); set('descr', meta.desc); set('meta_title', t); set('meta_descr', meta.desc); set('fb_title', meta.title); set('fb_descr', meta.desc); set('alias', meta.alias); set('link_canonical', '');
        (([...document.querySelectorAll('#popup_pagesettings .js-ps-popup-submit')].find(b => b.offsetParent)) || document.querySelector('#popup_pagesettings .js-ps-popup-submit')).click();
        await W(3500); try { closepopup(); } catch (e) {}
      }
      window.__devOnly = true; window.__r = [];
      await abjRec(id, old => old.includes('<main>') ? code : null, 'rooms-' + commit.slice(0, 7));
      return key + ' ' + id + ' ' + window.__r.join(';');
    }
  };
})();
