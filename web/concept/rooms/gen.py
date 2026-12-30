#!/usr/bin/env python3
"""Home bars, libraries, playrooms and trade pages (30 Dec 2026).
   python3 gen.py [dev|live]  ->  out/<key>.html : a <main> with {{QBSTYLE}}, {{FIN}}, {{D3KEEP}} placeholders.
   roomsgo.js fills those from the live Shaker page code (so the form key and the finance wording are never retyped here)."""
import json,html,sys,os,re
H=os.path.dirname(os.path.abspath(__file__)); MODE=(sys.argv+['dev'])[1]; SHA='c80fa57'
DIM=json.load(open(f'{H}/dims.json')); U=f'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@{SHA}/web/rooms/'
SL=dict(bars='home-bars-peterborough',libraries='home-libraries-peterborough',playrooms='playrooms-peterborough',trade='trade')
DEV=dict(bars='-dev-b7r2',libraries='-dev-l5k9',playrooms='-dev-p3m6',trade='-dev-t8n4')
def link(h):
    for k,s in SL.items():
        if h=='@'+k: return '/'+s+(DEV[k] if MODE=='dev' else '')
    return h
e=lambda s:html.escape(s,quote=False).replace('’','&rsquo;').replace('·','&middot;').replace('£','&pound;')
def rich(s): return re.sub(r'\[(.+?)\]\((.+?)\)',lambda m:f'<a href="{link(m[2])}"'+(' target="_blank" rel="noopener"' if m[2].startswith('http') else '')+f'>{m[1]}</a>',e(s))
def img(k,alt,cls='',pos='',lazy=True):
    w,h=DIM[k]; return f'<img width="{w}" height="{h}" data-wh {"class="+chr(34)+cls+chr(34)+" " if cls else ""}{"loading="+chr(34)+"lazy"+chr(34)+" " if lazy else ""}src="{U}{k}.webp" alt="{html.escape(alt)}"{" style="+chr(34)+"object-position:"+pos+chr(34) if pos else ""}{"" if lazy else " fetchpriority="+chr(34)+"high"+chr(34)}>'

CSS='''<style id="abj-scd">/* scale drawing section, home bars / libraries / playrooms / trade */
#kc .scd{background:#16302C;color:#F3EEE6;padding:clamp(44px,7vh,84px) 0}
#kc .scd .g{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(28px,5vw,84px);align-items:center}
#kc .scd svg{display:block;width:100%;height:auto;max-height:64vh}
#kc .scd svg text{font:500 15px var(--sans);fill:#F3EEE6;paint-order:stroke;stroke:#16302C;stroke-width:7px;stroke-linejoin:round}#kc .scd svg .nb{stroke:none}#kc .scd svg .in{stroke:#263e3a}#kc .scd svg .go{fill:#C9A96E}#kc .scd svg .sm{font-size:13.5px}
#kc .scd .l{stroke:#C9A96E;stroke-width:1.3;fill:none}#kc .scd .b{stroke:rgba(243,238,230,.75);stroke-width:1.3;fill:none}#kc .scd .f{fill:rgba(243,238,230,.09);stroke:rgba(243,238,230,.45);stroke-width:1}#kc .scd .t{fill:#9FD3AE;opacity:.75}
#kc .scd .kick{color:#C9A96E}#kc .scd h2{margin:14px 0 16px;color:#F3EEE6}#kc .scd p{color:rgba(243,238,230,.86);max-width:56ch}
#kc .scd dl{margin:22px 0 0;display:grid;gap:0}#kc .scd dl div{display:grid;grid-template-columns:minmax(0,150px) minmax(0,1fr);gap:16px;padding:11px 0;border-top:1px solid rgba(243,238,230,.18)}
#kc .scd dt{color:#C9A96E;font-weight:500}#kc .scd dd{margin:0;color:rgba(243,238,230,.9)}
#kc .scd .no{font-size:13px;opacity:.75;margin-top:16px}
#kc .bk .t .qb p.qb-inc{max-width:none;margin:4px 0 -6px;font:400 13px/1.7 var(--sans);color:rgba(243,238,230,.78)}#kc .qb-inc span{display:inline-flex;align-items:center;gap:4px;margin:0 6px 4px 0;padding:1px 4px 1px 11px;border:1px solid rgba(201,169,110,.6);color:#F3EEE6}#kc .qb-inc button{border:0;background:none;color:#C9A96E;font-size:18px;line-height:1;padding:5px 7px;cursor:pointer}
#kc #kc-book .qb-g.tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:900px){#kc .scd{padding:40px 0}#kc .scd .g{grid-template-columns:minmax(0,1fr);gap:22px}#kc .scd svg{max-height:none}#kc .scd svg text{font-size:19px}#kc .scd svg .sm{font-size:17px}#kc .scd h2{margin:8px 0 10px}#kc .scd dl{margin-top:14px;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 18px}#kc .scd dl div{display:block;padding:9px 0;font-size:14.5px;line-height:1.42}#kc .scd p{font-size:15.5px;line-height:1.55}#kc .scd .no{margin-top:10px}#kc #kc-book .qb-g.tr{gap:10px}}
</style>'''
def T(x,y,s,a='start',c=''): return f'<text x="{x}" y="{y}" text-anchor="{a}"{f" class={chr(34)}{c}{chr(34)}" if c else ""}>{e(s)}</text>'
def L(x1,y1,x2,y2,c='b'): return f'<path class="{c}" d="M{x1} {y1}L{x2} {y2}"/>'
def Rr(x,y,w,h,c='b'): return f'<rect class="{c}" x="{x}" y="{y}" width="{w}" height="{h}"/>'
def V(x,y1,y2,s,side='r'):
    return L(x,y1,x,y2,'l')+L(x-5,y1,x+5,y1,'l')+L(x-5,y2,x+5,y2,'l')+T(x+(12 if side=='r' else -12),(y1+y2)/2+6,s,'start' if side=='r' else 'end','go')
def svg(h,label,body,w=600): return f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{html.escape(label)}">{body}</svg>'
def bottle(x,y,h,w,c='t'):  # stands on y
    n=h*.36; return f'<path class="{c}" d="M{x} {y}V{y-h+n+8}Q{x} {y-h+n} {x+w*.32} {y-h+n-6}V{y-h}H{x+w*.68}V{y-h+n-6}Q{x+w} {y-h+n} {x+w} {y-h+n+8}V{y}Z"/>'

def d_bar():  # 2 px = 1 cm, floor at 470
    s=2.05; F=470; y=lambda c:F-c*s; b=L(10,F,600,F)
    b+=Rr(30,y(90),240,90*s,'f')+Rr(24,y(94),252,4*s,'f')
    for i in (1,2): b+=L(30+80*i,y(90),30+80*i,F)
    b+=Rr(30,y(212),240,118*s,'b')
    for c in (134,174): b+=L(30,y(c),270,y(c))
    for sh,hh in ((134,30),(174,33)):
        for i in range(7): b+=bottle(44+i*31,y(sh)-1,(hh-(i%3)*3)*s,16)
    for i in range(5): b+=bottle(52+i*40,y(94)-1,(31-(i%2)*7)*s,17)
    b+=V(292,y(174),y(134),'40 cm shelf gap')+V(292,y(94),F,'94 cm')
    b+=Rr(480,y(110),16,110*s,'f')+Rr(410,y(114),96,4*s,'f')   # bar front with overhang
    b+=Rr(408,y(80),48,8,'f')+L(415,y(80)+8,406,F)+L(449,y(80)+8,458,F)
    b+=V(528,y(114),F,'114 cm')+T(458,y(118)-4,'Bar top','middle','sm')+T(432,y(80)-9,'Seat 80','middle','sm')
    return svg(490,'Side view of a home bar with a 94 cm back counter, 40 cm shelf gaps for bottles, a 114 cm bar top and an 80 cm stool',b,610)
def d_lib():
    s=2.05; F=486; y=lambda c:F-c*s; b=L(10,F,590,F); x0,w=40,250
    b+=Rr(x0,y(228),w,228*s,'b')
    shelves=[(70,34,'Art and photography','36 cm'),(110,25,'Hardbacks','28 cm'),(141,20,'Paperbacks','23 cm'),(167,20,'More paperbacks','23 cm')]
    b+=Rr(x0,y(70),w,70*s,'f')+L(x0+w/2,y(70),x0+w/2,F)
    seq=[70,108,138,163,188]
    for c in seq: b+=L(x0,y(c),x0+w,y(c))
    import random; R=random.Random(4)
    for (c,hh) in ((70,32),(108,24),(138,19.8),(163,19.8)):
        x=x0+6
        while x<x0+w-22:
            ww=R.choice([9,11,13,16]) if hh>30 else R.choice([6,7,9,11]); h2=hh-R.choice([0,0,1,2]); b+=f'<rect class="t" x="{x}" y="{y(c)-h2*s-1:.1f}" width="{ww}" height="{h2*s:.1f}" style="opacity:{R.choice([.35,.5,.65,.8])}"/>'; x+=ww+1.5
    for a,bb,s1 in ((108,70,'36 cm  Art and photography'),(138,108,'28 cm  Hardbacks'),(163,138,'23 cm  Paperbacks'),(188,163,'23 cm  More paperbacks')): b+=V(312,y(a),y(bb),s1)
    b+=V(312,y(70),F,'70 cm  Closed cupboards')+V(312,y(228),y(188),'Display, or a light bar')
    b+=T(x0+w/2,F+0-10,'','middle')
    return svg(500,'Front view of a bookcase with shelf gaps of 23 cm for paperbacks, 28 cm for hardbacks and 36 cm for art books above 70 cm cupboards',b)
def d_play():
    s=2.35; F=486; y=lambda c:F-c*s; b=L(10,F,590,F)
    b+=Rr(30,y(200),250,200*s,'b')+Rr(30,y(40),250,40*s,'f')
    for i in (1,2): b+=L(30+83*i,y(40),30+83*i,F)
    b+=Rr(30,y(110),250,70*s,'b')+L(30,y(75),280,y(75))
    for i in range(1,4): b+=L(30+62.5*i,y(110),30+62.5*i,y(40))
    b+=Rr(30,y(200),250,60*s,'f')+L(155,y(200),155,y(140))+L(147,y(162),147,y(150),'l')+L(163,y(162),163,y(150),'l')
    b+=L(30,y(125),280,y(125))
    for i in range(5): b+=f'<circle class="l" cx="{55+i*50}" cy="{y(121)}" r="4"/>'
    b+=T(155,y(170),'Glue, paint, glitter','middle','sm in')+T(155,y(20)+4,'Pull-out toy drawers','middle','sm in')
    for c,t in ((133,'Age 9, about 133 cm'),(116,'Age 6, about 116 cm'),(96,'Age 3, about 96 cm')): b+=L(300,y(c),352,y(c),'l')+T(362,y(c)+5,t,'start','go')
    b+=L(326,y(200),326,F,'l')
    for c in range(0,201,10): b+=L(326,y(c),326+(12 if c%50 else 20),y(c),'l')
    b+=T(362,y(170),'Grown-ups only')+T(362,y(57),'Easy reach')+T(362,y(18),'Sit on the floor and play')
    return svg(500,'Front view of playroom storage beside a height chart: toy drawers at the bottom, cubbyholes at child height, hooks at 120 cm and closed cupboards above 140 cm',b)
def d_trade():
    b='';X=lambda w:40+w*62
    rows=[('Drawings in, survey, price','you and us',-0,0),('Sign-off','you',0,0),('Made and assembled','4 to 6 weeks',0,6),('Fitted','1 to 2 weeks',6,8)]
    for w in range(9): b+=L(X(w),70,X(w),330,'f')+T(X(w),358,str(w),'middle','sm')
    b+=T(X(4),388,'Weeks from sign-off','middle','sm')
    b+=f'<circle cx="{X(0)}" cy="104" r="8" fill="#C9A96E"/>'+T(X(0)+18,110,'Design signed off')
    b+=Rr(X(0),142,X(4)-X(0),44,'t')+f'<rect x="{X(4)}" y="142" width="{X(6)-X(4)}" height="44" fill="#9FD3AE" opacity=".35"/>'+f'<text x="{X(0)+14}" y="170" class="nb" style="fill:#0E1B1A">Made: 4 to 6 weeks</text>'
    b+=f'<rect x="{X(6)}" y="206" width="{X(7)-X(6)}" height="44" fill="#C9A96E"/><rect x="{X(7)}" y="206" width="{X(8)-X(7)}" height="44" fill="#C9A96E" opacity=".4"/>'+T(X(6)-14,234,'Fitted: 1 to 2 weeks','end','go')
    b+=T(X(6)-14,298,'or ready for your own fitter','end')+f'<path class="l" d="M{X(6)} 292h40m-8 -6l8 6l-8 6"/>'
    b+=T(40,40,'One room, from sign-off to finished','start','go')
    return svg(400,'Timeline: four to six weeks to make after sign-off, then one to two weeks to fit, or handed over to your own fitter',b)

WA='https://wa.me/447479219421?text='
from urllib.parse import quote
P={}
P['bars']=dict(room='Home bar',label='Home bars',crumb='Home bars',
 hero=('bar-hero','Dining room with a full-width dark home bar and lit bottle shelves, made by ABJ'),kick='Home bars · Peterborough',
 h1='Bespoke home bars in Peterborough, built around your bottles',
 sub='A whole wall, a quiet alcove or the space under the stairs: we design, make and fit a bar that belongs in the room.',
 a2='See bar ideas',cap='A real ABJ bar, one side of the dining room',
 ik='Last orders, whenever you like',big='The best home bars are part furniture, part theatre. Bottles and glassware sit in the light, while the mixers, ice bucket and recycling hide behind the doors below. We make both halves to the same drawing, so it looks like it was always there.',
 facts=['<b>Any wall</b> or alcove','<b>LED</b> lit shelves','Space for a <b>drinks fridge</b>','Made in <b>Peterborough</b>'],
 sh='Where a bar can go',sp='Six starting points. Tap one and it goes on your enquiry.',
 cards=[('bar-wall','Dark home bar along one wall with mirrored shelves of spirits','The full wall','Low cupboards from end to end with a mirrored tower of shelves in the middle.'),
  ('bar-top','Raised granite bar top with dark staggered shelves and downlights above','The raised bar top','A higher counter hides the mess behind it, with staggered shelves at the end.'),
  ('under-stairs-slat','Slatted panel and low cupboards built under a glass staircase','Under the stairs','The slope suits a slatted back with a run of cupboards beneath.'),
  ('lit-niche','Dark metallic wall of doors with a lit oak niche across the middle','The hidden bar','A lit slot in a wall of plain doors, with everything else out of sight.'),
  ('lit-shelf','Lit oak shelf tucked under a breakfast bar with yellow stools','The breakfast bar','Shelving on the seating side of an island, lit from inside.'),
  ('booth','Corner booth seating around an oak table with a black pendant light','A corner to sit in','Booth seating turns the end of a room into the place everybody ends up.')],
 cta='Send a photo of the wall you have in mind',
 mk='Drawn to scale',mh='Sizes that make a bar work',mp='A tall spirits bottle will not go in a kitchen wall unit. That is why we measure your collection before we draw a single shelf.',
 svg=d_bar,dl=[('Bottles','Most stand 30 to 35 cm tall, so shelves need around 40 cm.'),('Back counter','Close to 94 cm: comfortable for pouring and slicing.'),('Bar top','About 114 cm if you want people to lean on it.'),('Stools','Seats near 80 cm leave room for knees under the top.')],mn='Typical sizes to start from. Yours are set at the survey.',
 fig=('bar-room','The same dark bar seen from the dining table, under a roof light','50% 60%'),
 fk='One we made earlier',fh='A dining room that pours its own drinks',fp='This bar runs the length of the wall in a dark woodgrain, topped with a pale counter. Mirrors behind the shelves bounce the daylight from the roof lantern back into the room, so a black bar never feels heavy.',
 li=['Mirrored or slatted back panels','Glass, oak or painted shelves','Warm lighting on its own switch','Doors and drawers that close softly'],fl=('How we light a dark kitchen','/bespoke-kitchens'),
 sm=[('island-light','Handleless island with a warm light strip under the worktop','A light line under the top'),('deep-drawer','Deep bronze drawer pulled open beneath a pale worktop','Deep drawers for glasses')],
 rv=('Arturas A.','Media wall','ABJ Kitchens &amp; Bedrooms recently installed a stunning bespoke TV media wall in our living room, and we couldn&rsquo;t be happier! The craftsmanship is top-notch, with hidden storage, LED lighting, and a sleek, modern design.'),
 ph='From blank wall to first round',pp='Allow four to six weeks in our workshop after you approve the drawings, plus a week or two in your home.',
 ps=[('Measure and count','We measure the wall, then ask what you drink, what you collect and who comes round.'),('See it drawn','You get the bar in 3D with finishes, lighting and a written price for each part.'),('Cut and lit','Panels are cut, edged and assembled here, with channels for the lights already in place.'),('Set the bar','Our fitters level it, scribe it to your walls and leave you to stock the shelves.')],
 bimg=('media-dark','Walnut and black wall unit with a glass-fronted display tower','50% 45%'),bk='Free design visit',bh='Plan your bar with a designer',bp='Tell us the room and roughly how many bottles. We come out, measure, show you finishes in your own light and follow up with a 3D design and a price.',
 wa='Hi ABJ, I’d like a home bar. Here is a photo of the wall:',btn='Request my free visit',
 dh='Fitted home bars, made in Peterborough',dp=['ABJ makes drinks cabinets, dry bars and full entertaining walls to measure. Because we also build [fitted kitchens](/bespoke-kitchens), a bar can share its doors, worktop and handles with the kitchen next to it, or look like nothing else in the house.','Bars pair well with a [media wall](/media-walls) in a games room, and an unused [under-stairs space](/under-stairs-storage) is often the right width for one. If books matter more than bottles, take a look at our [home libraries](@libraries).'],
 rel=[('Media walls','/media-walls'),('Home libraries','@libraries'),('Playrooms','@playrooms'),('Worktops','/luxury-worktops-abj')],
 faq=[('How much space does a home bar need?','Less than people expect. A single alcove around a metre wide holds a counter, two or three bottle shelves and a cupboard. If you want stools as well, leave roughly a metre of floor in front of the bar top.'),
  ('Can you include a sink or a drinks fridge?','Yes, we can build the units around either one. Tell us at the survey, because a sink needs water and waste nearby and a fridge needs a socket and airflow. Plumbing and electrics can be arranged and are shown separately on your quote.'),
  ('What worktops suit a bar?','Quartz shrugs off red wine and citrus, which makes it a favourite. Laminate costs less and comes in convincing stone and timber looks. Real wood is lovely but asks for coasters and a little oil.'),
  ('What does a bespoke bar cost?','It depends on the length, the worktop and how much lighting and glass you choose. The surveyor can talk through a rough figure in your home, and the designer’s finished drawing comes with the full price, fitting included.'),
  ('Will the shelves hold a lot of bottles?','A full bottle weighs over a kilo, so we plan for it. Shelves are kept to sensible widths, fixed into the unit and supported where the load is highest.'),
  ('How far will you travel to fit a bar?','Anywhere within 100 miles of our Peterborough showroom, which takes in Cambridge, Leicester, Northampton and Lincoln.')],
 title='Home Bars Peterborough | Bespoke & Fitted | ABJ',desc='Bespoke home bars designed, made and fitted by ABJ in Peterborough. Lit bottle shelves, hidden storage and drinks fridges. Book a free design visit.',
 svc=('Bespoke home bars','Home bar design, manufacture and installation'),foot='Let&rsquo;s design your home bar')
P['libraries']=dict(room='Home library',label='Home libraries',crumb='Home libraries',
 hero=('library-hero','Dark living room wall with tall lit oak shelving beside a television'),kick='Home libraries · Peterborough',
 h1='Home libraries and fitted bookcases in Peterborough',
 sub='Walls of shelving for readers, collectors and people who have run out of floor to stack things on.',
 a2='See library ideas',cap='Lit oak bays, floor to ceiling',
 ik='Shelves with a story',big='Flat-pack bookcases bow in the middle, stop short of the ceiling and waste the bit above the door. A fitted library uses all of it. Each bay is sized to what you read, with cupboards below for paperwork, board games and the printer nobody wants to look at.',
 facts=['<b>Floor to ceiling</b>','<b>Adjustable</b> or fixed shelves','<b>Desk</b> or seat built in','Drawn in <b>3D</b> first'],
 sh='Rooms for readers',sp='From one tidy corner to a room lined with books.',
 cards=[('library-oak','Tall black and oak bookcase wall with a long oak desk in front','The working library','Open bays, a few closed doors and a desk that runs along the side.'),
  ('display','Tall glass-fronted shelving in black frames with warm lighting','Behind glass','Glazed doors keep dust off first editions and family treasures.'),
  ('desk-nook','Oak shelves over a small built-in desk beside a window','The window study','Shelves above, a desk below and daylight from the side.'),
  ('alcove-books','Grey box shelving on oak slats above a bench with drawers','Bench and boxes','Square compartments up high, a bench for sitting and drawers under it.'),
  ('bookshelf-oak','Three thick oak shelves holding colourful books and photo frames','Oak, thick and simple','Deep oak shelves with no visible brackets.'),
  ('lit-shelf','Lit oak shelf full of books beneath a breakfast bar with yellow stools','The leftover space','Cookbooks and comics under a breakfast bar, lit from inside.')],
 cta='Show us your books and your wall',
 mk='Measured in books',mh='Every shelf the right height',mp='Give each kind of book its own shelf height and you can fit an extra row or two on the same wall.',
 svg=d_lib,dl=[('Paperbacks','Just under 20 cm tall. A 23 cm gap leaves room for a finger.'),('Hardbacks','Usually around 24 cm, so we allow 28.'),('Art books','Often over 30 cm and heavy: low down, on short shelves.'),('Depth','25 cm suits most books. Deeper shelves just collect clutter.')],mn='A guide only. Bring us your tallest book.',
 fig=('office-shelves','Oak bookcase with books and plants behind a corner desk in an office','50% 45%'),
 fk='Study walls',fh='A bookcase and a desk that share one drawing',fp='When the desk and the shelves are designed together, the lines carry through. Cables run behind the panels, the lamp has a switch where your hand falls, and the camera on a video call sees books instead of a radiator.',
 li=['Shelf widths planned so they stay level','Lights set into the front edge or the back','Filing drawers and printer cupboards','Finishes from pale oak to near black'],fl=('Planning a proper workspace?','/office-fit-out-peterborough'),
 sm=[('shelf-detail','Close view of a pale oak shelf edge with a reed diffuser','Grain that runs along the edge'),('slat-alcove','White and grey open shelves meeting over an oak slatted panel','White shelves beside grey')],
 rv=('Lana F.','TV media unit','They came to measure the space beforehand and made the unit to fit perfectly, which made a huge difference. The quality is excellent and it fits in seamlessly with my room and d&eacute;cor.'),
 ph='How your library comes together',pp='A wall of shelving usually spends four to six weeks being made, and fitting takes one to two weeks more.',
 ps=[('Walk the shelves','A surveyor measures the room and looks at what needs a home, from atlases to vinyl.'),('Lay out the bays','The designer sets out each bay in 3D, so you can move a shelf before it exists.'),('Build it in sections','Bays are put together in our Peterborough workshop, sized to get through your front door.'),('Fit it to the room','Sections are joined, trimmed to the ceiling line and fixed back to the wall.')],
 bimg=('lit-niche','Wall of dark doors with a lit oak book niche running through it','50% 45%'),bk='Free home visit',bh='Bring your books into the plan',bp='Count your shelves, or just take a picture of the piles. We visit, measure and send back a design that shows where everything goes, with a price attached.',
 wa='Hi ABJ, I’d like a home library or fitted bookcase. Here is the wall and some of the books:',btn='Request my free visit',
 dh='Fitted libraries for real houses',dp=['Not every library needs a spare room. We have shelved offices, landings and living rooms, and a wall of books is a good way to give a new-build room some character. For the spaces beside a chimney breast, our [alcove units](/alcove-units) page has more ideas.','Lit bays look good next to a television too, so many people combine shelving with a [media wall](/media-walls). In an evening room you could swap the lowest shelf for a [small bar](@bars).'],
 rel=[('Alcove units','/alcove-units'),('Home bars','@bars'),('Playrooms','@playrooms'),('Storage ideas','/bespoke-storage-solutions')],
 faq=[('How do you stop shelves sagging?','By keeping them short. Books are heavy, so we divide a wide wall into bays, as a rule no more than about 80 cm across, and back the shelves where they carry the most weight.'),
  ('Can a library go around a door or window?','It can, and it often looks better for it. Shelves over a doorway frame it nicely, and a low run beneath a window makes a seat or a sideboard.'),
  ('Will I be able to move the shelves later?','If you want to. Adjustable shelves sit on pins and move in small steps. Fixed ones look cleaner and hold more, so a lot of customers mix the two.'),
  ('Do you fit lighting inside bookcases?','Yes. Slim LED strips can sit under each shelf, down the sides or behind the books. We plan the wiring at the design stage so there are no cables on show.'),
  ('What if my floor and ceiling are not level?','Most are not. The units stand on a level base and we trim the top and side panels to follow the room, so any slope disappears.'),
  ('Is a fitted bookcase expensive?','Plain shelving is one of the simpler things we make. Doors, drawers, glass and lights add to it. You will see the price against each choice before you commit to anything.')],
 title='Home Libraries & Fitted Bookcases Peterborough | ABJ',desc='Fitted home libraries, bookcases and study walls made to measure in Peterborough. Lit shelves, built-in desks and free design visits from ABJ.',
 svc=('Home libraries and fitted bookcases','Home library and fitted bookcase design, manufacture and installation'),foot='Let&rsquo;s shelve those books')
P['playrooms']=dict(room='Playroom',label='Playrooms',crumb='Playrooms',
 hero=('play-wide','Orange, grey and lime cupboard doors with black handles above open cubbyholes'),kick='Playrooms · Peterborough',
 h1='Playroom storage and fitted furniture in Peterborough',
 sub='Low cubbyholes, big drawers and high cupboards, made to measure so the toys have a home and you get your floor back.',
 a2='See playroom ideas',cap='Colour up top, cubbyholes below',
 ik='Tidy in ten minutes',big='Children put things away when it is easy: a drawer that slides, a box they can lift, a hook they can reach. So we start at their eye level and work up. The top row belongs to you.',
 facts=['<b>Child height</b> first','<b>Soft-close</b> doors and drawers','Fixed to the <b>wall</b>','Any <b>colour</b> you like'],
 sh='Ideas from rooms we have fitted',sp='Mix and match. A playroom can borrow from every one of these.',
 cards=[('open-doors','Orange cupboard doors standing open to show adjustable shelves, with open boxes beneath','Shut or on show','Shelves behind bright doors for you, open boxes underneath for them.'),
  ('stairs-drawers','White drawers and pull-outs open beneath a staircase','Drawers under the stairs','Huge pull-outs that swallow train sets and dressing-up clothes.'),
  ('low-hooks','Oak slatted panel with coat hooks fixed at two different heights','Hooks at two heights','One row for you and a lower one for small coats and school bags.'),
  ('storage-bed','Single bed with a long storage drawer pulled out underneath','Beds that hide things','A bed base with full-length drawers for bedding, or for a hundred soft toys.'),
  ('teen-desk','Fitted grey desk with overhead cupboards in a teenager’s room','Homework corner','When the blocks go, a long desk with cupboards over it takes their place.'),
  ('desk-nook','Light oak shelves above a compact desk beside net curtains','A little art desk','A narrow top by the window with shelves for paper and pens.')],
 cta='Send us a photo, mess and all',
 mk='A height chart for furniture',mh='Who can reach what?',mp='We draw your storage next to your children. The things they use every day go low, and the things you would rather supervise go high.',
 svg=d_play,dl=[('Below 40 cm','Wide drawers for bricks, cars and anything with wheels.'),('40 to 110 cm','Open boxes for books, games and half-built models.'),('Around 120 cm','A row of hooks for capes, bags and aprons.'),('Above 140 cm','Doors that shut, for paint and small parts.')],mn='Heights are averages. We measure your own children at the visit if they will stand still.',
 fig=('cabin-bed','Child’s cabin bed with a drawer beneath and cupboards overhead','50% 50%'),
 fk='One small room',fh='Bed, toys and floor space in the same four walls',fp='Plenty of playrooms are also bedrooms. Here the bed sits between cupboards, with a deep drawer under the mattress and more storage overhead, which leaves a clear patch of carpet for playing on.',
 li=['Wipe-clean boards inside and out','Hinges and runners that close gently','Tall units secured to the wall','Shelves that can move up as they grow'],fl=('More ideas for bedrooms','/bespoke-bedrooms-abj'),
 sm=[('stairs-shoes','Shoes on pull-out racks beneath an oak staircase','Muddy shoes stay in the hall'),('slat-alcove','Open white shelves next to grey boxes on oak slats','Low open shelves')],
 rv=('Nelly A.','Bedroom furniture','The team designed and built bedroom furniture exactly the way we envisioned it. The highlight is the extendable bed &mdash; it&rsquo;s beautifully made, super practical, and saves so much room space.'),
 ph='Four steps to a calmer room',pp='Allow four to six weeks for the making and one or two for the fitting; tell us if term time suits you better.',
 ps=[('Meet the toys','We measure up and look at what you really own, including the box nobody has opened since Christmas.'),('Pick the colours','Choose fronts and handles from swatches, then see the room in 3D before you agree to it.'),('Built away from home','Sawing, edging and assembly happen in our workshop, not on your carpet.'),('Fitted and fixed','Everything is fastened back, checked for wobble and left clean for the first game.')],
 bimg=('alcove-books','Slatted oak alcove with box shelves, a low bench and children’s magazines','50% 60%'),bk='Free design visit',bh='Let’s sort the toys out',bp='Pick a time that works around naps and school runs. A surveyor will measure, listen and leave you with ideas, and the 3D design and price follow.',
 wa='Hi ABJ, I’d like some help with a playroom. Here is how it looks now:',btn='Request my free visit',
 dh='Playrooms that grow up with the family',dp=['A playroom has a short first life. Plan it well and the same cupboards carry on as a den, a homework room or a guest room, with a desk where the play table was. We think about that second life while we are drawing the first.','If the toys live in the lounge, a [media wall with cupboards](/media-walls) hides them by bedtime. Short of a spare room altogether? See what fits [under the stairs](/under-stairs-storage), or line a bedroom with [fitted wardrobes](/bespoke-wardrobes) and share the space.'],
 rel=[('Bedrooms','/bespoke-bedrooms-abj'),('Under-stairs storage','/under-stairs-storage'),('Home libraries','@libraries'),('Home bars','@bars')],
 faq=[('Is fitted furniture safer for children?','It has one big advantage: it is fixed to the wall, so a climbing toddler cannot pull it over. We also use soft-close hinges and runners.'),
  ('Will the finish survive felt tips and sticky hands?','The boards we use have a hard, sealed surface that wipes down with a damp cloth. Matt colours hide fingerprints better than gloss.'),
  ('Can you match a favourite colour?','There is a wide choice of coloured boards, and doors can be painted when you want an exact shade. Many parents keep the cabinets neutral and make only the fronts bright, so they are easier to change later.'),
  ('What size room do you need?','There is no minimum. A box room, one end of a kitchen diner or a wide landing can all hold more toys than you would think.'),
  ('How is a playroom priced?','By what goes in it. Open boxes cost less than drawers, and drawers cost less than desks and beds. After the visit you get a drawing with a price for each section, so you can add or drop one.'),
  ('Do you work outside Peterborough?','Often. Our fitters travel up to 100 miles, so Stamford, Huntingdon, Bedford and Newark are all on the map.')],
 title='Playroom Storage & Fitted Furniture Peterborough | ABJ',desc='Playroom storage made to measure in Peterborough: low cubbyholes, toy drawers, desks and beds in any colour. Free design visit from ABJ.',
 svc=('Playroom storage and furniture','Playroom furniture design, manufacture and installation'),foot='Let&rsquo;s sort the playroom')
P['trade']=dict(room='',label='Trade',crumb='Trade',
 hero=('trade-wide','Dark handleless kitchen with a long island under a roof lantern, made by ABJ'),kick='For the trade · Peterborough',
 h1='A trade workshop for builders, developers and designers',
 sub='Kitchens, wardrobes and fitted furniture made in Peterborough to your drawings, supplied to site or fitted by our own team.',
 a2='What we make',cap='Handleless kitchen under a roof lantern',
 ik='Your job, our workshop',big='You need cabinets that turn up right, on an agreed day, from people you can ring if something changes on site. We draw, cut, edge and assemble under one roof, so there is no chain of suppliers to chase.',
 facts=['<b>Trade prices</b> and terms','<b>Supply only</b> or fitted','<b>4 to 6 weeks</b> from sign-off','Team of about <b>25</b>'],
 sh='What we make for the trade',sp='One order can cover every fitted room in the house.',
 cards=[('trade-dining','Taupe kitchen with a stone island and bar stools on a herringbone floor','Kitchens','One-off showpieces or the same layout repeated across several plots.'),
  ('trade-wardrobes','White fitted wardrobes with brass handles filling a sloping loft wall','Wardrobes and lofts','Sliding, hinged and walk-in, including awkward eaves.'),
  ('trade-media','Walnut slatted television wall with a backlit panel','Media walls','A finished focal point for a show home or a living room extension.'),
  ('trade-shaker','Navy Shaker kitchen with brass handles and an oak worktop','Period projects','Shaker and in-frame doors for older houses and conversions.'),
  ('trade-stairs','White cupboards and drawers fitted flush beneath a staircase','Storage and joinery','Under-stairs units, alcoves, utility rooms and boot rooms.'),
  ('trade-sink','Grey quartz worktop with a moulded sink and black tap','Worktops','Laminate, quartz and stone, templated once the cabinets are in.')],
 cta='Email or WhatsApp us your drawings',
 mk='Plan it into your programme',mh='Dates you can build around',mp='The clock starts when the design is signed off. Give us your second-fix date early and we will work back from it with you.',
 svg=d_trade,dl=[('Send us','Plans, elevations or a room list. A sketch with sizes will do.'),('We check','Site dimensions, services and access before anything is cut.'),('You approve','Drawings and an itemised price, room by room.'),('Handover','Fitted by us, or assembled units for your fitter. Delivery is quoted separately.')],mn='Usual timings for one room. Several plots are scheduled together.',
 fig=('trade-cnc','White board on the bed of the cutting machine in the ABJ workshop, freshly cut into panels','50% 50%'),
 fk='Inside the workshop',fh='Cut, edged and assembled in one place',fp='This is our own machine part way through a sheet of white board. Every panel in your order is cut from the approved drawing, edged, drilled and built up into a rigid cabinet before it leaves Brassey Close.',
 li=['Names you know: Blum, Häfele and GTV fittings','Boards from everyday white to Cleaf textures','Matching units cut from the same drawing','A 12-month guarantee on what we make and fit'],fl=('Only need the cabinets?','/supply-only-kitchens-peterborough'),
 sm=[('trade-drawers','Olive green Shaker drawers with copper cup handles pulled open','Drawer boxes, fitted and aligned'),('trade-quartz','Speckled quartz worktop with a light strip along the front edge','Lighting routed in')],
 rv=('Maksim M.','TV units &amp; wardrobes','ABJ Kitchens and Bedrooms Ltd designed and installed bespoke TV media units and two fitted wardrobes for us. The quality is excellent, prices were reasonable, and the whole process was smooth from start to finish.'),
 ph='Working with us',pp='The first job sets up the drawings and finishes. After that, a repeat is mostly a phone call.',
 ps=[('Send the job over','Drawings, a schedule or photos with sizes. Tell us your dates and who is fitting.'),('Price and drawings back','You get a clear list of what is included, ready to put in front of your client.'),('Survey and sign-off','We confirm the final sizes on site when the walls are ready, then release it to the workshop.'),('Handed over','Our team installs it, or your fitter takes delivery with the drawings to match.')],
 bimg=('trade-hero','White and dark oak kitchen island with a pale worktop and open shelf','35% 50%'),bk='Trade enquiries',bh='Tell us about the project',bp='Ask us for trade prices and account terms. Leave your details and someone will ring you back, or send drawings on WhatsApp or to info@abjkitchensandbedrooms.co.uk with the site postcode.',
 wa='Hi ABJ, I’m enquiring for the trade. Here are the drawings and site postcode:',btn='Request a call back',
 dh='Who we work with',dp=['Builders and developers come to us for kitchens and wardrobes that arrive built. Architects and interior designers send us drawings they want followed. Landlords usually start with our [HMO fit-outs](/hmo-makeover), and commercial clients with [office fit-outs](/office-fit-out-peterborough).','If it is only boards you are after, our sister company [Cut & Edge Express](https://cutandedgexpress.co.uk/) cuts and edges panels to a cutting list. For anything that needs designing, assembling or fitting, start here.'],
 rel=[('Supply-only kitchens','/supply-only-kitchens-peterborough'),('HMO fit-outs','/hmo-makeover'),('Office fit-outs','/office-fit-out-peterborough'),('Our showroom','/kitchen-showroom-peterborough')],
 faq=[('Do you offer trade prices and account terms?','Yes, both. They are agreed with each trade customer, so contact us to set them up: ring 01733 686767 or use the form on this page and say what kind of work you do.'),
  ('Can my own fitter install your units?','Yes. On suitable projects we supply assembled units with drawings, and your fitter takes it from there. Specification and collection are agreed in advance.'),
  ('Will you fit furniture that somebody else has made?','No. Our fitters only install what comes out of our own workshop, because that is the work we can stand behind.'),
  ('How do you price several plots or rooms?','Together. Send the full schedule and we will price it as one project, listing each plot or room separately so your costs stay easy to follow.'),
  ('Can you work from an architect’s drawings?','We prefer to. PDFs are fine. We redraw the furniture for manufacture and send it back for approval, and nothing is cut until you have agreed it.'),
  ('Can my clients visit the showroom?','Bring them. It is at 3 Brassey Close in Peterborough, open Monday to Friday from 8am to 6pm and Saturday from 10am to 2pm. Let us know first so a designer can be there.'),
  ('How far do you deliver and fit?','Up to 100 miles from Peterborough as standard, and further when the size of the project makes sense of the travel.')],
 title='Trade Kitchens & Fitted Furniture Peterborough | ABJ',desc='Trade kitchens, wardrobes and fitted furniture made in Peterborough for builders, developers and designers. Trade prices and terms: contact us.',
 svc=('Trade kitchens and fitted furniture','Trade supply and installation of kitchens, wardrobes and fitted furniture'),foot='Let&rsquo;s talk about your next job')

def page(k):
    d=P[k]; room=d['room']; tr=k=='trade'; bt='Send us your project' if tr else 'Book a free design visit'
    imgs=[d['hero'][0]]+[c[0] for c in d['cards']]+[d['fig'][0]]+[s[0] for s in d['sm']]+[d['bimg'][0]]
    assert len(set(imgs))==len(imgs),(k,[i for i in imgs if imgs.count(i)>1])
    o=['<main>',CSS]
    if k!="playrooms": o.append('<style>@media (max-width:760px){#kc .hero.hm{background:#0E1B1A}#kc .hero.hm .hi{height:60%!important;bottom:auto!important;-webkit-mask-image:linear-gradient(#000 62%,transparent);mask-image:linear-gradient(#000 62%,transparent)}}</style>')
    o.append(f'''<section class="hero hm" aria-label="{html.escape(d['label'])}">
 {img(d['hero'][0],d['hero'][1],'hi',lazy=False)}
 <div class="w">
  <span class="kick">{e(d['kick'])}</span>
  <h1>{e(d['h1'])}</h1>
  <p>{e(d['sub'])}</p>
  <div class="acts"><a class="bt" href="#kc-book" data-qs="hero">{bt}</a><a class="lnk" href="#kc-styles">{e(d['a2'])}</a></div>
 </div>
 <span class="cap">{e(d['cap'])}</span>
</section>

<section class="intro"><div class="w">
 <span class="kick rv">{e(d['ik'])}</span>
 <div class="rv">
  <p class="big">{e(d['big'])}</p>
  <div class="facts">{''.join('<span>'+f+'</span>' for f in d['facts'])}</div>
 </div>
</div></section>
''')
    cards=''
    for i,(im,alt,h,p) in enumerate(d['cards'],1):
        cards+=f'''  <a class="card" href="#kc-book" data-qk="{'Interested in' if tr else 'Style liked'}" data-qv="{html.escape(h)}" data-qs="style card"><figure>{img(im,alt)}</figure><span class="n">(0{i})</span><h3>{e(h)}</h3><p>{e(p)}</p></a>\n'''
    o.append(f'''<section class="sty" id="kc-styles">
 <div class="w sh"><div class="rv"><span class="kick">{'What we make' if tr else 'Ideas'}</span><h2 style="margin-top:16px">{e(d['sh'])}</h2></div><div class="rv" style="display:flex;align-items:flex-end;gap:40px"><p>{e(d['sp'])}</p><div class="arw" data-for="kc-rail"><button type="button" data-d="-1" aria-label="Previous">&larr;</button><button type="button" data-d="1" aria-label="Next">&rarr;</button></div></div></div>
 <div class="rail" id="kc-rail">
{cards}  <a class="card cta" href="{WA+quote(d['wa'])}" target="_blank" rel="noopener"><span class="kick" style="color:rgba(243,238,230,.7);margin-bottom:18px">{'Drawings ready?' if tr else 'Something else in mind?'}</span><h3>{e(d['cta'])}</h3><span class="lnk">Open WhatsApp</span></a>
 </div>
</section>

<section class="scd" id="kc-scale" aria-label="{html.escape(d['mh'])}"><div class="w g">
 <div class="rv">{d['svg']()}</div>
 <div class="rv"><span class="kick">{e(d['mk'])}</span><h2>{e(d['mh'])}</h2><p>{e(d['mp'])}</p>
  <dl>{''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in d['dl'])}</dl>
  <p class="no">{e(d['mn'])}</p></div>
</div></section>
''')
    o.append(f'''<section class="fp" aria-label="{html.escape(d['fh'])}"><div class="w">
 <figure class="big rv">{img(d['fig'][0],d['fig'][1],pos=d['fig'][2])}</figure>
 <div class="tx">
  <div class="rv"><span class="kick">{e(d['fk'])}</span><h2>{e(d['fh'])}</h2><p>{e(d['fp'])}</p>
   <ul>{''.join(f'<li><i>0{i}</i>{e(t)}</li>' for i,t in enumerate(d['li'],1))}</ul>
   <a class="lnk" href="{link(d['fl'][1])}">{e(d['fl'][0])}</a></div>
  <div class="sm2 rv">{''.join(f'<figure>{img(a,b)}<figcaption>{e(c)}</figcaption></figure>' for a,b,c in d['sm'])}</div>
 </div>
</div></section>

<section class="q1" aria-label="Client review"><div class="w rv">
 <span class="sr" aria-label="5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
 <blockquote>&ldquo;{d['rv'][2]}&rdquo;</blockquote>
 <cite><b>{d['rv'][0]}</b> &middot; Google review &middot; {d['rv'][1]}<a href="https://share.google/wadbR4QCwRXxM5fcm" target="_blank" rel="noopener">4.9 from 100+ reviews</a></cite>
</div></section>
{{{{D3KEEP}}}}
<section class="proc"><div class="w">
 <div class="sh rv" style="margin-bottom:0"><div><span class="kick">How it works</span><h2 style="margin-top:16px">{e(d['ph'])}</h2></div><p>{e(d['pp'])}</p></div>
 <div class="ps">
{''.join(f'  <div class="rv"><i>0{i}</i><h3>{e(a)}</h3><p>{e(b)}</p></div>{chr(10)}' for i,(a,b) in enumerate(d['ps'],1))} </div>
</div></section>
''')
    f='<label class="qb-f" for="qb-n"><span>Your name</span><input id="qb-n" name="name" type="text" autocomplete="name" placeholder="e.g. Sarah Johnson" required></label><label class="qb-f" for="qb-p"><span>Phone</span><input id="qb-p" name="phone" type="tel" autocomplete="tel" placeholder="07700 900123" inputmode="tel" required></label>'
    f+=f'<label class="qb-f" for="qb-c"><span>{"Site postcode" if tr else "Postcode"}</span><input id="qb-c" name="postcode" type="text" autocomplete="postal-code" placeholder="Optional" autocapitalize="characters"></label>'
    if tr: f+='<label class="qb-f" for="qb-r"><span>You are a</span><select id="qb-r" name="room" required><option value="">Choose one</option>'+''.join(f'<option value="Trade: {x}">{x[0].upper()+x[1:]}</option>' for x in ['builder','developer','architect or designer','landlord or agent','kitchen fitter','other trade'])+'</select></label>'
    form=f'''<form class="qb" novalidate{'' if tr else f' data-room="{room}"'} aria-label="{'Trade enquiry' if tr else 'Request a free design visit'}"><div class="qb-g{' tr' if tr else ''}">{f}</div><p class="qb-pc" aria-live="polite"></p><input class="qb-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="acts"><button class="bt" type="submit">{d['btn']}</button><a class="bt o" href="tel:+441733686767">Call 01733 686767</a><a class="bt o" href="{WA+quote(d['wa'])}">WhatsApp {'drawings' if tr else 'photos'}</a></div><p class="qb-msg" role="alert" hidden></p><p class="qb-more">Prefer to tell us more? <a href="/bookingform">Use the full booking form</a> &middot; &#9733; 4.9 on Google &middot; 12-month guarantee</p></form>'''
    o.append(f'''{{{{QBSTYLE}}}}
<section class="bk" id="kc-book" aria-label="{'Trade enquiry' if tr else 'Book a design visit'}">
 <figure>{img(d['bimg'][0],d['bimg'][1],pos=d['bimg'][2])}</figure>
 <div class="t rv">
  <span class="kick">{e(d['bk'])}</span>
  <h2>{e(d['bh'])}</h2>
  <p>{e(d['bp'])}</p>
  {form}
{'' if tr else '  {{FIN}}'+chr(10)} </div>
</section>

<section class="det"><div class="w">
 <div class="copy rv">
  <span class="kick">In detail</span>
  <h2>{e(d['dh'])}</h2>
{''.join('  <p>'+rich(x)+'</p>'+chr(10) for x in d['dp'])}  <div class="rel">{''.join(f'<a href="{link(b)}">{e(a)}</a>' for a,b in d['rel'])}</div>
 </div>
 <div class="rv">
{''.join(f'  <details><summary>{e(q)}</summary><p>{e(a)}</p></details>{chr(10)}' for q,a in d['faq'])} </div>
</div></section>''')
    ld={"@context":"https://schema.org","@graph":[{"@type":"Service","name":d['svc'][0],"serviceType":d['svc'][1],"areaServed":"Peterborough and surrounding areas","provider":{"@id":"https://abjkitchensandbedrooms.co.uk/#business"}},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in d['faq']]}]}
    o.append('<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False)+'</script>\n</main>')
    return '\n'.join(o)
if __name__=='__main__':
    os.makedirs(f'{H}/out',exist_ok=True); meta={}
    for k,d in P.items():
        t=page(k); assert '—' not in re.sub(r'<blockquote>.*?</blockquote>','',t); open(f'{H}/out/{k}.html','w').write(t)
        u=SL[k]+(DEV[k] if MODE=='dev' else '')
        assert len(d['title'])<=60 and len(d['desc'])<=160,(k,len(d['title']),len(d['desc']))
        meta[k]=dict(alias=u,title=d['title'],desc=d['desc'],foot=d['foot'],og=U+d['hero'][0]+'.webp'); print(k,len(t))
    json.dump(meta,open(f'{H}/out/meta.json','w'),ensure_ascii=False,indent=1)
