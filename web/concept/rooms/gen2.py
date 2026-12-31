#!/usr/bin/env python3
"""Kitchen appliances and Meet the team pages (31 Dec 2026). python3 gen2.py [dev|live] -> out/appliances.html, out/team.html + out/meta2.json.
   Uses the page template in gen.py. Team: names marked TBC below need Ish's OK and a photo before going live."""
import gen,json,html,os,re
from gen import e,P,T,L,Rr,V,svg,WA,CSS,rich,link,quote
SHA2='061129f'; J=f'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@{SHA2}/web/rooms/'; TN='https://static.tildacdn.net/'
E={'ap-hero':(J+'ap-hero2.webp',1920,1200),'ap-ovens':(J+'ap-ovens.webp',900,1350),'ap-range':(J+'ap-range.webp',1000,1250),'ap-showroom':(J+'ap-showroom.webp',1280,1600),
 'ap-downdraft':(TN+'tila3662-6135-4839-a539-303263393433/abj-open-plan-kitche.webp',1067,1600),'ap-coffee':(TN+'tila6463-6437-4835-b039-363431373138/abj-open-plan-kitche.webp',1600,1067),
 'ap-fridge':(TN+'tila6664-3632-4562-b164-393964383962/abj-kitchen-cream-gl.webp',640,801),'ap-wine':('https://static.tildacdn.com/tild3239-3135-4239-a532-636633346339/abj-cab49.jpg',1600,928),
 'ap-larder':(TN+'tila6364-6537-4439-a235-663130643435/abj-handleless-islan.webp',1067,1600),'ap-hob':(TN+'tila3437-6438-4633-a438-666562323762/abj-handleless-islan.webp',1067,1600),
 'ap-book':('https://static.tildacdn.one/tila3030-3365-4739-b832-356537616631/abj-wt-reviews2-s136.webp',1365,1153),
 'tm-hero':(J+'tm-hero2.webp',1920,1080),'tm-showroom':(J+'tm-showroom.webp',1400,1400),
 'alex':(TN+'tila3032-6133-4835-a437-633533383634/abj-team-alex.webp',600,683),'vitalijus':(TN+'tila6664-6239-4564-a536-333233393765/abj-team-vitalijus.jpg',600,683),'ruslan':(TN+'tila6634-3137-4561-b339-313930373738/abj-team-ruslan.webp',600,683),
 'val':(TN+'tila6332-3863-4061-a565-353437623461/abj-team-val.jpg',600,684),'nerijus':(TN+'tila3862-3238-4662-b564-393138343764/abj-team-nerijus.jpg',600,684),'julija':(TN+'tila3361-3666-4265-a630-636665346437/abj-team-julija.webp',600,683)}
def img(k,alt,cls='',pos='',lazy=True):
    s,w,h=E[k]; q=chr(34); return f'<img width="{w}" height="{h}" data-wh '+(f'class="{cls}" ' if cls else '')+('loading="lazy" ' if lazy else '')+f'src="{s}" alt="{html.escape(alt)}"'+(f' style="object-position:{pos}"' if pos else '')+('' if lazy else ' fetchpriority="high"')+'>'
gen.img=img
gen.SL.update(appliances='kitchen-appliances-peterborough',team='meet-the-team'); gen.DEV.update(appliances='-dev-a6w2',team='-dev-m3k8')
def d_app():
    s=2; F=470; y=lambda c:F-c*s; b=L(10,F,600,F)
    b+=Rr(24,y(178),182,178*s,'f')+L(115,y(178),115,F)+L(108,y(120),108,y(80),'l')+L(122,y(120),122,y(80),'l')
    b+=L(24,y(188),206,y(188),'l')+L(24,y(188)-5,24,y(188)+5,'l')+L(206,y(188)-5,206,y(188)+5,'l')+T(115,y(188)-10,'91 cm','middle','go')+T(115,y(146),'American','middle','sm in')+T(115,y(136),'fridge freezer','middle','sm in')
    x=226; b+=Rr(x,y(215),120,215*s,'b')+Rr(x,y(75),120,75*s,'f')+Rr(x+5,y(135),110,60*s,'t')+Rr(x+5,y(180),110,45*s,'t')
    b+='<text x="%d" y="%d" text-anchor="middle" class="nb" style="fill:#0E1B1A">Oven</text><text x="%d" y="%d" text-anchor="middle" class="nb" style="fill:#0E1B1A">Combi</text>'%(x+60,y(102),x+60,y(154))
    b+=T(x+60,y(36),'Pan drawers','middle','sm in')+T(x+60,y(195),'Trays','middle','sm in')
    x2=366; b+=Rr(x2,y(90),230,90*s,'b')+Rr(x2-4,y(94),238,4*s,'f')+Rr(x2,y(90),110,90*s,'f')+T(x2+55,y(46),'Dishwasher','middle','sm in')+T(x2+55,y(34),'60 or 45 cm','middle','sm in')
    b+=Rr(x2+112,y(96),116,2*s,'t')+T(x2+170,y(46),'Hob above','middle','sm in')+T(x2+170,y(34),'deep drawers','middle','sm in')
    b+=Rr(x2+118,y(200),104,30*s,'f')+T(x2+170,y(182),'Extractor','middle','sm in')+V(x2+170,y(170),y(98),'','r')+T(x2+158,y(130),'Gap set by','end','go')+T(x2+158,y(119),'the maker','end','go')
    return svg(490,'Front view of a kitchen wall with a 91 cm American fridge freezer, a tall unit holding an oven at chest height with a combination oven above, a dishwasher, and a hob under an extractor',b,612)
P.clear()
P['appliances']=dict(room='Kitchen',label='Kitchen appliances',crumb='Kitchen appliances',
 hero=('ap-hero','White handleless kitchen by ABJ with a black American fridge freezer built into tall units and a hob on the island'),kick='Kitchen appliances · Peterborough',
 h1='Kitchen appliances, supplied and built in',
 sub='Pick the ovens, hob and fridge with your designer. We order them, make the cabinets to suit and fit the lot together.',
 a2='See what we build in',cap='Fridge freezer, ovens and hob in one ABJ kitchen',
 ik='One order, one drawing',big='An appliance is only as good as the cupboard around it. Buy it separately and somebody has to hope the vents, sockets and door swings all agree. When it goes on the same drawing as your units, that is worked out before anything is cut.',
 facts=['<b>Bosch</b> and <b>Neff</b>','<b>Siemens</b> and <b>AEG</b>','<b>Samsung</b> and <b>Rangemaster</b>','Other makes on request'],
 sh='Where each one goes',sp='Tap the ones you want and they go on your enquiry.',
 cards=[('ap-ovens','Copper-toned kitchen run with two black ovens stacked at chest height','Ovens at chest height','No bending with a hot roasting tin. Two ovens can stack, or one can share the column with a warming drawer.'),
  ('ap-downdraft','White island with an induction hob and an extractor that rises out of the worktop','Hob on the island','An extractor that rises from the worktop keeps the view clear, with no hood overhead.'),
  ('ap-range','Black gas hob set in an oak worktop above a built-under oven in a navy Shaker kitchen','Hob over oven','The classic pairing, and still the best use of a small kitchen.'),
  ('ap-fridge','Cream gloss kitchen with a large black fridge freezer framed by tall cupboards','The big fridge','Framed by tall cupboards, so it reads as part of the wall and not a box parked beside it.'),
  ('ap-coffee','Built-in ovens beside a lit woodgrain coffee station with open shelves','A coffee corner','Machine, mugs and beans together, with a light above and a socket behind.'),
  ('ap-wine','Dark woodgrain wall units with a wine cooler, bottle rack and lit shelves','Wine cooler','Slides under a counter in the kitchen, the dining room or a home office.')],
 cta='Already chosen a model? Send us the number',
 mk='Drawn to scale',mh='The sizes behind the doors',mp='Most makers build to the same few widths, but the vents and hinges differ. We take the measurements from the exact model you pick.',
 svg=d_app,dl=[('Ovens','60 cm wide. A compact one is about 45 cm tall and sits neatly on top.'),('Hobs','From 60 to 90 cm. Wider hobs want wider drawers below.'),('Dishwashers','60 cm, or 45 cm where space is short.'),('Large fridges','Around 91 cm, plus room for the doors to swing past a wall.')],mn='Common sizes for planning. The model you choose decides the final ones.',
 fig=('ap-showroom','Three built-in ovens beside a white island with a flush induction hob at the ABJ showroom','50% 40%'),
 fk='At our showroom',fh='Open the doors and see how it is done',fp='This kitchen stands at 3 Brassey Close. The ovens sit in one tall column, the hob lies flush with the stone and the pans live right underneath. Bring your wish list and stand where you would be cooking.',
 li=['Ovens stacked at a height that suits you','Hobs set level with a stone worktop','Dishwashers hidden behind a matching door','Sockets kept within reach, but out of sight'],fl=('Plan a showroom visit','/kitchen-showroom-peterborough'),
 sm=[('ap-hob','Steel pan simmering on an induction hob set in a marble-effect worktop','Induction, level with the top'),('ap-larder','Curved larder shelves swinging out of a corner cupboard next to built-in ovens','Dry goods next to the oven')],
 rv=None,
 ph='How we handle the appliances',pp='They are ordered to arrive when your cabinets do, so nothing sits in your garage for a month.',
 ps=[('Talk about cooking','How many you cook for, what you use every day and what you never touch.'),('Choose the models','We suggest options at a few price levels, each one listed separately on your quote.'),('Make the housings','Cabinets are cut for the vents, cables and door fronts of the models you signed off.'),('Fit and connect','Electrical, plumbing and gas connections are made by qualified trades, then we show you round.')],
 bimg=('ap-book','Flush black hob on a pale worktop against dark brick tiles in an ABJ kitchen','50% 50%'),bk='Free design visit',bh='Tell us what you want to cook with',bp='Leave your details and any brands you like. A surveyor measures the kitchen, then your designer draws it with real appliances in place.',
 wa='Hi ABJ, I’m planning a kitchen and would like these appliances built in:',btn='Request my free visit',
 dh='Appliances as part of your new kitchen',dp=['We supply appliances with kitchens we design and make, whether that is a [handleless kitchen](/handleless-kitchens-peterborough), a [Shaker one](/shaker-kitchens-peterborough) or something for a rental property. Each item has its own line on the quote, so it is easy to swap a model or take it out.','If you would like a feel for the whole budget first, try the [budget planner](/budget-planner). Thinking about a drinks fridge somewhere other than the kitchen? Our [home bars](@bars) page has ideas for that.'],
 rel=[('Kitchen design','/kitchen-design-peterborough'),('Worktops','/luxury-worktops-abj'),('Kitchen fitters','/kitchen-fitters-peterborough'),('Finance options','/flexible-finance')],
 faq=[('Do I have to buy the appliances from you?','No, you are welcome to supply your own. They do have to fit the measurements in your design, so give your designer the exact models before the drawings are signed off.'),
  ('Can I keep the appliances I already have?','Often, yes. We measure them at the survey and draw them in. If one is close to the end of its life, it can be worth replacing it now, as a new model may not fit the same space later.'),
  ('Who connects everything?','Qualified trades. A Gas Safe registered engineer deals with gas, and an electrician wires in ovens and hobs. It can all be arranged through us and shown on your quote.'),
  ('What guarantee do appliances come with?','The maker’s own, which is separate from our guarantee on the furniture. How long it lasts depends on the brand, and we help you register it.'),
  ('Can you hide the fridge and the dishwasher?','Yes. Integrated models take a door that matches your cabinets, so you only see them when they are open.'),
  ('Which extractor do I need for an island?','That depends on the ceiling, the hob and where the duct can run. A ceiling unit, a hanging hood and one that rises from the worktop all do the job in the right room.')],
 title='Kitchen Appliances Peterborough | Supplied & Fitted | ABJ',desc='Bosch, Neff, Siemens, AEG, Samsung and Rangemaster appliances supplied and built into your new kitchen by ABJ in Peterborough. Free design visit.',
 svc=('Kitchen appliances supplied and fitted','Supply and installation of built-in kitchen appliances with fitted kitchens'),foot='Let&rsquo;s plan your kitchen')

# ---------- Meet the team ----------
# (key, stage, name, role, text, photo?) ; TBC = role taken from Google reviews, needs Ish's OK, surname and photo
TEAM=[('alex','First visit','Alex Belajevs','Director','Often the first person through your door. Ask him anything about what can and cannot be built in your room.'),
 ('vitalijus','First visit','Vitalijus Abramovas','Director and senior surveyor','The man with the laser. If a wall leans or a floor drops, he finds it before the workshop does. Happy to talk in Russian or Lithuanian too.'),
 ('TBC','Design','Laila','Designer','Turns a chat and a few measurements into a kitchen you can walk around on screen, then helps you narrow down the choices.'),
 ('TBC','Design','Taz','Designer','Change a colour while he watches and he will change it on the screen in front of you.'),
 ('TBC','Design','Violeta','Designer','Looks after bedrooms and wardrobes at the drawing stage, down to where the shoes go.'),
 ('julija','Design','Julija Belajeva','Junior design consultant','The second generation of the family at ABJ. She works alongside the designers and has an eye for finishes.'),
 ('ruslan','Workshop','Ruslan Pavlovs','Production manager','Every panel in your job passes through his workshop. He decides what is cut when, so your order leaves on the right day.'),
 ('val','Fitting','Val Zibergs','Senior fitter','Sent to the awkward ones: old houses, tall ceilings and pieces that have to meet exactly.'),
 ('nerijus','Fitting','Nerijus Dulinskas','Senior fitter','Calm on a complicated job and fussy about the last millimetre.'),
 ('TBC','Fitting','Kestutis','Fitter','Fits kitchens and wardrobes, and gets thanked by name for it.')]
QUOTES=[('Ellen-Louise Lawrie','on Alex and Laila','They designed the most beautiful kitchen and provided fantastic guidance along the way. Alex was so lovely to our kids who had to come to the design meeting and was really patient.'),
 ('Dale Nicholson','on Taz','We changed the colour, and Taz in the office did this instantly in front of us.'),
 ('Anita Wattam','on Kestutis','A special shout out to the fitter Kestutis who worked so hard. His commitment to perfection was amazing.')]
TCSS='''<style id="abj-tm">/* Meet the team */
#kc .tm .card{cursor:default}#kc .tm .card figure{aspect-ratio:600/683}#kc .tm .card .n{letter-spacing:.14em;text-transform:uppercase;font-size:11px}
#kc .tm .card b.ro{display:block;font:500 13px/1.4 var(--sans);color:#8A6B34;margin:2px 0 8px}
#kc .tm .mono{display:flex;align-items:center;justify-content:center;background:#16302C;color:#C9A96E;font:300 92px/1 var(--serif)}
#kc .tq{background:#16302C;color:#F3EEE6;padding:clamp(44px,8vh,88px) 0}#kc .tq h2{color:#F3EEE6;margin:14px 0 30px}#kc section.tq .kick,#kc section.scd .kick{color:#D9BC82!important}
#kc .tq .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(24px,4vw,64px)}#kc .tq figure{margin:0;border-top:1px solid rgba(201,169,110,.5);padding-top:20px}
#kc .tq blockquote{margin:0 0 16px;font:300 clamp(20px,1.65vw,26px)/1.42 var(--serif)}#kc .tq figcaption{font-size:13.5px;color:rgba(243,238,230,.8)}#kc .tq figcaption b{color:#F3EEE6;font-weight:500}
#kc .tq a.lnk{display:inline-block;margin-top:28px;color:#F3EEE6}
@media (max-width:900px){#kc .tq{padding:40px 0}#kc .tq .g{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:16px;margin-right:-20px;padding-right:20px;scrollbar-width:none}#kc .tq figure{flex:0 0 82%;scroll-snap-align:start}#kc .tq h2{margin:8px 0 18px}#kc .tq a.lnk{margin-top:20px}}
</style>'''
TD=dict(label='Meet the team',hero=('tm-hero','White island and dark gold-veined splashback at the ABJ showroom in Peterborough'),kick='Meet the team · Peterborough',h1='Meet the people who will make your furniture',
 sub='Surveyors, designers, makers and fitters, all from one address in Peterborough.',cap='Our showroom, where most projects start',ik='Who is who',
 big='Plenty of kitchen firms sell you a design and pass the rest to somebody you have never met. Here the person who measures, the person who draws and the person who fits all know each other, and they talk about your job at the same table.',
 facts=['About <b>25</b> people','<b>English</b> and <b>Polish</b>','<b>Lithuanian</b> and <b>Russian</b>','<b>Our own</b> fitters'],
 ps=[('The knock at the door','A surveyor comes to you with swatches and a tape measure, and stays as long as the questions last.'),('The drawing','Your designer sends the room in 3D and keeps changing it until it feels right.'),('The workshop','Your furniture is cut, edged and put together a few steps from the showroom.'),('The fit','A fitter who works for us installs it, and checks each door with you before leaving.')],
 bh='Come in and say hello',bp='The showroom is at 3 Brassey Close, PE1 2AZ. We are in from 8am to 6pm on weekdays and 10am to 2pm on Saturdays. Or leave a number and one of the team will ring you.',
 faq=[('Can I ask for a particular designer?','Of course. Put their name in your message. If they are booked up we will tell you how long the wait is, so you can decide.'),
  ('Will I have the same contact all the way through?','You will know who to ring at each stage, and the showroom number always reaches somebody who can look up your job.'),
  ('Do you use subcontractors?','Our own fitters install the furniture. Jobs such as gas and electrics go to qualified trades, and we arrange the dates with them.'),
  ('Can I speak to someone in my own language?','Yes, if it is Polish, Lithuanian or Russian. Say so when you get in touch and we will match you with the right person.')],
 title='Meet the Team | ABJ Kitchens & Bedrooms Peterborough',desc='Meet the surveyors, designers, makers and fitters at ABJ Kitchens & Bedrooms in Peterborough, and see what customers say about them.',foot='Let&rsquo;s meet and talk it through')
def team():
    d=TD; wa='Hi ABJ, I’d like to talk to someone about:'; o=['<main>',CSS,TCSS]
    o.append('<style>@media (max-width:760px){#kc .hero.hm{background:#0E1B1A}#kc .hero.hm .hi{height:60%!important;bottom:auto!important;-webkit-mask-image:linear-gradient(#000 62%,transparent);mask-image:linear-gradient(#000 62%,transparent)}}</style>')
    o.append(f'''<section class="hero hm" aria-label="{d['label']}">
 {img(d['hero'][0],d['hero'][1],'hi',lazy=False)}
 <div class="w"><span class="kick">{e(d['kick'])}</span><h1>{e(d['h1'])}</h1><p>{e(d['sub'])}</p>
  <div class="acts"><a class="bt" href="#kc-styles">Meet everyone</a><a class="lnk" href="#kc-book" data-qs="hero">Ask us to call you</a></div></div>
 <span class="cap">{e(d['cap'])}</span>
</section>
<section class="intro"><div class="w"><span class="kick rv">{e(d['ik'])}</span><div class="rv"><p class="big">{e(d['big'])}</p><div class="facts">{''.join('<span>'+f+'</span>' for f in d['facts'])}</div></div></div></section>''')
    c=''
    for k,st,n,r,t in TEAM:
        fig=f'<figure class="mono" aria-hidden="true">{n[0]}</figure>' if k=='TBC' else f'<figure>{img(k,n+", "+r+" at ABJ Kitchens & Bedrooms",pos="50% 20%")}</figure>'
        c+=f'  <div class="card">{fig}<span class="n">{e(st)}</span><h3>{e(n)}</h3><b class="ro">{e(r)}</b><p>{e(t)}</p></div>\n'
    o.append(f'''<section class="sty tm" id="kc-styles">
 <div class="w sh"><div class="rv"><span class="kick">In the order you meet us</span><h2 style="margin-top:16px">First visit to last door</h2></div><div class="rv" style="display:flex;align-items:flex-end;gap:40px"><p>Ten of the faces you are most likely to see.</p><div class="arw" data-for="kc-rail"><button type="button" data-d="-1" aria-label="Previous">&larr;</button><button type="button" data-d="1" aria-label="Next">&rarr;</button></div></div></div>
 <div class="rail" id="kc-rail">
{c} </div>
</section>
<section class="tq" aria-label="What customers say about the team"><div class="w"><div class="rv"><span class="kick">Google reviews</span><h2>Thanked by name</h2></div>
 <div class="g">{''.join(f'<figure class="rv"><blockquote>&ldquo;{e(q)}&rdquo;</blockquote><figcaption><b>{e(n)}</b> {e(a)}</figcaption></figure>' for n,a,q in QUOTES)}</div>
 <a class="lnk" href="https://share.google/wadbR4QCwRXxM5fcm" target="_blank" rel="noopener">Read the rest on Google</a></div></section>
{{{{D3KEEP}}}}
<section class="proc"><div class="w"><div class="sh rv" style="margin-bottom:0"><div><span class="kick">Who does what</span><h2 style="margin-top:16px">Four handovers, all in-house</h2></div><p>Nobody has to guess what was agreed, because the notes and the drawing travel with the job.</p></div>
 <div class="ps">
{''.join(f'  <div class="rv"><i>0{i}</i><h3>{e(a)}</h3><p>{e(b)}</p></div>{chr(10)}' for i,(a,b) in enumerate(d['ps'],1))} </div></div></section>
''')
    f='<label class="qb-f" for="qb-n"><span>Your name</span><input id="qb-n" name="name" type="text" autocomplete="name" placeholder="e.g. Sarah Johnson" required></label><label class="qb-f" for="qb-p"><span>Phone</span><input id="qb-p" name="phone" type="tel" autocomplete="tel" placeholder="07700 900123" inputmode="tel" required></label><label class="qb-f" for="qb-c"><span>Postcode</span><input id="qb-c" name="postcode" type="text" autocomplete="postal-code" placeholder="Optional" autocapitalize="characters"></label>'
    form=f'''<form class="qb" novalidate data-room="Meet the team page" aria-label="Ask for a call back"><div class="qb-g">{f}</div><p class="qb-pc" aria-live="polite"></p><input class="qb-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="acts"><button class="bt" type="submit">Ask for a call back</button><a class="bt o" href="tel:+441733686767">Call 01733 686767</a><a class="bt o" href="{WA+quote(wa)}">WhatsApp us</a></div><p class="qb-msg" role="alert" hidden></p><p class="qb-more">Prefer to tell us more? <a href="/bookingform">Use the full booking form</a> &middot; &#9733; 4.9 on Google &middot; 12-month guarantee</p></form>'''
    o.append(f'''{{{{QBSTYLE}}}}
<section class="bk" id="kc-book" aria-label="Contact the team"><figure>{img('tm-showroom','Worktop samples beside a navy Shaker sink unit at the ABJ showroom',pos='30% 50%')}</figure>
 <div class="t rv"><span class="kick">Visit or call</span><h2>{e(d['bh'])}</h2><p>{e(d['bp'])}</p>
  {form}
  {{{{FIN}}}}
 </div></section>
<section class="det"><div class="w"><div class="copy rv"><span class="kick">In detail</span><h2>One roof, one team</h2>
  <p>{rich('You can read how the business started on our [about page](/about-abj). If you would rather judge us on finished rooms, the [project gallery](/gallery) is the place to look.')}</p>
  <p>{rich('Builders and designers who want us to make furniture for their own clients have a separate contact route on the [trade page](@trade).')}</p>
  <div class="rel"><a href="/kitchen-showroom-peterborough">Our showroom</a><a href="/about-abj">About ABJ</a><a href="/gallery">Projects</a><a href="/bookingform">Book a visit</a></div></div>
 <div class="rv">
{''.join(f'  <details><summary>{e(q)}</summary><p>{e(a)}</p></details>{chr(10)}' for q,a in d['faq'])} </div></div></section>''')
    ld={"@context":"https://schema.org","@graph":[{"@type":"AboutPage","name":"Meet the team","about":{"@id":"https://abjkitchensandbedrooms.co.uk/#business"}},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in d['faq']]}]}
    o.append('<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>\n</main>'); return '\n'.join(o)
BR0='<div class="facts"><span><b>Bosch</b> and <b>Neff</b></span><span><b>Siemens</b> and <b>AEG</b></span><span><b>Samsung</b> and <b>Rangemaster</b></span><span>Other makes on request</span></div>'
BR1='<style>#kc .brg{list-style:none;margin:40px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--hair);border:1px solid var(--hair)}#kc .brg li{margin:0;padding:0 10px;height:96px;display:flex;align-items:center;justify-content:center;background:#F8F5EF;font:400 27px/1 var(--serif,"Cormorant Garamond",serif);color:var(--ink);text-align:center}#kc .brg li:before{content:none}#kc .brg img{max-width:76%;max-height:38px;width:auto;height:auto;object-fit:contain}#kc .brn{margin:14px 0 0;font:500 11.5px/1.5 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}@media(max-width:760px){#kc .brg{margin-top:28px}#kc .brg li{height:72px;padding:0 4px;font-size:clamp(16.5px,4.7vw,21px)}#kc .brg img{max-height:28px;max-width:82%}#kc .brn{font-size:11px}}</style><ul class="brg" aria-label="Appliance brands we supply"><li>Bosch</li><li>Neff</li><li>Siemens</li><li>AEG</li><li>Samsung</li><li>Rangemaster</li></ul><p class="brn">Other makes on request</p>'
if __name__=='__main__':
    H=gen.H; meta=json.load(open(f'{H}/out/meta.json'))
    d=P['appliances']; d['rv']=('x','x','x'); a=gen.page('appliances'); a=re.sub(r'<section class="q1".*?</section>\n','',a,flags=re.S)
    assert BR0 in a; a=a.replace(BR0,BR1)
    a=a.replace(CSS,CSS+'<style>#kc section.scd .kick{color:#D9BC82!important}</style>',1)
    for k,t,d in (('appliances',a,d),('team',team(),TD)):
        assert '—' not in t; open(f'{H}/out/{k}.html','w').write(t); assert len(d['title'])<=60 and len(d['desc'])<=160,(k,len(d['title']),len(d['desc']))
        meta[k]=dict(alias=gen.SL[k]+(gen.DEV[k] if gen.MODE=='dev' else ''),title=d['title'],desc=d['desc'],foot=d['foot'],og=E[d['hero'][0]][0]); print(k,len(t))
    json.dump(meta,open(f'{H}/out/meta.json','w'),ensure_ascii=False,indent=1)
