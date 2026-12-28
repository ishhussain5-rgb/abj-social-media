/* offers_between(code): /offers when nothing is running. Takes the finished offers down, keeps the general terms.
   28 Dec 2026, Ish: "Take November's down for now". Old page: IndexedDB abj_svc_bak 'live-343764303-<rec>-before-offers-between-20261228'. */
window.offersBetween = c => {
  const one = (a, b) => { const n = c.split(a).length - 1; if (n !== 1) throw 'count ' + n + ': ' + a.slice(0, 50); c = c.split(a).join(b); };
  const re = (r, b) => { const m = c.match(r); if (!m) throw 'no match ' + String(r).slice(0, 60); c = c.replace(r, () => b); };
  one('November offers · 1–30 November 2026', 'New offers coming in January');
  one('aria-label="This month\'s offers"', 'aria-label="Offers"');
  one('>See this month’s offers</a>', '>What happens next</a>');
  re(/<b>2<\/b>(\s*)<span>Offers this month, both the real thing<\/span>/, '<b>Jan</b> <span>New offers on kitchens and bedrooms</span>');
  re(/<span class="kick">This month<\/span><h2([^>]*)>Two November offers<\/h2>/, '<span class="kick">Coming up</span><h2 style="margin-top:16px">January’s offers are on their way</h2>');
  one('Every saving is measured against our genuine standard prices, and every extra is made or fitted by us. Mention the code at your design visit.', 'November’s offers have finished, and we are choosing the next ones now. If you ordered with us in November, everything on your order still stands.');
  // card 1
  re(/<span class="kick">Black Friday, done honestly<\/span>[\s\S]*?<\/article>/, '<span class="kick">Planning a kitchen</span> <h3>You can start before the offer does</h3> <p>The design visit is free all year. Have the room measured now and you will have a 3D design to look at while you decide.</p> <div class="oft"><a class="lnk" href="#kc-book">Book a free visit</a></div> <small>January’s kitchen offer will be listed here once it is confirmed, with its dates and full terms.</small> </div> </article>');
  // card 2
  re(/<span class="kick">Christmas Glow<\/span>[\s\S]*?<\/article>/, '<span class="kick">Planning a bedroom</span> <h3>Send us a photo of the wall</h3> <p>A picture and a rough width are enough for a first chat about wardrobes. Message us on WhatsApp and we will tell you what could work.</p> <div class="oft"><a class="lnk" href="https://wa.me/447479219421?text=Hi%20ABJ%2C%20here%20is%20a%20photo%20of%20the%20wall%20for%20wardrobes%3A">WhatsApp a photo</a></div> <small>January’s bedroom offer will be listed here once it is confirmed, with its dates and full terms.</small> </div> </article>');
  one('<span class="kick">Claim your offer</span>', '<span class="kick">Free design visit</span>');
  one('We will measure, design your room in 3D and show the offer on your quote.', 'We will measure up, design the room in 3D and send you an itemised quote.');
  re(/<details><summary>Storage Upgrade \(code STORE26\)<\/summary>[\s\S]*?<\/details>\s*<details><summary>Christmas Glow \(code GLOW26\)<\/summary>[\s\S]*?<\/details>/, '');
  if (/STORE26|GLOW26|November 2026|24 December/.test(c)) throw 'old offer left: ' + c.match(/.{30}(STORE26|GLOW26|November 2026|24 December).{20}/)[0];
  return c;
};
