"""Sloping-ceiling guide, test page. Run: python3 build.py <web-media-x sha>  -> guides/out/sloping_dev.html
/*QBKEY*/ is swapped for the live form key inside the Tilda tab (never stored here)."""
import re, sys, os
H=os.path.dirname(os.path.abspath(__file__)); X=sys.argv[1]
CDN='https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@'
IMG=CDN+X+'/guides/sloping'
html=open(os.environ.get('CHROME','/tmp/wtsh/web/concept/out-live/post-chrome.html')).read()
body=open(H+'/sloping_body.html').read().replace('@IMG',IMG).replace('width="1200" height="900"','width="1200" height="900" loading="lazy" decoding="async"').replace('width="1140" height="855"','width="1140" height="855" loading="lazy" decoding="async"').replace('width="1026" height="769"','width="1026" height="769" loading="lazy" decoding="async"')
css=open(H+'/guide_extra.css').read(); qb=open(H+'/../quickbook/abj-qb.css').read()
T='Fitted Wardrobes for Sloping Ceilings, Eaves and Loft Bedrooms'
LEAD='Six layouts from real rooms and our own designs, a simple height guide and what to measure first, from the Peterborough team that makes them.'
HERO='https://static.tildacdn.com/tild6536-3066-4137-b761-363865373030/BespokeFittedWardrob.jpg'
slot=('<section class="cs pg" aria-label="%s"><div class="t"><span class="kick">Guide &middot; 11 August 2026</span><h1>%s</h1><p>%s</p>'
 '<div class="pmeta">By <a href="/about-abj">Ish Hussain</a></div></div><figure><img src="%s" alt="White gloss fitted wardrobes built under a sloping ceiling" fetchpriority="high"></figure></section>'
 '<section class="pbw"><div class="w"><article class="pbody" id="kc-pbody">%s'
 '<p class="prel" style="margin:28px 0 0;font-size:15px;line-height:1.7">Related: <a href="/fitted-wardrobes-sloping-ceilings">Fitted wardrobes for sloping ceilings</a> &middot; <a href="/bespoke-wardrobes">Fitted wardrobes in Peterborough</a></p></article>'
 '<div class="pnav"><a class="lnk" href="/abjfeeds">All guides</a><a class="bt d" href="#kc-book">Book a free design visit</a></div></div></section>')%(T,T,LEAD,HERO,body)
assert html.count('<div id="kc-post"></div>')==1
html=html.replace('<div id="kc-post"></div>',slot)
book=('<section class="bk" id="kc-book" aria-label="Book a design visit">\n <figure><img loading="lazy" src="'+CDN+'123050832ba2be74a77bf0f7c632826f8cc5c439/media/abj-b-sage-loft.webp" alt="Sage green painted wardrobes and shelving in a loft bedroom" style="object-position:50% 60%"></figure>\n <div class="t rv">\n  <span class="kick">Free design visit</span>\n  <h2>Let&rsquo;s see what fits under your roof</h2>\n  <p>Leave a name and number and we&rsquo;ll ring to arrange a time. You get a 3D design and an itemised quote, with no obligation.</p>\n'
 '<form class="qb" novalidate data-room="Wardrobe (Fitted/Sliding)" aria-label="Request a free design visit"><div class="qb-g"><label class="qb-f" for="qb-n"><span>Your name</span><input id="qb-n" name="name" type="text" autocomplete="name" placeholder="e.g. Sarah Johnson" required></label><label class="qb-f" for="qb-p"><span>Phone</span><input id="qb-p" name="phone" type="tel" autocomplete="tel" placeholder="07700 900123" inputmode="tel" required></label><label class="qb-f" for="qb-c"><span>Postcode</span><input id="qb-c" name="postcode" type="text" autocomplete="postal-code" placeholder="Optional" autocapitalize="characters"></label></div><p class="qb-pc" aria-live="polite"></p><input class="qb-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="acts"><button class="bt" type="submit">Request my free visit</button><a class="bt o" href="tel:+441733686767">Call 01733 686767</a><a class="bt o" href="https://wa.me/447479219421?text=Hi%20ABJ%2C%20I%E2%80%99d%20like%20wardrobes%20under%20a%20sloping%20ceiling.%20Here%20are%20some%20photos%3A">WhatsApp photos</a></div><p class="qb-msg" role="alert" hidden></p><p class="qb-more">Prefer to tell us more? <a href="/bookingform#wardrobe">Use the full booking form</a></p></form>\n </div>\n</section>')
html,n=re.subn(r'<section class="bk" id="kc-book".*?</section>',lambda m:book,html,flags=re.S); assert n==1
i=html.index('</style>'); html=html[:i]+'\n/* ABJ GUIDE EXTRA */\n'+css+'\n'+qb+html[i:]
html+='\n<script>window.ABJ_QB={k:\'/*QBKEY*/\'}</script><script src="'+CDN+X+'/js/abj-qb.min.js" defer></script>\n'
html,n=re.subn(r'(<nav class="mbar"[\s\S]*?)href="/bookingform"',r'\1href="#kc-book" data-qs="phone bar"',html,count=1); assert n==1
os.makedirs(H+'/out',exist_ok=True); open(H+'/out/sloping_dev.html','w').write(html); print(len(html))
