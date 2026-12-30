"""Designer card for the service pages with colour dots (29 Dec 2026). python3 d3play.py -> out/d3play-<key>.html
   Pictures: branch web-shared, web/designer3d/play/<file>-<col>.webp and -m.webp (made with the designer itself: /design-your-room?d3hq=1#room=..&look=..&col=..)."""
import os
SHA = '834ea6e'
CDN = f'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@{SHA}/web/designer3d/'
CSS = """<style id="d3p-css">
#kc .d3c.d3p{padding:clamp(36px,3.6vw,60px) 0}
#kc .d3p~.proj,#kc .d3p~.fp{background:none}
#kc .d3p .d3c-g{grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);gap:clamp(28px,4vw,76px)}
#kc .d3p .d3c-im img{aspect-ratio:3/2;display:block}
#kc .d3p .d3c-im .d3p-old{position:absolute;inset:0;height:100%;opacity:1;transition:opacity .36s ease}
#kc .d3p h2{font-size:clamp(30px,2.9vw,48px);margin:10px 0 12px}
#kc .d3p .d3c-l{font-size:15.5px;line-height:1.6}
#kc .d3p-dots{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:20px}
#kc .d3p-dots button{width:44px;height:44px;border-radius:50%;border:3px solid var(--lin2);background:var(--c);box-shadow:0 0 0 1px rgba(27,35,33,.28);cursor:pointer;padding:0;transition:box-shadow .2s}
#kc .d3p-dots button:hover{box-shadow:0 0 0 1px var(--gd)}
#kc .d3p-dots button[aria-pressed="true"]{box-shadow:0 0 0 2px var(--g)}
#kc .d3p-dots button:focus-visible{outline:2px solid var(--gd);outline-offset:4px}
#kc .d3p-dots output{font-size:15px;color:var(--ink);min-width:7em}
#kc .d3p .d3c-a{margin-top:24px}
#kc .d3p .d3c-n{margin:16px 0 0;font-size:13px;line-height:1.5;color:var(--mut)}
@media(max-width:760px){
#kc .d3c.d3p{padding:36px 0}
#kc .d3p .d3c-g{grid-template-columns:1fr;gap:16px}
#kc .d3p .d3c-im{margin:0 calc(-1*var(--pad));border-radius:0;box-shadow:none}
#kc .d3p .d3c-im img{aspect-ratio:4/3}
#kc .d3p h2{font-size:30px;margin:8px 0;text-wrap:balance}
#kc .d3p .d3c-l{font-size:15px;line-height:1.55}
#kc .d3p-dots{gap:8px 10px;margin-top:14px}
#kc .d3p-dots button{width:40px;height:40px;flex:none}
#kc .d3p-dots output{flex:1 0 100%;font-size:14px;line-height:1.2}
#kc .d3p .d3c-a{margin-top:18px}
}
@media(prefers-reduced-motion:reduce){#kc .d3p .d3c-im .d3p-old{transition:none}}
</style>"""
COLS = {'sage': ('Sage green', '#9DAC96'), 'forest': ('Forest green', '#2C463C'), 'navy': ('Navy', '#26334A'), 'charcoal': ('Charcoal', '#3A3D40'), 'cream': ('Cream', '#E6DCC7'), 'white': ('White', '#F2F0EA'),
        'cashmere': ('Cashmere', '#CFC2AE'), 'grey': ('Dove grey', '#B3B7B6'), 'blue': ('Dusk blue', '#5F7388'), 'black': ('Black', '#1F2022'), 'oak': ('Oak', '#C39A6B'), 'walnut': ('Walnut', '#6E4A33'),
        'u636': ('Fjord green', '#919F9F'), 'u507': ('Smoke blue', '#697B92'), 'u702': ('Cashmere grey', '#CEC2B4')}
# {{H2}} and {{NOTE}}: d3Card keeps the page's own live heading and small print
PAGES = {
    'kitchens': dict(room='kitchen', look=0, file='kitchen', name='kitchen', cols=['sage', 'forest', 'navy', 'charcoal', 'cream', 'white'],
        h2='See your kitchen <em>before it&rsquo;s made.</em>',
        lead='Tap a colour and watch the doors change. When one feels right, open it in 3D to try your own layout, worktop and handles.',
        alt='3D design of an L-shaped kitchen with % doors and a walnut island, made in the ABJ room designer',
        cta='Design my kitchen in 3D', note='For ideas only. The kitchen we make for you is designed by our team once your room has been measured.'),
    'kitchendesign': dict(room='kitchen', look=2, file='kdesign', name='kitchen', cols=['u507', 'charcoal', 'u636', 'cashmere', 'walnut', 'white'],
        lead='Start with a colour below, then move into 3D to plan the island, tall units and layout. Our designer picks up where you leave off.',
        alt='3D plan of a handleless kitchen with a waterfall island and % doors', cta='Design my kitchen in 3D'),
    'shaker': dict(room='kitchen', look=1, file='shaker', name='kitchen', cols=['navy', 'sage', 'forest', 'cream', 'grey', 'black'],
        lead='Six popular shades on the same Shaker kitchen, one tap apart. Open your favourite in 3D to swap the handles, sink and worktop.',
        alt='Shaker kitchen in 3D with % framed doors, brass handles and a Belfast sink', cta='Design my kitchen in 3D'),
    'handleless': dict(room='kitchen', look=4, file='handleless', name='kitchen', cols=['sage', 'white', 'u702', 'grey', 'navy', 'charcoal'],
        lead='Clean lines change character with colour. Try a few on this U-shaped room, then switch between matt and gloss inside the designer.',
        alt='Handleless U-shaped kitchen in 3D with % doors and a dark worktop', cta='Design my kitchen in 3D'),
    'wardrobes': dict(room='wardrobe', look=0, file='wardrobes', name='wardrobes', cols=['sage', 'cashmere', 'white', 'blue', 'navy', 'forest'],
        lead='Pick a door colour here. In 3D you can set the width of your wall, open the doors and plan the rails, shelves and drawers.',
        alt='Fitted Shaker wardrobes in 3D with % doors and lit open shelves', cta='Design my wardrobe in 3D'),
    'sliding': dict(room='wardrobe', look=2, file='sliding', name='wardrobes', cols=['oak', 'walnut', 'white', 'u702', 'charcoal'], style='flat',
        lead='Wood or plain, light or dark: tap to compare them. Mirrored doors are in the designer too, along with everything behind them.',
        alt='Three-door sliding wardrobe in 3D with % panels', cta='Design my wardrobe in 3D'),
    'walkin': dict(room='wardrobe', look=1, file='walkin', name='wardrobes', cols=['walnut', 'oak', 'u702', 'forest', 'charcoal', 'white'],
        lead='See how one run of fluted wardrobes looks in each finish. Plan the inside in 3D, and we will work out the full walk-in with you.',
        alt='Run of fluted wardrobes in 3D in %, with lit shelving at one end', cta='Design my wardrobe in 3D'),
    'bedrooms': dict(room='bedroom', look=0, file='bedrooms', name='bedroom', cols=['cashmere', 'sage', 'blue', 'navy', 'oak', 'white'],
        lead='One tap recolours the wardrobes, headboard and bedside units together. Step into 3D to change the bed size and storage around it.',
        alt='Fitted bedroom in 3D in %, with bridging wardrobes and a fluted headboard', cta='Design my bedroom in 3D'),
    'mediawalls': dict(room='mediawall', look=2, file='media', name='media wall', cols=['forest', 'navy', 'charcoal', 'u507', 'cashmere', 'white'],
        lead='Dark walls make the screen glow and pale ones open up the room. Compare them here, then set your TV size and fire in 3D.',
        alt='Media wall in 3D painted %, with a fire below the TV and lit shelves', cta='Design my media wall in 3D'),
}
def card(key):
    p = {'h2': '{{H2}}', 'note': '{{NOTE}}', **PAGES[key]}; a = f"/design-your-room#room={p['room']}&amp;look={p['look']}"; st = f"style={p['style']}&amp;" if p.get('style') else ''; c0 = p['cols'][0]; src = lambda c: f"{CDN}play/{p['file']}-{c}"
    dots = ''.join(f'<button type="button" data-col="{c}"{f' data-q="{st}col={c}"' if st else ''} data-name="{COLS[c][0]}" data-src="{src(c)}" style="--c:{COLS[c][1]}" aria-pressed="{"true" if c == c0 else "false"}" aria-label="{COLS[c][0]}"></button>' for c in p['cols'])
    return f"""<!-- ABJ D3CTA -->
<section class="d3c d3p" id="kc-d3" data-room="{p['room']}" data-name="{p['name']}" aria-label="Design it in 3D">
{CSS}
<div class="w"><div class="d3c-g">
<a class="d3c-im d3p-im" href="{a}&amp;{st}col={c0}" aria-label="Open this design in 3D"><img src="{src(c0)}.webp" srcset="{src(c0)}-m.webp 720w, {src(c0)}.webp 1200w" sizes="(max-width:760px) 100vw, 52vw" data-alt="{p['alt']}" alt="{p['alt'].replace('%', COLS[c0][0].lower())}" width="1200" height="900" loading="lazy" decoding="async"><span class="d3c-tag">Open it in 3D</span></a>
<div class="d3c-t">
<p class="kick">Design it in 3D &middot; free</p>
<h2>{p['h2']}</h2>
<p class="d3c-l">{p['lead']}</p>
<div class="d3p-dots" role="group" aria-label="Colour">{dots}<output class="d3p-out" aria-live="polite">{COLS[c0][0]}</output></div>
<div class="d3c-a"><a class="bt d d3p-go" href="{a}&amp;{st}col={c0}"><span class="dk">{p['cta']}</span><span class="mb">Design in 3D</span></a><a class="d3c-ph" href="{a}&amp;{st}col={c0}&amp;photo=1"><span class="dk">Use a photo of my room</span><span class="mb">Use my photo</span></a></div>
<p class="d3c-n">{p['note']}</p>
</div>
</div></div>
<script src="{CDN}d3play.js" defer></script>
</section>
<!-- /ABJ D3CTA -->"""
if __name__ == '__main__':
    o = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out'); os.makedirs(o, exist_ok=True)
    for k in PAGES: open(f'{o}/d3play-{k}.html', 'w').write(card(k))
