/* 23 Dec 2026: link the "Areas we cover" hub (/areas-we-cover) from both footers.
   abjHubLink(code) -> new code or null. In-record footer: <div class="ft-a"> list of <a>; Tilda footer page: .abjf-areas <ul>. */
window.abjHubLink = function (code) {
  let c = String(code), n = 0;
  c = c.replace(/(<div class="ft-a">[\s\S]*?)(<\/div>)/, (m, a, b) => { if (a.includes('/areas-we-cover')) return m; n++; return a + '<a href="/areas-we-cover">All areas &rarr;</a>' + b; });
  c = c.replace(/(class="abjf-areas[\s\S]*?<ul>[\s\S]*?)(<\/ul>)/, (m, a, b) => { if (a.includes('/areas-we-cover')) return m; n++; return a + '<li><a href="/areas-we-cover">All areas &rarr;</a></li>' + b; });
  return n ? c : null;
};
