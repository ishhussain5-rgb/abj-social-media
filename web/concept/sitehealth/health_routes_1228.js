/* ---------- 28 Dec 2026: enquiry route on the service pages, dead quick forms, expired offers, sentences repeated across pages,
   test pages Google could index, old 80-mile radius ---------- */
Object.assign(DEF,{
 enqlong:['Service page sends people to the long form','biz','Medium','On these pages every booking button should open the short form on the page. The long form asks for more and loses people.','Point the button at #kc-book. Only the small "full booking form" link should go to /bookingform.'],
 enqcarry:['Style or guide price no longer goes with the enquiry','biz','Medium','When someone taps a style or uses the price guide, ABJ should see it in the enquiry.','Put back data-qk / data-qv on the style cards and the price button, and load the abj-qb.min.js version that carries notes.'],
 enqhero:['Second button missing at the top of a service page','biz','Low','Kitchens and kitchen fitters should have a Call button. Wardrobes, bedrooms and media walls should have WhatsApp a photo.','Put the second button back next to "Book a free visit".'],
 formdead:['Quick form can\'t send','biz','High','The form is on the page but the script that sends it is not, so enquiries would be lost.','Load abj-qb.min.js on the page.'],
 offerold:['Offer has ended but is still showing','biz','High','Visitors are being shown an offer they can no longer have.','Update the offer dates and wording, or take the offer down.'],
 repeatsent:['Same sentence used on more than one page','seo','Low','Each page should say something of its own. Forms, finance wording, reviews and legal pages are left out.','Reword the sentence on all but one of the pages.'],
 devopen:['Test page that Google could index','seo','High','A test copy with no noindex tag can show up in Google next to the real page.','Turn on "Forbid search engines from indexing this page" in the Tilda page settings, then publish the test page.']
});
WRONG.push([/\b(within|up to|covers?|covering)\s+(an?\s+)?80[\s-]?miles?\b(?!\s+away)|\b80[\s-]mile\s+radius\b/i,'80-mile service area (it is 100 miles)']);
/* pages that load a newer script on purpose: not "an older version" */
var PINOK={'js/abj-qb.min.js':['427a782260bc5e091a0d2bd7444e483814d4b1bc'],'web/concept/post-skin.js':['02ed735582fd765aa52e1bdc992b250e93f862a5']};
/* files named by their content (web/shared/90c9e0cb61.js) are the same file in every version */
function pinSame(f,v){return /^web\/shared\/[0-9a-f]{10}\.(js|css)$/.test(f)||!!(PINOK[f]&&PINOK[f].indexOf(v)>=0)}
var ENQP={'/bespoke-kitchens':{h:'tel',c:5,p:1},'/bespoke-wardrobes':{h:'wa',c:6,p:1},'/bespoke-bedrooms-abj':{h:'wa',c:6,p:1},'/media-walls':{h:'wa',c:5,p:1},'/kitchen-fitters-peterborough':{h:'tel',c:0,p:0}};
var DEVP=['/bespoke-kitchens-dev-k7q2','/bespoke-wardrobes-dev-w4m8','/bespoke-bedrooms-dev-b3n6','/kitchen-fitters-peterborough-dev-f5t8','/gallery-dev-g7l3','/faq-abj-dev-q4z6','/case-study-kings-road-kitchen-peterborough-dev-c3k8','/case-study-handleless-island-kitchen-dev-h6w2','/bookingform-dev-k9b4','/case-study-cream-oak-living-room-dev-r5c1','/case-study-vaulted-lounge-dressing-room-dev-v8l4','/offers-dev-o8f2'];
var MON=['january','february','march','april','may','june','july','august','september','october','november','december'];
function captureRoutes(P,d,html,url){
 try{
  P.qbForm=!!d.querySelector('form.qb');P.qbJs=/\/abj-qb(\.min)?\.js/.test(html);
  P.bookLinks=[].slice.call(d.querySelectorAll('#kc a[href*="/bookingform"]')).map(function(a){return a.textContent.replace(/\s+/g,' ').trim()||'(no text)'});
  P.qkCards=d.querySelectorAll('a.card[data-qv]').length;P.qkPrice=!!d.querySelector('#kc-cb[data-qv]');
  var ha=[].slice.call(d.querySelectorAll('.hero .acts a')).map(function(a){return a.getAttribute('href')||''}).join(' ');P.heroTel=/tel:/.test(ha);P.heroWa=/wa\.me/.test(ha);
  /* sentences: paragraphs and list items in the page's own copy */
  var town=/<style id="abj-town-/.test(html),out={},els=[].slice.call(d.querySelectorAll(town?TOWNLOCAL:'main p,main li,main figcaption,#kc p,#kc figcaption,.t-feed__post-popup__text-wrapper,#feed-text .t-redactor__text'));
  els.forEach(function(e){
   if(e.closest('form,header,footer,nav,.ft,.hd,.mm,.ck,#kc-ck,blockquote,[class*="review"],[class*="fin"],script,template'))return;
   var c=e.cloneNode(true);[].slice.call(c.querySelectorAll('br,p,li,h1,h2,h3,h4,figcaption,div')).forEach(function(b){b.insertAdjacentText('afterend',' . ')});[].slice.call(c.querySelectorAll('script,style,form,noscript')).forEach(function(b){b.remove()});
   c.textContent.replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).forEach(function(s){s=s.trim();
    if(s.length<55||s.split(' ').length<9)return;if(/finance|credit broker|cookies|deposit|\bFRN\b|\bAPR\b|statutory|wikimedia|3 Brassey|01733/i.test(s))return;
    out[s.toLowerCase().replace(/[^a-z0-9£ ]+/g,'').replace(/\s+/g,' ').trim()]=s});
  });
  P.sents=out;
 }catch(e){P.sents=P.sents||{}}
}
async function fetchRoutes(){
 S.site.devopen={};
 await Promise.all(DEVP.map(async function(p){try{var r=await fetch(p,{cache:'no-store'});if(r.status!==200)return;var h=await r.text();if(!/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(h)&&!/<meta[^>]+noindex[^>]*name=["']robots/i.test(h)&&!/noindex/i.test(r.headers.get('x-robots-tag')||''))S.site.devopen[p]=1}catch(e){}}));
}
function offerEnded(txt,now){
 var re=/(?:\b\d{1,2}\s*(?:st|nd|rd|th)?\s*(?:[–—-]|to|and)\s*)?\b(\d{1,2})(?:st|nd|rd|th)?\s+(january|february|march|april|may|june|july|august|september|october|november|december)\b(?:\s+(20\d\d))?/gi,m,last=null;
 while((m=re.exec(txt))){
  var b=txt.slice(Math.max(0,m.index-70),m.index);if(!/\b(orders?|ordered|signed|offers?|ends?|until|before|by|valid|runs?|between)\b/i.test(b))continue;
  var mo=MON.indexOf(m[2].toLowerCase()),y=m[3]?+m[3]:now.getFullYear(),t=new Date(y,mo,+m[1],23,59);
  if(!m[3]&&now-t>183*864e5)t=new Date(y+1,mo,+m[1],23,59);
  if(!last||t>last.t)last={t:t,s:(b.slice(-35)+m[0]).trim()};
 }
 return last&&last.t<now?last.s:null;
}
function analyseRoutes(ok){
 var g=S.groups||{},now=new Date(),live=ok.filter(function(P){return !P.refresh&&P.path!==SELF});
 if(g.seo)Object.keys(S.site.devopen||{}).forEach(function(p){add('devopen',ORIGIN+p,'no noindex tag')});
 if(g.biz)live.forEach(function(P){
  var path=(P.path||'/').replace(/\/$/,'')||'/',E=ENQP[path];
  if(P.qbForm&&!P.qbJs)add('formdead',P.url,'form.qb without abj-qb.js');
  if(E){
   var bl=(P.bookLinks||[]).filter(function(t){return !/full booking form/i.test(t)});if(bl.length)add('enqlong',P.url,bl.length+' link(s): '+bl.slice(0,3).join(', '));
   var miss=[];if(E.c&&P.qkCards<E.c)miss.push('style cards '+P.qkCards+' of '+E.c);if(E.p&&!P.qkPrice)miss.push('guide price');if(!P.qbForm)miss.push('no short form');
   if(miss.length)add('enqcarry',P.url,miss.join(', '));
   if(E.h==='tel'?!P.heroTel:!P.heroWa)add('enqhero',P.url,E.h==='tel'?'no Call button':'no WhatsApp button');
  }
  if(/^\/offers/.test(path)){var o=offerEnded(P.visText||'',now);if(o)add('offerold',P.url,'"'+o+'"')}
 });
 if(g.seo){
  var own=live.filter(function(P){return P.sents&&!LEGAL.test(P.path)&&!/^\/(pl|lt|ru)$/.test(P.path)}),ix={};
  own.forEach(function(P){Object.keys(P.sents).forEach(function(k){(ix[k]=ix[k]||[]).push(P)})});
  own.forEach(function(P){var r=Object.keys(P.sents).filter(function(k){return ix[k].length>1});if(!r.length)return;
   var k=r.sort(function(a,b){return ix[b].length-ix[a].length})[0],o=ix[k].filter(function(Q){return Q!==P});
   add('repeatsent',P.url,r.length+' repeated, e.g. "'+P.sents[k].slice(0,90)+'" (also on '+o[0].path+(o.length>1?' and '+(o.length-1)+' more':'')+')')});
 }
}
