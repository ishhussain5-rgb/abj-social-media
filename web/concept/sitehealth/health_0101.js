/* 1 Jan 2027: the scanner flags customer street names on a page, and old month wording on /offers; follows the two renamed project pages.
   health0101(code) -> new code, null if not the record or already done. */
window.health0101 = o => {
  if (!/ hdfit:\[/.test(o) || / street:\[/.test(o)) return null;
  const one = (s, a, b) => { if (s.split(a).length !== 2) throw 'anchor ' + a.slice(0, 50); return s.replace(a, () => b); };
  let c = o.split('/case-study-kings-road-kitchen-peterborough-dev').join('/@@A').split('/project-media-walls-park-road-peterborough-dev').join('/@@B')
    .split('/case-study-kings-road-kitchen-peterborough').join('/case-study-open-plan-kitchen-peterborough').split('/project-media-walls-park-road-peterborough').join('/project-media-walls-peterborough')
    .split('/@@A').join('/case-study-kings-road-kitchen-peterborough-dev').split('/@@B').join('/project-media-walls-park-road-peterborough-dev');
  c = one(c, " hdfit:['", " street:['Customer street name on the page','biz','High','Jobs may only show the town or postcode area.','Take the street out of the text, address and photo captions.'],\n offmon:['Offers page names a month that has gone','biz','Medium','Visitors see an old month on the offers page.','Update the wording on /offers.'],\n hdfit:['");
  c = one(c, "P.hdfit=!d.querySelector(", "P.street=/(?:project|kitchen|case study|job|home)[^.<]{0,40}\\b(?:on|at|in|·)\\s+[A-Z][a-z]+ (?:Road|Lane|Avenue|Drive|Crescent),? Peterborough/i.test(((d.querySelector('main')||d.body).textContent||'').replace(/Brassey Close/g,''));P.offmon=/\\/offers$/.test(P.url||'')&&(()=>{const M=['January','February','March','April','May','June','July','August','September','October','November','December'],n=new Date().getMonth(),t=(d.querySelector('main')||d.body).textContent;return new RegExp('coming in (?:'+M.filter((_,i)=>i===n||i===(n+11)%12).join('|')+')').test(t)})();P.hdfit=!d.querySelector(");
  c = one(c, "if(P.hdfit===false)add(", "if(P.street)add('street',P.url,'street name next to a project');\n  if(P.offmon)add('offmon',P.url,'month wording');\n  if(P.hdfit===false)add(");
  return c;
};
