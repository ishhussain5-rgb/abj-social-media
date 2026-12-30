import json,re,os
MM=794/210
B=dict(light='c38d1b643c0830985e95de4799339803',run='f67e1e0c88cb903e66ab8c4ccfb1dada',bar='17222bef1daa6c3dcfef935b5b30aef7',dining='67a54b4734338417f5c27af4345d1715',litshelf='39425efe99fc1041cc51351d992ef686',shaker='62e10a7fb781cf1f5e1487d83d408ab8',inframe='e44bc207fbab4fdf354c0b34a5867f2b',drawers='499db5071dd7f20d726fb6326a8ce424',quartz='5055d72a89f6a1b8c5031b9489b3c90c',sliding='fdd29e84650753ebade0dd58a7842bc0',walkin='c2992c5e2600590af2e2bc4bddee284b',goldwall='bfaf66fdeda53f4f2d45d98d8f145b1c',walnutslide='08011aa05b2eee9e1f0dd72050a1aa42',park='b0b9075bb5faa5bd8192bfd18c3c9dc9',fire='c700f90293c6962ceb43b758fe07ee30',mediadark='7e0463ed11c75fbf57fe889c7d72e97d',display='2923ba755d66bcb7f6ac71919d1a129e',library='68c8f38864bcd44d0d632744e2659522',slatshelves='38335c65aacf900606394e98cac4d7f4',colour='e9c8c41310f0df8c0fbfb55e6e5861bc',cabin='dd5760d3a36fcbd5725285fbd38499e6',teen='c5affe3ce213b6e3cb0dac138f35130d',logo='d0d78d808d10516ca037e081fe911769',qrd='be1368791f032259bcbd11b4b7d21790',qrb='f13b45eaa607f001684b7ae76bcb0df6',stairs='f0c58e3ea60fc03ac0f500c586ba9d40',vanity='ba45dcdbcfc90eb9c67c5f62a5266b47',hall='446ded5383e69e148f314146d2eb4237',pantry='51e79cc72dba32668e3fa2d6a7d4cc55',desk='2a13d44681119ad130bea63bdbe5053e',window='19862e76237732d4f7a310f87688a39f',darkslat='657a453961be3eb8366742e0de11ba99')
FN=dict(qrd='qr-designer.png',qrb='qr-book.png',logo='logo.png')
SER="font-family: 'Cormorant Garamond', serif"
INK,CR,GO,GD,SA,MU='#0E1B1A','#F3EEE6','#C9A96E','#7A5C27','#9FD3AE','#3C4744'
r=lambda v:('%.1f'%v).rstrip('0').rstrip('.')
def img(k,alt,x,y,w,h,pos='50% 50%'):
    return f'<img src="/_blob/{B[k]}" alt="{alt}" style="position: absolute; left: {r(x)}px; top: {r(y)}px; width: {r(w)}px; height: {r(h)}px; object-fit: cover; object-position: {pos}; display: block">\n'
def dimh(x,y,w,c=GD,label=None):
    label=label or f'{round(w/MM)} mm'
    t=f'<div style="width: 1px; height: 13px; background: {c}"></div>';l=f'<div style="flex: 1; height: 1px; background: {c}"></div>'
    return f'<div style="position: absolute; left: {r(x)}px; top: {r(y)}px; width: {r(w)}px; height: 14px; display: flex; align-items: center; color: {c}">{t}{l}<div style="padding: 0 10px; font-size: 13px; font-weight: 500; white-space: nowrap">{label}</div>{l}{t}</div>\n'
def dimv(x,y,h,c=GD):
    t=f'<div style="width: 13px; height: 1px; background: {c}"></div>';l=f'<div style="flex: 1; width: 1px; background: {c}"></div>'
    return f'<div style="position: absolute; left: {r(x)}px; top: {r(y)}px; width: 14px; height: {r(h)}px; display: flex; flex-direction: column; align-items: center; color: {c}">{t}{l}<div style="padding: 10px 0; font-size: 13px; font-weight: 500; white-space: nowrap; writing-mode: vertical-rl; transform: rotate(180deg)">{round(h/MM)} mm</div>{l}{t}</div>\n'
def h(txt,x,y,w,size=84,c=INK,tag='h1'):
    return f'<{tag} style="position: absolute; left: {r(x)}px; top: {r(y)}px; width: {r(w)}px; margin: 0; {SER}; font-weight: 300; font-size: {size}px; line-height: 0.94; letter-spacing: -0.02em; color: {c}; text-wrap: balance">{txt}</{tag}>\n'
def p(txt,x,y,w,size=16,c=MU,lh=1.55,extra=''):
    return f'<p style="position: absolute; left: {r(x)}px; top: {r(y)}px; width: {r(w)}px; margin: 0; font-size: {size}px; line-height: {lh}; color: {c}; text-wrap: pretty; {extra}">{txt}</p>\n'
def lead(txt,x,y,w,size=25,c=INK):
    return p(txt,x,y,w,size,c,1.28,SER+'; font-weight: 400')
def cap(txt,x,y,w,c=MU): return p(txt,x,y,w,14,c,1.45)
def foot(n,name,c=MU):
    return f'<div style="position: absolute; left: 56px; right: 56px; bottom: 38px; display: flex; justify-content: space-between; font-size: 13px; color: {c}"><span>{name}</span><span>{n}</span></div>\n'
def rows(items,x,y,w,c=INK,m=MU,line='rgba(14,27,26,.22)',gap=11):
    s=''.join(f'<div style="border-top: 1px solid {line}; padding: {gap}px 0 {gap+1}px"><div style="{SER}; font-size: 21px; font-weight: 500; line-height: 1.15; color: {c}">{a}</div><div style="font-size: 15px; line-height: 1.45; color: {m}; margin-top: 3px">{b}</div></div>' for a,b in items)
    return f'<div style="position: absolute; left: {r(x)}px; top: {r(y)}px; width: {r(w)}px">{s}</div>\n'
P={}
def page(n,title,bg,body): P[n]=(title,bg,body)
L=56;R=794-56;W=R-L

page(2,'Made to fit',INK,
 h('This page is exactly',L,92,640,82,CR)+
 h('<span style="font-style: italic; color: #9FD3AE">210&nbsp;mm wide</span>',L,170,660,104,CR,'div')+
 dimh(0,300,794,GO)+
 lead('Rooms are never quite that tidy.',L,366,320,38,CR)+
 p('Walls lean. Ceilings slope. A chimney breast sits right where the wardrobe should go. So we measure the room you really have, then cut every board to suit it.',L,486,330,17,'#D9D6CD',1.6)+
 p('You will find fine lines like the one above all through this brochure. Each one is the true size of what it measures. It is a small thing, but it is how we work.',L,632,330,17,'#D9D6CD',1.6)+
 img('darkslat','Dark fitted storage wall with a lit oak niche and slatted end panel',794-96*MM,372,96*MM,751,'40% 50%')+
 dimv(794-96*MM-28,372,751,GO)+
 foot(2,'Made to fit','#BDBAB1').replace('right: 56px','right: 430px'))

page(3,'About ABJ',CR,
 img('drawers','Olive green Shaker drawers with copper cup handles',0,0,84*MM,1123,'50% 50%')+
 h('One team, from tape measure to <span style="font-style: italic; color: #7A5C27">last screw</span>',84*MM+48,84,400,58)+
 p('The people who draw your room work with the people who cut it, and the people who cut it work with the people who fit it. All of them are ABJ, and all of it starts at our workshop on Brassey Close in Peterborough.',84*MM+48,330,374)+
 rows([('20 years','of experience behind the team'),('2,500+','projects completed'),('4.9 on Google','from more than 100 reviews'),('100 miles','is how far we travel from Peterborough')],84*MM+48,498,374)+
 f'<div style="position: absolute; left: {r(84*MM+48)}px; top: 856px; width: 374px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 28px; font-size: 15px; line-height: 1.95; color: {INK}">'+
 ''.join(f'<div style="display: flex; justify-content: space-between"><span>{a}</span><span style="color: {GD}">{b}</span></div>' for a,b in [('Kitchens',4),('Playrooms',12),('Home bars',7),('Other rooms',13),('Wardrobes',8),('How it works',14),('Bedrooms',9),('Sketch your room',15),('Media walls',10),('Visit us',16),('Libraries',11)])+'</div>\n'+
 foot(3,'About ABJ').replace('left: 56px',f'left: {r(84*MM+48)}px'))

page(4,'Kitchens',INK,
 img('run','Dark bronze handleless kitchen under a roof lantern, opening to the garden',0,0,794,1123,'50% 50%')+
 f'<div style="position: absolute; left: 0; bottom: 0; width: {r(105*MM)}px; background: {CR}; padding: 30px 40px 34px 56px; box-sizing: border-box"><div style="{SER}; font-size: 27px; line-height: 1.15; color: {INK}">Bronze fronts, no handles, and a roof lantern doing the lighting</div><div style="font-size: 13px; color: {MU}; margin-top: 16px">4</div></div>\n')

page(5,'Kitchens styles',CR,
 h('Kitchens',L,80,420,100)+
 lead('Tell us how you cook, who gathers round and what drives you mad about the kitchen you have now. We design from there.',452,88,R-452,22)+
 dimh(L,232,84*MM)+img('shaker','Navy Shaker kitchen with brass handles and oak worktops in the ABJ showroom',L,256,84*MM,128*MM,'45% 60%')+
 img('inframe','Painted in-frame style kitchen with a glazed corner cabinet and patterned tiles',L+84*MM+24,256,R-(L+84*MM+24),62*MM,'50% 35%')+
 img('quartz','Handleless island with a stone worktop on an oak chevron floor',L+84*MM+24,256+62*MM+22,R-(L+84*MM+24),128*MM-62*MM-22,'50% 70%')+
 rows([('Doors','Shaker, in-frame or handleless, in matt, gloss, painted colours or woodgrain')],L,772,206,gap=12)+
 rows([('Worktops','Quartz, granite, solid wood or laminate, templated to your walls')],L+206+32,772,206,gap=12)+
 rows([('Inside','Larders, deep drawers and corner pull-outs, on Blum, H&auml;fele or GTV fittings')],L+476,772,206,gap=12)+
 lead('Our boards come from Egger, Kronospan and Cleaf. The surveyor brings swatches, so you choose colours in your own light.',L,940,560,23)+
 foot(5,'Kitchens'))

page(6,'One long room',INK,
 img('dining','White dining table for ten running towards a dark bar wall under a roof lantern',0,0,794,529,'50% 60%')+
 dimh(0,541,794,GO)+
 h('One long room,<br>designed <span style="font-style: italic; color: #9FD3AE">as one</span>',L,596,350,54,CR)+
 p('The pale kitchen, the table for ten and the dark bar wall were all drawn together, so one space works for cooking, eating and pouring a drink afterwards.',L,732,330,16,'#D9D6CD')+
 rows([('Hob on the island','with an extractor that rises from the worktop'),('Breakfast bar','lit from underneath, with shelves for cookbooks'),('Tall larders','so the worktops stay clear')],L+W-300,592,300,CR,'#C9C6BD','rgba(243,238,230,.25)')+
 img('litshelf','Cookbooks on a lit shelf under the breakfast bar, with green velvet stools',L+W-300,862,300,165,'50% 60%')+
 foot(6,'Kitchens','#BDBAB1'))

page(7,'Home bars',CR,
 img('bar','Dark home bar with mirrored back and glass shelves of bottles, made by ABJ',0,238,794,885,'50% 88%')+
 h('Home bars',L,70,430,98)+
 lead('Bottles on show, everything else behind doors. This one shares a wall with the dining table.',486,72,R-486,22)+
 dimh(0,212,794)+
 f'<div style="position: absolute; left: 0; bottom: 0; width: {r(130*MM)}px; background: {CR}; padding: 26px 36px 34px 56px; box-sizing: border-box"><div style="font-size: 16px; line-height: 1.55; color: {MU}">Mirrored backs, glass or timber shelves, LED lighting, wine racks and room for a drinks fridge. In an alcove, under the stairs or along a whole wall.</div><div style="font-size: 13px; color: {MU}; margin-top: 14px">7</div></div>\n')

page(8,'Wardrobes',CR,
 img('walkin','Walk-in wardrobe in dark woodgrain with open hanging, shelves and drawers',0,0,794,440,'50% 50%')+
 dimv(794-30,0,440,CR)+
 h('Wardrobes',L,492,380,84)+
 lead('Floor to ceiling, wall to wall, with no dusty gap on top.',L,596,330,25)+
 p('Tell us what you own: long coats, forty pairs of shoes, a suitcase that never fits anywhere. The inside is planned around that first, and the doors come second.',L,682,336)+
 rows([('Sliding','for rooms where doors have no space to swing'),('Hinged','with doors cut to follow a slope or a beam'),('Walk-in','with rails, drawers and shelves on every side')],L,822,336,gap=9)+
 dimh(R-78*MM,498,78*MM)+img('sliding','White sliding wardrobe with a mirrored centre door and bronze frames',R-78*MM,522,78*MM,300,'50% 60%')+
 img('walnutslide','Walnut sliding door in a black frame, open to show hanging space',R-78*MM,522+300+20,78*MM,220,'50% 40%')+
 foot(8,'Wardrobes'))

page(9,'Bedrooms',INK,
 img('goldwall','Fitted bedroom wall with sliding doors, a television bay and gold-veined panels',0,0,132*MM,1123-300,'50% 40%')+
 dimh(0,836,132*MM,GO)+
 h('Bedrooms',L,884,470,100,CR)+
 lead('Wardrobes, bedside units, dressing table and television in one calm run.',132*MM+30,64,794-132*MM-30-44,27,CR)+
 p('Because it is all drawn together, the lines meet: handles level, doors in step, sockets where you reach for them.',132*MM+30,276,794-132*MM-30-44,16,'#D9D6CD')+
 img('teen','Teenager\'s room with a long fitted desk, overhead cupboards and wardrobes in grey',132*MM+30,508,794-132*MM-30,315,'45% 50%')+
 p('For younger rooms, a desk, a bed and a wall of storage can share the same few square metres.',L+478,884,R-(L+478),16,'#D9D6CD')+
 foot(9,'Bedrooms','#BDBAB1'))

page(10,'Media walls',CR,
 img('park','Walnut slatted media wall with a backlit television and a long floating unit',0,0,794,742,'50% 55%')+
 dimh(0,754,794)+
 h('Media walls',L,808,350,76)+
 p('Cables, sockets, consoles and speakers are planned before a single board is cut. When it is built, our fitters hang your television on it.',L,900,330)+
 img('mediadark','Black and walnut media wall with display towers and an electric fire',R-84*MM,796,84*MM,204,'60% 55%')+
 cap('Slats, stone-look panels, painted colour, an electric fire. Mix them as you like.',R-84*MM,1012,84*MM)+
 foot(10,'Media walls').replace('<span>10</span>','<span></span>').replace('<span>Media walls</span>','<span>10&ensp;Media walls</span>'))

page(11,'Libraries',INK,
 img('display','Tall lit display shelving in oak and black, floor to ceiling',0,0,126*MM,700,'50% 45%')+
 dimv(126*MM+14,0,700,GO)+
 h('Libraries',126*MM+44,70,280,70,CR)+
 lead('A wall of books changes a room more than any paint colour.',126*MM+44,170,240,26,CR)+
 p('We build shelves to the height of your books, not the other way round, with lighting along each bay and closed cupboards below for the things you would rather not display.',126*MM+44,340,240,16,'#D9D6CD')+
 img('library','Oak and black bookcase wall with a built-in desk',0,722,96*MM,401,'50% 30%')+
 img('slatshelves','Floating black shelves on a walnut slatted wall',96*MM+22,722,794-(96*MM+22)-44,200,'50% 72%')+
 p('Add a desk and it becomes the best study in the house. Add a window seat if there is room, and nobody will ever leave.',96*MM+22,940,794-(96*MM+22)-44,16,'#D9D6CD')+
 foot(11,'Libraries','#BDBAB1').replace('left: 56px',f'left: {r(96*MM+22)}px'))

page(12,'Playrooms',CR,
 h('Playrooms',L,78,430,98)+
 lead('Loud colours, low shelves and a door to close on all of it at bedtime.',500,88,R-500,23)+
 dimh(L,236,W)+
 img('colour','Orange, grey and lime cupboard doors above a row of open cubbyholes',L,260,W,430,'50% 45%')+
 dimh(L,716,84*MM)+img('cabin','Child\'s cabin bed with drawers underneath and cupboards overhead',L,740,84*MM,290,'50% 55%')+
 rows([('Cubbyholes at their height','so tidying up is a job they can do'),('Cupboards at yours','for paints, glitter and anything with small parts'),('Room to grow','a play table today, a homework desk in a few years')],L+84*MM+30,728,R-(L+84*MM+30),gap=13)+
 foot(12,'Playrooms'))

g=(W-24)/2
page(13,'Every other room',CR,
 h('And the rooms <span style="font-style: italic; color: #7A5C27">in between</span>',L,74,W,72)+
 dimh(L,176,g)+dimh(L+g+24,176,g)+
 img('hall','Hallway with an oak slatted panel, coat hooks and a bench',L,200,g,360,'50% 50%')+
 img('stairs','White cupboards built into the space under an oak staircase',L+g+24,200,g,360,'40% 60%')+
 cap('<b style="font-weight: 600; color: #0E1B1A">Hallways.</b> Hooks, a bench and somewhere for every shoe.',L,570,g)+
 cap('<b style="font-weight: 600; color: #0E1B1A">Under the stairs.</b> Doors or pull-outs, cut to the slope.',L+g+24,570,g)+
 img('pantry','Oak pantry cupboard with shelves of jars and internal drawers',L,634,g,360,'50% 45%')+
 img('vanity','Oak bathroom vanity unit with a stone basin',L+g+24,634,g,360,'40% 70%')+
 cap('<b style="font-weight: 600; color: #0E1B1A">Pantries and utility rooms.</b> Everything visible, nothing buried.',L,1004,g)+
 cap('<b style="font-weight: 600; color: #0E1B1A">Bathroom furniture.</b> Vanity units made for the space you have.',L+g+24,1004,g)+
 foot(13,'Every other room'))

wk=20*MM
page(14,'How it works',INK,
 h('How it works',L,74,W,92,CR)+
 rows([('We visit and measure','A surveyor comes to you, talks it through, shows you swatches and gives you a rough idea of cost. It is free.'),('We draw it in 3D','Our designers build your room on screen and give you the actual price, with fitting included.')],L,206,g,CR,'#C9C6BD','rgba(243,238,230,.25)',14)+
 rows([('We make it','Every piece is cut and assembled to order in our Peterborough workshop.'),('We fit it','Our own fitters install it, and it is covered by our 12-month guarantee.')],L+g+24,206,g,CR,'#C9C6BD','rgba(243,238,230,.25)',14)+
 p('How long that takes, drawn to scale: 20 mm is one week.',L,494,W,16,'#D9D6CD')+
 f'<div style="position: absolute; left: {L}px; top: 532px; width: {r(6*wk)}px; height: 58px; background: {SA}; color: {INK}; display: flex; align-items: center; padding-left: 16px; box-sizing: border-box; font-size: 16px; font-weight: 500">Making, 4 to 6 weeks</div>\n'
 f'<div style="position: absolute; left: {r(L+6*wk)}px; top: 532px; width: {r(2*wk)}px; height: 58px; background: {GO}; color: {INK}; display: flex; align-items: center; padding-left: 14px; box-sizing: border-box; font-size: 16px; font-weight: 500">Fitting, 1 to 2</div>\n'+
 dimh(L,602,6*wk,GO)+dimh(L+6*wk,602,2*wk,GO)+
 lead('&ldquo;We cannot recommend ABJ Joinery highly enough. From our very first enquiry through to the completed installation of our media wall, every member of the team provided a truly first-class service.&rdquo;',L,672,W-20,31,CR)+
 p('Google review, media wall',L,850,W,14,'#C9C6BD')+
 p('<b style="font-weight: 600; color: #F3EEE6">Interest-free finance</b> is available on projects over &pound;6,000 with a 50% deposit, subject to status.',L,944,W,15,'#D9D6CD')+
 '{{FIN}}'+foot(14,'How it works','#BDBAB1'))

gx,gy=L,268;gw,gh=180*MM,160*MM
lines=''.join(f'<div style="position: absolute; left: {r(i*10*MM)}px; top: 0; width: 1px; height: {r(gh)}px; background: {"rgba(122,92,39,.55)" if i%2==0 else "rgba(122,92,39,.22)"}"></div>' for i in range(19))+''.join(f'<div style="position: absolute; left: 0; top: {r(i*10*MM)}px; width: {r(gw)}px; height: 1px; background: {"rgba(122,92,39,.55)" if i%2==0 else "rgba(122,92,39,.22)"}"></div>' for i in range(17))
page(15,'Sketch your room',CR,
 h('Sketch your room',L,70,600,80)+
 p('Each bold square is one metre, each small one is 50 cm. Draw the walls, then mark doors, windows, sockets and radiators. Rough is fine: we measure everything ourselves.',L,160,470,16)+
 dimh(gx,240,20*MM,GD,'1 m')+
 f'<div style="position: absolute; left: {gx}px; top: {gy}px; width: {r(gw)}px; height: {r(gh)}px; background: #FBF8F2">{lines}</div>\n'+
 f'<img src="/_blob/{B["qrd"]}" alt="QR code for the ABJ 3D room designer" style="position: absolute; left: {L}px; top: 902px; width: 124px; height: 124px; display: block">\n'+
 lead('<a href="https://abjkitchensandbedrooms.co.uk/design-your-room?utm_source=brochure&amp;utm_medium=pdf&amp;utm_campaign=brochure2027" style="color: inherit; text-decoration: none">Or build it in 3D on your phone</a>',L+150,900,380,27)+
 p('Scan to open our room designer. Pick a look, change the colours and send it to us. It is for ideas only: an ABJ designer draws the real thing.',L+150,940,330,15)+
 cap('Scale 1:50 when printed on A4 at 100%.',R-170,908,170)+
 foot(15,'Sketch your room'))

ticks=''.join(f'<div style="position: absolute; left: {r(i*MM)}px; bottom: 0; width: 1px; height: {18 if i%10==0 else (12 if i%5==0 else 7)}px; background: {GO}"></div>' for i in range(0,211))+''.join(f'<div style="position: absolute; left: {r(i*MM-14)}px; bottom: 21px; width: 28px; text-align: center; font-size: 12px; color: {GO}">{i//10}</div>' for i in range(10,210,10))
page(16,'Visit us',INK,
 img('window','Fitted dining booth with cushions and an oak table under a pendant light',0,0,794,470,'50% 60%')+
 h('Come and see <span style="font-style: italic; color: #9FD3AE">how it is made</span>',L,512,460,72,CR)+
 p('The showroom and workshop share an address. Open a few drawers, lean on a worktop, and bring your sketch.',L,680,360,17,'#D9D6CD')+
 f'<div style="position: absolute; left: {L}px; top: 790px; width: 420px; display: grid; grid-template-columns: 92px minmax(0, 1fr); row-gap: 11px; font-size: 16px; line-height: 1.45; color: {CR}">'
 +''.join(f'<div style="color: {GO}">{a}</div><div>{b}</div>' for a,b in [('Address','3 Brassey Close, Peterborough PE1 2AZ'),('Open','Monday to Friday 8am to 6pm<br>Saturday 10am to 2pm'),('Call','<a href="tel:+441733686767" style="color: inherit; text-decoration: none">01733 686767</a>'),('WhatsApp','<a href="https://wa.me/447479219421" style="color: inherit; text-decoration: none">07479 219421</a>'),('Email','<a href="mailto:info@abjkitchensandbedrooms.co.uk" style="color: inherit; text-decoration: none">info@abjkitchensandbedrooms.co.uk</a>'),('Online','<a href="https://abjkitchensandbedrooms.co.uk/?utm_source=brochure&amp;utm_medium=pdf&amp;utm_campaign=brochure2027" style="color: inherit; text-decoration: none">abjkitchensandbedrooms.co.uk</a>')])+'</div>\n'
 f'<img src="/_blob/{B["qrb"]}" alt="QR code to book a free design visit" style="position: absolute; left: {R-170}px; top: 520px; width: 170px; height: 170px; display: block">\n'+
 lead('<a href="https://abjkitchensandbedrooms.co.uk/bookingform?utm_source=brochure&amp;utm_medium=pdf&amp;utm_campaign=brochure2027" style="color: inherit; text-decoration: none">Book a free design visit</a>',R-170,702,170,25,CR)+
 f'<img src="/_blob/{B["logo"]}" alt="ABJ logo" style="position: absolute; left: {R-84}px; top: 910px; width: 84px; height: 84px; display: block">\n'
 f'<div style="position: absolute; left: 0; bottom: 0; width: 794px; height: 44px">{ticks}</div>\n')

src=open('/home/claude/abj-social-media/web/concept/brochure/build.py').read()
import ast
k=src.index('FINE = (')
txt=ast.literal_eval(src[k+7:src.index("term.')",k)+7])
open('fin.txt','w').write(txt)
HEAD='''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>%s</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Sans:wght@400;500;600&display=swap">
<style>
body{margin:0}
a{color:#7A5C27}a:hover{color:#0E1B1A}
</style>
</helmet>
<div style="position: relative; width: 794px; height: 1123px; overflow: hidden; background: %s; color: #0E1B1A; font-family: 'DM Sans', sans-serif">
%s</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":794,"height":1123}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
'''
boards={"Main.dc.html":{"x":0,"y":0,"w":794,"h":1123,"title":"1 Cover"}};order=["Main.dc.html"]
for n,(t,bg,b) in P.items():
    b=b.replace('{{FIN}}',p(txt.replace('&','&amp;').replace("&amp;amp;","&amp;"),L,974,W,12,'#BDBAB1',1.45))
    f='P%02d.dc.html'%n;open('project/'+f,'w').write(HEAD%(t,bg,b))
    k=n-1;boards[f]={"x":(k%4)*874,"y":(k//4)*1243,"w":794,"h":1123,"title":f'{n} {t}'};order.append(f)
json.dump({"v":3,"createdOnFiles":{"v":1,"at":"2026-12-30T09:15:00Z"},"title":"ABJ Kitchens & Bedrooms brochure","launch":{"view":"canvas"},"pages":[],"boards":boards,"order":order,"notes":{},"designSystems":[]},open('project/canvas.json','w'))
# local proof
ids={v:FN.get(k,k+'.jpg') for k,v in B.items()}
out=[]
for f in order:
    s=open('project/'+f).read();m=re.search(r'</helmet>(.*?)</x-dc>',s,re.S).group(1)
    m=re.sub(r'/_blob/([0-9a-f]+)',lambda q:'img/'+ids[q.group(1)],m);out.append('<section>'+m+'</section>')
nm='file:///tmp/d3/node_modules/@fontsource/'
ff=''.join(f'@font-face{{font-family:"DM Sans";font-weight:{w};src:url({nm}dm-sans/files/dm-sans-latin-{w}-normal.woff2)}}' for w in (400,500,600))+''.join(f'@font-face{{font-family:"Cormorant Garamond";font-weight:{w};font-style:{s};src:url({nm}cormorant-garamond/files/cormorant-garamond-latin-{w}-{s}.woff2)}}' for w in (300,400,500) for s in ('normal','italic'))
open('proof.html','w').write(f'<!doctype html><meta charset=utf8><title>ABJ Kitchens &amp; Bedrooms brochure</title><style>{ff}@page{{size:794px 1123px;margin:0}}body{{margin:0}}section{{break-after:page;width:794px;height:1123px;overflow:hidden}}section:last-child{{break-after:auto}}</style>'+''.join(out))
