/* ---------- more checks (2 Dec 2026): pages that must stay offline, services ABJ doesn't offer, customer postcodes,
   language pages, script versions, cookie banners, finance terms, forwarding domain, copyright year ---------- */
Object.assign(DEF,{
 mustoff:['Page that should be offline is live again','seo','High','These pages were taken down on purpose. Tilda\'s "Publish all pages" brings them back.','Unpublish the page again in Tilda (unpublish, don\'t delete) and publish pages one at a time, never with "Publish all pages".'],
 notoffered:['Mentions a service ABJ doesn\'t offer','biz','High','Customers and AI assistants will ask for something ABJ can\'t supply.','Remove or reword it. ABJ doesn\'t offer door samples (the surveyor brings swatches), replacement kitchen or sliding wardrobe doors, standalone TV wall mounting, office partitions or kitchen spraying.'],
 custaddr:['Full postcode on the page (customer privacy)','biz','High','Customer addresses must stay private.','Show only the postcode area (e.g. "CB2") and the town. The only full postcode should be ABJ\'s own, PE1 2AZ.'],
 langpage:['Language page set up wrong (lang or hreflang)','seo','Medium','Google may show the wrong language version, or none.','Each of /pl, /lt and /ru needs the abj-lang-attr script in its page head code and the 5 hreflang tags (en-GB, pl, lt, ru, x-default). The homepage needs the same 5 tags.'],
 pinmix:['Page loads an older version of an ABJ script','spd','Medium','This page runs older code, so recent fixes are missing on it.','Change the @version in the jsDelivr address on this page to the one most pages use, then re-publish the page.'],
 twobanners:['Two cookie banners can show','biz','Medium','The page\'s own banner doesn\'t pass consent to Google, so visits go unrecorded.','Keep the #kc-ck{display:none!important} rule in the site head code so only the site banner shows.'],
 finterms:['0% finance mentioned without its terms','biz','Medium','0% finance has a minimum spend, so leaving it out can mislead customers.','Add "on orders of £6,000 or more with a 50% deposit" next to it, or link to /flexible-finance.'],
 altdomain:['Internal links using abjinteriors.co.uk','seo','Low','That domain only forwards, so every click goes through an extra redirect.','Link to https://abjkitchensandbedrooms.co.uk/… or use a relative /link.'],
 oldyear:['Copyright year out of date','seo','Low','An old year makes the site look unmaintained.','Update the © year in the footer.']
});
WRONG.push([/\b(17|seventeen)\+?\s+years?(\s+of)?\s+(experience|in\s+business|trading|joinery)\b/i,'17 years (it is 20 years of experience)']);
var MUSTOFF=['/free-door-samples','/free-door-samples-dev-s6d1','/page399455003.html','/page399385903.html','/page418622603.html'];
var NOTOFFERED=[
 [/\b(free\s+)?(door|colour|finish)\s+samples?\b/i,'door samples'],
 [/\breplacement\s+(kitchen\s+|cupboard\s+|cabinet\s+)?doors?\b|\b(kitchen|cupboard|cabinet)\s+door\s+replacements?\b/i,'replacement kitchen doors'],
 [/\breplacement\s+sliding\s+(wardrobe\s+)?doors?\b|\bsliding\s+(wardrobe\s+)?door\s+replacements?\b/i,'replacement sliding wardrobe doors'],
 [/\b(tv|television)\s+(wall\s+)?mounting\s+service\b|\bwall[\s-]mount(ing)?\s+(your\s+)?(tv|television)\b/i,'standalone TV wall mounting'],
 [/\boffice\s+partition(s|ing)?\b/i,'office partitions'],
 [/\b(kitchen|cabinet|cupboard)\s+(re)?spray(s|ing|ed)?\b|\bspray[\s-]?paint(s|ing|ed)?\s+(your\s+)?(kitchen|cabinets|cupboards|doors)\b/i,'kitchen spraying']
];
var NEGATE=/\b(no|not|don'?t|do not|doesn'?t|does not|never|instead of|rather than|we can'?t|cannot)\b[^.]{0,40}$/i;
var LANGS={'/pl':'pl','/lt':'lt','/ru':'ru'},HREFS=['en-gb','pl','lt','ru','x-default'];
var PINRE=/cdn\.jsdelivr\.net\/gh\/ishhussain5-rgb\/abj-social-media@([\w.-]+)\/([^"'\s?#)<]+)/g;
function captureMore(P,d,html,url){
 try{
  P.langAttr=(d.documentElement&&d.documentElement.getAttribute('lang')||'').toLowerCase();
  P.langScript=!!d.getElementById('abj-lang-attr');
  P.hreflang=[].slice.call(d.querySelectorAll('link[rel=alternate][hreflang]')).map(function(l){return (l.getAttribute('hreflang')||'').toLowerCase()});
  P.pins={};var m;PINRE.lastIndex=0;while((m=PINRE.exec(html)))P.pins[m[2]]=m[1];
  P.kcck=/id=["']?kc-ck\b/.test(html);P.kcHide=/#kc-ck\s*\{\s*display\s*:\s*none\s*!important/.test(html);
  P.altLinks=[].slice.call(d.querySelectorAll('a[href]')).map(function(a){return a.getAttribute('href')||''}).filter(function(h){return /\/\/(www\.)?abjinteriors\.(co\.)?uk/i.test(h)});
 }catch(e){}
}
async function fetchMore(){
 S.site.mustoff={};
 await Promise.all(MUSTOFF.map(async function(p){try{var r=await fetch(p,{cache:'no-store',redirect:'manual'});S.site.mustoff[p]=r.status}catch(e){S.site.mustoff[p]=0}}));
}
function analyseMore(ok){
 var g=S.groups||{},yr=new Date().getFullYear();
 if(g.seo&&S.site.mustoff)Object.keys(S.site.mustoff).forEach(function(p){if(S.site.mustoff[p]===200)add('mustoff',ORIGIN+p,'returns 200 (should be 404)')});
 var pinCount={};
 ok.forEach(function(P){if(P.refresh||P.path===SELF)return;Object.keys(P.pins||{}).forEach(function(f){var k=f+'@'+P.pins[f];pinCount[f]=pinCount[f]||{};pinCount[f][P.pins[f]]=(pinCount[f][P.pins[f]]||0)+1})});
 var pinMain={};Object.keys(pinCount).forEach(function(f){var v=pinCount[f],best=null;Object.keys(v).forEach(function(x){if(best===null||v[x]>v[best])best=x});pinMain[f]=best});
 ok.forEach(function(P){
  if(P.refresh||P.path===SELF)return;
  var legal=LEGAL.test(P.path),txt=(P.visText||'')+' '+(P.title||'')+' '+(P.desc||''),path=(P.path||'/').replace(/\/$/,'')||'/';
  if(g.biz){
   if(!legal){var seen={};NOTOFFERED.forEach(function(n){var re=new RegExp(n[0].source,'gi'),m;while((m=re.exec(txt))){var before=txt.slice(Math.max(0,m.index-60),m.index),ctx=txt.slice(Math.max(0,m.index-80),m.index+m[0].length+80);
     if(NEGATE.test(before))continue;if(n[1]==='standalone TV wall mounting'&&/media\s+wall/i.test(ctx))continue;
     if(!seen[n[1]]){seen[n[1]]=1;add('notoffered',P.url,n[1]+': "'+m[0]+'"')}}})}
   if(!legal){var pcs={},m2,pre=/\b([A-Z]{1,2}[0-9][A-Z0-9]?)\s?([0-9][A-Z]{2})\b/g;while((m2=pre.exec(P.visText||''))){var pc=m2[1]+' '+m2[2];if(pc!=='PE1 2AZ')pcs[pc]=1}
    Object.keys(pcs).slice(0,5).forEach(function(pc){add('custaddr',P.url,pc)})}
   if(P.kcck&&!P.kcHide)add('twobanners',P.url,'page banner #kc-ck is not hidden');
   if(!legal&&/\b0\s?%\s*(apr\s+)?finance\b|\binterest[\s-]free\s+(credit|finance)\b/i.test(txt)&&!/£\s?6,?000/.test(txt))add('finterms',P.url,'no £6,000 minimum on the page');
  }
  if(g.seo){
   var lc=LANGS[path];
   if(lc){var bad=[];if(!P.langScript&&P.langAttr!==lc)bad.push('lang is "'+(P.langAttr||'none')+'", no abj-lang-attr script');
    var miss=HREFS.filter(function(h){return (P.hreflang||[]).indexOf(h)<0});if(miss.length)bad.push('hreflang missing: '+miss.join(', '));
    if(bad.length)add('langpage',P.url,bad.join('; '))}
   if(path==='/'){var mh=HREFS.filter(function(h){return (P.hreflang||[]).indexOf(h)<0});if(mh.length)add('langpage',P.url,'homepage hreflang missing: '+mh.join(', '))}
   (P.altLinks||[]).slice(0,3).forEach(function(h){add('altdomain',P.url,h)});
   var cy=(P.visText||'').match(/(©|\(c\)|copyright)\s*(\d{4}\s*[–-]\s*)?(\d{4})/i);if(cy&&+cy[3]<yr)add('oldyear',P.url,'© '+cy[3]);
  }
  if(g.spd)Object.keys(P.pins||{}).forEach(function(f){var mv=pinMain[f];if(mv&&P.pins[f]!==mv&&pinCount[f][mv]>=3)add('pinmix',P.url,f+' @'+P.pins[f]+' (most pages: @'+mv+')')});
 });
}
