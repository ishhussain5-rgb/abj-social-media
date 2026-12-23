"""Builds the "Areas we cover" hub page (hub.html): every town page, grouped by county, with a town finder.
Town list = llms.txt "More Towns We Cover" + the original location pages (OLD below) + Peterborough (homepage).
Run: python3 hub.py  -> hub.html (style + <main> + script, dropped into the base record by the go-live script)."""
import json, os, re, html
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = 'https://abjkitchensandbedrooms.co.uk/'

OLD = {  # original location pages (not in "More Towns")
    'stamford': ('Stamford', 'Lincolnshire'), 'oundle': ('Oundle', 'Northamptonshire'),
    'market-deeping': ('Market Deeping', 'Lincolnshire'), 'bourne': ('Bourne', 'Lincolnshire'),
    'spalding': ('Spalding', 'Lincolnshire'), 'huntingdon': ('Huntingdon', 'Cambridgeshire'),
    'st-ives': ('St Ives', 'Cambridgeshire'), 'ely': ('Ely', 'Cambridgeshire'), 'wisbech': ('Wisbech', 'Cambridgeshire'),
    'grantham': ('Grantham', 'Lincolnshire'), 'oakham': ('Oakham', 'Rutland'), 'cambridge': ('Cambridge', 'Cambridgeshire'),
    'st-neots': ('St Neots', 'Cambridgeshire'), 'corby': ('Corby', 'Northamptonshire'), 'kettering': ('Kettering', 'Northamptonshire'),
    'march-whittlesey-chatteris': ('March &amp; Chatteris', 'Cambridgeshire'), 'kings-lynn': ('King&rsquo;s Lynn', 'Norfolk'),
}
EXTRA_SEARCH = {'march-whittlesey-chatteris': 'march chatteris whittlesey', 'flitwick-ampthill': 'flitwick ampthill',
                'oadby-wigston': 'oadby wigston', 'hampstead-highgate': 'hampstead highgate', 'kings-lynn': "kings lynn king's lynn",
                'central-london': 'london central london', 'oakham': 'oakham rutland'}


def towns():
    t = open(os.path.join(HERE, '..', 'llms', 'llms.txt')).read()
    i = t.find('## More Towns'); sec = t[i:]; j = sec.find('\n## ', 5); sec = sec[:j] if j > 0 else sec
    out, cur = {}, None
    for line in sec.splitlines():
        if line.startswith('### '): cur = line[4:].strip()
        m = re.match(r'- \[(.+?)\]\(.*fitted-kitchens-bedrooms-([a-z0-9-]+)\)', line)
        if m: out[m.group(2)] = (html.escape(m.group(1)).replace('&#x27;', '&rsquo;'), cur)
    for k, v in OLD.items():
        assert k not in out, k
        out[k] = v
    return out


def build():
    T = towns()
    by = {}
    for slug, (name, county) in T.items():
        by.setdefault(county, []).append((slug, name))
    plain = lambda s: html.unescape(s).replace('\u2019', "'").lower()
    groups = []
    for county in sorted(by):
        items = sorted(by[county], key=lambda x: plain(x[1]))
        lis = []
        if county == 'Cambridgeshire':
            lis.append('<li data-n="peterborough"><a href="/">Peterborough <small>our home city</small></a></li>')
        for slug, name in items:
            n = (plain(name) + ' ' + EXTRA_SEARCH.get(slug, '')).strip()
            lis.append('<li data-n="%s"><a href="/fitted-kitchens-bedrooms-%s">%s</a></li>' % (html.escape(n, quote=True), slug, name))
        cnt = len(lis)
        groups.append('<details><summary><span>%s</span><i>%d</i></summary><ul>%s</ul></details>' % (county, cnt, ''.join(lis)))
    n_towns, n_counties = len(T), len(by)
    css = CSS.strip()
    main = MAIN.format(n_towns=n_towns, n_counties=n_counties, groups='\n'.join(groups))
    out = '<style id="abj-areas">%s</style>\n<main>\n%s\n</main>\n%s\n' % (css, main.strip(), JS)
    assert out.count('<h1') == 1
    assert out.count('fitted-kitchens-bedrooms-') == n_towns, (out.count('fitted-kitchens-bedrooms-'), n_towns)
    open(os.path.join(HERE, 'hub.html'), 'w').write(out)
    return n_towns, n_counties, len(out)


CSS = r"""
#kc .ac-h{background:var(--g);color:var(--lin);padding:clamp(118px,15vh,150px) var(--pad) clamp(44px,6vh,72px)}
#kc .ac-h .w,#kc .ac-f .w{max-width:var(--max);margin:0 auto}
#kc .ac-h .kick{color:#C9A96E}
#kc .ac-top{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(28px,5vw,96px);align-items:end}
#kc .ac-h h1{font-family:var(--serif);font-weight:300;font-size:clamp(40px,4.6vw,78px);line-height:1.02;margin:18px 0 0;color:var(--lin)}
#kc .ac-h h1 em{font-style:italic;color:#9FD3AE}
#kc .ac-h p{font:400 clamp(15px,1.1vw,17px)/1.65 var(--sans);color:rgba(243,238,230,.82);max-width:34em;margin:0 0 22px}
#kc .ac-acts{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center}
#kc .ac-acts .bt{display:inline-flex;align-items:center;min-height:48px;padding:0 26px;background:#C9A96E;color:#0E1B1A;font:600 14px/1 var(--sans);letter-spacing:.04em;border-radius:2px;text-decoration:none;transition:background .2s,transform .2s}
#kc .ac-acts .bt:hover{background:#d8bc86;transform:translateY(-1px)}
#kc .ac-acts .lnk{color:var(--lin);font:500 14px/1 var(--sans);text-decoration:none;border-bottom:1px solid rgba(243,238,230,.45);padding:6px 0}
#kc .ac-st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:clamp(28px,4vh,44px);border-top:1px solid rgba(243,238,230,.16)}
#kc .ac-st div{padding:18px 18px 0 0;border-right:1px solid rgba(243,238,230,.16)}
#kc .ac-st div+div{padding-left:20px}
#kc .ac-st div:last-child{border-right:0}
#kc .ac-st b{display:block;font:300 clamp(34px,3.2vw,54px)/1 var(--serif);color:var(--lin);font-variant-numeric:lining-nums;font-feature-settings:'lnum' 1}
#kc .ac-st span{display:block;margin-top:8px;font:500 11px/1.5 var(--sans);letter-spacing:.18em;text-transform:uppercase;color:rgba(243,238,230,.66)}
#kc .ac-f{background:var(--lin);padding:clamp(40px,6vh,72px) var(--pad) clamp(48px,7vh,84px)}
#kc .ac-bar{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:end;justify-content:space-between;margin-bottom:clamp(18px,3vh,30px)}
#kc .ac-bar h2{font:300 clamp(28px,2.6vw,42px)/1.1 var(--serif);color:var(--ink);margin:10px 0 0}
#kc .ac-q{position:relative;flex:0 1 380px;min-width:240px}
#kc .ac-q label{display:block;font:500 11px/1.5 var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--mut);margin-bottom:8px}
#kc .ac-q input{width:100%;box-sizing:border-box;height:50px;padding:0 16px;border:1px solid rgba(27,35,33,.28);border-radius:2px;background:#fff;font:400 16px/1 var(--sans);color:var(--ink);-webkit-appearance:none;appearance:none}
#kc .ac-q input:focus{outline:2px solid #16302C;outline-offset:1px;border-color:#16302C}
#kc .ac-msg{font:400 15px/1.6 var(--sans);color:var(--mut);margin:0 0 14px;min-height:0}
#kc .ac-msg:empty{display:none}
#kc .ac-msg a{color:var(--g2);border-bottom:1px solid currentColor;text-decoration:none}
#kc .ac-g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 28px;grid-auto-flow:dense;border-bottom:1px solid var(--hair)}
#kc .ac-g details{border-top:1px solid var(--hair)}
#kc .ac-g details[open]{grid-column:1/-1}
#kc .ac-g details[hidden]{display:none}
#kc .ac-g summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:54px;padding:6px 0;cursor:pointer;list-style:none;font:400 21px/1.2 var(--serif);color:var(--ink)}
#kc .ac-g summary span{flex:1 1 auto;min-width:0}
#kc .ac-g summary:after{font-size:22px}
#kc .ac-g summary::-webkit-details-marker{display:none}
#kc .ac-g summary i{font:500 11px/1 var(--sans);font-style:normal;letter-spacing:.08em;color:var(--mut);font-variant-numeric:tabular-nums}
#kc .ac-g summary:hover span{color:var(--gd)}
#kc .ac-g summary:focus-visible{outline:2px solid #16302C;outline-offset:2px}
#kc .ac-g ul{list-style:none;margin:0;padding:2px 0 22px;columns:5 170px;column-gap:28px}
#kc .ac-g li{break-inside:avoid}
#kc .ac-g li[hidden]{display:none}
#kc .ac-g li a{display:block;padding:8px 0;font:400 15px/1.35 var(--sans);color:var(--ink);text-decoration:none}
#kc .ac-g li a:hover{color:var(--gd)}
#kc .ac-g li small{font-size:12px;color:var(--mut);margin-left:4px}
#kc .ac-note{font:400 14px/1.6 var(--sans);color:var(--mut);margin:18px 0 0;max-width:60em}
#kc .ac-note a{color:var(--g2);border-bottom:1px solid currentColor;text-decoration:none}
@media (max-width:1100px){#kc .ac-g{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:820px){
#kc .ac-top{grid-template-columns:1fr;gap:18px}
#kc .ac-h{padding-top:104px}
#kc .ac-h p{margin-bottom:18px}
#kc .ac-acts .bt{flex:1 1 auto;justify-content:center}
#kc .ac-st b{font-size:32px}
#kc .ac-st span{font-size:10px;letter-spacing:.14em}
#kc .ac-st div{padding-right:10px}#kc .ac-st div+div{padding-left:12px}
#kc .ac-g{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 18px}
#kc .ac-g summary{font-size:17px;min-height:52px;gap:6px}
#kc .ac-g summary:after{font-size:20px}
#kc .ac-g summary span{overflow-wrap:anywhere}
}
@media (max-width:430px){
#kc .ac-g summary{font-size:16.5px}
#kc .ac-g summary i{display:none}
#kc .ac-g ul{columns:2;column-gap:18px}
#kc .ac-g li a{padding:11px 0}
#kc .ac-q{flex:1 1 100%}
}
"""

MAIN = """
<section class="ac-h" aria-label="Areas we cover"><div class="w">
 <div class="ac-top">
  <div><span class="kick">ABJ KITCHENS &amp; BEDROOMS</span>
  <h1>Areas we <em>cover</em></h1></div>
  <div><p>Bespoke kitchens, wardrobes, bedrooms and media walls for homes up to 100 miles from Peterborough. We design at your home, make everything in our Peterborough workshop and fit it with our own team.</p>
  <div class="ac-acts"><a class="bt" href="/bookingform">Book a free design visit</a><a class="lnk" href="tel:+441733686767">Call 01733 686767</a></div></div>
 </div>
 <div class="ac-st"><div><b>100 mi</b><span>From our workshop</span></div><div><b>{n_towns}</b><span>Town pages</span></div><div><b>{n_counties}</b><span>Counties</span></div></div>
</div></section>

<section class="ac-f" aria-labelledby="ac-h2"><div class="w">
 <div class="ac-bar">
  <div><span class="kick">Find your town</span><h2 id="ac-h2">Every town, by county</h2></div>
  <div class="ac-q"><label for="ac-in">Search your town</label><input id="ac-in" type="search" placeholder="e.g. Stamford" autocomplete="off" enterkeyhint="search"></div>
 </div>
 <p class="ac-msg" id="ac-msg" aria-live="polite"></p>
 <div class="ac-g" id="ac-g">
{groups}
 </div>
 <p class="ac-note">Not listed? If you&rsquo;re within 100 miles of Peterborough we still cover you, and we travel further for larger projects. <a href="/bookingform">Book a free design visit</a> or call <a href="tel:+441733686767">01733 686767</a>.</p>
</div></section>
"""

JS = """<script>(function(){var I=document.getElementById('ac-in'),G=document.getElementById('ac-g'),M=document.getElementById('ac-msg');if(!I||!G)return;var D=[].slice.call(G.querySelectorAll('details'));function f(){var q=I.value.toLowerCase().replace(/[\\u2019']/g,"'").trim(),n=0;D.forEach(function(d){var c=0;[].forEach.call(d.querySelectorAll('li'),function(l){var ok=!q||l.getAttribute('data-n').indexOf(q)>-1;l.hidden=!ok;if(ok)c++});d.hidden=!!q&&!c;var k=d.querySelector('summary i');if(!k.getAttribute('data-c'))k.setAttribute('data-c',k.textContent);k.textContent=q?c:k.getAttribute('data-c');if(q)d.open=c>0;n+=c});if(!q){D.forEach(function(d){d.open=false});M.innerHTML='';return}M.innerHTML=n?n+(n===1?' town':' towns')+' found':'No page for &ldquo;'+I.value.replace(/[<>&"]/g,'')+'&rdquo; yet. If it&rsquo;s within 100 miles of Peterborough we still cover it &ndash; <a href="/bookingform">book a free design visit</a> or call <a href="tel:+441733686767">01733 686767</a>.'}I.addEventListener('input',f)})();</script>"""

if __name__ == '__main__':
    print(build())
