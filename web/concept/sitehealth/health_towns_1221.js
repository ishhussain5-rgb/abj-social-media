/* ---------- town landing pages (21 Dec 2026): photo credits, town name in title/H1/schema, breadcrumb, share image,
   quick form, and how alike the town pages are (local sections only; the shared form, FAQs and room ideas are left out) ---------- */
Object.assign(DEF,{
 towncredit:['Town page photos without credits','seo','High','The town photos come from Wikimedia Commons, and their licences say each one must be credited.','Keep the "Photos from Wikimedia Commons" line under the photos, with each photo\'s author and licence link.'],
 townname:['Town name missing from the title, H1 or schema','seo','High','Google needs the town in the page title, the main heading and the Service schema to rank the page for that town.','Put the town name in the page title, the H1 and the Service schema areaServed name.'],
 townbread:['Breadcrumb points at the wrong page','seo','Medium','The breadcrumb tells Google where the page sits. A wrong address (often left over from the page it was copied from) confuses it.','Make the last BreadcrumbList item the page\'s own address and name (page head code in Tilda).'],
 townog:['Town page has no share image of its own','seo','Low','Links shared on Facebook or WhatsApp show the wrong picture, or none.','Set the page\'s social image to its own og-abj-<town>.jpg in the page settings.'],
 townform:['Town page has no quick quote form','biz','High','Visitors can\'t send an enquiry from the page.','Copy the quick form (form.qb) back into the page\'s booking section.'],
 townsimilar:['Town pages too alike','seo','Medium','Google can treat near-identical town pages as doorway pages and leave them out of results.','Rewrite the local parts (history, photos and captions, homes, the route) so each town page says something different. Only the local sections are compared.']
});
var TOWNLOCAL='.hero p,.tw-hs p,.tw-hf p,.tw-num,.tw-past,.tw-ph,.tw-sp,.tw-q,.tw-map p,.tw-rt p';
function captureTowns(P,d,html,url){
 if(!/<style id="abj-town-/.test(html))return;
 var T={},t=(d.querySelector('title')||{}).textContent||'';
 var m=t.match(/Bedrooms\s+(.+?)\s*\|\s*ABJ/i);T.name=m?m[1].trim():'';
 var h=d.querySelector('h1');T.h1=h?h.textContent.replace(/\s+/g,' ').trim():'';
 var cr=d.querySelector('.tw-cr');T.cr=cr?cr.textContent.replace(/\s+/g,' ').trim():'';T.crLinks=cr?cr.querySelectorAll('a[href*="commons.wikimedia.org"]').length:0;
 T.photos=[].slice.call(d.querySelectorAll('#kc .tw-ph img,#kc .tw-sp img,#kc .tw-past img,#kc .hero img.hi,#kc .tw-hs img,#kc .tw-hf>img')).length;
 T.og=((d.querySelector('meta[property="og:image"]')||{}).content||'');
 T.form=!!d.querySelector('form.qb');
 T.crumb='';T.area='';
 [].slice.call(d.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){try{var j=JSON.parse(s.textContent),list=j['@graph']||[j];
  list.forEach(function(o){if(o['@type']==='BreadcrumbList'&&o.itemListElement){var l=o.itemListElement[o.itemListElement.length-1];T.crumb=(l.item&&(l.item['@id']||l.item))||'';T.crumbName=l.name||''}
   if(o['@type']==='Service'&&o.areaServed)T.area=o.areaServed.name||''})}catch(e){}});
 var txt=[].slice.call(d.querySelectorAll(TOWNLOCAL)).map(function(e){return e.textContent}).join(' ').toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
 var w=txt.split(' '),sh={};for(var i=0;i+5<=w.length;i++)sh[w.slice(i,i+5).join(' ')]=1;T.sh=sh;T.nsh=Object.keys(sh).length;
 P.town=T;
}
function analyseTowns(ok){
 var g=S.groups||{},towns=ok.filter(function(P){return P.town&&!P.refresh});
 var norm=function(s){return (s||'').toLowerCase().replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()};
 towns.forEach(function(P){
  var T=P.town,n=norm(T.name),self=(P.url||'').replace(/\/$/,'');
  if(g.seo){
   if(!T.cr||!T.crLinks||!/(CC|public domain|licen)/i.test(T.cr))add('towncredit',P.url,T.photos+' town photos, '+T.crLinks+' credit links');
   var miss=[];if(!n)miss.push('title');else{if(norm(T.h1).indexOf(n.split(' ')[0])<0)miss.push('H1');if(norm(T.area).indexOf(n.split(' ')[0])<0)miss.push('schema areaServed')}
   if(miss.length)add('townname',P.url,'"'+(T.name||'?')+'" missing from '+miss.join(', '));
   if(T.crumb&&String(T.crumb).replace(/\/$/,'')!==self)add('townbread',P.url,'breadcrumb goes to '+String(T.crumb).split('/').pop());
   else if(!T.crumb)add('townbread',P.url,'no breadcrumb');
   if(!/og-abj-/.test(T.og))add('townog',P.url,T.og?T.og.split('/').pop():'none');
  }
  if(g.biz&&!T.form)add('townform',P.url,'no form.qb');
 });
 if(g.seo&&towns.length>1){
  towns.forEach(function(A){
   var best=0,who='';towns.forEach(function(B){if(A===B)return;var c=0;for(var k in A.town.sh)if(B.town.sh[k])c++;var j=c/Math.max(1,Math.min(A.town.nsh,B.town.nsh));if(j>best){best=j;who=B.path}});
   A.town.sim=best;if(best>0.35)add('townsimilar',A.url,Math.round(best*100)+'% of its local text also on '+who);
  });
 }
}
