
(function(){var R=document.getElementById('kc');if(!R)return;R.classList.add('js');
var hd=document.getElementById('kc-hd'),mm=document.getElementById('kc-mm'),ly=0;
var hs=function(){var y=window.scrollY;hd.classList.toggle('s',y>40);hd.classList.toggle('up',y>ly&&y>window.innerHeight*.6&&!mm.classList.contains('o'));ly=y};
var mb=R.querySelector('.mb'),mi=mm.querySelectorAll('.mm-r img'),ma=mm.querySelectorAll('ol a');
var openM=function(){mm.classList.add('o');mb.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';mi.forEach(function(i){i.loading='eager'})};
var closeM=function(){mm.classList.remove('o');mb.setAttribute('aria-expanded','false');document.documentElement.style.overflow=''};
mb.addEventListener('click',openM);mm.querySelector('.x').addEventListener('click',closeM);addEventListener('keydown',function(e){if(e.key==='Escape')closeM()});
ma.forEach(function(a){a.addEventListener('mouseenter',function(){var i=+a.dataset.i;ma.forEach(function(x){x.classList.toggle('on',x===a)});mi.forEach(function(m,j){m.classList.toggle('on',j===i)})})});
hs();addEventListener('scroll',hs,{passive:true});
/* hero clips crossfade, caption follows the clip */
var V=R.querySelectorAll('.hero video'),cap=R.querySelector('.hero .cap'),cur=0;
V.forEach(function(v){v.addEventListener('ended',function(){if(V.length<2){v.currentTime=0;v.play();return}var n=V[(cur+1)%V.length];n.preload='auto';n.currentTime=0;var p=n.play();var sw=function(){n.classList.add('on');v.classList.remove('on');cur=(cur+1)%V.length;if(cap&&n.dataset.cap)cap.textContent=n.dataset.cap};p&&p.then?p.then(sw,function(){v.currentTime=0;v.play()}):sw()})});
setTimeout(function(){V[1]&&(V[1].preload='auto')},4000);
/* make sure the hero video plays on phones: set muted in script too (iOS), retry on load, on the first touch or scroll, and when the tab comes back */
var kick=function(){V.forEach(function(v){if(!v.classList.contains('on')||!v.paused)return;v.muted=true;v.defaultMuted=true;v.setAttribute('muted','');v.setAttribute('playsinline','');try{var p=v.play();p&&p.catch&&p.catch(function(){})}catch(e){}})};
kick();document.addEventListener('DOMContentLoaded',kick);addEventListener('load',kick);addEventListener('pageshow',kick);
['touchstart','touchend','pointerdown','scroll','click','keydown'].forEach(function(t){addEventListener(t,kick,{passive:true,capture:true})});
document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
/* montage: phone poster, and the caption follows the room on screen */
var mob=window.matchMedia&&matchMedia('(max-width:760px)').matches;
V.forEach(function(v){if(mob&&v.dataset.mp)v.poster=v.dataset.mp;if(!v.dataset.caps)return;var cs;try{cs=JSON.parse(v.dataset.caps)}catch(e){return}var last=0;v.addEventListener('timeupdate',function(){var t=v.currentTime,i=0;for(var k=0;k<cs.length;k++)if(t>=cs[k][0])i=k;if(i!==last&&cap){last=i;cap.style.opacity=0;setTimeout(function(){cap.innerHTML=cs[i][1];cap.style.opacity=1},250)}})});
/* rail arrows */
R.querySelectorAll('.arw').forEach(function(w){var rail=document.getElementById(w.dataset.for);if(!rail)return;w.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var c=rail.querySelector('.card');rail.scrollBy({left:(c?c.offsetWidth+24:400)*2*(+b.dataset.d),behavior:'smooth'})})})});
/* cookie consent: same storage key as the existing site, so a choice made on any page carries over */
var CKK='abj_cookie_consent',ck=document.getElementById('kc-ck');var gs=function(k){try{return localStorage.getItem(k)}catch(e){return null}};var ss=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
var cons=function(){var v=gs(CKK);if(!v&&gs('abj_cookie')==='1'){v='accepted';ss(CKK,v)}return v};var ok=function(){return cons()==='accepted'};
var ev=function(n,p){if(!ok())return;try{typeof gtag==='function'&&gtag('event',n,p||{})}catch(e){}try{window.dataLayer&&dataLayer.push(Object.assign({event:n},p||{}))}catch(e){}};
var showC=function(){ck&&ck.classList.add('o')},hideC=function(){ck&&ck.classList.remove('o')};
if(ck){var c0=cons();if(c0!=='accepted'&&c0!=='declined')setTimeout(showC,2500);ck.querySelector('.ck-y').addEventListener('click',function(){ss(CKK,'accepted');hideC();ev('cookie_accept',{event_category:'Consent'})});ck.querySelector('.ck-n').addEventListener('click',function(){ss(CKK,'declined');hideC()})}
R.querySelectorAll('a[href="#cookie-settings"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();showC()})});
R.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.addEventListener('click',function(){ev('phone_call',{event_category:'Contact',event_label:a.href.replace('tel:',''),value:1})})});
R.querySelectorAll('a[href*="wa.me"]').forEach(function(a){a.addEventListener('click',function(){ev('whatsapp_click',{event_category:'Contact',event_label:'WhatsApp'})})});
/* phone action bar appears once the hero has scrolled away */
var mbar=document.getElementById('kc-mbar'),hero=R.querySelector('.hero');var mb2=function(){mbar&&mbar.classList.toggle('o',window.scrollY>(hero?hero.offsetHeight*.7:400))};mb2();addEventListener('scroll',mb2,{passive:true});
/* undo what the old site-wide head scripts add to this page */
var cln=function(){document.documentElement.classList.remove('abjm','abj-dock-hide','kit');R.querySelectorAll('.abjm-hide').forEach(function(e){e.classList.remove('abjm-hide')})};cln();document.addEventListener('DOMContentLoaded',cln);addEventListener('load',cln);setTimeout(cln,1200);setTimeout(cln,3000);
/* gentle reveal */
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});R.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}else{R.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}
})();
