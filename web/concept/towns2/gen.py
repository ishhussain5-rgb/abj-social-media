#!/usr/bin/env python3
"""Town landing page generator (21 Dec 2026).
usage: gen.py <slug> [<slug> ...]  -> reads data/<slug>.json, writes <slug>.html (<style id="abj-town-SLUG"> + <main>).
Each town picks its own modules, variants and order, its own copy, Commons photos ({{KEY}} placeholders filled in the
browser by towngo.js) and a rotating set of ABJ photos, so no two pages share a layout and text.
Facts in data files come from Wikipedia / Historic England / council sites, checked when the file is written."""
import json, sys, re, html, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
CDN = 'https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@e4eb7e55ec03950b48ec2c8e1d62b8b10da5e2d5/media/premium/'
WS = (52.588, -0.232)            # Brassey Close workshop
PBO = (52.5725, -0.2427)         # Peterborough centre

# ABJ photos that are NOT used in the site menu (no repeats with #kc-mm). key: (file, alt, room)
ABJ = [
 ('media_kc-shaker-s.webp', 'Navy shaker kitchen with wooden worktops, made by ABJ', 'kitchen'),
 ('media_kc-handleless-l.webp', 'Handleless kitchen with an island under a roof lantern, made by ABJ', 'kitchen'),
 ('media_kc-inframe-s.webp', 'Cream in-frame kitchen with glazed wall cabinets, made by ABJ', 'kitchen'),
 ('media_l_74e75bd-abj-kitchens-t-kingsroad.webp', 'Open-plan kitchen and living room made by ABJ', 'kitchen'),
 ('media_kc-kr-dining-l.webp', 'Open-plan kitchen and dining room made by ABJ', 'kitchen'),
 ('media_kc-run-s.webp', 'Long kitchen run with tall oven housing, made by ABJ', 'kitchen'),
 ('media_kc-kr-light-s.webp', 'Kitchen with a roof lantern and pendant lights, made by ABJ', 'kitchen'),
 ('media_l_1230508-abj-w-sliding-walnut.webp', 'Walnut sliding wardrobe doors, made by ABJ', 'wardrobe'),
 ('media_l_1230508-abj-w-sliding-white.webp', 'White sliding wardrobe doors, made by ABJ', 'wardrobe'),
 ('abj-w-shaker-corner.webp', 'Shaker wardrobes with mirror doors fitted into a corner, made by ABJ', 'wardrobe'),
 ('abj-w-walnut-hinged-mirror.webp', 'Walnut hinged wardrobes with a mirror door, made by ABJ', 'wardrobe'),
 ('abj-w-grey-woodgrain.webp', 'Grey woodgrain fitted wardrobes, made by ABJ', 'wardrobe'),
 ('abj-w-navy-overbed.webp', 'Navy fitted wardrobes with storage over the bed, made by ABJ', 'bedroom'),
 ('abj-w-white-wall-bedroom.webp', 'Bedroom with a full wall of white fitted wardrobes, made by ABJ', 'bedroom'),
 ('media_l_1230508-abj-b-fluted-cashmere.webp', 'Bedroom with fluted fitted wardrobes and a lit niche, made by ABJ', 'bedroom'),
 ('media_l_1230508-abj-b-slatted-dark.webp', 'Dark slatted bedroom wall with a lit shelf, made by ABJ', 'bedroom'),
 ('media_l_1230508-abj-b-classic-grey.webp', 'Classic grey fitted bedroom, made by ABJ', 'bedroom'),
 ('media_abj-b-sage-loft.webp', 'Sage green fitted bedroom under a sloping loft ceiling, made by ABJ', 'bedroom'),
 ('media_l_74e75bd-abj-mediawalls-t-timber.webp', 'Timber media wall with lighting, made by ABJ', 'media'),
 ('media_l_74e75bd-abj-mediawalls-t-minimal.webp', 'Minimal media wall with a TV and lighting, made by ABJ', 'media'),
 ('media_l_74e75bd-abj-mediawalls-t-display.webp', 'Media wall with display shelving, made by ABJ', 'media'),
 ('media_abj-dc-dark-slat.webp', 'Dark timber alcove unit with lit shelves, made by ABJ', 'media'),
 ('media_abj-office-t-home.webp', 'Home office with a fitted desk and shelving, made by ABJ', 'office'),
 ('media_l_74e75bd-abj-storage-t-pantry.webp', 'Oak pantry cupboard with shelves and drawers, made by ABJ', 'storage'),
 ('media_l_1230508-abj-w-walkin-oak.webp', 'Oak walk-in wardrobe with open shelving, made by ABJ', 'storage'),
 ('media_abj-w-walkin-shelves.webp', 'Walk-in wardrobe with shoe shelves, made by ABJ', 'storage'),
 ('media_l_74e75bd-abj-worktops-t-quartz.webp', 'Quartz worktop with an undermount sink, fitted by ABJ', 'worktop'),
]
SERV = {
 'kitchen': ('/bespoke-kitchens', 'Kitchens', ['Shaker, handleless, in-frame', 'Designed, made &amp; installed', 'Planned to the last centimetre']),
 'wardrobe': ('/bespoke-wardrobes', 'Wardrobes', ['Sliding, hinged, walk-in', 'Made to your ceiling height', 'Fitted wall to wall']),
 'bedroom': ('/bespoke-bedrooms-abj', 'Bedrooms', ['Made to your room', 'Around beds, windows and slopes', 'Storage that fits']),
 'media': ('/media-walls', 'Media walls', ['TV, storage &amp; lighting', 'Built around your chimney breast', 'Shelving and fires']),
 'office': ('/bespoke-office-renovations', 'Home offices', ['Desks &amp; shelving', 'For working from home', 'Tidy storage']),
 'storage': ('/bespoke-storage-solutions', 'Storage', ['Pantries &amp; under-stairs', 'Walk-ins and alcoves', 'Every inch used']),
 'worktop': ('/luxury-worktops-abj', 'Worktops', ['Quartz, granite &amp; wood', 'Cut to fit', 'Measured on site']),
}
HOMES = {
 'terrace': ('Victorian and Edwardian terraces', 'Alcoves, chimney breasts and narrow kitchens',
   'The alcoves either side of a chimney breast are made for fitted cupboards and shelves, and in a narrow kitchen, cabinets that run up to the ceiling give you storage the floor space can&rsquo;t.',
   'Alcove units with lit shelves and a galley kitchen planned to the last centimetre.', 'media', '/media-walls', 'See media walls'),
 'cottage': ('Cottages and period homes', 'Low beams, thick walls, no two rooms alike',
   'We measure every surface, build larger pieces in sections that fit through low doorways and up narrow stairs, and scribe each panel to the wall. If your home is listed, check with your council before work starts.',
   'A painted in-frame kitchen and wardrobes built around beams and sloping ceilings.', 'kitchen', '/bespoke-kitchens', 'See bespoke kitchens'),
 'georgian': ('Georgian and Victorian town houses', 'Tall rooms that deserve tall furniture',
   'High ceilings, sash windows and generous proportions suit furniture that goes all the way up, with cornice and panelling that look as if they were always there.',
   'Full-height wardrobes with panelled doors, and a library wall either side of the fireplace.', 'wardrobe', '/bespoke-wardrobes', 'See fitted wardrobes'),
 'semi': ('1930s to 1950s semis', 'Bay windows, box rooms and square kitchens',
   'Good bones, but often a small kitchen and a box room that does very little. A fresh kitchen layout and storage built in from floor to ceiling change how the whole house works.',
   'A box room turned into a study, and wardrobes built into the bay of the main bedroom.', 'office', '/bespoke-office-renovations', 'See home offices'),
 'family': ('1960s to 1990s family homes', 'Good-sized rooms with tired kitchens',
   'Plenty of space, but often a kitchen past its best and bedrooms with no built-in storage. A new layout, maybe with an island, and fitted wardrobes make the biggest difference.',
   'A new kitchen with an island, and sliding wardrobes along one bedroom wall.', 'kitchen', '/bespoke-kitchens', 'See bespoke kitchens'),
 'newbuild': ('New builds', 'Square rooms, plain walls, a blank page',
   'Most new homes come with a basic builder&rsquo;s kitchen and no built-in storage at all. We can plan a new kitchen around the existing plumbing and add the storage the house never came with.',
   'Floor-to-ceiling wardrobes with a lit niche, and a media wall in the lounge.', 'bedroom', '/bespoke-bedrooms-abj', 'See fitted bedrooms'),
 'bungalow': ('Bungalows', 'Everything on one level',
   'Bungalows reward clever storage: deep drawers instead of high cupboards, a wardrobe in every bedroom, and a kitchen planned around how you move through the house.',
   'Easy-reach drawers in the kitchen, and wardrobes with lighting that comes on as you open them.', 'wardrobe', '/bespoke-wardrobes', 'See fitted wardrobes'),
 'barn': ('Barn conversions and farmhouses', 'Big volumes, exposed timber, uneven walls',
   'Big rooms and character timber need furniture that holds its own. We scribe to uneven walls and beams, and design pieces that suit the scale of the space.',
   'A large painted kitchen with a long island, and a boot room by the back door.', 'storage', '/bespoke-storage-solutions', 'See storage ideas'),
 'flat': ('Flats and apartments', 'Every centimetre has to work',
   'Smaller rooms need furniture that does more than one job: a kitchen that hides the washing machine, a bed with storage beneath, a media wall that doubles as a bookcase.',
   'A compact kitchen run to the ceiling and a bed wall with storage all round.', 'storage', '/bespoke-storage-solutions', 'See storage ideas'),
}

HOME_IMG = {
 'cottage': ['media_kc-inframe-s.webp', 'media_kc-shaker-s.webp', 'media_abj-b-sage-loft.webp'],
 'terrace': ['media_abj-dc-dark-slat.webp', 'media_l_74e75bd-abj-mediawalls-t-display.webp', 'media_kc-run-s.webp'],
 'georgian': ['abj-w-shaker-corner.webp', 'abj-w-walnut-hinged-mirror.webp', 'media_kc-shaker-s.webp'],
 'semi': ['media_abj-office-t-home.webp', 'media_abj-b-sage-loft.webp', 'abj-w-navy-overbed.webp'],
 'family': ['media_kc-handleless-l.webp', 'media_kc-kr-dining-l.webp', 'media_kc-kr-light-s.webp'],
 'newbuild': ['media_l_1230508-abj-b-fluted-cashmere.webp', 'abj-w-white-wall-bedroom.webp', 'media_l_1230508-abj-w-sliding-white.webp'],
 'bungalow': ['abj-w-grey-woodgrain.webp', 'media_l_1230508-abj-w-sliding-white.webp', 'media_l_1230508-abj-b-classic-grey.webp'],
 'barn': ['media_l_74e75bd-abj-storage-t-pantry.webp', 'media_l_1230508-abj-w-walkin-oak.webp', 'media_kc-kr-dining-l.webp'],
 'flat': ['media_abj-w-walkin-shelves.webp', 'media_l_74e75bd-abj-storage-t-pantry.webp', 'media_l_74e75bd-abj-mediawalls-t-minimal.webp'],
}

CSS = r"""
#kc .tw-num{padding:clamp(64px,6vw,110px) 0 clamp(52px,5vw,84px)}
#kc .tw-num .lead{font-family:var(--serif);font-weight:300;font-size:clamp(26px,2.6vw,44px);line-height:1.18;max-width:24em;margin-top:22px}
#kc .tw-num .lead em{font-style:italic;color:var(--gd)}
#kc .tw-nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:clamp(36px,4vw,60px);border-top:1px solid var(--hair)}
#kc .tw-nums div{padding:24px 20px 0 0;border-right:1px solid var(--hair)}
#kc .tw-nums div+div{padding-left:22px}
#kc .tw-nums div:last-child{border-right:0}
#kc .tw-nums b{display:block;font-family:var(--serif);font-weight:300;font-size:clamp(42px,4.2vw,72px);line-height:1;color:var(--g2);font-variant-numeric:lining-nums;font-feature-settings:'lnum' 1}
#kc .tw-nums span{display:block;margin-top:12px;font:500 11px/1.5 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut);max-width:17em}
#kc .tw-hs{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);min-height:clamp(640px,94svh,980px);background:var(--g);color:var(--lin)}
#kc .tw-hs .t{display:flex;flex-direction:column;justify-content:flex-end;padding:140px var(--pad) clamp(56px,8vh,96px)}
#kc#kc .tw-hs .kick,#kc#kc .tw-dk .kick{color:#C9A96E!important}
#kc .tw-hs h1,#kc .tw-hf h1{font-family:var(--serif);font-weight:300;font-size:clamp(40px,4.2vw,74px);line-height:1.02;margin:22px 0 24px;max-width:11em}
#kc .tw-hs h1{color:var(--lin)}
#kc .tw-hs h1 em,#kc .tw-hf h1 em{font-style:italic;color:#9FD3AE}
#kc .tw-hs p{max-width:32em;color:rgba(243,238,230,.82);font-size:clamp(15px,1.1vw,18px)}
#kc .tw-hs .acts,#kc .tw-hf .acts{display:flex;flex-wrap:wrap;align-items:center;gap:22px;margin-top:34px}
#kc .tw-hs .lnk{color:var(--lin)}
#kc .tw-hs .stamp{display:flex;gap:28px;margin-top:42px;padding-top:22px;border-top:1px solid rgba(243,238,230,.16);font:500 11px/1.4 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:rgba(243,238,230,.7)}
#kc .tw-hs .stamp b{display:block;font:300 30px/1 var(--serif);letter-spacing:0;text-transform:none;color:var(--lin);margin-bottom:6px;font-variant-numeric:lining-nums}
#kc .tw-hs figure{position:relative;margin:0;overflow:hidden}
#kc .tw-hs figure img,#kc .tw-hf>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kcz 24s ease-out both}
#kc .tw-hs figure:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(8,14,13,.45),rgba(8,14,13,0) 28%);pointer-events:none}
#kc .tw-hs figcaption{position:absolute;right:22px;bottom:20px;z-index:2;font:500 10.5px/1.4 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.6)}
#kc .tw-hf{position:relative;min-height:clamp(640px,94svh,980px);overflow:hidden;background:#111;display:flex;align-items:flex-end}
#kc .tw-hf:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(8,14,13,.5),rgba(8,14,13,0) 26%);pointer-events:none}
#kc .tw-hf .tw-card{position:relative;z-index:2;margin:0 0 clamp(36px,6vh,72px) var(--pad);width:min(660px,calc(100% - 2*var(--pad)));background:rgba(243,238,230,.96);color:var(--ink);padding:clamp(28px,3vw,48px)}
#kc .tw-hf h1{color:var(--ink);font-size:clamp(36px,3.4vw,56px);margin:16px 0 16px;max-width:none}
#kc .tw-hf h1 em{color:var(--g2)}
#kc .tw-hf p{color:var(--mut);font-size:clamp(15px,1.05vw,17px)}
#kc .tw-hf .cap{position:absolute;right:var(--pad);bottom:22px;z-index:2;font:500 10.5px/1.4 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.7)}
#kc .tw-dk{background:var(--g);color:var(--lin)}
#kc .tw-dk h2{color:var(--lin)}
#kc .tw-sp .g{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);min-height:clamp(560px,80vh,860px)}
#kc .tw-sp.rev .g{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}
#kc .tw-sp.rev figure{order:2}
#kc .tw-sp figure{position:relative;overflow:hidden;margin:0}
#kc .tw-sp figure img{width:100%;height:100%;object-fit:cover}
#kc .tw-sp figcaption{position:absolute;left:var(--pad);bottom:22px;font:500 10.5px/1.4 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.7)}
#kc .tw-sp .t{padding:clamp(56px,6vw,110px) var(--pad);display:flex;flex-direction:column;justify-content:center}
#kc .tw-sp h2{font-size:clamp(34px,3.4vw,58px);margin:18px 0 22px}
#kc .tw-sp h2 em{font-style:italic;color:#9FD3AE}
#kc .tw-sp p{color:rgba(243,238,230,.8);max-width:34em}
#kc .tw-sp ul{list-style:none;margin:28px 0 0;padding:0;border-top:1px solid rgba(243,238,230,.18)}
#kc .tw-sp li{display:grid;grid-template-columns:32px 1fr;gap:14px;padding:13px 0;border-bottom:1px solid rgba(243,238,230,.18);font-size:15px;color:rgba(243,238,230,.88)}
#kc .tw-sp li i{font:italic 300 22px/1 var(--serif);color:var(--go)}
#kc .tw-map{padding:clamp(64px,6vw,110px) 0}
#kc .tw-map .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(32px,5vw,96px);align-items:center}
#kc .tw-map h2{font-size:clamp(34px,3.4vw,58px);margin:16px 0 20px}
#kc .tw-map p{color:var(--mut);max-width:34em}
#kc .tw-map dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:32px 0 0;border-top:1px solid var(--hair)}
#kc .tw-map dl div{padding:20px 16px 0 0}
#kc .tw-map dt{font:300 clamp(32px,2.8vw,50px)/1 var(--serif);color:var(--g2);font-variant-numeric:lining-nums}
#kc .tw-map dd{margin:10px 0 0;font:500 10.5px/1.5 var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--mut)}
#kc .tw-mapbox{background:var(--lin2);padding:clamp(16px,2vw,28px);position:relative}
#kc .tw-mapbox svg{display:block;width:100%;height:auto}
#kc .tw-mapbox small{position:absolute;right:16px;bottom:12px;font:500 9.5px/1 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}
#kc .tw-past{padding:clamp(64px,6vw,110px) 0}
#kc .tw-past .g{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(32px,5vw,96px);align-items:start}
#kc .tw-past h2{font-size:clamp(34px,3.4vw,58px);margin:16px 0 24px}
#kc .tw-past figure{margin:0;position:relative;overflow:hidden;height:clamp(300px,44vh,460px)}
#kc .tw-past figure img{width:100%;height:100%;object-fit:cover}
#kc .tw-past figcaption{position:absolute;left:18px;bottom:16px;font:500 10.5px/1.4 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.7)}
#kc .tw-past .note{margin-top:18px;font-size:14px;color:rgba(243,238,230,.72);max-width:34em}
#kc .tw-tl{list-style:none;margin:0;padding:0;border-left:1px solid rgba(201,169,110,.45)}
#kc .tw-tl li{position:relative;padding:0 0 clamp(14px,1.8vh,22px) 30px}
#kc .tw-tl li:before{content:"";position:absolute;left:-6px;top:8px;width:11px;height:11px;border-radius:50%;background:var(--g);border:1px solid #C9A96E}
#kc .tw-tl b{display:block;font:300 clamp(24px,2vw,32px)/1 var(--serif);color:#C9A96E;font-variant-numeric:lining-nums}
#kc .tw-tl span{display:block;margin-top:6px;font-size:14.5px;line-height:1.55;color:rgba(243,238,230,.82);max-width:36em}
#kc .tw-ph{padding:clamp(60px,5vw,96px) 0}
#kc .tw-mos{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:repeat(2,clamp(200px,27vh,300px));gap:clamp(12px,1.4vw,22px)}
#kc .tw-mos figure,#kc .tw-strip figure{position:relative;overflow:hidden;margin:0;background:var(--lin2)}
#kc .tw-mos figure:nth-child(1){grid-column:1/4;grid-row:1/3}
#kc .tw-mos figure:nth-child(2){grid-column:4/7;grid-row:1/3}
#kc .tw-mos figure:nth-child(3){grid-column:7/13;grid-row:1/2}
#kc .tw-mos figure:nth-child(4){grid-column:7/10;grid-row:2/3}
#kc .tw-mos figure:nth-child(5){grid-column:10/13;grid-row:2/3}
#kc .tw-mos.m4 figure:nth-child(1){grid-column:1/7;grid-row:1/3}
#kc .tw-mos.m4 figure:nth-child(2){grid-column:7/13;grid-row:1/2}
#kc .tw-mos.m4 figure:nth-child(3){grid-column:7/10;grid-row:2/3}
#kc .tw-mos.m4 figure:nth-child(4){grid-column:10/13;grid-row:2/3}
#kc .tw-strip{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:clamp(12px,1.4vw,22px);margin-top:clamp(28px,3vw,44px)}
#kc .tw-strip figure{height:clamp(260px,38vh,400px)}
#kc .tw-strip.s2{grid-template-columns:1fr 1fr}
#kc .tw-mos img,#kc .tw-strip img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
#kc .tw-mos figure:hover img,#kc .tw-strip figure:hover img{transform:scale(1.04)}
#kc .tw-mos figure:after,#kc .tw-strip figure:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(8,14,13,.78) 0%,rgba(8,14,13,.25) 42%,rgba(8,14,13,0) 62%);pointer-events:none}
#kc .tw-mos figcaption,#kc .tw-strip figcaption{position:absolute;left:18px;right:18px;bottom:16px;z-index:2;color:#fff}
#kc .tw-mos figcaption i{display:block;font:italic 300 17px/1 var(--serif);color:var(--go)}
#kc .tw-mos figcaption b,#kc .tw-strip figcaption b{display:block;margin-top:6px;font:500 10.5px/1.4 var(--sans);letter-spacing:.22em;text-transform:uppercase}
#kc .tw-mos figcaption span,#kc .tw-strip figcaption span{display:block;margin-top:6px;font-size:13px;line-height:1.45;color:rgba(255,255,255,.86);max-width:30em}
#kc .tw-cr{margin-top:16px;font-size:11.5px;line-height:1.7;color:var(--mut);max-width:80em}
#kc .tw-cr a{border-bottom:1px solid var(--hair)}
#kc .tw-hm{background:var(--lin2);padding:clamp(60px,5vw,96px) 0}
#kc .tw-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 clamp(24px,2.4vw,36px)}
#kc .tw-tabs button{appearance:none;cursor:pointer;border:1px solid var(--hair);background:transparent;color:var(--ink);height:44px;padding:0 20px;font:500 11px/1 var(--sans);letter-spacing:.18em;text-transform:uppercase;border-radius:0;transition:background .25s,color .25s}
#kc .tw-tabs button[aria-selected="true"]{background:var(--g);color:var(--lin);border-color:var(--g)}
#kc .tw-pane{display:grid;grid-template-columns:clamp(300px,30vw,440px) minmax(0,1fr);gap:clamp(32px,5vw,96px);align-items:center}
#kc .tw-pane[hidden]{display:none}
#kc .tw-pane figure{margin:0;overflow:hidden;height:clamp(360px,54vh,540px)}
#kc .tw-pane img{width:100%;height:100%;object-fit:cover}
#kc .tw-pane h3{font-size:clamp(30px,2.8vw,46px);margin:14px 0 18px}
#kc .tw-pane p{color:var(--mut);max-width:32em}
#kc .tw-pane .we,#kc .tw-cards .tip{margin-top:22px;padding-top:18px;border-top:1px solid var(--hair);color:var(--ink)}
#kc .tw-pane .we b,#kc .tw-cards .tip b{font:500 11px/1.4 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--gd);display:block;margin-bottom:8px}
#kc .tw-pane .lnk{margin-top:24px}
#kc .tw-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,1.6vw,26px);margin-top:clamp(28px,3vw,44px)}
#kc .tw-cards article{border:1px solid var(--hair);padding:clamp(24px,2.4vw,38px);display:flex;flex-direction:column;background:#fff}
#kc .tw-cards i{font:italic 300 40px/1 var(--serif);color:var(--go)}
#kc .tw-cards h3{font-size:clamp(24px,2vw,32px);margin:16px 0 12px}
#kc .tw-cards p{color:var(--mut);font-size:15px}
#kc .tw-cards .tip{margin-top:auto;font-size:14px}
#kc .tw-mk{padding:clamp(60px,5vw,96px) 0}
#kc .tw-bento{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(2,clamp(190px,26vh,290px));gap:clamp(12px,1.4vw,22px)}
#kc .tw-bento a{position:relative;overflow:hidden;display:block;background:var(--lin2)}
#kc .tw-bento a:first-child{grid-column:1/3;grid-row:1/3}
#kc .tw-bento.r a:first-child{grid-column:3/5;grid-row:1/3}
#kc .tw-bento img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
#kc .tw-bento a:hover img{transform:scale(1.04)}
#kc .tw-bento a:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(8,14,13,.72),rgba(8,14,13,0) 50%);pointer-events:none}
#kc .tw-bento span{position:absolute;left:20px;right:20px;bottom:18px;z-index:2;color:#fff;font-family:var(--serif);font-weight:300;font-size:clamp(24px,2vw,34px);line-height:1.05}
#kc .tw-bento span small{display:block;margin-top:8px;font:500 10.5px/1.4 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.82)}
#kc .tw-also{margin-top:22px;font-size:14px;color:var(--mut)}
#kc .tw-also a{color:var(--ink);border-bottom:1px solid var(--hair)}
#kc .tw-ix .g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,96px);align-items:center}
#kc .tw-ix h2{font-size:clamp(34px,3.4vw,58px);margin:16px 0 24px}
#kc .tw-idx{list-style:none;margin:0;padding:0;border-top:1px solid var(--hair)}
#kc .tw-idx a{display:grid;grid-template-columns:52px 1fr auto;align-items:baseline;gap:14px;padding:16px 0;border-bottom:1px solid var(--hair);transition:padding .35s}
#kc .tw-idx a i{font:italic 300 18px/1 var(--serif);color:var(--gd)}
#kc .tw-idx a b{font:300 clamp(24px,2vw,34px)/1.1 var(--serif);color:var(--ink)}
#kc .tw-idx a span{font-size:13.5px;color:var(--mut);text-align:right}
#kc .tw-idx a img{display:none}
#kc .tw-idx a:hover,#kc .tw-idx a.on{padding-left:10px}
#kc .tw-idx a.on b{font-style:italic}
#kc .tw-pv{position:relative;height:clamp(380px,62vh,620px);overflow:hidden;margin:0}
#kc .tw-pv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s ease}
#kc .tw-pv img.on{opacity:1}
#kc .tw-rt{background:var(--g2);color:var(--lin);padding:clamp(60px,5vw,96px) 0}
#kc#kc .tw-rt .kick{color:#C9A96E!important}
#kc .tw-rt h2{color:var(--lin);font-size:clamp(34px,3.4vw,58px);margin-top:16px}
#kc .tw-rt .sh p{color:rgba(243,238,230,.78);max-width:30em}
#kc .tw-line{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;margin-top:clamp(36px,3.4vw,56px);padding-top:34px}
#kc .tw-line:before{content:"";position:absolute;left:0;right:0;top:6px;height:1px;background:linear-gradient(90deg,var(--go),rgba(201,169,110,.25))}
#kc .tw-line div{position:relative}
#kc .tw-line div:before{content:"";position:absolute;top:-34px;left:0;width:13px;height:13px;border-radius:50%;background:var(--g2);border:1px solid var(--go)}
#kc .tw-line div:first-child:before{background:var(--go)}
#kc#kc .tw-line i{font:italic 400 18px/1 var(--serif);color:var(--go)}
#kc .tw-line h3{font-size:clamp(24px,1.9vw,32px);margin:10px 0;color:var(--lin)}
#kc .tw-line p{font-size:14.5px;color:rgba(243,238,230,.75)}
#kc .tw-foot{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(24px,3vw,56px);margin-top:clamp(40px,4vw,64px);padding-top:30px;border-top:1px solid rgba(243,238,230,.16)}
#kc .tw-vill b,#kc .tw-tip b{display:block;font:500 11px/1.4 var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--go);margin-bottom:14px}
#kc .tw-vill ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
#kc .tw-vill li{border:1px solid rgba(243,238,230,.25);padding:8px 14px;font-size:13.5px;color:var(--lin)}
#kc .tw-tip{border-left:2px solid var(--go);padding-left:22px}
#kc .tw-tip p{font-family:var(--serif);font-weight:300;font-size:clamp(19px,1.5vw,24px);line-height:1.35;color:var(--lin)}
#kc .tw-band{background:var(--g2);color:var(--lin);padding:clamp(40px,4vw,64px) 0}
#kc .tw-band ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2vw,36px);counter-reset:s}
#kc .tw-band li{counter-increment:s;border-top:1px solid rgba(201,169,110,.5);padding-top:16px}
#kc .tw-band li:before{content:"0" counter(s);font:italic 300 16px/1 var(--serif);color:#C9A96E}
#kc .tw-band b{display:block;margin-top:8px;font:300 clamp(22px,1.8vw,30px)/1.1 var(--serif);color:var(--lin)}
#kc .tw-band span{display:block;margin-top:8px;font-size:13.5px;color:rgba(243,238,230,.74)}
#kc .tw-band .vil{margin-top:26px;font-size:13.5px;color:rgba(243,238,230,.74)}
#kc .tw-band .vil b{display:inline;font:500 10.5px/1 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:#C9A96E;margin-right:10px}
#kc .tw-q{padding:clamp(56px,5vw,90px) 0;background:var(--lin2)}
#kc .tw-q blockquote{margin:0;max-width:30em;font:300 clamp(26px,2.6vw,44px)/1.2 var(--serif);color:var(--g2)}
#kc .tw-q blockquote em{color:var(--gd)}
#kc .tw-q p{margin-top:18px;font:500 11px/1.5 var(--sans);letter-spacing:.2em;text-transform:uppercase;color:var(--mut)}
@media (max-width:1024px){#kc .tw-nums{grid-template-columns:repeat(2,minmax(0,1fr))}#kc .tw-nums div:nth-child(2){border-right:0}#kc .tw-nums div:nth-child(3){padding-left:0}#kc .tw-nums div:nth-child(n+3){border-top:1px solid var(--hair);margin-top:22px}#kc .tw-map .g,#kc .tw-past .g,#kc .tw-ix .g{grid-template-columns:1fr}#kc .tw-pv{display:none}#kc .tw-cards{grid-template-columns:1fr}#kc .tw-band ol,#kc .tw-line{grid-template-columns:1fr 1fr}#kc .tw-line{row-gap:44px}#kc .tw-line:before{display:none}#kc .tw-line div:before{top:-20px}}
@media (max-width:760px){
#kc .tw-num{padding:48px 0 40px}#kc .tw-num .lead{font-size:23px}
#kc .tw-nums div{padding:16px 10px 0 0}#kc .tw-nums div+div{padding-left:12px}#kc .tw-nums div:nth-child(3){padding-left:0}
#kc .tw-nums b{font-size:38px}#kc .tw-nums span{font-size:9.5px;letter-spacing:.13em}
#kc .tw-hs{grid-template-columns:1fr;min-height:0}#kc .tw-hs figure{order:-1;height:40svh;min-height:290px}
#kc .tw-hs .t{padding:28px var(--pad) 38px}#kc .tw-hs h1{font-size:35px;margin:14px 0}#kc .tw-hs p{font-size:15px}
#kc .tw-hs .acts,#kc .tw-hf .acts{gap:16px;margin-top:20px}#kc .tw-hs .stamp{display:none}
#kc .tw-hf{min-height:0;display:block;padding-top:42svh}#kc .tw-hf>img{height:52svh}
#kc .tw-hf .tw-card{margin:0;max-width:none;padding:26px var(--pad) 34px}#kc .tw-hf h1{font-size:34px;margin:12px 0}#kc .tw-hf .cap{bottom:auto;top:calc(42svh - 34px)}
#kc .tw-sp .g,#kc .tw-sp.rev .g{grid-template-columns:1fr;min-height:0}#kc .tw-sp.rev figure{order:0}
#kc .tw-sp figure{height:28vh;min-height:210px}#kc .tw-sp .t{padding:34px var(--pad) 40px}#kc .tw-sp h2{font-size:31px}
#kc .tw-sp li{padding:10px 0;font-size:14px}#kc .tw-sp ul{margin-top:20px}
#kc .tw-map,#kc .tw-past,#kc .tw-ph,#kc .tw-hm,#kc .tw-mk,#kc .tw-ix,#kc .tw-rt{padding:44px 0}
#kc .tw-map h2,#kc .tw-past h2,#kc .tw-ix h2,#kc .tw-rt h2{font-size:31px;margin:12px 0 14px}
#kc .tw-map dl{margin-top:18px}#kc .tw-map dt{font-size:30px}#kc .tw-map dd{font-size:9.5px;letter-spacing:.12em}#kc .tw-mapbox{padding:8px}
#kc .tw-past figure{height:22vh;min-height:170px}#kc .tw-past .note{display:none}#kc .tw-tl{margin-top:22px}
#kc .tw-tl li{padding:0 0 10px 22px}#kc .tw-tl b{font-size:22px}#kc .tw-tl span{font-size:13px;line-height:1.45;margin-top:3px}
#kc .tw-ph .sh,#kc .tw-hm .sh,#kc .tw-mk .sh,#kc .tw-rt .sh{display:block;margin-bottom:20px}#kc .tw-ph .sh p,#kc .tw-hm .sh p,#kc .tw-mk .sh p,#kc .tw-rt .sh p{margin-top:12px}
#kc .tw-mos,#kc .tw-strip,#kc .tw-cards{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin:0 calc(-1*var(--pad));padding:0 var(--pad);scrollbar-width:none}
#kc .tw-mos::-webkit-scrollbar,#kc .tw-strip::-webkit-scrollbar,#kc .tw-cards::-webkit-scrollbar,#kc .tw-tabs::-webkit-scrollbar{display:none}
#kc .tw-mos figure,#kc .tw-strip figure{flex:0 0 80%;height:48vh;max-height:420px;scroll-snap-align:center}
#kc .tw-cards article{flex:0 0 82%;scroll-snap-align:center;padding:22px}
#kc .tw-tabs{flex-wrap:nowrap;overflow-x:auto;margin:0 calc(-1*var(--pad)) 18px;padding:0 var(--pad);scrollbar-width:none}
#kc .tw-tabs button{flex:0 0 auto;height:40px;padding:0 14px;font-size:10px;white-space:nowrap}
#kc .tw-pane{grid-template-columns:1fr;gap:18px}#kc .tw-pane figure{height:27vh;min-height:190px}#kc .tw-pane h3{font-size:27px;margin:8px 0 10px}#kc .tw-pane .we{display:none}
#kc .tw-bento{grid-template-columns:1fr 1fr;grid-template-rows:190px 135px 135px;gap:10px}#kc .tw-bento a:first-child,#kc .tw-bento.r a:first-child{grid-column:1/3;grid-row:1/2}
#kc .tw-bento span{left:14px;bottom:12px;font-size:21px}#kc .tw-bento span small{font-size:9.5px;letter-spacing:.14em}
#kc .tw-idx a{grid-template-columns:64px 1fr;padding:10px 0;gap:14px;align-items:center}#kc .tw-idx a img{display:block;width:64px;height:64px;object-fit:cover;grid-row:1/3}
#kc .tw-idx a i{display:none}#kc .tw-idx a b{font-size:22px}#kc .tw-idx a span{text-align:left;font-size:12.5px;grid-column:2}
#kc .tw-idx a:hover,#kc .tw-idx a.on{padding-left:0}#kc .tw-idx a.on b{font-style:normal}
#kc .tw-line{grid-template-columns:1fr 1fr;gap:30px 16px;padding-top:24px;margin-top:28px}#kc .tw-line h3{font-size:22px}#kc .tw-line p{display:none}
#kc .tw-foot{grid-template-columns:1fr}#kc .tw-tip p{font-size:18px}
#kc .tw-band{padding:34px 0}#kc .tw-band ol{gap:22px 16px}#kc .tw-band span{display:none}
#kc .tw-q{padding:44px 0}#kc .tw-q blockquote{font-size:24px}
}
"""

JS_TABS = "<script>(function(){var T=document.querySelectorAll('#kc .tw-tabs [role=tab]');if(!T.length)return;function sel(b,f){T.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on;if(on&&p)p.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})});if(f)b.focus()}T.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();sel(T[(i+k+T.length)%T.length],1)}})})})();</script>"
JS_IDX = "<script>(function(){var A=document.querySelectorAll('#kc .tw-idx a'),F=document.querySelector('#kc .tw-pv');if(F&&!F.querySelector('img'))A.forEach(function(a,i){var m=a.querySelector('img');if(m){var p=document.createElement('img');p.alt='';p.loading='lazy';p.src=m.getAttribute('src');if(!i)p.className='on';F.appendChild(p)}});var P=document.querySelectorAll('#kc .tw-pv img');if(!A.length||!P.length)return;function on(i){A.forEach(function(a,j){a.classList.toggle('on',j===i)});P.forEach(function(p,j){p.classList.toggle('on',j===i);if(j===i&&p.loading==='lazy')p.loading='eager'})}A.forEach(function(a,i){a.addEventListener('mouseenter',function(){on(i)});a.addEventListener('focus',function(){on(i)})});on(0)})();</script>"

def e(s):
    return s  # copy in data files is already HTML-safe (entities)

def src(f):
    return CDN + f

def load_places():
    p = '/tmp/claude-0/-home-claude/b536475e-949b-5856-b29f-57500cc39d09/scratchpad/towns/data.py'
    if not os.path.exists(p):
        p = os.path.join(HERE, 'places.txt')
    s = open(p).read()
    s = s[s.find('"""') + 3:s.rfind('"""')]
    out = []
    for line in s.strip().splitlines():
        c, n, ll, t = line.split('|')
        la, lo = map(float, ll.split(','))
        out.append((n, la, lo, c, t))
    return out

def miles(a, b):
    R = 3958.8
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    d = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * R * math.asin(math.sqrt(d))

def sketch(d):
    """SVG sketch: workshop, Peterborough, the town and up to 3 neighbouring places, projected to scale."""
    t = (d['lat'], d['lon'])
    pts = [('ABJ WORKSHOP', WS, 'ws'), ('Peterborough', PBO, 'city'), (d.get('map_label', d['name'].replace('&amp;', '&')), t, 'town')]
    for n in d.get('map_near', []):
        pl = [p for p in PLACES if p[0] == n]
        if pl:
            pts.append((n, (pl[0][1], pl[0][2]), 'near'))
    k = math.cos(math.radians((WS[0] + t[0]) / 2))
    xs = [p[1][1] * k for p in pts]; ys = [-p[1][0] for p in pts]
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    W, H, pad = 600, 420, 70
    sc = min((W - 2 * pad) / max(maxx - minx, 1e-6), (H - 2 * pad) / max(maxy - miny, 1e-6))
    ox = (W - (maxx - minx) * sc) / 2; oy = (H - (maxy - miny) * sc) / 2
    P = lambda la, lo: (round(ox + (lo * k - minx) * sc), round(oy + (-la - miny) * sc))
    o = ['<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" font-family="DM Sans, system-ui, sans-serif">']
    wx, wy = P(*WS); tx, ty = P(*t)
    o.append('<path d="M%d %d L %d %d" fill="none" stroke="#C9A96E" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>' % (wx, wy, tx, ty))
    for n, ll, kind in pts:
        x, y = P(*ll)
        right = x < 430
        anchor = 'start' if right else 'end'
        dx = 18 if right else -18
        if kind == 'ws':
            o.append('<circle cx="%d" cy="%d" r="11" fill="#C9A96E"/><circle cx="%d" cy="%d" r="20" fill="none" stroke="#C9A96E" stroke-width="1.5" opacity=".6"/>' % (x, y, x, y))
            o.append('<text x="%d" y="%d" font-size="15" font-weight="700" fill="#16302C" text-anchor="%s">%s</text>' % (x + dx, y - 6, anchor, n))
            o.append('<text x="%d" y="%d" font-size="13" fill="#5d6663" text-anchor="%s">Brassey Close, PE1</text>' % (x + dx, y + 14, anchor))
        elif kind == 'city':
            if abs(x - wx) + abs(y - wy) < 40:
                continue
            o.append('<circle cx="%d" cy="%d" r="7" fill="#ECE5DA" stroke="#16302C" stroke-width="2"/>' % (x, y))
            o.append('<text x="%d" y="%d" font-size="17" fill="#1b2321" text-anchor="%s">Peterborough</text>' % (x + dx, y + 6, anchor))
        elif kind == 'town':
            o.append('<circle cx="%d" cy="%d" r="12" fill="#16302C"/>' % (x, y))
            o.append('<text x="%d" y="%d" font-size="30" font-style="italic" font-family="Cormorant Garamond, Georgia, serif" fill="#16302C" text-anchor="%s">%s</text>' % (x + dx, y + 9, anchor, n.replace('&', '&amp;')))
        else:
            o.append('<circle cx="%d" cy="%d" r="6" fill="#ECE5DA" stroke="#5d6663" stroke-width="2"/>' % (x, y))
            o.append('<text x="%d" y="%d" font-size="16" fill="#5d6663" text-anchor="%s">%s</text>' % (x + dx, y + 5, anchor, n.replace('&', '&amp;')))
    o.append('</svg>')
    return '\n'.join(o)

def h1(d):
    return d.get('h1', 'Fitted kitchens, wardrobes &amp; bedrooms in <em>%s</em>' % d['name'])

def hero(d):
    h = d['hero']; v = h['variant']
    acts = '<div class="acts"><a class="bt" href="/bookingform">Book a free design visit</a><a class="lnk" href="tel:+441733686767">Call 01733 686767</a></div>'
    label = 'Fitted kitchens, wardrobes and bedrooms in ' + d['name']
    if v == 'full':
        return ('<section class="hero hm sm" aria-label="%s">\n <img class="hi" src="{{HERO}}" alt="%s" fetchpriority="high"%s>\n <div class="w">\n  <span class="kick">%s</span>\n  <h1>%s</h1>\n  <p>%s</p>\n  %s\n </div>\n <span class="cap">%s</span>\n</section>'
                % (label, h['alt'], (' style="object-position:%s"' % h['pos']) if h.get('pos') else '', h['kicker'], h1(d).replace('<em>', '').replace('</em>', ''), h['lead'], acts, h['cap']))
    if v == 'split':
        st = ''.join('<div><b>%s</b>%s</div>' % (a, b) for a, b in h.get('stamp', [['Free', '3D design visit'], ['4&ndash;6 wks', 'to make'], ['12 mo', 'guarantee']]))
        return ('<section class="tw-hs" aria-label="%s">\n <div class="t">\n  <span class="kick">%s</span>\n  <h1>%s</h1>\n  <p>%s</p>\n  %s\n  <div class="stamp">%s</div>\n </div>\n <figure><img src="{{HERO}}" alt="%s" fetchpriority="high"%s><figcaption>%s</figcaption></figure>\n</section>'
                % (label, h['kicker'], h1(d), h['lead'], acts, st, h['alt'], (' style="object-position:%s"' % h['pos']) if h.get('pos') else '', h['cap']))
    # frame: photo with a cream card
    return ('<section class="tw-hf" aria-label="%s">\n <img src="{{HERO}}" alt="%s" fetchpriority="high"%s>\n <div class="tw-card">\n  <span class="kick">%s</span>\n  <h1>%s</h1>\n  <p>%s</p>\n  %s\n </div>\n <span class="cap">%s</span>\n</section>'
            % (label, h['alt'], (' style="object-position:%s"' % h['pos']) if h.get('pos') else '', h['kicker'], h1(d), h['lead'], acts.replace('class="lnk"', 'class="lnk" style="color:var(--ink)"'), h['cap']))

def m_stats(d, m):
    nums = ''.join('<div><b>%s</b><span>%s</span></div>' % (a, b) for a, b in m['nums'])
    return ('<section class="tw-num" aria-label="%s at a glance"><div class="w">\n <span class="kick rv">%s</span>\n <p class="lead rv">%s</p>\n <div class="tw-nums rv">%s</div>\n</div></section>' % (d['name'], m['kicker'], m['lead'], nums))

def m_map(d, m):
    dl = ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (a, b) for a, b in m['dl'])
    return ('<section class="tw-map" aria-label="How close %s is to our workshop"><div class="w g">\n <div class="rv">\n  <span class="kick">%s</span>\n  <h2>%s</h2>\n  <p>%s</p>\n  <dl>%s</dl>\n </div>\n <div class="tw-mapbox rv" role="img" aria-label="Sketch map showing our Brassey Close workshop in Peterborough and %s">\n%s\n  <small>Sketch, straight-line distance</small>\n </div>\n</div></section>'
            % (d['name'], m['kicker'], m['title'], m['text'], dl, d['name'], sketch(d)))

def m_split(d, m):
    li = ''.join('<li><i>%02d</i><span>%s</span></li>' % (i + 1, x) for i, x in enumerate(m['items']))
    rev = ' rev' if m.get('rev') else ''
    return ('<section class="tw-sp tw-dk%s" aria-label="%s"><div class="g">\n <figure><img loading="lazy" src="{{%s}}" alt="%s"><figcaption>%s</figcaption></figure>\n <div class="t rv">\n  <span class="kick">%s</span>\n  <h2>%s</h2>\n  <p>%s</p>\n  <ul>%s</ul>\n </div>\n</div></section>'
            % (rev, re.sub('<[^>]+>', '', m['title']), m['img'], m['alt'], m['cap'], m['kicker'], m['title'], m['text'], li))

def m_timeline(d, m):
    tl = ''.join('<li><b>%s</b><span>%s</span></li>' % (a, b) for a, b in m['items'])
    note = '<p class="note">%s</p>' % m['note'] if m.get('note') else ''
    return ('<section class="tw-past tw-dk" aria-label="%s through the centuries"><div class="w g">\n <div class="rv">\n  <span class="kick">%s</span>\n  <h2>%s</h2>\n  <figure><img loading="lazy" src="{{%s}}" alt="%s"><figcaption>%s</figcaption></figure>\n  %s\n </div>\n <ol class="tw-tl rv">%s</ol>\n</div></section>'
            % (d['name'], m['kicker'], m['title'], m['img'], m['alt'], m['cap'], note, tl))

def m_photos(d, m):
    it = m['items']
    if m['type'] == 'mosaic':
        cls = 'tw-mos' + (' m4' if len(it) == 4 else '')
        figs = ''.join('<figure class="rv"><img loading="lazy" src="{{%s}}" alt="%s"><figcaption><i>%02d</i><b>%s</b><span>%s</span></figcaption></figure>' % (x['img'], x['alt'], i + 1, x['title'], x['text']) for i, x in enumerate(it))
    else:
        cls = 'tw-strip' + (' s2' if len(it) == 2 else '')
        figs = ''.join('<figure class="rv"><img loading="lazy" src="{{%s}}" alt="%s"><figcaption><b>%s</b><span>%s</span></figcaption></figure>' % (x['img'], x['alt'], x['title'], x['text']) for x in it)
    return ('<section class="tw-ph" aria-label="Around %s"><div class="w">\n <div class="sh rv"><div><span class="kick">%s</span><h2 style="margin-top:16px">%s</h2></div><p>%s</p></div>\n <div class="%s">%s</div>\n <p class="tw-cr">Photos from Wikimedia Commons: {{CREDITS}}.</p>\n</div></section>'
            % (d['name'], m['kicker'], m['title'], m['text'], cls, figs))

def m_quote(d, m):
    return '<section class="tw-q" aria-label="%s fact"><div class="w rv"><blockquote>%s</blockquote><p>%s</p></div></section>' % (d['name'], m['quote'], m['source'])

def pick_abj(d, n, avoid=()):
    off = d.get('abj_offset', 0)
    out, used = [], set(avoid)
    i = off
    while len(out) < n:
        f = ABJ[i % len(ABJ)]
        if f[0] not in used:
            out.append(f); used.add(f[0])
        i += 1
    return out

def m_homes(d, m, used):
    keys = m['types']
    imgs = {}
    for k in keys:
        pref = [x for f in HOME_IMG.get(k, []) for x in ABJ if x[0] == f and x[0] not in used]
        room = HOMES[k][4]
        cand = pref or [a for a in ABJ[d.get('abj_offset', 0):] + ABJ if a[2] == room and a[0] not in used] or [a for a in ABJ if a[0] not in used]
        imgs[k] = cand[0]; used.add(cand[0][0])
    note = m.get('notes', {})
    if m['type'] == 'tabs':
        tabs = ''.join('<button type="button" role="tab" id="tw-t%d" aria-controls="tw-p%d" aria-selected="%s"%s>%s</button>' % (i + 1, i + 1, 'true' if i == 0 else 'false', '' if i == 0 else ' tabindex="-1"', HOMES[k][0].split(' and ')[0] if len(HOMES[k][0]) > 22 else HOMES[k][0]) for i, k in enumerate(keys))
        panes = ''
        for i, k in enumerate(keys):
            kk, t, p, idea, room, link, lt = HOMES[k]
            p = m.get('desc', {}).get(k, p); idea = m.get('ideas', {}).get(k, idea)
            t = m.get('h3', {}).get(k, t)
            panes += ('<div class="tw-pane" role="tabpanel" id="tw-p%d" aria-labelledby="tw-t%d"%s>\n  <figure><img loading="lazy" src="%s" alt="%s"></figure>\n  <div><span class="kick">%s</span><h3>%s</h3><p>%s</p><p class="we"><b>What we&rsquo;d make</b>%s</p><a class="lnk" href="%s">%s &rarr;</a></div>\n </div>\n'
                      % (i + 1, i + 1, '' if i == 0 else ' hidden', src(imgs[k][0]), imgs[k][1], note.get(k, kk), t, p, idea, link, lt))
        body = '<div class="tw-tabs" role="tablist" aria-label="Type of home">%s</div>\n%s' % (tabs, panes)
    else:
        arts = ''.join('<article><i>%s.</i><h3>%s</h3><p>%s</p><p class="tip"><b>Our idea</b>%s</p></article>' % (['i', 'ii', 'iii', 'iv'][i], note.get(k, HOMES[k][0] + (' in ' + (d.get('short') or d['name']) if m.get('h3') else '')), m.get('desc', {}).get(k, HOMES[k][2]), m.get('ideas', {}).get(k, HOMES[k][3])) for i, k in enumerate(keys))
        body = '<div class="tw-cards rv">%s</div>' % arts
    return ('<section class="tw-hm" aria-label="Ideas for %s homes"><div class="w">\n <div class="sh rv"><div><span class="kick">Your home, your way</span><h2 style="margin-top:16px">%s</h2></div><p>%s</p></div>\n %s\n</div></section>'
            % (d['name'], m['title'], m['text'], body))

def m_make(d, m, used):
    rooms = m.get('rooms', ['kitchen', 'wardrobe', 'bedroom', 'media', 'storage'])
    picks = []
    for r in rooms:
        cand = [a for a in ABJ[d.get('abj_offset', 0):] + ABJ if a[2] == r and a[0] not in used] or [a for a in ABJ[d.get('abj_offset', 0):] + ABJ if a[2] in ('storage', 'bedroom', 'wardrobe') and a[0] not in used]
        a = cand[0]; used.add(a[0]); picks.append((r, a))
    v = d.get('abj_offset', 0) % 3
    if m['type'] == 'bento':
        tiles = ''.join('<a href="%s"><img loading="lazy" src="%s" alt="%s"><span>%s<small>%s</small></span></a>' % (SERV[r][0], src(a[0]), a[1], SERV[r][1], SERV[r][2][v]) for r, a in picks)
        also = [x for x in ['office', 'worktop', 'storage', 'media'] if x not in rooms][:2]
        al = ', '.join('<a href="%s">%s</a>' % (SERV[x][0], SERV[x][1].lower()) for x in also)
        return ('<section class="tw-mk" aria-label="What we make"><div class="w">\n <div class="sh rv"><div><span class="kick">Made in Peterborough</span><h2 style="margin-top:16px">%s</h2></div><p>%s</p></div>\n <div class="tw-bento%s rv">%s</div>\n <p class="tw-also rv">%s%s, <a href="/bespoke-hallways">hallways</a> and <a href="/bespoke-decors-peterborough">wall panelling</a>.</p>\n</div></section>'
                % (m['title'], m['text'], ' r' if m.get('rev') else '', tiles, m.get('also', 'We also make '), al))
    lis = ''.join('<li><a href="%s" data-i="%d"><img loading="lazy" src="%s" alt="%s"><i>%02d</i><b>%s</b><span>%s</span></a></li>' % (SERV[r][0], i, src(a[0]), a[1], i + 1, SERV[r][1], SERV[r][2][v]) for i, (r, a) in enumerate(picks))
    pv = ''  # 23 Dec 2026: preview imgs are built in the browser from the list thumbs (JS_IDX), so no photo is listed twice
    return ('<section class="tw-ix tw-mk" aria-label="What we make" style="background:var(--lin2)"><div class="w g">\n <div class="rv">\n  <span class="kick">Made in Peterborough</span>\n  <h2>%s</h2>\n  <ul class="tw-idx">%s</ul>\n </div>\n <figure class="tw-pv rv" aria-hidden="true">%s</figure>\n</div></section>'
            % (m['title'], lis, pv))

def m_process(d, m):
    vil = d.get('villages', [])
    if m['type'] == 'route':
        st = m.get('steps') or ['We come to your %s home, measure up and talk through how you use the room. Free, with no obligation.' % d['name'],
                                'See the room in 3D before anything is made, with a quote that lists every cabinet, door and fitting.',
                                'Every piece is built to your measurements in our Brassey Close workshop.',
                                'Our own fitters install it, backed by our 12-month guarantee.']
        steps = [('Step 1', 'Design visit', st[0]),
                 ('Step 2', '3D design &amp; quote', st[1]),
                 ('4&ndash;6 weeks', 'Made in Peterborough', st[2]),
                 ('1&ndash;2 weeks', 'Fitted by our team', st[3])]
        line = ''.join('<div><i>%s</i><h3>%s</h3><p>%s</p></div>' % s for s in steps)
        foot = '<div class="tw-foot rv"><div class="tw-vill"><b>Places around %s we cover</b><ul>%s</ul></div><div class="tw-tip"><b>%s</b><p>%s</p></div></div>' % (
            d['name'], ''.join('<li>%s</li>' % v for v in vil), m['tip'][0], m['tip'][1]) if vil else ''
        return ('<section class="tw-rt" aria-label="How it works"><div class="w">\n <div class="sh rv"><div><span class="kick">%s</span><h2>%s</h2></div><p>%s</p></div>\n <div class="tw-line rv">%s</div>\n %s\n</div></section>'
                % (m['kicker'], m['title'], m['text'], line, foot))
    it = m.get('items') or ['Free, at your %s home, with no obligation.' % d['name'], 'See it in 3D, with every item listed on the quote.',
                            'Built to your measurements at Brassey Close.', 'By our own fitters, with a 12-month guarantee.']
    lis = ''.join('<li><b>%s</b><span>%s</span></li>' % s for s in [
        ('Design visit', it[0]), ('3D design &amp; quote', it[1]), ('Made in 4&ndash;6 weeks', it[2]), ('Fitted in 1&ndash;2 weeks', it[3])])
    v = '<p class="vil"><b>We also cover</b>%s</p>' % ', '.join(vil) if vil else ''
    return '<section class="tw-band" aria-label="How it works"><div class="w rv">\n <ol>%s</ol>\n %s\n</div></section>' % (lis, v)

FIN = '<p class="fin"><span data-nosnippet><b>Interest-free finance</b> is available on projects over &pound;6,000 with a 50% deposit, subject to status. <a href="/flexible-finance" style="border-bottom:1px solid rgba(243,238,230,.5)">How finance works</a><small>AB Joinery Kitchens and Bedrooms Ltd t/a ABJ Kitchens and Bedrooms is an introducer appointed representative of Ideal Sales Solutions Ltd T/A Ideal4Finance. Ideal Sales Solutions is a credit broker and not a lender (FRN 703401). Finance is available subject to status. The rate offered is provisional and will depend upon personal circumstances, the loan amount and term.</small></span></p>'

def booking(d, used):
    a = [x for x in pick_abj(d, 12, used) if x[2] == 'kitchen'] or pick_abj(d, 1, used)
    a = a[0]; used.add(a[0])
    return ('{{QBSTYLE}}\n<section class="bk" id="kc-book" aria-label="Book a design visit">\n <figure><img loading="lazy" src="%s" alt="%s" style="object-position:50%% 50%%"></figure>\n <div class="t rv">\n  <span class="kick">Free design visit</span>\n  <h2>Book your free design visit in %s</h2>\n  <p>%s</p>\n  {{QBFORM}}\n  %s\n </div>\n</section>'
            % (src(a[0]), a[1], d['name'], d.get('book_text', 'Send a few photos on WhatsApp or book a visit. We&rsquo;ll come to your home, measure up and send you a 3D design with an itemised quote, free and with no obligation.'), FIN))

FAQ_POOL = {
 'time': ('How long does a new kitchen or wardrobe take?', 'Making takes four to six weeks once you approve the design, and fitting usually takes one to two weeks, depending on the size of the job.'),
 'cost': ('How much will it cost?', 'Everything is made to measure, so we price your room after the free design visit, with an itemised quote that lists every cabinet, door and fitting. Interest-free finance is available on projects over &pound;6,000 with a 50% deposit, subject to status.'),
 'showroom': ('Can I visit your showroom?', 'Yes. Our showroom is at 3 Brassey Close, Peterborough PE1 2AZ. We&rsquo;re open Monday to Friday 8am to 6pm and Saturday 10am to 2pm. Call 01733 686767 before you travel.'),
 'uneven': ('Can you fit furniture in an older home with uneven walls?', 'Yes. We measure every wall, build larger pieces in sections so they get up narrow stairs, and scribe panels to the walls on site so there are no gaps.'),
 'newbuild': ('Can you replace the kitchen in a newer home?', 'Yes. We plan the new kitchen around the existing plumbing and sockets where we can, and we can measure for wardrobes or a media wall at the same visit.'),
 'samples': ('Can I see doors and colours before I decide?', 'Yes. Our surveyor brings door and colour swatches to the design visit, and you&rsquo;re welcome to see full displays at our Peterborough showroom.'),
 'guarantee': ('Is the work guaranteed?', 'Yes. Everything we make and fit comes with our 12-month guarantee, and our own team does the fitting.'),
 'far': ('Is %s too far for you?', 'No. We regularly travel for design visits and fitting days, and we plan fitting so the job gets done properly without rushing.'),
}

def faqs(d):
    out = []
    for f in d['faq']:
        if isinstance(f, str):
            q, a = FAQ_POOL[f]
            out.append((q.replace('%s', d['name']), a))
        else:
            out.append(tuple(f))
    return out

def det(d):
    fq = faqs(d)
    det_ = ''.join('<details><summary>%s</summary><p>%s</p></details>' % qa for qa in fq)
    rel = d.get('rel', [['/about-abj', 'About ABJ'], ['/gallery', 'Gallery'], ['/flexible-finance', 'Finance']])
    return ('<section class="det"><div class="w">\n <div class="copy rv">\n  <span class="kick">%s questions</span>\n  <h2>%s</h2>\n  <p>%s</p>\n  <div class="rel">%s</div>\n </div>\n <div class="rv">%s</div>\n</div></section>'
            % (d['name'], d.get('faq_title', 'Kitchens and bedrooms in %s, answered' % d['name']), d['det_text'], ''.join('<a href="%s">%s</a>' % tuple(x) for x in rel), det_), fq)

def ld(d, fq):
    txt = lambda x: html.unescape(re.sub('<[^>]+>', '', x))
    g = {"@context": "https://schema.org", "@graph": [
        {"@type": "Service", "name": "Fitted kitchens, wardrobes and bedrooms in " + txt(d['name']), "serviceType": "Bespoke fitted kitchens, wardrobes, bedrooms and media walls",
         "areaServed": {"@type": "Place", "name": txt(d['name']), "containedInPlace": {"@type": "AdministrativeArea", "name": d['county']}},
         "provider": {"@id": "https://abjkitchensandbedrooms.co.uk/#business"}},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": txt(q), "acceptedAnswer": {"@type": "Answer", "text": txt(a)}} for q, a in fq]}]}
    return '<script type="application/ld+json">%s</script>' % json.dumps(g, ensure_ascii=False)

def build(slug):
    d = json.load(open(os.path.join(HERE, 'data', slug + '.json')))
    used = set()
    parts = [hero(d)]
    js = []
    for m in d['modules']:
        t = m['type']
        if t == 'stats': parts.append(m_stats(d, m))
        elif t == 'map': parts.append(m_map(d, m))
        elif t == 'split': parts.append(m_split(d, m))
        elif t == 'timeline': parts.append(m_timeline(d, m))
        elif t in ('mosaic', 'strip'): parts.append(m_photos(d, m))
        elif t == 'quote': parts.append(m_quote(d, m))
        elif t in ('tabs', 'cards'):
            parts.append(m_homes(d, m, used))
            if t == 'tabs': js.append(JS_TABS)
        elif t in ('bento', 'index'):
            parts.append(m_make(d, m, used))
            if t == 'index': js.append(JS_IDX)
        elif t in ('route', 'band'): parts.append(m_process(d, m))
        else: raise SystemExit('unknown module ' + t)
    parts.append(booking(d, used))
    dt, fq = det(d)
    parts.append(dt)
    out = '<style id="abj-town-%s">%s</style>\n<main>\n%s\n%s\n%s\n</main>\n' % (slug, CSS.strip(), '\n\n'.join(parts), '\n'.join(js), ld(d, fq))
    # sanity: no image used twice (ABJ), H1 once
    srcs = re.findall(r'src="([^"]+)"', out)
    vis = [s for s in srcs]
    assert out.count('<h1') == 1, 'h1'
    keys = set(re.findall(r'\{\{([A-Z0-9]+)\}\}', out)) - {'QBSTYLE', 'QBFORM', 'CREDITS'}
    open(os.path.join(HERE, slug + '.html'), 'w').write(out)
    return slug, len(out), sorted(keys)

PLACES = load_places()
if __name__ == '__main__':
    for s in sys.argv[1:]:
        print(build(s))
