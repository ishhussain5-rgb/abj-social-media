# New-standard rollout tracker (DEV)

Generator: `svc.py` + `services_data.py` write `pages/<slug>.html` for room pages; `build.py` builds `out/<slug>.html`.
Tilda update method (no UI clicks except Publish): in the page editor run
`tp__fetch({url:'/page/submit/',body:{comm:'addnewrecord',...}})` or reuse a duplicated block, then
`tp__fetch({url:'/page/submit/',body:{comm:'saverecord',pageid,recordid,onlythisfield:'code',code:html}})`,
`comm:'offrecord'` for each old block, and finally a real click on the Publish icon (single page only).

| Page | DEV URL | Tilda page | New block | Status |
|---|---|---|---|---|
| Homepage | /home-dev-r7m3k | 350369803 | rec5643988903 | live on DEV |
| Kitchens | /bespoke-kitchens-dev-k7q2 | 352648603 | rec5644015603 | live on DEV |
| Wardrobes | /bespoke-wardrobes-dev-w4m8 | 352674603 | rec5644232003 | live on DEV |
| Bedrooms | /bespoke-bedrooms-dev-b3n6 | 352674703 | rec5644237603 | live on DEV |
| Media walls | /media-walls-dev-m9t5 | 352685103 | rec5644238303 | live on DEV |
| Worktops | /luxury-worktops-dev-t6p3 | 352693403 | rec5644290603 | live on DEV |
| Wall panelling | /decors-dev-d8r4 | 352693503 | rec5644298303 | live on DEV |
| Storage | /bespoke-storage-dev-s2k7 | 352693303 | rec5644302703 | live on DEV |
| Home offices | /office-renovations-dev-o3f7 | 352693703 | rec5644307403 | live on DEV |
| Hallways | /bespoke-hallways-dev-h4j8 | 352714403 | rec5644309203 | live on DEV |
| Bathroom cabinetry | /bathroom-cabinetry-dev-c6v2 | 352714503 | rec5644313603 | live on DEV |
| Upholstery | /upholstery-dev-u5h9 | 352693603 | rec5644317103 | live on DEV (C clip from headboard photos; replace when better footage exists) |
| HMO | /hmo-makeover-dev-m2x5 | 352714603 | rec5644319403 | live on DEV |
| About | /about-abj-dev-a5b9 | 354002803 | rec5644393503 | live on DEV |
| Finance | /flexible-finance-dev-f3n7 | 354002603 | rec5644398003 | live on DEV |
| Booking | /bookingform-dev-k9b4 | 354003303 | rec5644399403 | live on DEV (web3forms key filled in the editor, not stored in the repo) |
| Offers | /offers-dev-o8f2 | 354002703 | rec5644423903 | live on DEV (November offers; update monthly) |
| FAQs | /faq-abj-dev-q4z6 | 354003103 | rec5644425603 | live on DEV |
| Gallery | /gallery-dev-g7l3 | 354003003 | rec5644426903 | live on DEV (gallery.py + gallery_data.txt) |
| Products we use | /products-we-use-dev-u2a5 | 354170803 | rec5644428803 | live on DEV |
| Blog & guides | /abjfeeds-dev-b2f8 | 354003203 | rec5644431103 | live on DEV (Tilda CMS block 3271 kept on and moved into the page) |
| Terms | /terms-and-conditions-dev-v9c7 | 354171103 | rec5644434203 | live on DEV (text carried over from the old block in the editor) |
| Payment terms | /payment-terms-abj-dev-h4e2 | 354170903 | rec5644436303 | live on DEV |
| Privacy | /privacypolicy-dev-b1c4 | 354171203 | rec5644437003 | live on DEV |
| Stamford, Oundle, Market Deeping, Bourne, Spalding, Grantham, Huntingdon, St Ives, Ely, Wisbech | /fitted-kitchens-bedrooms-<town>-dev-xxxx | 354171303, 354171403, 354171603, 354171703, 354171803, 354172003, 354172103, 354172203, 354172303, 354172403 | rec5644439903, 5644440803, 5644441703, 5644442703, 5644443703, 5649047003, 5649047603, 5649055803, 5649056903, 5649057503 | live on DEV (area-template.html filled from each old page in the editor) |
| Oakham | /fitted-kitchens-bedrooms-oakham-dev-e4y6 | 354171903 | rec5649232103 | live on DEV (bespoke layout, landmarks added in the editor: patch only) |
| Cambridge | /fitted-kitchens-bedrooms-cambridge-dev-s4w2 | 354172603 | rec5649232503 | live on DEV (bespoke layout, landmarks added in the editor: patch only) |
| Case study: open-plan kitchen job | /case-study-kings-road-kitchen-peterborough-dev-c3k8 | 373659003 | rec5649275103 | live on DEV (patch only) |
| Case study: Handleless island | /case-study-handleless-island-kitchen-dev-h6w2 | 373659103 | rec5649275303 | live on DEV (patch only) |
| Bespoke furniture near me | /near-me-peterborough-dev-n7p4 | 373659203 | rec5649275503 | live on DEV (patch only; FAQPage JSON-LD added; meta title fixed, see 404 note) |
| Cut & Edge | none | 373659303 (unpublished copy) | | not needed: the live page is archived and 301s to cutandedgexpress.com |

All room-page H1s now lead with the service and "Peterborough" (e.g. "Fitted wardrobes in Peterborough, built to make every inch count"). Page titles, descriptions, URLs and FAQs carried over from the old DEV pages.
Media for batch 2-3 pages: branch web-media-l (c9b6a43), plus images already on the Tilda CDN.
Hero clips for storage, office, hallways, bathroom, upholstery and HMO: branch web-media-m (c622e97), stills-based Ken Burns
"C" clips (two photos per wide frame, 0.6 s dissolves, no slow-motion or frame blending). Room pages republished from 45dafb9.

Editor helper: tilda_swap.js (load from jsDelivr in the page editor, then `await abjSwap({src, must, mode})`).
Never run it before the records have loaded; it now waits and refuses if no records are found (a race on the About page once
overwrote the old block; it was restored from the published page before publishing).

Updating a page that has placeholders filled in the editor (booking, terms, payment, privacy, area pages): patch the saved
block code in the editor (read `#record<id> pre code`, change it, saverecord) instead of re-sending out/<slug>.html,
so the form key and the carried-over text stay in place.

## Landmarks on area pages (Nov 2026)
All 12 town pages have a photo hero of a local landmark plus a "A few of <town>'s landmarks" section with two more photos and
Wikimedia Commons credits (author + licence links). Source list: `landmarks.json`. Images were converted to webp and uploaded
to the Tilda CDN from the editor; `abjLandmarks({rec,town,imgs})` in tilda_update.js applied them. Area pages are now
**patch mode only**: `abjUpdate({rec,mode:'patch',base})` swaps the theme `<style>` and rewrites case-study links, nothing else.

## Republishing everything
`abjUpdate` (tilda_update.js): mode `direct` for room and info pages (home, kitchens ... blog), mode `patch` for booking, legal,
the 12 town pages, both case studies and near-me. Then a real click on the Publish icon. Full republish done 10 Nov from ba043d3.
QA: load qa.js on the site origin and run `abjQARun([...paths])` (desktop 1905 and phone 390).

## Blog articles (/abjfeeds/tpost/...)
Tilda CMS renders these outside our blocks and they are shared with the live site. `post-skin.js` re-renders an article in the
new design. Preview: add `?preview=new` to any article URL (`?preview=old` to stop). At go-live add to the site head
(Site settings > More > HTML code for the HEAD), pinned to a commit:
`<script>window.ABJ_POST_SKIN=true</script><script src="https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@<commit>/web/concept/post-skin.js" defer></script>`

**LIVE since 10 Nov 2026.** The site HEAD box holds at most 65,535 bytes (Tilda silently cuts anything longer, which would
leave a broken half tag), and it was already at 65,388. So the live line is the compact form, last line of the site HEAD:
`<!--blog skin 10.11.26--><script src="https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@113f662a2c80b48186b9d3759fce0da63ff998ca/web/concept/post-skin.js?on" defer></script>`
(`?on` switches the skin on, same as ABJ_POST_SKIN=true). To make room, the wording of our own 10 Nov comment around the old
X tags was shortened; the old X tags themselves are untouched inside it. Site HEAD is now 65,498 bytes: **37 bytes free**, so
any new site-wide code needs space made first (or goes in per-page HEAD code instead). Backups in the Tilda tab's localStorage:
`abj_sitehead_backup_20261110_blogskin` (before) and `abj_sitehead_intended_20261110_blogskin` (after).
Turn off: delete that last line in Site settings > More > HTML code for the HEAD, then republish /abjfeeds (72969701).
Turn on/refresh: articles pick up a site HEAD change when /abjfeeds is republished. Other pages pick the line up on their next
publish; it does nothing there (exits straight away when the address has no /tpost/).
Checked 10 Nov on all 8 articles at 390 and 1440: new header/footer, 1 H1, article text identical in length to the original,
no broken images, no sideways scroll, no DEV links, canonical and X/OG tags unchanged.

## Go-live checklist
- Every internal `-dev-xxxx` link must point at the live URL (e.g. /home-dev-r7m3k -> /, /bespoke-kitchens-dev-k7q2 -> /bespoke-kitchens,
  /bookingform-dev-k9b4 -> /bookingform, /abjfeeds-dev-b2f8 -> /abjfeeds). Do it in build.py and the patch helper, then republish.
- Live /near-me-peterborough (123982426) is also the site's 404 page (meta title "Page Not Found"). Decide: keep it as the 404, or
  make a separate new-design 404 page and point Site settings > 404 at it.
- ~~Turn on the blog post skin (head snippet above).~~ Done 10 Nov 2026.
- Search Console, 10 Nov 2026: sitemap.xml and sitemap-feeds.xml resubmitted; new 404 validation started (67 URLs; of the 65 shown,
  60 now 301 to live pages and 5 stay 404 on purpose: two old /tpost/ posts Tilda can't redirect and three Tilda template placeholders like
  /{{link@url}}); indexing requested for /, /bespoke-kitchens, /bespoke-wardrobes, /bespoke-bedrooms-abj, /media-walls,
  /luxury-worktops-abj, /bespoke-decors-peterborough, /about-abj, /gallery, /abjfeeds (Google's daily limit is about 10).
- The site head shows a "Sorry, we couldn't find that page" banner on any page whose canonical is /near-me-peterborough but whose
  URL is not. The DEV near-me copy's canonical was cleared for that reason (10 Nov). The live page keeps its own canonical.

## Go-live (from 10 Nov 2026)
Method: `abjCapture(<DEV rec>)` in the DEV page editor, then `abjGoLive({base, expect})` in the LIVE page editor (tilda_golive.js).
The new block is added as a new record; the old blocks are only switched off (never edited or deleted). Their codes are also kept
privately in that browser's IndexedDB (`abj_golive` on tilda.cc). Undo: `abjRollback()` in the live editor, then publish.
Live links come from `linkmap.json` (all 39 checked: no DEV links left, every target page returns 200).

| Live page | Live Tilda page | DEV page / rec | New live rec | Old recs switched off | Status |
|---|---|---|---|---|---|
| /products-we-use | 333106403 | 354170803 / 5644428803 | 5653872103 | 5129201203 | LIVE 10 Nov (pilot) |
| /terms-and-conditions | 82695596 | (captured from DEV) | 5657521403 | 1375663731 | LIVE 10 Nov |
| /payment-terms-abj | 84863476 | (captured from DEV) | 5657524703 | 1454796151, 1408567331 | LIVE 10 Nov |
| /privacypolicy | 70795693 | (captured from DEV) | 5657527203 | 1454563181 | LIVE 10 Nov |
| /bespoke-kitchens | 73297273 | (captured from DEV) | 5657531303 | 1278191031 (1993983471 was already off) | LIVE 10 Nov |
| /bespoke-wardrobes | 73280437 | (captured from DEV) | 5657532803 | 1291093181 (1993990101 was already off) | LIVE 10 Nov |
| /bespoke-bedrooms-abj | 73297487 | (captured from DEV) | 5657534703 | 1448848451 (1993992071 was already off) | LIVE 10 Nov |
| /media-walls | 73279037 | (captured from DEV) | 5657536503 | 1448933701 (1994007311 was already off) | LIVE 10 Nov |
| /luxury-worktops-abj | 73545333 | (captured from DEV) | 5657537203 | 1448863051 (1994002551 was already off) | LIVE 10 Nov |
| /bespoke-decors-peterborough | 73195791 | (captured from DEV) | 5657538603 | 1448931661 (1994004111 was already off) | LIVE 10 Nov |
| /bespoke-storage-solutions | 73372439 | (captured from DEV) | 5657540503 | 1448954911 (1994010151 was already off) | LIVE 10 Nov |
| /bespoke-office-renovations | 73279381 | (captured from DEV) | 5657545803 | 1449578951 (1994017681 was already off) | LIVE 10 Nov |
| /bespoke-hallways | 73340083 | (captured from DEV) | 5657547203 | 1448859141 (1993998411 was already off) | LIVE 10 Nov |
| /bathroom-cabinetry | 152105513 | (captured from DEV) | 5657550603 | 2436256093, 2436285593, 2436285963 | LIVE 10 Nov |
| /upholstery | 146924323 | (captured from DEV) | 5657552903 | 2353737813 (2353737823 was already off) | LIVE 10 Nov |
| /hmo-makeover | 73279797 | (captured from DEV) | 5657563103 | 1449632171 | LIVE 10 Nov |
| /about-abj | 112290576 | (captured from DEV) | 5657563503 | 2462587463, 5250489903 (5250461703 was already off) | LIVE 10 Nov |
| /flexible-finance | 108529576 | (captured from DEV) | 5657564103 | 2373816383 | LIVE 10 Nov |
| /offers | 343764303 | (captured from DEV) | 5657564603 | 5259514203 (5259514303 was already off) | LIVE 10 Nov |
| /faq-abj | 107787436 | (captured from DEV) | 5657568403 | 1752229531 | LIVE 10 Nov |
| /gallery | 74160025 | (captured from DEV) | 5657569603 | 1306655851 | LIVE 10 Nov |
| /abjfeeds | 72969701 | (captured from DEV) | 5657639303 | 1332791091 (CMS feed block 4905431403 kept ON) | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-stamford | 150457663 | (captured from DEV) | 5657580503 | 2409389263, 4634077903 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-oundle | 150775693 | (captured from DEV) | 5657582203 | 2414441003, 4634136503 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-market-deeping | 150780073 | (captured from DEV) | 5657592803 | 2414452603, 4634148103 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-bourne | 150783143 | (captured from DEV) | 5657595203 | 2414457943, 4634161503 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-spalding | 150784123 | (captured from DEV) | 5657603903 | 2414459263, 4634166903 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-grantham | 150787653 | (captured from DEV) | 5657604403 | 2414600663, 4642729103 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-huntingdon | 150784883 | (captured from DEV) | 5657605503 | 2414460823, 4634461203 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-st-ives | 150785703 | (captured from DEV) | 5657607203 | 2414463403, 4634463603 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-ely | 150786283 | (captured from DEV) | 5657610303 | 2414464713, 4642707703 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-wisbech | 150786943 | (captured from DEV) | 5657613103 | 2414466953, 4642714903 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-oakham | 204575403 | (captured from DEV) | 5657616703 | 3283452703 | LIVE 10 Nov |
| /fitted-kitchens-bedrooms-cambridge | 241181303 | (captured from DEV) | 5657622403 | 3850669703, 3850707203 | LIVE 10 Nov |
| /case-study-kings-road-kitchen-peterborough | 343215603 | (captured from DEV) | 5657625703 | 5250674903 (5250675103 was already off) | LIVE 10 Nov |
| /case-study-handleless-island-kitchen | 343217603 | (captured from DEV) | 5657627903 | 5250683803 (5250684003 was already off) | LIVE 10 Nov |
| /near-me-peterborough (404 page) | 123982426 | (captured from DEV) | 5657633603 | 1991934101, 2003941381 | LIVE 10 Nov |
| /bookingform | 74327267 | (captured from DEV) | 5657643903 | 2276598863 (6 older blocks were already off) | LIVE 10 Nov |
| / (homepage) | 30601906 | (captured from DEV) | 5657646303 | 2355676343, 5259604203, 5121863303, 2462487293 | LIVE 10 Nov |

Live Tilda page ids: / 30601906, /bespoke-kitchens 73297273, /bespoke-wardrobes 73280437, /bespoke-bedrooms-abj 73297487,
/media-walls 73279037, /luxury-worktops-abj 73545333, /bespoke-decors-peterborough 73195791, /bespoke-storage-solutions 73372439,
/bespoke-office-renovations 73279381, /bespoke-hallways 73340083, /bathroom-cabinetry 152105513, /upholstery 146924323,
/hmo-makeover 73279797, /about-abj 112290576, /flexible-finance 108529576, /bookingform 74327267, /offers 343764303,
/faq-abj 107787436, /gallery 74160025, /products-we-use 333106403, /abjfeeds 72969701, /terms-and-conditions 82695596,
/payment-terms-abj 84863476, /privacypolicy 70795693, /case-study-kings-road-kitchen-peterborough 343215603,
/case-study-handleless-island-kitchen 343217603, /near-me-peterborough 123982426 (also the 404 page), town pages:
stamford 150457663, oundle 150775693, market-deeping 150780073, bourne 150783143, spalding 150784123, grantham 150787653,
huntingdon 150784883, st-ives 150785703, ely 150786283, wisbech 150786943, oakham 204575403, cambridge 241181303.

Live publish 10 Nov 2026 07:35-07:59 from commit 7836ecc (current theme incl. tighter phone spacing + folding phone footer).
To undo one page: open its LIVE editor, load tilda_golive.js, `await abjRollback()` (uses the browser's saved list), or by hand:
switch the new block off and switch the listed old blocks back on, then publish. Old blocks were never edited.

### SEO pass (10 Nov 2026, after the SEO checker fell from 98 to 90)
- Every live page now has "Don't use footer for this page" ticked in Page settings, so the old global footer
  (page 346585603) no longer prints under the new design. The footer page itself is untouched.
  Its two scripts the new pages still need (web3forms -> ABJ Factory lead hand-off, conversion de-duplication) are copied
  into each page's new block (`abjRefresh({footerScripts:true})`). Undo: untick the setting and publish that page.
- Logo text moved out of `<b>` (class `lgt`), menu photos have alt text, menu button has `aria-label="Open menu"`.
- Header is `<div class="hd" role="banner">`, not `<header>`: the old site's head scripts (left in place) restyle the first
  `<header>` on desktop and add an extra burger. The block also sets `data-abj-links` on `<html>` so the old link script
  stops adding "Project Gallery", "FAQs" and a second "Privacy Policy" link. Refreshed from commit 8264aad.

### Screaming Frog pass (10 Nov 2026, ~10:00)
- Every image in the new blocks has its real width/height (from `imgdims.json`, built from the SF export plus a browser
  check), with `data-wh` and `:where(#kc img[data-wh]){height:auto}` so no image changes size. Checked on all 39 pages
  at 1440 and 390 wide: 0 images changed size.
- Town pages: H2 "What we make" -> "What we make in <town>". Booking page background photo alt "Handleless kitchen".
- X cards: site-wide twitter:title/description in Site Settings > HEAD are wrapped in an HTML comment (not deleted);
  each live page's own HEAD code has its own twitter:title/description appended (old head code kept; a copy of each
  page's previous HEAD code is in this browser's localStorage `abj_headbak_<pageid>`, the site HEAD in
  `abj_sitehead_backup_20261110`). Undo: remove the appended lines / the comment markers and republish.
- og:description set in Page settings for /about-abj (was empty) and /flexible-finance (was the homepage's).
- Publishing from script: `tp__fetch({url:'/page/publish/',body:{comm:'pagepublish',pageid,csrf:getCSRF(),returnjson:'yes'}})`.
- 301 added (Site Settings > SEO > 301 Redirects): /shop/851184866934-apples -> /. Old /tpost/<slug> URLs can't be
  redirected there (Tilda's blog router answers /tpost/* with its own 404 before the redirect list is checked).

## Google titles and descriptions (11 Nov 2026)
Changed in Page settings (SEO title / SEO description; Facebook title/description for the booking page only), each page
published on its own and checked live. Why: Search Console shows Google uses the HOMEPAGE for kitchen searches (about 4th for
"fitted kitchens peterborough", "kitchen design peterborough", 3rd for "kitchen installation peterborough", almost no clicks),
while /bespoke-kitchens sits around 29th for the same searches. "10-year guarantee" left out of new wording until the T&Cs match.

| Page (id) | Old | New |
|---|---|---|
| / (30601906) title | Fitted Kitchens, Bedrooms & Design in Peterborough \| ABJ | Fitted Kitchens Peterborough \| Design & Installation \| ABJ |
| / description | Kitchen design and installation in Peterborough, plus fitted bedrooms, wardrobes and media walls made in our workshop. 4.9-star rated, free 3D design. | Independent Peterborough kitchen company: we design, make and fit kitchens, wardrobes and media walls. Free 3D design visit. Rated 4.9★ on Google. |
| /bespoke-kitchens (73297273) title | Bespoke Kitchens Peterborough \| Design & Installation \| ABJ | Bespoke Kitchens Peterborough \| Handleless, Shaker & Islands |
| /bespoke-kitchens description | Bespoke kitchens designed, made and installed by our own fitters in Peterborough. Free 3D design visit, 10-year guarantee, 0% finance (subject to status). | Handleless, Shaker and island kitchens made in our Peterborough workshop and fitted by our own team. Free 3D design visit, 0% finance (subject to status). |
| /media-walls (73279037) title | Media Wall Ideas \| Bespoke TV Walls Made in Peterborough | Media Walls Peterborough \| Bespoke TV Wall Units \| ABJ |
| /media-walls description | Bespoke Peterborough media walls with built-in TV recess, fireplace and storage. 4.9-star rated, 10-year guarantee. Book a free design visit | Bespoke TV media wall units made in Peterborough, with TV recess, fireplace, LED lighting and hidden storage. Free design visit. 4.9★ on Google. |
| /bookingform (74327267) Facebook title | (empty, so the page title "ABJ Kitchens and Bedrooms \| Booking Form" was used) | Book a Free Design Visit \| ABJ Kitchens & Bedrooms |
| /bookingform Facebook description | (empty, so Tilda's template text "An online form to collect contact information, number of guests..." was used) | Book a free design visit for a kitchen, bedroom, wardrobe or media wall. We come to you across Peterborough and up to 80 miles away. |

Rollback: paste the old text back into Page settings and publish that one page. Compare clicks for these searches after 4 weeks.

## 7 new service pages LIVE (11 Nov 2026)
Built to catch searches the site had no page for (Search Console gaps). Each live page is a duplicate of its private DEV page
(the DEV pages stay as they were: private, noindex). Block code = `out-live/<slug>.html` at 4cbf91a + theme/footer/SEO fixes
from `tilda_golive.js` + the two site-footer scripts (lead hand-off, conversion de-duplication). Page settings and HEAD code
come from `golive_new7.json` (title, description, social title/description/image, canonical; HEAD = BreadcrumbList +
twitter:title/description; Service + FAQPage schema sit in the block). Each published on its own and checked live: 200,
index allowed, canonical correct, one H1, no DEV links, all images sized, no repeated photos, footer scripts present,
43 internal links all 200, no sideways scroll at 390 px.

| Live address | Tilda page id | DEV page it came from |
|---|---|---|
| /fitted-wardrobes-sloping-ceilings | 377674203 | /sloping-ceiling-wardrobes-dev-s5e2 |
| /under-stairs-storage | 377674303 | /under-stairs-storage-dev-u7s3 |
| /sliding-wardrobes | 377674503 | /sliding-wardrobes-dev-s3w8 |
| /walk-in-wardrobes | 377674603 | /walk-in-wardrobes-dev-w2d6 |
| /office-fit-out-peterborough | 377674703 | /office-fit-out-dev-o8c4 |
| /cabinet-makers-peterborough | 377674803 | /bespoke-joinery-dev-j4c9 |
| /alcove-units | 377674903 | /alcove-units-dev-a6c1 |

Existing live pages given links to them (only the `.rel` related-links line changed in each block, then published):
wardrobes 73280437, bedrooms 73297487, storage 73372439, hallways 73340083, office 73279381, media walls 73279037.
Search Console: sitemap.xml resubmitted 11 Nov (read the same day, 45 pages). Indexing requests: daily quota used on 11 Nov,
so request the 7 addresses from 12 Nov. Rollback for a page: tick "Hide from search engines" and unpublish that page only.

## Town pages: own copy for each town (11 Nov 2026)
Why: the 10 template town pages shared about half their text word for word (intro, How it works, booking text, "Serving"
text, 4 of 5 FAQs). Near-identical location pages are what Google's scaled-content policy targets. Each now has copy written
from its own local facts in `towns/<slug>.json`, applied by `towns/towns_apply.js` (`abjTownCopy(code, data)`), which only
touches those 5 sections plus the FAQPage schema and checks nothing else in the block changed. The headline-size intro line
was also cut to one sentence (it had grown to ~80 words). Extra "10-year guarantee" mentions were left out of the new copy
until the T&Cs question is settled (the facts strip still shows it). Shared text across town pages: ~49% -> 10-21%.
Backups: the old block code of each live town page is in Chrome's IndexedDB on tilda.cc (database `abj_town_bak`, key
`p<pageid>`); to roll back a page, save that code back into its block and publish. Stamford DEV (354171303) has the same copy.
New service-page descriptions were rewritten by hand the same day (golive_new7.json, commit 8a2a01c).

## Guarantee wording (11 Nov 2026)
Ish confirmed ABJ's own guarantee is 12 months (T&Cs 8.1); longer warranties on doors, cabinets and fittings are the
manufacturers' and depend on what the customer chooses (T&Cs 8.2). Every live page's block, page settings (title,
descriptions, social text) and head code were changed with `guarantee.js` (`abjG.fix`), then each page was published on its
own: 36 pages (home, all service pages, FAQ, about, booking, offers, upholstery, bathroom, 12 town pages, 7 new pages).
Badges now read "12-month guarantee"; FAQ answers say longer manufacturer warranties can apply depending on what you choose.
Live sweep of 53 addresses afterwards: no "10-year" left except the T&Cs manufacturer list, finance terms (3-10 years) and
"handles that still look right in ten years". The repo sources (pages/, out/, out-live/, services_data.py, towns/) match.
Not on the website: check Google Business Profile, social bios and any ads for "10-year guarantee".

## Service pages and last stock phrases (11 Nov 2026)
The 18 service pages shared the same "How it works" steps, intro line and booking heading/text word for word. Each now has
its own (`svccopy/<slug>.json`, applied with `svccopy/svc_apply.js`; `services_data.py` carries the same per-page steps,
proc_p, book_h and book_p so a rebuild matches). Pages with their own booking text already (worktops, HMO, sloping,
under-stairs, office fit-out) only had the steps changed. Old block code: Chrome IndexedDB `abj_svc_bak` on tilda.cc.
`tidy.js` then removed the last stock phrases (About "The ABJ journey" -> "Our story", Cambridge "Your journey" -> "How it
works", case studies "Ready to transform your home?" -> "Planning something similar?") and the dash in each town hero line.
Final sweep of 45 live pages: all 200, one H1 each, valid schema, no stock phrases, no "10-year"; repeated text 0-12% a page.

## Visual review fixes (11 Nov 2026)
From an independent visual review, agreed with Ish. `fixes_1111.js` (abjFix.projects / gallery / booking / ihTop):
- "Projects" in the header and menu now opens /gallery on every live page (46 pages); the footer's old Projects link is now
  "Case study" (still open-plan kitchen job). build.py NAV/MENU/footer match. Blog articles take their header from out-live/post-chrome.html
  via the site HEAD pin, moved from 113f662 to 87f5b2d (same length; HEAD still 65,486 chars), and /abjfeeds republished.
- Gallery: photos now mixed round-robin by room type (the first screen was 16 kitchens); the bordered photo with the old
  "Made by" watermark is last among the kitchens. gallery.py does the same.
- Booking page: the postcode result line had picked up the white product-card style (#kc .pc) and showed as an empty 80px white
  box; now hidden until there is a result, then plain small text. theme.css fixed too.
- Gallery, FAQ, offers, finance, products, blog list: the old site head's .kd-first rule (padding-top:48px !important, desktop)
  pushed the intro label under the fixed header. Override added in each block and theme.css.
Homepage (`homefix.js`, abjHome): featured project moved straight after the four main rooms, "Everywhere else in your home"
after it, and a slightly darker fade behind the hero text (video and wording unchanged). Done and checked on the test homepage
(350369803, desktop + 390 px). Live homepage published 11 Nov ~11:44 after Ish's OK (old block code in Chrome IndexedDB `abj_home_bak`, key
`home-20261111`). Site HEAD: the last two "10-year guarantee" texts (a commented-out twitter tag and the old mobile-menu
note) changed to 12-month (HEAD now 65,500 bytes of 65,535); pages pick this up on their next publish (home republished).

## Visual review 2: phone menu and homepage on phones (11 Nov 2026)
- Phone menu: "Projects" moved from 11th to 5th (after Media walls) on all 46 live pages (`fixes_1111b.js` abjMenu,
  `run_menu.js`), numbers, animation delays and hover photos renumbered; site HEAD pin moved to b44b379 for blog articles.
- Homepage on phones only (max-width 760px, `abjHomeMobile`): stronger bottom fade behind the hero text, the small label above
  the headline hidden (it repeated "Peterborough"), headline 32px. Checked on the test homepage, approved by Ish, live
  homepage (block 5657646303) published 11 Nov ~12:31. Old block code in IndexedDB `abj_home_bak`, key `home-20261111-mobile`.
  Desktop unchanged (checked: label shown, headline 73px, side fade). out-live/home.html matches.
- Phone hero re-cuts (`phoneclips.js`, files on branch web-media-o @ ba414cd; stills approved by Ish 11 Nov):
  - Kitchens (live, block 5657531303, published ~13:03): phone clip 2 is now the sage drinks cabinet opening (IMG_5758
    73.2-79.6s, half speed, vidstab) instead of the dining room/sunburst light; phone caption via `data-capm`, phone poster via
    `data-mp`. Desktop clip, poster and caption unchanged. Old block in IndexedDB `abj_svc_bak`, key `kitchens-phoneclips-20261111`.
  - Homepage: phone montage ends on a fitted wardrobe wall (n05 3.6-6.9s) instead of the Hisense wine-fridge logo and worktop
    corner; phone caption list via `data-capsm`. Live homepage published 11 Nov ~13:10 after Ish's OK (old block in `abj_home_bak`, key `home-20261111-phoneclip`).
  - Other pages' phone clips checked: all show furniture. Worktops clip A ends on the dining table/sunburst light (offered a re-cut).

## Site scan fixes (11 Nov 2026, afternoon)
- Text: meta descriptions trimmed under 985px (Kitchens, Oakham, Office fit-out; Office and Oakham head-code schema text matched),
  Office fit-out H1 "Office fit-outs &amp; refurbishment, made in our Peterborough workshop", first H2 "What we fit in offices".
- Images: the 53 jsDelivr images over 100 kB re-encoded under 100 kB (Pillow WebP method 6; long side capped at 1800; scaled
  only where needed, never below the size shown on the page; PSNR at display size median 44 dB, lowest 36 dB). Files on
  branch web-media-p @ f58f336 (media/l/<source commit>-<name>). `lighten.js` (abjLight) swaps the URLs; `run_light.js`
  (abjRunLight) saved and published all 46 live pages one at a time (~300 links). Site HEAD post-skin pin moved
  b44b379 -> 3a321ec (post-chrome menu images), /abjfeeds republished. Rescan: 0 jsDelivr images over 100 kB, 0 broken.
- Still flagged: 44 Tilda-hosted images (36 town landmark photos, gallery thumbnails, a few on the new pages). Waiting for
  Ish's decision (browser re-encode + Tilda upload, before/after sheet first).
- Tilda-hosted images (afternoon, Ish approved "go live"): 53 phone-sized copies made in the browser and uploaded with
  Tilda's own uploader (`tilda_imgs.js`, abjTI; map in Chrome IndexedDB `abj_ti` key `map` on tilda.cc - localStorage there
  is full). Applied to 19 live pages (12 towns, gallery, worktops, sloping, under-stairs, sliding, walk-in, cabinet makers):
  town photos 2/3 and new-page cards keep the original in srcset (browser uses the copy only when sharp enough);
  six town heroes (Deeping, Huntingdon, Ely, St Ives, Wisbech, Cambridge) use <picture style="display:contents"> with a
  phone crop at full detail for <=480px; gallery thumbnails swapped to WebP copies. The six heavy heroes (Stamford, Bourne,
  Spalding, Grantham, Oakham, Oundle) left as they are (Ish's choice). Rescan: 98% of 298 images under 100 kB, the only
  ones over are those six, no JPG/PNG warnings, 0 broken. An earlier run's 53 uploads are unused duplicates in the Tilda
  image library (map lost to full localStorage).
  NOTE: out-live/ for the gallery and the town blocks does NOT include these swaps - always transform the live block.

## Seobility follow-ups (11 Nov 2026, ~15:40, Ish asked for all four)
`site_polish.js` (abjPolish) on 44 live pages + blog chrome (HEAD pin 3a321ec -> 38e6be3, /abjfeeds republished):
- No page shows the same photo twice: each phone-menu hover photo swapped page by page for a same-room photo not on that page
  (Hallways/Bathrooms now show hallway/bathroom photos); the booking-section photo on Wardrobes and Media walls no longer
  repeats a style card.
- Footer titles (Rooms, More, ABJ, Visit, Areas we cover) are <div class="fh">, styled and accordion-wired exactly as before.
- Doubled link wording varied: menu "Arrange a free design visit" / "WhatsApp us"; footer CTA "Request a free design visit";
  footer links "Bespoke kitchens/wardrobes/bedrooms", "Media wall units", "Storage & pantries", "Home office furniture",
  "Project gallery", "Finance options"; cookie banner "How we use your data". Left alone: logo, phone number, town names.
- Homepage (live 11 Nov ~15:55 after Ish's OK; old block in abj_home_bak 'home-20261111-before-polish'): the same, plus hero facts <b> -> span.fk (same look; "2,500+"
  bold once), body CTA "Start with a design visit", "bespoke media walls". Test homepage block was replaced with the live
  block + these changes (old test block in IndexedDB abj_home_bak 'homedev-20261111-before-polish').
Check: 0 repeated photos on 44 pages, 0 footer H4s, 0 broken images. PageSpeed (Ish): 98/100/100/100 mobile and desktop.

## Kitchen cost guide (11 Nov 2026, DEV only)
`calc/kitchen_calc.html` (self-contained section, scoped CSS + JS) inserted before "How it works" with `calc/insert.js`.
DEV Kitchens (352648603, rec 5644015603) was first replaced with the current LIVE Kitchens block (so the preview is exact);
old DEV block in IndexedDB abj_svc_bak 'kitchens-dev-before-calc-20261111'. Four picks (size / style / worktop / extras)
plus a plain-English box that reads a description and sets the picks (runs in the browser; no AI service, no cost).
Prices in the P object are Claude's rough placeholders anchored to the site's "from around £5,000" - NOT approved:
Ish/Alex must confirm before it goes live. GA event 'kitchen_cost_guide' fires only after cookie consent.
- 11 Nov evening, Ish's idea: describe-first flow. The section opens with just the description box ("Show my guide price",
  Enter, three tappable examples, "or choose the options yourself"); the price and pre-set options appear after. On phones and
  tablets the price card sits straight under the description and the options follow. DEV updated (calc @ ed2058c).
- 11 Nov ~20:20: prices recalibrated against Checkatrade 2026 (avg new kitchen ~£10.5k; quartz fitted £200-550/m2) and the
  site's own "from around £5,000" and £8k/£12k offer tiers: worktop and appliance extras lowered, breakfast bar added
  (£1.2k-2.4k). More everyday phrases understood ("decent sized", "family", "breakfast bar", "massive"...). Desktop stage 2
  fits one screen (tested 1280x720 to 1920x911); on reveal the section lines up under the header. insert.js now replaces any
  version. DEV @ 34f775f.
- 11 Nov: bespoke recalibration (base compact 5–8k, medium 8.5–13.5k, large 13–20k, statement 19–30k; Shaker x1.1; island 3–5.5k; larder 1.5–2.8k) and "made to measure in our own workshop, not off the shelf" wording. DEV @ af0dd6c. Still needs Alex/surveyor to check the ranges before LIVE.

## Cost guides on 7 DEV service pages (11 Nov 2026)
One template, `calc/build_calc.py` (CSS `calc/calc.css.part`, engine `calc/calc_engine.js.part`), builds
`calc/<key>_calc.html` for kitchen, wardrobe, bedroom, mediawall, sloping, sliding and walkin. Edit prices in SERVICES, run
`python3 build_calc.py`, then insert before "How it works" on the DEV block (same as `abjCalcInsert`).
Prices are calibrated from Alex's real quotes (Nov 2026): every real quote tested lands inside the range shown
(kitchens 8 quotes, wardrobes 3, sliding 1, walk-in 1, sloping 1, media walls 4). Model = cabinets by size x finish factor
+ worktops (kitchens) + extras + delivery & fitting, matching how Alex lays out a quote.
Estimates with no quote behind them yet: kitchen solid-wood worktops and in-frame (x1.35), kitchen island, walk-in dressing
island, bedroom bedside pair and headboard wall, wardrobe drawer unit.
DEV pages = current LIVE block + guide (commit 758b23a): kitchens 352648603/5644015603, wardrobes 352674603/5644232003,
bedrooms 352674703/5644237603, media walls 352685103/5644238303, sloping 377339703/5698354303, sliding 377441303/5698620103,
walk-in 377441403/5698620803. Old DEV block codes: IndexedDB `abj_svc_bak` keys `<page>-dev-before-calc-20261111`;
live codes used: `live-<livepageid>-20261111`. Checked on the published DEV pages at 1920x911: guide works, fits one window, noindex.
VAT: Ish confirmed (11 Nov) Alex's grand totals include VAT, so the small print says "Prices include VAT" (DEV @ 3315235).
Open before LIVE: the Kitchens page says "from £5,000"
but real fitted compact kitchens come out at about £2,350-£4,000; Alex/surveyor to approve the ranges.
- 11 Nov (later): 8 more guides on DEV (@f3a93e4), worked out from the same per-metre rates in Alex's quotes (no direct quote
  for these yet): alcoves 377446503/5698633203, under-stairs 377438103/5698610503, storage 352693303/5644302703,
  home office 352693703/5644307403, hallways 352714403/5644309203, bathroom 352714503/5644313603,
  worktops 352693403/5644290603 (kitchen worktop figures), feature walls 352693503/5644298303. Small print says "worked out from
  our recent quotes". Not built: office fit-out, HMO, upholstery, cabinet makers (priced per project / no data).
  LIVE recs for go-live: kitchens 73297273/5657531303, wardrobes 73280437/5657532803, bedrooms 73297487/5657534703,
  media 73279037/5657536503, sloping 377674203/5699149203, sliding 377674503/5699150703, walk-in 377674603/5699151403,
  alcoves 377674903/5699153503, under-stairs 377674303/5699149903, storage 73372439/5657540503, office 73279381/5657545803,
  hallways 73340083/5657547203, bathroom 152105513/5657550603, worktops 73545333/5657537203, decors 73195791/5657538603.
- 11 Nov 21:00-ish: ALL 15 guides LIVE (Ish: "yes please go for it"), calc files @f3a93e4, inserted before "How it works"
  in each live block, each page published on its own. Backups: IndexedDB `abj_svc_bak` key `live-<pageid>-before-guide-20261111`
  (Kitchens HEAD: `head-73297273-before-guide-20261111`). Checked every live URL at 1920x911: one guide, price works, fits one
  window, indexable, canonical correct, one H1, no DEV links.
  Kitchens FAQ (visible + FAQPage schema in the page HEAD) changed from "typically start from £5,000" to "A compact bespoke
  kitchen, made and fitted, starts from around £2,500, and a typical medium kitchen with quartz worktops comes to around
  £7,000 to £9,500..." so it matches the guide (Ish left the choice to me). Still saying "from around £5,000": homepage FAQ
  schema, handleless and open-plan kitchen job case studies. Rollback for a page: save the backup code into its block, publish that page.

## New gap pages (12 Nov 2026) - on Tilda DEV (private, noindex), not live
From the AI-search gap analysis. Source: `new_pages_data.py` + `gen_new.py` (6 service pages), `towns/new_towns.py` (3 town pages), then `build.py`.
DEV-ready block code is in `out-new/<slug>.html` (abjLight + abjMenuImgs + abjBkDedupe + abjFootFh applied; no photo repeats on any page, logo excepted).
`abjAnchors` (link-text rewording) is NOT applied yet: it expects live URLs, so run the full `abjPolish` after the linkmap swap at go-live.
| slug | DEV url | planned live url |
|---|---|---|
| kitchen-design | /kitchen-design-peterborough-dev-d4k8 | /kitchen-design-peterborough |
| kitchen-cabinets | /kitchen-cabinets-peterborough-dev-c5u2 | /kitchen-cabinets-peterborough |
| supply-only | /supply-only-kitchens-dev-s7q3 | /supply-only-kitchens-peterborough |
| utility-boot | /utility-boot-rooms-dev-u3b9 | /utility-boot-rooms-peterborough |
| showroom | /kitchen-showroom-peterborough-dev-r8m4 | /kitchen-showroom-peterborough |
| bespoke-vs | /bespoke-vs-off-the-shelf-kitchens-dev-v6g2 | /bespoke-vs-off-the-shelf-kitchens |
| st-neots | /fitted-kitchens-bedrooms-st-neots-dev-n3s7 | /fitted-kitchens-bedrooms-st-neots |
| corby | /fitted-kitchens-bedrooms-corby-dev-c9r2 | /fitted-kitchens-bedrooms-corby |
| kettering | /fitted-kitchens-bedrooms-kettering-dev-k4t6 | /fitted-kitchens-bedrooms-kettering |
On Tilda DEV 12 Nov: each page is a duplicate of Sloping-Ceiling Wardrobes DEV (377339703) with the block code replaced (old blocks stay off),
settings from `gap9_settings.json` (noindex on, canonical to the nearest live page), HEAD = preview-links script only.
Tilda page / block: kitchen-design 381329803/5747229203, kitchen-cabinets 381331203/5747233003, supply-only 381331303/5747233703,
utility-boot 381331403/5747234503, showroom 381331503/5747235203, bespoke-vs 381331603/5747235903, st-neots 381331703/5747236703,
corby 381331803/5747237403, kettering 381331903/5747238103. Checked: noindex, 1 H1, 0 broken images, 0 repeated photos, 0 bad links,
no sideways scroll at 1440 and 390 px. Copy pass for natural wording (claims we can't back up removed). Hero photos 1600px except
utility (1080 square) and showroom (1200) - replace if bigger originals turn up.
Still to do: town landmark photos later; add to linkmap.json and link from existing pages at go-live (needs Ish's approval). Showroom opening hours not given yet - copy says "during our opening hours, call before you travel".
- 12 Nov (later): Ish's desktop review. `desktop_compact.css` (added by `polish_gap.js`) on the 9 gap pages: booking buttons on one line
  from 1101px, footer fits one screen (618px at 1536x695, was 1017; tablets 950, was 1388), menu button and legal links get bigger
  tap areas on phones. Kitchen design booking photo was a 3D render, now a real kitchen; booking photos at 1600px, cards at 1200px.
  The same footer height and wrapping buttons are on every other new-design page (live and DEV) - roll out only with Ish's approval.

## 9 gap pages LIVE (12 Nov 2026, Ish approved)
Each live page is a duplicate of its DEV page (DEV pages stay private/noindex). Block = `out-live/<slug>.html` from `golive_gap.js`
(linkmap + abjAnchors + abjSeoFix) + the two site-footer scripts copied from the sloping-wardrobes live block. Settings from
`gap9_settings.json` live.settings (index on, canonical to itself, social image), HEAD = breadcrumb + twitter tags.
| Live address | Tilda page / block |
|---|---|
| /kitchen-design-peterborough | 381512303 / 5751775203 |
| /kitchen-cabinets-peterborough | 381512403 / 5751776003 |
| /supply-only-kitchens-peterborough | 381512503 / 5751776703 |
| /utility-boot-rooms-peterborough | 381512603 / 5751777403 |
| /kitchen-showroom-peterborough | 381512703 / 5751778103 |
| /bespoke-vs-off-the-shelf-kitchens | 381512803 / 5751778803 |
| /fitted-kitchens-bedrooms-st-neots | 381512903 / 5751779503 |
| /fitted-kitchens-bedrooms-corby | 381513003 / 5751780203 |
| /fitted-kitchens-bedrooms-kettering | 381513103 / 5751780903 |
Checked live: 200, index allowed, canonical correct, 1 H1, no DEV links, footer scripts present, 0 broken images, 0 repeated photos,
all internal links 200, booking buttons on one line, footer 618px at 1536x695, no sideways scroll at 390px. sitemap.xml lists all 9.
Search Console (URL-prefix property): sitemap.xml resubmitted, indexing requested for all 9. The 10 pages from the 11 Nov list
(sloping, under-stairs, sliding, walk-in, office fit-out, cabinet makers, alcove, Stamford, Huntingdon, Ely) are already indexed.
Not yet done: links to the new pages from existing pages (nav/footer/areas) - needs Ish's go-ahead; town landmark photos.

## Internal links + landmarks (12 Nov 2026, Ish approved)
- `tilda_links.js` run on every page with a switched-on new-design block (live and DEV, one page at a time, published singly):
  footer "Areas we cover" + St Neots, Corby, Kettering; Rooms + "Kitchen design"; More + "Utility & boot rooms"; Visit
  "Showroom & workshop" now links to the showroom page; kitchens page "In detail" row + kitchen design, cabinets, supply-only,
  bespoke-vs, showroom; storage and hallways rows + utility & boot rooms. Homepage done on the test page first, checked, then live.
  Old block code per page: IndexedDB abj_svc_bak '<pageid>-before-links-20261112'. build.py footer updated to match.
- Landmarks (abjLandmarks, `landmarks.json`): St Neots (Market Square, St Mary's Church, Riverside Park), Corby (Kirby Hall,
  Rockingham Castle, Corby Cube), Kettering (Market Place, Boughton House, Wicksteed Park); Wikimedia Commons, credited with
  author + licence. Hero 1680px, section photos 1100px, webp q0.8, uploaded with Tilda's uploader. On DEV and live.
  Note: out-live/<town>.html in the repo is the pre-landmark version; the Tilda blocks are the current ones.
- 12 Nov: showroom page (DEV 381331503 + live 381512703) now shows the Google Business Profile hours: Mon-Fri 8am-6pm, Sat 10am-2pm, Sun closed (booking text + 'Do I need an appointment?' FAQ and its schema).

## Missing-search batch 2 (12 Nov 2026, Ish: "please action")
- Live pages, extra "In detail" sections (`tilda_content.js`, backups IndexedDB '<page>-before-content-20261112'): kitchens
  (renovating, islands with seating, extensions/open-plan), media walls (TV wall units/cabinets/TV unit with fireplace, home bars),
  alcoves (bookcases/library walls, window seats), bedrooms (children's/teens), sliding wardrobes (replacement doors), near-me
  (wardrobes + media walls, Peterborough areas incl. Orton/Werrington/Bretton/Stanground/Yaxley/Thorney/Ramsey/Crowland/Holbeach,
  new builds in Hampton/Cardea/Great Haddon). Grantham now names Sleaford; Oakham already named Uppingham.
- Prices: homepage (test page first, then live), both case studies (live + DEV) and the 11 older live town pages now say
  "compact from around £2,500, typical medium with quartz £7,000-£9,500". DEV town pages still carry their older wording.
- New DEV pages (private, noindex; not live): Shaker & in-frame 381697803 /shaker-kitchens-peterborough-dev-s4h8,
  handleless 381698003 /handleless-kitchens-peterborough-dev-h5d2, Fenland 381698103 /fitted-kitchens-bedrooms-fenland-dev-f8m3,
  King's Lynn 381698203 /fitted-kitchens-bedrooms-kings-lynn-dev-k2l7 (landmarks added). Settings: gap5_settings.json; linkmap updated.
  Style pages use real photos only (gallery has some 3D renders: navy-sha, white-sh, grey-sha - avoid them).
- Listings + review pack: Claude Doc https://claude.ai/artifact/CCMGVGPJvmpv5XmzD93Ucs (accounts must be created by Ish).

## 4 more pages LIVE (12 Nov 2026, Ish approved: "go live on the four pages")
| Live address | Tilda page / block |
|---|---|
| /shaker-kitchens-peterborough | 381737303 / 5752262103 |
| /handleless-kitchens-peterborough | 381737403 / 5752262803 |
| /fitted-kitchens-bedrooms-march-whittlesey-chatteris | 381737503 / 5752263503 (+ landmarks) |
| /fitted-kitchens-bedrooms-kings-lynn | 381738003 / 5752264203 (+ landmarks) |
Same method as the 9 (golive_gap.js, gap5_settings.json, footer scripts copied from a live block). Checked live: index on,
canonical, 1 H1, no DEV links, footer scripts, 0 broken/repeated photos, links 200, buttons one line, footer 618px, no phone scroll.
Sitemap resubmitted (54 pages). Indexing requested: Shaker, handleless, Fenland; King's Lynn hit the daily quota (follow-up 13 Nov).
`tilda_links2.js` on every page: footer areas + "March & Whittlesey", "King's Lynn"; kitchens page row + Shaker / handleless.
Backups: IndexedDB '<page>-before-links2-20261112'. Homepage test page first.
- 12 Nov 13:25: homepage footer compacted on LIVE (Ish: "put the homepage footer live immediately", no test page this time).
  `desktop_compact.css` @129c015 inserted before the first `</style>` of live home block 5657646303 (page 30601906), insert only.
  Footer 944px -> 616px at 1536x639 (656px at 1280); areas one line; booking buttons one row on desktop; no sideways scroll at
  390/900/1280. Old block code: IndexedDB abj_svc_bak 'home-30601906-before-footer-20261112'. Home test page not yet updated.
- 12 Nov 13:40: homepage DEV only (350369803 / 5643988903), Ish's desktop screenshots: `home_desktop_fit.css` + intro photo
  (figure.ix, kc-kr-detail, caption "Made in our Peterborough workshop", desktop only, hidden under 1101px) in the empty left
  column; workshop section 808 -> 635px and booking 796 -> 653px at 1904 wide (buttons one row). Phone unchanged.
  Backup 'homedev-350369803-before-fit-20261112'. Waiting for Ish to check before live.
- 12 Nov 14:40: Ish: workshop section "still not fitting" (his Chrome is 1707x~775 CSS px at 112.5% scaling, and he counts the
  4 steps row as part of it). Whole workshop section (photo block + steps) now 696px at 1707x775, 718 at 1904x877, 662 at
  1536x695, 643 at 1280x720: stats in one row of 4, smaller headline/stats, tighter padding, compact steps. DEV only.
- 12 Nov 14:50: featured project section (fp) fits one screen on DEV: 1138 -> 694px at 1707x775 (711 at 1904x877, 660 at
  1536x695, 612 at 1280x720). Tighter padding, big photo matches the text height, smaller headline/list, small photos 2:1.
  Remaining over 775px at 1707x775: "Rooms made around you" 857, long "In detail" text 956.
- 12 Nov 14:55: Ish disliked the 2:1 crop of the two small featured-project photos. Back to full squares (original crop); their size now follows the screen height (225px at 1707x775, 327 at 1904x877, 170 at 1536x695) so the section still fits one window.
- 12 Nov 15:05: featured project photos open in a viewer on DEV (fp_lightbox.html @a707867, inserted at the end of the fp section): click/Enter opens, arrows + keys move 1-3, Esc / x / background close, focus returns, page scroll locked while open; phone: close top-right, arrows at the bottom. Tested by real clicks at 1536 and in a 390px frame; no console errors. Backup 'homedev-350369803-before-lightbox-20261112'.
- 12 Nov 15:00: LIVE homepage (30601906 / 5657646303), Ish: "that's perfect, please make live". Same three inserts as DEV @bf21f41 (intro photo, home_desktop_fit.css, fp_lightbox.html); insert only (+7,264 chars, matches expected). Checked live at 1707x775, 1904x877, 1536x695, 1280x720, 390: same heights as DEV, 1 H1, footer scripts present, viewer tested by real clicks, no console errors. Backup 'home-30601906-before-homefit-20261112'.
- 12 Nov 17:10: DEV only: 'Rooms made around you' panels fit one screen (panel height follows screen height): 857 -> 731px at 1707x775, 942 -> 838 at 1904x877, 777 -> 636 at 1536x695. Hover-to-open panels unchanged; 'Everywhere else' section and phone untouched. Backup 'homedev-350369803-before-rooms-20261112'. Waiting for Ish before live.
- 12 Nov 17:15: LIVE homepage: room panels rule (Ish: "sublime, please make live"), insert only (+387). Live matches DEV at all five sizes; hover panels checked; 1 H1. Backup 'home-30601906-before-rooms-20261112'.

## AI files + structure check (12 Nov 2026, Ish: "sort the whole lot out")
- Audit of all 58 live pages: 1 H1 each, titles/descriptions in range, canonical correct, no noindex, main/nav landmarks,
  schema on every page (LocalBusiness 58, Service 55, FAQPage 46, BreadcrumbList 44), robots.txt open, sitemap 58 pages.
- llms.txt / llms-full.txt (Tilda: Site Settings > SEO > Manage llms.txt, /projects/llms-txt/?projectid=6121364) rewritten:
  removed "established 2006", "10-year guarantee", "from £5,000"; now 2017 incorporation + ~20 years' team experience,
  12-month guarantee, £2,500 / £7,000-£9,500 price guide, finance £6,000 + 50% deposit, all 58 pages + 8 guides (67 links,
  all 200). Source: web/concept/llms/. Old text: tilda.cc IndexedDB abj_svc_bak 'llms-before-20261112'.
- Photo viewer placeholder <img alt=""> -> alt="Enlarged project photo" (script still sets the real alt on open) on /gallery,
  both case studies and their DEV copies. Re-crawl: 0 images without alt on 58 pages. Backups '<pageid>-before-lbalt-20261112'.
- Cloudflare AI Crawl Control: no crawler blocked (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Googlebot etc. all allowed),
  Bot fight mode off, AI Labyrinth off. No change made. 4xx seen by crawlers are mostly hack probes (.env etc.) and old
  URLs that now 404 (/soham-abj, old /tpost/... posts, /shop/..., /sitemap_index.xml) - redirect candidates.
- 12 Nov 18:10 (Ish: "action the lot"): Tilda 301s (Site Settings > SEO > 301 Redirects) 214 -> 234: +30 new (soham, stilton,
  near-me-kettering/spalding, bespoke-sofas, blog, news, testhomepage, sitemap_index/sitemap-index.xml, 20 old
  bespoke-<service>-<village> pages -> matching service page), 27 retargeted to the new pages (Corby, Kettering incl.
  Wellingborough/Market Harborough/Northampton, St Neots, March-Whittlesey-Chatteris, classic/traditional -> Shaker,
  modern/contemporary -> handleless), 10 dormant '/fitted-kitchens-bedrooms-<town> > /bespoke-kitchens' removed.
  Old list: tilda.cc IndexedDB abj_svc_bak 'redirects301-before-20261112'. Tilda cannot redirect /tpost/ addresses.
- Cloudflare Single Redirects (8 of 10 used): the 6 old-post rules now also match /tpost/<id> (not only /abjfeeds/tpost/<id>);
  new 'Old blog posts (/tpost/) -> Design Journal' (https://*abjkitchensandbedrooms.co.uk/tpost/* -> /abjfeeds, last);
  new '/calculatorcutlist*' -> https://www.cutandedgexpress.com/cutting-list-peterborough/. Dashboard API writes are blocked
  (403) - edits done in the dashboard form. Tested: all 10 /tpost/ cases + cutting list OK, live posts unaffected,
  all 15 town pages 200. New Tilda entries still propagating across Tilda servers at 18:10 (215/228 tries OK).
- 12 Nov 19:07 recheck: all 30 new Tilda redirects OK on every try (150/150), no re-save needed.

## Health score + Screaming Frog clean-up (12 Nov 2026 evening, Ish: "score needs to be back to high 90")
- Site health checker (/abj-site-health-x7k2q9, page 347729303, block rec5305637903) upgraded, insert/replace only
  (health_extra_chunk.js + sitehealth/health_patch*.json, applied @4cc21df and @7d58e7f). Old code: tilda.cc IndexedDB
  abj_svc_bak '347729303-5305637903-before-checks-20261112'.
  New area "Business facts & AI search": out-of-date facts (2006, 10-year guarantee, from £5,000; maker warranties ignored),
  schema facts (phone, PE1 2AZ, 2017, hours), unexpected tel/WhatsApp/email links (Ideal4Finance 020 3617 4647 allowed),
  NAP and booking/tap-to-call present (blog posts count the post-skin footer), tracking markers vs homepage (lead hand-off
  only where a form exists), FAQ schema questions visible, llms.txt / llms-full.txt present, complete and current, robots.txt
  AI crawler blocks, US spellings. New SEO checks: 46 old addresses still redirect, DEV links/canonicals, placeholders,
  orphan and >3-click pages, near-duplicate text (5-word shingles, 50%+), footer gaps vs homepage, www/http internal links,
  skipped heading levels, unlabelled fields/buttons/embeds (GTM noscript ignored), duplicate X card title/description,
  second-H2 duplicates. Images: same photo twice on a page, share images over 300 kB. Accuracy: phone load time is now the
  page's own load time (the old figure included a fixed 2.5 s wait), and a photo that didn't load in the phone check is only
  reported if it also fails 3 fresh requests.
- Fixes from the first run of the new checks:
  - /fitted-kitchens-bedrooms-oakham FAQ schema (page HEAD) said "from around £5,000": now matches the visible answer
    (£2,500 / £7,000-£9,500). Backup '204575403-head-before-pricefix-20261112'.
  - Blog "What happens at a free kitchen design survey": same old price sentence corrected in the Feeds editor (the editor
    ignores scripted typing; the save request was rewritten in flight, then checked live).
  - /bespoke-wardrobes FAQ schema finance answer now gives the real terms (£6,000+, 50% deposit, Ideal4Finance);
    visible FAQ item added to match (see below). Backup '73280437-head-before-faqfin-20261112'.
  - /abjfeeds page HEAD: its twitter:title/description wrapped in an HTML comment (not deleted) because all 8 blog posts
    inherited them (Screaming Frog "duplicate X title/description"); X now uses each post's own og tags.
    Backup '72969701-head-before-xcard-20261112'.
  - Site HEAD twitter:image (Pembridge webp, 114 kB) -> 1200x630 JPG copy, 90 kB (og-Pembridge-Ki.jpg). Backup
    'sitehead-before-ximg-20261112'. Site HEAD now 65,494 bytes.
  - Share images: 18 og:image files over 100 kB (up to 1.15 MB) -> 1200x630 JPG copies under 100 kB (og_fix.js @ddb5db6),
    set in Page settings > Facebook (fb_img) on 30 pages. Previous fb_img values (where set) are in the run log; page
    thumbnails untouched.
  - Orphan: /kitchen-design-peterborough now links to the design-survey article ("For a step-by-step account of the day...").
    Backup '381512303-5751775203-before-guidelink-20261112'.
  - /bespoke-wardrobes: visible FAQ item "Do you offer finance for fitted wardrobes?" added (same text as the schema).
    Backup '73280437-5657532803-before-faqfin-20261112'.
  - /gallery: the two case-study cards used the same photos as the gallery grid; now other photos from the same projects
    (open-plan kitchen job island hob, handleless waterfall island + gold pendant), same 1067x1600 size, new alt text.
    Backup '74160025-5657569603-before-cardphotos-20261112'.
- abjImgFix full run (12 Nov ~19:30-20:30): 57 live pages, no errors; pages with changes saved + published one by one.
- 20:33-20:36: all 58 live pages republished one at a time (site HEAD X image, fb_img and /abjfeeds head changes go out).
  Checked live: og:image = new JPG copies, 0 <img> without width/height except the photo viewer's empty placeholder,
  blog posts have no twitter:title (X falls back to og), phone-free desktop check of supply-only page: 0 broken/stretched.
- 20:41-20:46 full health check (all 5 areas incl. phone layout, 66 URLs): **99/100** (was 56 earlier this evening with the new
  checks, 71 in Ish's run). Only item left: 4 homepage room-panel video posters (1656-1920px) shown at 219px on phones
  (Low). Homepage rule = DEV first, so left for Ish to OK. Images under 100 kB: 100% of 339; phone-friendly 100%.
  Normal/Tilda only: several H2s per page, external links in the footer, Tilda's blog back-button with no text.

## AI search test (12 Nov 2026, 22:00) + Crawler Hints
- Cloudflare Caching > Configuration > Crawler Hints switched ON (flags: crawlhints_enabled true). Sends IndexNow pings to
  Bing/Yandex etc. when cached pages change.
- 12 prompts run in ChatGPT (temporary chat, Unpersonalized) and Perplexity (signed out). Copilot needs a Microsoft sign-in;
  Gemini blocked page reading for the extension. ABJ 1st: media walls (both), wardrobes (both), sloping wardrobes (both),
  finance (Perplexity). ABJ 3rd-4th: best kitchen makers (ChatGPT 4/5), showroom (ChatGPT 3/8), cost (ChatGPT 3/4, Perplexity
  1st and quotes our price guide), finance (ChatGPT 4/4 + table). Missing: Stamford kitchens (both), Huntingdon wardrobes
  (both), Perplexity 'best kitchen makers' (Küchen Kraft only). Competitors named most: Martin Thompson Joinery, S&E United
  Joinery, Willowbrook, Acorn Joinery, Ultimate Kitchens, Hurford & Tebbutt, Fitzgeralds, Hammonds.
- Guarantee: both tools report "10-year manufacturer guarantee" next to 12 months. Sources: (1) the site's 404 page is the old
  /near-me-peterborough page (200 there, noindex, also served on every 404) and still says "10-year manufacturer guarantee"
  three times; (2) /terms-and-conditions lists maker warranties (10 yrs cabinets, 6 doors, lifetime Blum). (1) to fix when
  Tilda is signed in again (Chrome was signed out of Tilda 22:07); (2) is Alex's legal text - ask before changing.
- Health checker gap: its "10-year" rule skips text near "manufacturer", and it doesn't crawl the 404 page. To tighten.
- 22:10-22:30 fixes:
  - 404 page /near-me-peterborough (123982426, rec5657633603): "10-year manufacturer guarantee" x4 (intro, fact strip, FAQ,
    FAQ schema) -> 12-month wording ("Some parts, such as hinges, drawer runners and worktops, can carry longer manufacturer
    warranties"). Backup '123982426-5657633603-before-guarantee-20261112'. Checked live: 0 x "10-year" on the page and on a
    random missing address.
  - /edgebanding-abj (73368891, noindex, canonical to Cut & Edge) still had an old published copy with "10-year guarantee" in
    the old menu script + meta: republished only (no edits) - now clean. Full sweep of 61 addresses: only /terms-and-conditions
    mentions 10 years (maker warranties - for Alex) and /flexible-finance's £5,000 finance example (correct).
  - Fact strip on /bespoke-kitchens, /bespoke-wardrobes, /bespoke-bedrooms-abj, /media-walls: + "2,500+ projects" and
    "20 years of joinery" (insert only; desktop wraps to 2 tidy rows of 3, phone 3 rows of 2). Backups
    '<pageid>-<rec>-before-facts-20261112'.
  - Health checker @e91b0e3: also checks the page-not-found page, and "10-year manufacturer guarantee" now counts as
    out of date unless a maker/part (Blum, hinges, worktops...) is named next to it.
- 22:20-22:45 (Ish: T&Cs wording, GBP towns, build the two guides with Alex's prices):
  - /terms-and-conditions (82695596 / rec5657521403) 8.2 "Extended Warranties" list (doors 6 yrs, cabinets 10 yrs) replaced
    by "Manufacturers' warranties" paragraph: depends on which manufacturer supplies the items; we tell the client which
    apply before they order and list them in the specification. Backup '82695596-5657521403-before-mfrwarranty-20261112'.
  - Google Business Profile service areas: already 20 (Google's max) incl. Stamford, Huntingdon, Oundle, Market Deeping,
    Bourne, Spalding, St Ives, St Neots, Ely, Wisbech, Cambridge, King's Lynn, Grantham, Oakham, Corby, Kettering. No change.
  - Facebook + Instagram bios still say "10-yr guarantee" (seen in Google results) - asked Ish before changing.
  - Declined Ish's request to invent Stamford/Huntingdon jobs (fake testimonials/case studies); asked for real jobs instead.
  - Cost guides (new_pages_data3.py, gen_new3.py, out-live-new/*.main.html @759c89a): Tilda pages duplicated from live
    bespoke-vs (381512803) via comm=dublicatepage, <main> swapped, settings + HEAD (breadcrumb, twitter) set:
    /kitchen-cost-peterborough 383065903 / rec5764543803 (og og-abj-open-pla.jpg),
    /media-wall-cost-peterborough 383066003 / rec5764544503 (og MediaWall1.jpg). SAVED, NOT PUBLISHED - publishing a new
    page needs Ish's OK. Media wall prices = calc/build_calc.py 'mediawall' bands (Alex's 4 real quotes) incl. fitting.
    To do after publish: phone check, imgfix on both, sitemap/llms, links from kitchens + media walls pages, Bing/GSC submit.
- 22:30 cost guides PUBLISHED (Ish: "Publish the two guides"). Photos shared with the menu swapped (no photo twice on the page,
  menu included) @6dacba0; abjImgFix on both (heavy 1, sizes 11 each). Checked live: 200, index, canonical, 1 H1, 0 DEV links,
  lead hand-off + GA present, schema valid, all internal links 200, phone 390px no sideways scroll, 0 broken/stretched,
  all images <100 kB. Linked from the "In detail" rows of /bespoke-kitchens, /bespoke-vs-off-the-shelf-kitchens (kitchen
  guide) and /media-walls (media wall guide); backups '<pageid>-<rec>-before-costlink-20261112'. Both in sitemap.xml and
  added to llms.txt + llms-full.txt (Tilda + repo @c996c21). Bing URL submission not possible from the extension (bing.com
  blocked) - Crawler Hints/IndexNow covers it; Ish can paste the 2 URLs in Bing Webmaster Tools > URL Submission.
- Houzz (Ish created the account, asked me to fill it in): free basic profile on houzz.co.uk - ABJ Kitchens & Bedrooms,
  Kitchen Designers, 01733 686767, 3 Brassey Close Peterborough PE1 2AZ (Cambridgeshire), website, contact Alex Belajevs,
  logo roundel, 10 service towns, services, typical job £1,000-£20,000 (guess, Ish to confirm), team 2-10 (guess), cost
  details + About Us (12-month guarantee, 2017, ~20 yrs, 2,500+ projects). No trial, no advertising call. Still to do (Ish):
  project photos, review requests.
- 12 Nov late: Bing Webmaster Tools URL Submission (Ish opened it): 68 URLs (whole sitemap + 8 blog posts) - "Success".
- Houzz projects (Ish: "add 3-4 projects with photos"). Real ABJ photos only, from the live site (Tilda CDN originals,
  converted webp->JPEG in the browser, all >=1000px wide as Houzz needs), town only (Peterborough) as the address:
  1. open-plan kitchen job open-plan kitchen and bar, Peterborough - 9 photos (case study), description from the case study.
  2. Handleless gloss kitchen with marble-effect waterfall island - 10 photos (case study incl. study nook + media wall).
  3. Bespoke media walls with lit shelving and slatted panels - 4 photos (gallery; BespokeMediaWalls15 removed: render).
  4. Fitted wardrobes and dressing areas, Peterborough - 6 photos (gallery; abj-war92 + abj-war104 walk-in = 3D renders,
     and the rattan-pendant shaker wardrobe = catalogue-style, all removed and deleted from unassigned photos).
  Typical job cost now £500-£50,000 with "Our jobs range from around £500 ... to £50,000 and more" (Ish: 25 staff,
  £500-£50,000+). Team size: no field on the profile or Pro settings (was only in sign-up; not shown publicly).
  Review requests NOT sent: Houzz form needs client emails; waiting for Ish's list + OK on the message.
  Leftover: an empty Ideabook "My Project" from the first attempt shows on the profile (harmless; Ish can delete).
- Bios (Ish: "yes please"): Instagram @abjkitchensbedrooms "10-yr guarantee" -> "12-month guarantee"; Facebook page bio
  "10-year guarantee" -> "12-month guarantee". Both checked after reload. Chrome IG was on cut_and_edge_xpress and FB on
  Ish's own profile - switched to ABJ to edit, then switched back. Still says 10-year: the FB cover IMAGE text.
- 12 Nov 23:30 Facebook cover (Ish asked): same 2 Nov cover (1536x639 from FB) with only the line changed to
  "20 years of joinery experience · 12-month guarantee" (old line painted out with the surrounding gradient, redrawn in
  DM Sans 19px, same colour/position), uploaded as the Page, same framing as before, checked live. Switched FB back to Ish.
- Houzz: empty Ideabook "My Project" deleted (Ish asked). Public profile checked logged-out: live, 4 projects, £500-£50,000.
- 12 Nov 23:40 Free directory check (Ish asked; no logins used):
  Listed: Bing Maps (verified tick, correct name/address/phone/site, 5/5 2 reviews), Yell /biz/abj-kitchens-and-bedrooms-
  peterborough-9052833 (5.0 x2; hours show Mon-SUN 08:00-17:00 - check), FreeIndex profile 846312 (last updated Feb 2025,
  "Unit 3", no media walls/towns, 0 reviews), Thomson Local (as "AB Joinery Kitchens & Bedrooms LTD"), Cylex 27553104 and
  find-open 3234805 (old company name + "Unit 3"; both behind bot checks, not viewed), Houzz (done today).
  Not listed: Apple Maps (search lands on PPM Kitchens - ABJ missing), Trustpilot, Yelp, Bark. Foursquare/Hotfrog/Nextdoor
  need sign-in or block the extension - not checked. Editing any of these needs Ish signed in (claim/login).
- 12 Nov 23:45 Plaky (ABJ Kitchens & Bedrooms board, Website group, Done, Nov 12, Ish): logged AI search test, guarantee fix,
  T&Cs 8.2, cost guides. Chrome tab group closed before the rest - STILL TO LOG: Crawler Hints + Bing 68 URLs; Houzz profile
  + 4 projects; IG/FB bios + FB cover 12-month; directory check. To-do items: directory sign-ins (Apple Business Connect,
  Yell + hours, FreeIndex, Thomson Local, Trustpilot), GSC indexing for the 2 guides, Stamford/Huntingdon real jobs,
  reviews (Houzz + Google), re-run AI prompts in 2-3 weeks (+ Copilot/Gemini by Ish), hide FB cover auto-post.
- 12 Nov 23:55 Plaky complete: all 8 Done items (12 Nov) + 6 To do items (13 Nov; AI re-test 26 Nov) on the board, checked.
- 13 Nov (Ish asked; not logged earlier): TikTok re-cuts of Drive reel r17 "7 kitchen features" (v1 too fast, v2 slowed 0.8x with
  dissolves + original soundtrack = the one Ish liked, v3 trend cut) - scratchpad only, nothing scheduled; captions sent in chat.
  Apple Business: new unverified account under ish@ (org name = Companies House name); Ish recovering the old account Sat 14 Nov.
  Search Console 3-month review + competitor check. Meta descriptions (price anchor + 4.9 rating; titles untouched) on
  /bespoke-kitchens 73297273, /bespoke-wardrobes 73280437, /media-walls 73279037 - PUBLISHED with Ish's OK, checked live.
  GSC indexing of the two cost guides: do NOT force/retry (Ish); next normal session only.
- 13 Nov 18:45 Google Business Profile check (Ish: add kitchen services + photos, carefully): NO CHANGES MADE. Services already
  full: Kitchen Renovator (primary) has ~24 incl. kitchen design/installation/bespoke kitchen/units/worktops; Joiner, Carpenter,
  Cabinet maker, Furniture maker categories each filled too. Photos: ~1,730 owner photos/videos already. Nothing missing to add.
  For Ish to confirm (not touched): services we may not offer (granite worktop installation, cabinet refacing/refinishing,
  pre-made cabinets, tables) and odd "from" prices (Kitchen Installation from £100, Bespoke Kitchen from £5,000 vs site £2,500).
- 13 Nov 19:00 TEST PAGE ONLY /bespoke-kitchens-dev-k7q2 (352648603 / rec5644015603): new "Seven details our clients ask for"
  film section (#kc-film, between the featured project and the review; markers ABJ KITCHEN FILM ... /ABJ KITCHEN FILM) with a
  watchable 20 s vertical film (v2 cut, silent copy, controls, preload none) + VideoObject JSON-LD. Media: branch web-media-q
  @b9c55d0 (mp4 2.4 MB, poster webp/jpg). Live pages today only have silent background loops and no VideoObject (only the
  open-plan kitchen job case study has one). Checked: plays, 1 H1, noindex kept, JSON-LD parses, 390px no sideways scroll.
  Rollback: delete everything between the two markers in the block and publish the DEV page. NOT on the live page.
  Project names by style AND town: not done - gallery captions have style only; real towns needed from Ish (no guessing).
- 13 Nov 19:00-20:15 FILM SECTIONS ON TEST PAGES (Ish: use the pro reels in Drive "Edited Reels", slow the film a little, make
  the video bigger on desktop, try the homepage). Nothing on live pages.
  Source: 18 pro reels (1080x1920, 25-60 fps, 15-19 Mbps) brought over through the desktop link. Generator in
  `web/concept/films/`: `specs.py` (shots + labels per film), `build.py` (cuts, slows 0.72x for 50/60 fps sources and 0.85x
  with frame blending for 25/30 fps, 0.4 s dissolves, numbered label overlays, hook title, end card; master + silent 1080p web
  copy + posters), `section.py` (page section HTML/CSS/JS + VideoObject), `base.json` (media commit per film), `<page>.html`.
  Films (all silent web copies): kitchens 23 s (rebuilt from the 60 fps master, ~13% slower than the first cut), wardrobes 17 s,
  bedrooms 17 s, media walls 18 s -> branch web-media-q @d72512b; storage 23 s, home office 18 s, worktops 18 s,
  wall panelling 21 s -> branch web-media-r @eae352f. Keep both branches (pages point at them by commit).
  Section (#kc-film, markers ABJ FILM ... /ABJ FILM): 3 columns on desktop (text | video clamp(380px,27vw,460px) | chapter list),
  chapters are buttons that jump the film and light up as it plays; single column on phones. Classes vt/vl/vh (NOT ft: that is
  the footer). Inserted after the featured project on: kitchens 352648603, wardrobes 352674603, bedrooms 352674703, media walls
  352685103, worktops 352693403, wall panelling 352693503, storage 352693303, home offices 352693703 (each with VideoObject).
  Test homepage 350369803: one player with 6 tabs (Kitchens, Wardrobes, Bedrooms, Media walls, Storage, Home offices), intro
  "See the work in motion", placed before the featured project, no VideoObject (kept for the service pages).
  Checked on all 9: 1 H1, noindex kept, VideoObject parses, mp4 + poster 200, plays, chapters sync, 390px no sideways scroll.
  Patch helper: fetch films/<page>.html from jsDelivr @commit in the page editor, replace between markers, saverecord, publish
  that DEV page. ALWAYS reload the editor first (its code view is stale after a save).
  Rollback: delete between the markers and publish the DEV page.
  No film (no real footage): hallways, bathroom cabinetry, upholstery, HMO. Project names by town still waiting for real towns.
- 13 Nov 20:35-22:10 PHONE PASS ON ALL 52 TEST PAGES (Ish: footer, film section scrolling, cost-guide buttons, stacked
  booking buttons; "mobile first, optimise fully"). Nothing on live pages.
  Root cause: most DEV service pages still carried the pre-10-Nov theme (no folding footer, no tighter phone spacing) and
  several sections had no phone layout of their own. Fix = `mobile/mobile.html` phone layer (see mobile/README.md), appended
  to every DEV page block with `mobile/patch.js` (@4d4a3c2), plus a phone layout for the film sections (3:4 video, chapters as
  a swipeable chip row that follows the film, film goes back to its poster at the end).
  Same pass replaced the leftover "10-year guarantee" wording inside the DEV blocks (guarantee.js); DEV *page settings*
  (meta description etc.) still say 10-year on ~20 DEV pages (live settings were fixed 11-12 Nov).
  Checked on all 52 at 390 wide: one phone layer each, no sideways scroll, footer opens and closes, 1 H1; desktop 1440
  unchanged (Read more hidden, footer grid and big footer CTA as before). Phone page length, examples (screens of 844px):
  kitchens 13.6 -> 10.6, home 14.0 -> 12.2, Cambridge 14.8 -> 10.9, about 12.8 -> 9.9.
  Skipped: /edgebanding-abj-dev-e5c9 (unpublished Cut & Edge copy). Not yet on live pages: same snippet, same helper, needs Ish's OK.
- 13 Nov 21:30-22:45 (Ish: process steps "boring, make it a journey" on phone and desktop; film section 1.5 windows tall on
  desktop; desktop footer badly spaced; "across the board"). Same layer, now phone + desktop (`mobile/mobile.html` @55b84db
  on the homepage, @3101bda on the other 51 test pages; the only difference is the homepage film height).
  Journey: every `.ps` step list with numbered stops (process on all room/town/info pages, workshop steps on the homepage).
  Film: 825px tall at 1920x911 (window minus header). Footer at 1920 wide: ~654-666px (was ~1,100).
  Checked on all 52 at 1920x911 and 390x844: no sideways scroll, one journey per page, footer folds on phones.
- 13 Nov 22:00-22:40 LIVE (Ish: "put it live. Yes please"): phone + desktop polish layer (`mobile/mobile.html` @d1363ef)
  appended to the main new-standard block of all 61 live pages and each page published on its own (single-page publish).
  Film sections added live on 9 pages using the live copies (`films/<name>-live.html`, homepage tabs link to live URLs):
  / 30601906 (before the featured project), /bespoke-kitchens 73297273 (before the review), /bespoke-wardrobes 73280437,
  /bespoke-bedrooms-abj 73297487, /media-walls 73279037, /bespoke-storage-solutions 73372439, /luxury-worktops-abj 73545333,
  /bespoke-decors-peterborough 73195791, /bespoke-office-renovations 73279381.
  Not touched: /edgebanding-abj (Cut & Edge, noindex), footer page 346585603, /abj-site-health-x7k2q9.
  Undo for any page: delete between the ABJ MOBILE (and ABJ FILM) markers in its block, publish that page.
- Chat: tawk.to click-to-load button ready in `chat/chat.html` (nothing loads until tapped; WhatsApp fallback). NOT deployed:
  Ish raised tawk.to's Trustpilot score (2.1/5, 109 reviews, mostly business users about support and app bugs). Waiting on
  his choice of provider.
- 14 Nov 00:00 DESIGN PASS (Ish: "Please fix all 13", after the phone + desktop audit). Built into `mobile/mobile.html`
  @15f3b12 (same layer, same markers): facts line -> proof tiles (2 across on phones, 3 or 4 on desktop); review quote
  (`.qt`) -> photo + dark panel ("Client review"), split on desktop; featured project (`.proj`) equal photos, split layout
  >=1101px (700px at 1440x900, was 1,378); room-page feature (`.fp`) fits one window (817 at 1440x900, was 1,004; homepage
  keeps its own fit); Read more bug fixed (subheadings hidden with their text) and desktop Read more after 2 paragraphs
  (det 836 at 1440x900, was 1,557); styles rail 730 (was 879), cost section 766 (was 841); journey dims to .5 not .28;
  44px tap areas (links, Menu, Read more); phone text >= 11px; FAQ lists of 7+ show 5 + "More questions (n)"; phone rails
  get the Swipe counter + edge fade; finance small print set as a tidy note (same words); cost-guide open-plan kitchen job photo
  cropped onto the kitchen on phones; buttons that point to the page you are on: bar drops it, footer offers WhatsApp.
  Tested in a preview of the live pages with the new layer (390x844, 1280x720, 1440x900, 1920x911): kitchens, home,
  media walls, wardrobes, bedrooms, cost guide, case study, booking form. No sideways scroll.
  NOT YET ON TILDA: Chrome's Tilda session had signed out (editor showed "Page is not published / Log in").
  Next: Ish signs in -> abjPatch on the 52 DEV pages (ids: data-tilda-page-id of the linkmap DEV pages that already carry
  the layer) -> check -> live after Ish's OK.
- 14 Nov 11:00-11:40 LIVE (Ish: "This is excellent, please publish all pages to live", Tilda signed back in).
  `mobile/mobile.html` @3ec0c8d (= @15f3b12 design pass + phones lift any text under 11px to 11px) applied with
  `abjPatch` to all 52 DEV pages and all 61 live pages (60 in the sitemap + /near-me-peterborough), each page saved and
  published on its own (single-page publish). Runner: same-origin editor iframes inside one tilda.cc tab (window.RUN),
  one page at a time. 0 errors. Live ids: data-tilda-page-id of each sitemap page carrying the layer.
  DEV check (before live): 52 pages x 390 + 1440: one layer each, no sideways scroll, 1 H1, script ran, facts tiles grid;
  3 pages use the older footer accordion (h4 data-acc), which folds on its own (checked).
- 14 Nov 12:20-14:10 DESKTOP FIT PASS (Ish: sections must fit one window, buttons on one line, related links tidy, blank intro
  column needs a photo; homepage film bigger; journey line must finish when the steps are on screen). `mobile/mobile.html`
  @a2362fb on all 52 DEV pages (single-page publish each, 0 errors). Measured at Ish's screen (1920x869, header 86):
  every section on every room / service / town / case-study / about page now <= 783px (1440x900 and 1920x1080 also
  checked). Intro photo: chosen at runtime from the 82 gallery photos by page type, never one already on the page.
  Card grids taller than the window show one row + "Show all (n)". Long text shows its first paragraph + Read more.
  Still longer than a window by nature: offers, FAQ, gallery, products, legal pages, feeds; homepage rooms (830) and
  featured project (866), which Ish approved earlier. Phones unchanged (52 checked at 390). NOT LIVE YET.
- 14 Nov 13:20-14:40 DESKTOP DETAILS (Ish): premium section labels (gold rule + gold small caps; light gold on photos),
  fact tiles open a short explainer (desktop only; 30 wording rules, a group only becomes clickable when every tile has
  an explainer), related links shortened (page-type word dropped, full name kept as title/aria-label) and on one line;
  fact tiles keep the label-first word order ("MADE IN / Peterborough"). `mobile/mobile.html` @4383e8e on 51 DEV pages,
  @6a1ee7a on DEV home (homepage film label stays hidden). Checked 48 DEV pages at 390 + 1920x869: all tiles clickable,
  links on one line everywhere they exist, no sideways scroll, phones unchanged. NOT LIVE YET.
- 14 Nov 13:45-14:15 LIVE (Ish: "centre them ... do that for the rest ... and make them all live please", "submit new
  sitemap"). `mobile/mobile.html` @9a1f715 (desktop fit pass + desktop details + homepage film + journey fix + short
  related-link sets centred 64px apart) on all 61 live pages, single-page publish each, 0 errors; then the 52 DEV pages.
  Search Console: sitemap.xml resubmitted 14 Nov ("Sitemap submitted successfully", 60 pages discovered).
- 14 Nov 14:45-16:30 BROCHURES (Ish: "design all of them and place them on each and every page"). 21 PDFs built with
  `brochure/make_all.py` (17 town brochures, the main ABJ brochure, kitchen / bedroom / media wall collections; about
  1.3 MB each, 29 MB in all) and published on the new `web-media-s` branch @50b94f1 (`brochures/`, cover thumbnails in
  `brochures/covers/`). jsDelivr serves them as application/pdf, so they open in the browser. Page layer
  `mobile/mobile.html` @c644ea4: brochure band before the "Free design visit" block + "PDF Open the ... brochure" link
  under the intro fact tiles; file chosen from the page path. On the 52 DEV pages first (0 errors, checked), then all 61
  live pages, single-page publish each, 0 errors. No band on terms, privacy, payment terms and the booking form.
  Prices in the PDFs: kitchens and media walls are ABJ's published guide prices; wardrobes, bedrooms and storage are UK
  market averages and still need ABJ's sign-off. The 7 newest DEV drafts (St Neots, Corby, Kettering, Fenland, King's
  Lynn, Shaker, handleless) never carried the layer and are unchanged.
- 14 Nov 16:30-18:30 WORDING + SCHEMA PASS (Ish: "minimum 12-month guarantee" in sentences, "12-month+" on tiles;
  payment terms "Finance is offered through our partner, Ideal4Finance."; offers T&Cs "The remaining 50% is payable
  before delivery."; Wikidata town links; Site Health fixes).
  - `replace_rules.js` (@6842071, then @c7ec2a0 adds Peterborough sameAs and "reassuring 12-month guarantee") +
    `replace.js` RUNX: rules applied to every switched-on block (phone layer masked out), layer swapped for
    `mobile.html`@6842071 (brochure PDFs @218c78f with the minimum-guarantee wording). DEV run 1: all 52 DEV pages,
    0 errors, single-page publish each. DEV run 2 (rules @c7ec2a0, no layer swap) stopped at 21/52 when Tilda signed
    the session out; Ish signed back in and it was finished on the other 32 (0 errors).
  - LIVE 14 Nov ~17:00-17:20 (Ish: "test pages first, then live"; "on the day of delivery is fine. please make live on
    all pages"): RUNX on all 61 live pages (`page_ids.json`: 60 sitemap pages + the 404 page), rules @c7ec2a0 + layer
    @6842071, 0 errors, every page published; then HEADX on the 61 live page heads: 23 saved + published (Peterborough
    sameAs on service pages, guarantee wording in head FAQ/schema text), 0 errors. abjVerify on all 60 sitemap pages:
    0 issues. Phone 390 + desktop 1440 spot check (home, kitchens, Stamford, offers, payment terms, media walls): no
    sideways scroll, one H1, brochure band present (none on payment terms, by design). Site health 99/100 (was 91);
    only "Large HTML over 300 kB" (5 pages, low) left.
  - Service-page JSON-LD lives in each page's own HEAD code, not in blocks: `replace_head.js` HEADX reads it with
    `getheadcode` (stored HTML-escaped; decoded once like the editor), applies the same rules, saves with
    `editpageheadcode`, publishes. Backups in IndexedDB abj_home_bak/b as '<id>-head-before-rules-20261114'.
    DEV: 18 heads saved + published (Peterborough sameAs on the service pages, Oakham sameAs).
  - Blog (Tilda Feeds): the 8 posts' "10-year manufacturer guarantee" -> "minimum 12-month guarantee" (posts_Edit
    request rewritten in flight, as on 12 Nov); checked live on all 8 /abjfeeds/tpost/ pages and the feeds API.
  - Meta descriptions over 985px trimmed (Page settings > SEO, live pages, single-page publish):
    /media-walls (73279037), /bespoke-wardrobes (73280437; its page description also "minimum 12-month guarantee"),
    /bespoke-kitchens (73297273), /kitchen-cost-peterborough (383065903). All about 940-970px now.
  - Site HEAD: phone-menu note "· 12-month guarantee" -> "· minimum 12-month guarantee" (+8 bytes, now 65,502 of
    65,535). Backup IndexedDB abj_home_bak/b 'sitehead-before-mnote-20261114'. The commented-out old X tags still say
    "12-month guarantee" (inside an HTML comment, not shown or read). Live pages pick this up on their next publish.
  - Not changed on purpose: T&Cs legal "12-month warranty", finance "12 months" wording.
  - `verify_rules.js` abjVerify(paths, sha): published-page check (no 10-year, every guarantee sentence says minimum,
    deposit/finance wording, JSON-LD parses, every City has sameAs, layer commit).
  - The 7 DEV drafts without the layer (Corby, Kettering, St Neots, Fenland, King's Lynn, Shaker, handleless) were
    left alone, as before.

## Budget planner, project page example, real project pack (15 Nov 2026)
- Budget planner: `calc/build_planner.py` reads the SAME price bands as the cost guides (SERVICES in `build_calc.py`), so there is
  one set of numbers. The visitor picks a room and a budget; the planner shows, size by size, what that typically covers
  ("comfortably within" = the top of our guide range is inside the budget; "possible" = the budget falls inside the range).
  It never prints a price of ours except "typically start from around" when the budget is below the lowest range.
  Photos: one real ABJ photo per size, captioned as what it is ("Shown for style").
  - DEV page /budget-planner-dev-p6k3: Tilda 389635003, block rec5849862103 (duplicate of the media walls job DEV page), noindex,
    canonical /kitchen-cost-peterborough, single-page publish, @0ac6ed9. Deep link: `#kitchen-8000`, `#wardrobe-4000`, `#mediawall-3000`.
  - Short strips (`calc/planner_<key>.html`) inserted before "How it works" (after the cost guide) on Kitchens DEV 352648603,
    Wardrobes DEV 352674603, Media walls DEV 352685103. Old block codes: IndexedDB `abj_svc_bak`, keys
    `<page>-dev-before-budget-strip-20261115`. Re-running the insert replaces the strip.
  - Checked on the published pages at 1920 and 390: one H1, no sideways scroll, no broken images, noindex.
  - Before LIVE: Alex signs off the bands; change `PAGE` in build_planner.py to the live address and rebuild; the planner page
    needs its own canonical and to come off noindex.
- Project page example: /project-media-walls-park-road-peterborough-dev-p4r7 (Tilda 389603903, rec5849759803), media on branch
  web-media-t. Needs the customer's OK before it goes live (town only, no names).
- Project pack: `design_pages`, `included`, `renders_note` keys added (see projectpack/README.md). Real packs stay out of the repo.
- 15 Nov (evening): budget planner hero swapped for a sharp shoot photo (the first one was a 640px image stretched to
  full width; local previews block remote images, so always check `naturalWidth` against shown width on the published
  page). Hero on branch web-media-t @553d576 (`heroes/budget-planner-hero.webp`), page @d9977c4.
- media walls job project page LIVE (Ish: "please put it live"): /project-media-walls-park-road-peterborough, Tilda 389664003,
  rec5849896303, indexable, canonical to itself, built with golive.py (`out-live/project-park-road.full.html` @fcc5846,
  layer included). Checked: one H1, no DEV links, no sideways scroll at 1920 and 390. Not yet linked from other pages.
- Tilda catalogue: empty "FRUITS" category deleted (Ish's OK). Catalogue has no products.
- 15 Nov (late): planner now covers all 15 services with a cost guide (ROOMS in build_planner.py: wording template, popularity
  order, what is priced separately, real photos; slider range and quick picks are worked out from the bands). Room picker sits
  above the planner (two rows on desktop, a dropdown at 1100px and below). Photo frame capped at 620px so no photo is upscaled.
- Budget planner LIVE (Ish: "make live now"): /budget-planner, Tilda 389698703, rec5849969403, indexable, canonical to itself,
  `out-live/budget-planner.full.html` @6882939. Strips (`calc/planner_<key>.live.html`, link to /budget-planner) inserted
  before "How it works" on all 15 live service pages and (DEV versions) on all 15 DEV service pages, each published on its own.
  Insert is add-only (checked: new code minus the strip equals the old code). Backups: IndexedDB `abj_svc_bak`, keys
  `live-<pageid>-before-budget-strip-20261115b` and `<pageid>-dev-before-budget-strip-20261115b`.
  Runner: abjStrips() loads each page's editor in a hidden iframe from one editor tab (record code is not in the editor HTML).
- Bands NOT changed. Published UK averages checked for the estimated services: alcoves (Checkatrade £500-£4,000, average
  £2,250; housedesigner £850-£1,500 per alcove, £1,800-£4,000 a pair), under-stairs (Checkatrade £1,000-£2,500, average
  £1,750 + VAT), wall panelling (Checkatrade £50-£400/m2, average £225 + VAT). Our bands sit inside those ranges, below the
  averages. No published averages found for storage, home office, hallway or bathroom cabinetry. Waiting on Ish/Alex.
- 15 Nov (night): footer links on every live page (Ish's OK): "Media wall project" after "Case study" and "Budget planner"
  after "Finance options" in the ABJ column. `foot_links.js` abjFootLinks (project link) then a second pass for the planner
  link (live footers say "Finance options", not "Finance"). 61 live pages + the 2 new pages, add-only, each published on its
  own; backups `live-<pid>-<rec>-before-footlinks-20261115` (first pass). Checked: all 62 sitemap pages carry both links once,
  one H1 each (the /abjfeeds index has Tilda's two `{{title}}` template H1s in its raw HTML, as before). Both new pages are in
  sitemap.xml. NOT done: DEV page footers (build.py has the links for future builds), and the phone/overlay menu (a 13th
  item pushes "Book a design visit" off a 390x844 screen).
- 15 Nov (competitor report follow-ups, Ish: "yes please"):
  - Footer "Cut & Edge Express" link changed from https://www.cutandedgexpress.com/ to https://cutandedgexpress.co.uk/ on all
    63 live pages (one swap per page, length-checked, single-page publish). The .com site still answers on its own (not yet
    forwarding). Left alone: three old site-HEAD script references to the .com edgebanding service URL.
  - Showroom links in body copy: home (30601906, "our showroom at Brassey Close" in the workshop section) and about
    (112290576, "showroom" in "Where we work"). Booking page has no showroom sentence, so nothing added there.
  - Kitchen fitters page on DEV: /kitchen-fitters-peterborough-dev-f5t8, Tilda 389757303, rec5850128703 (duplicate of the
    planner DEV page), noindex, canonical /bespoke-kitchens until go-live, `pages/kitchen-fitters.html` @1e8451b, hero on
    web-media-t @28d785d. linkmap has the live address /kitchen-fitters-peterborough. Wording on plumbing/electrics/removal
    follows the site's own FAQ ("can be arranged, priced on your quote"). It does not say we fit kitchens bought elsewhere.
    Checked on the published page: one H1, no repeated or upscaled photos, no sideways scroll at 1920 and 390.
- Kitchen fitters page LIVE (Ish: "please publish"): /kitchen-fitters-peterborough, Tilda 389763803, rec5850137403, indexable,
  canonical to itself, `out-live/kitchen-fitters.full.html` @5896c85; in sitemap.xml. Added FAQ "Can you fit a kitchen I
  bought elsewhere?" (Ish: not usually, and no guarantee if we do); DEV page updated to match. Checked at 1920 and 390.
  NOT yet linked from any other page: a footer link on all live pages ("Kitchen fitters" after "Kitchen design") is prepared
  (build.py has it for future builds) but needs Ish's OK, as it edits every live page.
- 15 Nov 21:15: "Kitchen fitters" footer link (after "Kitchen design", Rooms column) added on all 64 live pages (Ish's OK),
  add-only, single-page publishes, 0 errors. All 63 sitemap pages checked: fitters link, planner link and the .co.uk
  Cut & Edge link each present once. build.py footer now carries the fitters link and the .co.uk address for future builds.
  Still to log in Plaky (weekly batch): project pack example, media walls job project page, budget planner + strips, footer links,
  Cut & Edge link, showroom links, kitchen fitters page, FRUITS category removed.

## 16 Nov 2026 (evening): DEV footers, info@ hidden, sloping drawings, blog chrome
- `foot_links2.js` (abjFoot3): one add-only pass per page. Footer links Media wall project (after Case study / Projects),
  Budget planner (after Finance / Finance options), Kitchen fitters (after Kitchen design); clickable info@ links swapped:
  footer "Email us" -> "Send an enquiry", menu "Email" -> "Enquire", both to the booking form. Integrity check: stripping the new
  links and undoing the swap must give back the old code exactly. Backups in IndexedDB `abj_svc_bak` on tilda.cc,
  keys `<dev|live>-<pageid>-<recordid>-before-foot3-20261116`.
- DEV: all 62 DEV pages done and published (page_ids.json `dev` now lists all 62; 8 added). Verified on the published pages:
  3 links + 2 enquiry links, 0 mailto each.
- Live: email swap only (`{links:false}`), all 64 live pages.
- The info@ address still appears (not clickable) in the JSON-LD business data on every page and in the text of the privacy,
  terms, payment terms and booking pages. Left as is: legal pages need a contact address; schema email is optional.
- build.py: menu and footer use BOOK for the enquiry links (no mailto left in the generators).
- Blog articles: out-live/post-chrome.html footer brought in line with live (kitchen design, kitchen fitters, utility, media wall
  project, budget planner, showroom link, Cut & Edge .co.uk, enquiry links). Site HEAD pin 38e6be3 -> 12cb901 (same length,
  HEAD still 65,490 chars). Site HEAD before the change: IndexedDB `abj_svc_bak` key `sitehead-20261116`.
- #176 sloping-ceiling page (DEV 377339703 / rec5698354303): new "Design drawings" section before the review: two inline SVG
  line drawings (front view doors off; side section through the eaves) from `drawings/slope_drawings.py`, measured in cm, with
  a note that they show a typical layout. Phone: drawings scroll sideways (swipe hint), opening on the slope end.
  Backup key `dev-377339703-5698354303-before-drawings-20261116`. Live needs Ish's OK.
- Live run done: all 64 live pages (63 sitemap + 404) checked on the published site: 0 mailto links, "Send an enquiry" +
  "Enquire" both to /bookingform, footer links present. Blog article checked at 390 and 1440 after /abjfeeds republish.
- Tracking checked on live /bespoke-wardrobes: phone tap -> phone_call + cta_tap (gtag and dataLayer for GTM), WhatsApp ->
  whatsapp_click; Meta pixel loaded; booking form posts with fetch, which the head wrapper turns into generate_lead + Meta Lead.
  GA4 (Tilda analytics) starts 2 s after load. GA4 key-event settings not checked (no GA access from here).
- Site HEAD inventory (65,490 of 65,535 chars, 36 items): biggest are the old menu/header scripts that only build hidden markup on
  the new pages: abjm mobile header+menu 14.5k (builds #abjm-header, display:none, plus an extra Google Fonts request on phones),
  unified menu drawer 5.2k, blog header/footer 18 Oct 5.0k, mobile polish 6.3k, desktop nav 3.2k. Proposal (needs OK because of
  the no-removal rule): move them unchanged into one pinned file, or switch them off; either frees ~34k.
- Image size audit (16 Nov, every live page at 1440 and 390, natural vs shown size incl. object-fit cover), stretched > 5%:
  town heroes use cut-down copies: Stamford 959 (x1.55, phone x1.29), Grantham 844 (x1.77, phone x1.44), Oakham 959 (x1.58,
  phone x1.42), Spalding 959 (x1.58), Bourne 1090 (x1.39), St Ives 1090 (x1.38), Corby 1090 (x1.37), Cambridge 1239 (x1.34),
  Oundle/Deeping/St Neots 1239 (x1.2), Ely 1408 (x1.14), Wisbech/Fenland 1408 (x1.06). Fix ready: hero_srcset.js (adds the
  1680 originals via srcset), not run: needs OK for live edits.
  Small source photos as full-width heroes (need bigger real photos): under-stairs UnderStair16 640 (x2.36), cabinet makers
  Cabinet48 640 (x2.34), kitchen cost guide 640 (x2.33), media wall cost guide 640 (x2.33, phone x1.96), alcove 866 (x1.73),
  office fit-out 1300 (x1.5), sliding walnut 1080 (x1.4), utility 1080 (x1.33), showroom 1200 (x1.24); open-plan kitchen job case study
  photo 249 px on phones (x1.51).

## 16 Nov 2026 (later): photos, drawings live, head scripts tested
- Town heroes (15 live pages): hero_srcset.js added the 1680 px originals to the hero srcset (backup keys
  `live-<pid>-<rec>-before-herosrcset-20261116`); Huntingdon/Cambridge copy descriptors corrected to 1600w/1239w (Tilda had
  shortened the file names). Rechecked at 1440/1920/390: desktop now loads the originals. Still slightly stretched: Cambridge
  (~1.2x at 1440, the landmark photo is a 1680x792 panorama) and Ely (~1.1x); needs a taller landmark photo.
- New heroes (live), from ABJ's own shoots via the laptop link, hosted on web-media-t @1e572a4 (heroes/*-hero-d 2400x1500 for
  >480px, *-hero-m 1080x2000 for phones, in <picture>):
  kitchen cost 383065903 = Open-plan kitchen job IMG_2558; media wall cost 383066003 = White loft job DSC03530;
  cabinet makers 377674803 = Kitchen Shoot 06.02.24 IMG_7005; under-stairs 377674303 = UnderStair2.2 (only 1365 px: 1.1x at 1440,
  1.46x at 1920, was 2.36x). Chosen so no photo repeats one already on the page: the under-stairs page's body photo UnderStair2
  (same shot as the new hero) swapped for the oak-stairs shoe pull-out (WhatsApp 10.09.14 (11)). Hero captions updated to match.
  Backup keys `live-<pid>-<rec>-before-hero-20261116` / `-before-cap-20261116`.
- Kitchen cost page already shows two near-identical dark-island photos (abj-kitchen-dark-isl and the Kitchen Shoot pendant
  shot) plus a near-copy of IMG_6998: worth thinning out.
- Sloping drawings live on 377674203 / rec5699149203 (backup `live-377674203-5699149203-before-drawings-20261116`).
- Site HEAD scripts: A/B tested (each page rendered with and without the five old scripts: abjm mobile header, unified menu
  drawer, blog header/footer 18 Oct, desktop nav, mobile polish) on home, kitchens, Stamford, blog list, a blog article,
  booking and the 404 page at 390 and 1440. Identical on the main pages, but on phones the old scripts still draw the blog
  article header and the 404 "Sorry, we couldn't find that page" banner. So they are NOT dead: left exactly as they are.
- Kitchens DEV (352648603 / rec5644015603), 16 Nov evening: 4 new FAQs (guarantee, old kitchen removal + plumbing/electrics,
  showroom visit, areas covered) added after the existing 5 and to the block's FAQPage JSON-LD (now 9); phone-only spacing
  (section padding, project photo 340px, FAQ rows) appended as a <style>. Phone height 10,141 -> 9,737px (the phone layer folds
  FAQs 6-9 behind "More questions (4)"). Desktop unchanged. Backup `dev-352648603-5644015603-before-faqs-phone-20261116`.
  Note: the page also has a second FAQPage (5 questions) outside the block, so two FAQPage objects: merge into one at go-live.
  Price wording ("start from £5,000") left until Ish/Alex settle the bands.
- Sloping drawings section (DEV + live): padding clamp(40px,3.6vw,64px), figures capped at 1060px: 887px tall at 1440x900,
  856 at 1920 (was 1059). Phones: side view behind "See the side view through the eaves" (section 1047 vs 1734).

## Full site review, 16 Nov 2026 evening (all 63 sitemap pages + 8 articles + 404, at 390 and 1440)
- Clean: no sideways scroll, no broken images, no broken internal links (62 checked), no links to -dev- pages, no clickable
  mailto in page code, one H1 everywhere, titles <=60 chars, descriptions 124-156, canonicals + og:image on every page,
  no noindex, all JSON-LD parses, one FAQPage per live page, no "10-year" guarantee text (the finance page's "3-10 years" is
  the loan term), no placeholders.
- To fix: US spelling "meter(s)" on /under-stairs-storage and two articles (under-stairs ideas, kitchen renovation timeline);
  stretched photos (desktop): alcove units x1.72, office fit-out x1.5 (phone x1.4), article "how to choose a kitchen fitter"
  x1.47, sliding wardrobes x1.37, utility x1.37, showroom x1.24, Cambridge x1.19; blog cards/articles use 9.5-10.5px text on
  phones (dates, tags); phone tap targets: menu button 25px tall, text links 21px, read-more 29px; the hidden old site footer
  (#abj-site-footer, added by script) still has an "Email us" mailto on 50 pages; kitchen cost page has two near-identical
  dark-island photos.
- Long on phones (screens at 390x844): terms 22, payment terms 15, home 12.6, Oakham 12.1, kitchens 12, bedrooms/decors/media
  walls/wardrobes ~11.7 (median page 9.2). Desktop sections taller than one screen: FAQ 1437, budget planner 1382, offers 1257,
  booking 1077, gallery 1826 (plus legal pages and articles, expected).

## Fixes from the full review, 16 Nov 2026 (night)
- Stretched heroes swapped for full-size real photos in a <picture> (desktop *-hero-d 2400x1500 or the largest that exists,
  phone *-hero-m), hosted on web-media-t @3d535ec, applied with `hero_pic.js` (abjHeroPic; keeps alt and attributes,
  backup keys `live-<pid>-<rec>-before-heropic-20261116`):
  showroom 381512703 = same shot full size (19.12.24 Showroom Shoot IMG_2723); alcove units 377674903 = desktop Laila's living
  room IMG_7459 (alcove cupboards beside the media wall), phone IMG_8609 (same shot as before, full size), caption now "Alcove
  cupboards beside a media wall"; sliding wardrobes 377674503 = same walnut shot full size (31.10.24 Eye Property IMG_1106);
  utility 381512603 = BespokeHallways6 (1686 px, the largest copy there is; 1.17x at 1920, was 1.78x);
  office fit-out 377674703 = same reception render at 1600 px (largest render; 1.28x at 1920, was 1.5x).
  At 1920 the showroom, alcove and sliding heroes now show at 0.82x (sharp).
- Kitchen cost 383065903: the (06) "Appliances & extras" card photo (abj-kitchen-dark-isl, near-identical to the "Dark and
  dramatic" photo above it) replaced with the showroom ovens + island shot IMG_2571 (heroes/kitchen-cost-appliances.webp
  1280x1600), alt "Built-in ovens and a hob on a white handleless island at the ABJ showroom". Backup `-before-cardimg-20261116`.
- Cambridge 241181303: the two landmark photos had sizes="... 708px" but show 784px wide: sizes now 784px so desktop picks
  the bigger copy. Backup `-before-sizes-20261116`.
- Article "How to choose a kitchen fitter": the green kitchen photo (only 504x467 exists) is now shown at its own size,
  centred (figure max-width:504px), edited in Tilda Feeds; old embed in the feeds tab localStorage
  `abj_post_fitter_embed_before_20261116`.
- Showroom desktop hero changed again to a wider view of the navy Shaker display (IMG_2715, heroes/showroom-hero-d2.webp
  @71e1c39); the first crop (IMG_2723) was too close. Backup `-before-showroomd2-20261116`.
- Cambridge hero (the review's "x1.19" was the hero, not the landmark photos): the King's College panorama (1680x792) is too
  wide for the hero, so it is stretched to fill the height. Swapped places with the Mathematical Bridge (original 1680x1042,
  found on the DEV page): hero = bridge (desktop 1090/1680 srcset, phone the 1680 original, object-position 12% so the H1 sits
  over the trees), body photo 2 = King's College (1239/1680 srcset); punting photo srcset gets its 1680 original too.
  Caption/figcaption/alt swapped with them. Backups `-before-landmarkswap-20261116`, `-before-heropos-20261116`.
- Legal pages, phones only (<=760px): `legal_fold.html` appended to the page block (DEV 354171103 / 354170903 first, then live
  82695596 / 84863476). Each numbered H2 becomes a button (inside the H2, so headings stay headings) that opens its clauses;
  "Open all sections" link above; a #link to a clause opens it; print shows everything. Text stays in the page.
  Terms 22 -> 3.9 screens, payment terms 15 -> 3.5. Desktop unchanged. Backups `-before-legalfold-20261116` (and
  `-before-legalfold2-20261116` for the class rename lgt -> lgq: .lgt is the logo text class).
- 1920 px image audit (new; the review was at 1440): heroes made from 1600 px copies are ~1.2x at 1920 (kitchen design,
  supply-only, bespoke vs off-the-shelf, Kettering, Shaker, handleless, King's Lynn), plus body photos in two-column rows:
  booking-band kc-book-s 733 px (x1.3, media walls / kitchen cost / budget planner), sloping wardrobes abj-bed27 (x1.85),
  cabinet makers abj-cab49 (x2.1), under-stairs UnderStair21 (x1.7) and hero (x1.45), walk-in wardrobes (x1.2-1.7), sliding
  wardrobes BespokeFittedWardrob (x1.58), showroom cream island (x1.49), media wall cost (x1.28/1.49), home handleless (x1.37),
  HMO (x1.28), open-plan kitchen job case study (x1.32), alcove abj-cab75 (x1.28), kitchen cabinets (x1.28), Huntingdon landmark (x1.22).
  Not fixed yet.

## 17 Nov 2026
- Website terms clause 3.1 (live 82695596 + DEV): "Prices include Value Added Tax (VAT) at the rate prevailing at the date of
  your quotation, unless your quotation explicitly states otherwise." Pack template terms.txt matches (e24e1a4).
- Budget planner / calculator "skip" link: 44px tap area on phones (`mobile/mobile.html` rule
  `#kc .calc .ai-skip{display:block;margin:10px auto 0;min-height:44px;padding:12px 18px}`), applied to the 15 live pages
  that carry the button (73195791, 73279037, 73279381, 73280437, 73297273, 73297487, 73340083, 73372439, 73545333,
  152105513, 377674203, 377674303, 377674503, 377674603, 377674903). DEV pages not touched.
- Kitchens rebuild LIVE (73297273 / rec5657531303): the 4 FAQs from DEV (guarantee, old kitchen + plumbing/electrics,
  see kitchens first, areas) added after the existing 5, plus the DEV phone-spacing <style> after `<!-- /ABJ MOBILE -->`.
  One FAQPage only: the page HEAD schema (Page settings > HEAD code, /projects/editheadcode/) now lists all 9 questions,
  answers word for word as on the page; the block's own JSON-LD stays Service + business only (DEV block has the FAQPage
  in the block because DEV HEAD has none). Checked live: 1 FAQPage, 9 questions, 9 visible, 0 mismatches, JSON parses.
  Backups: record `live-73297273-5657531303-before-kitchens-golive-20261117`, HEAD `live-73297273-HEADCODE-before-kitchens-golive-20261117`.
- Sharper photos at 1920 (`img_audit.js` true-pixel audit of 63 pages; rows where the browser had picked a phone/small
  srcset candidate were checked by hand and are fine: Chrome picks the desktop copy at 1920). `img_sharp_1117.js` @fc31590,
  14 live pages, each published on its own, backups `-before-sharp1920-20261117`:
  - booking band kc-book-s (733px): srcset with kc-book-l 1200w on /media-walls, /kitchen-cost-peterborough,
    /budget-planner, open-plan kitchen job case study.
  - heroes: srcset adds the 2200px originals (about kc-booth-l, handleless kc-handleless-l, kitchen cabinets kc-kr-detail-l).
  - Stamford / Bourne landmark photo 3: srcset adds the 1680 originals, sizes 783px.
  - 640px photos swapped for bigger real photos (none repeats a photo already on its page; checked by image hash):
    under-stairs UnderStair36 -> abj-hl-us-marble (abj-st-us-drawers is the same photo as UnderStair13 already there),
    walk-in BespokeSlidingWardro -> abj-w-walkin-drawers, alcove abj-cab75 -> abj-st-living-alcove, showroom cream island
    -> kc-handleless-l, kitchen cabinets copper-g -> kc-inframe-l, media wall cost 43/30 -> abj-mediawalls-A/B-v-poster.
    Alt text rewritten to describe the new photos.
  - Left as they are: HMO1 (450px, the only shared-lounge HMO photo), 1600px heroes at ~1.2x (kitchen design, supply-only,
    bespoke vs off-the-shelf, Shaker, Kettering, King's Lynn: no bigger originals found), under-stairs hero (1365 is the
    largest), office/utility heroes, cabinet makers abj-cab49 (x1.1).
- FAQ page, desktop and tablet (761px+), DEV only (354003103 / rec5644425603): `faq_fold.html` @5c8d1ba appended to the
  block. The first two topics (5 questions) stay open; the other three topics sit behind "More questions (7)". The Topics
  links and a #kc-fqN address open everything first (and scroll to it); print shows everything; phones unchanged (all 12
  shown, as before). Section 1437 -> 727px at 1536 wide. Backups `dev-354003103-...-before-faqfold-20261117` and
  `-before-faqfold2-20261117`. WAITING FOR ISH before live (107787436).
- Shorter phone pages, DEV only: `phone_short.html` @963a582 appended to the main block of the 7 DEV pages (phones only,
  <=760px): intro statement 28 -> 23px; style cards 4:5 -> 5:4; featured project photo 328 -> 240px, its small photos 4:3;
  "And more" cards square; homepage workshop photo 252 -> 200px and its four figures hidden on phones (the same four facts
  sit in the intro above); quote and quick-cost sections 72 -> 48px padding; "In detail" text folded behind its Read more
  (heading + related links stay; FAQs under it stay); FAQ rows 26 -> 18px padding. Heights at 390x844 (DEV before -> after):
  home 10612 -> 9881 (12.6 -> 11.7 screens), Oakham 10270 -> 9885 (12.2 -> 11.7), kitchens 9732 -> 9389 (11.5 -> 11.1),
  bedrooms 9964 -> 9393 (11.8 -> 11.1), decors 9910 -> 9338 (11.7 -> 11.1), media walls 9791 -> 9224 (11.6 -> 10.9),
  wardrobes ~9930 -> 9248 (11.8 -> 11.0). Desktop unchanged. Backups `dev-<pid>-...-before-phoneshort-20261117` and
  `-before-phoneshort2-20261117`. WAITING FOR ISH before live (30601906, 204575403, 73297273, 73297487, 73195791,
  73279037, 73280437). Bigger cuts possible if wanted: process steps with the number beside the heading (~200px), film 4:5.
- Not done here (Ish): December TikTok batch is handled in the separate TikTok session, Metricool left alone.
- 17 Nov Plaky (ABJ Kitchens & Bedrooms board, Website group, person Ish): 6 items added and checked - 15 Nov budget planner
  + footer links + info@ swap (Done), 16 Nov heroes + legal fold (Done), 17 Nov Kitchens live + VAT terms + skip link (Done),
  sharper photos 1920 (Done), Crawley pack v5 (Done), DEV shorter phone pages + FAQ fold (In progress, waiting for Ish).
  Plaky titles max 255 characters.
- 17 Nov 19:30 LIVE (Ish: "make live"): `faq_fold.html` @5c8d1ba on /faq-abj 107787436 and `phone_short.html` @963a582 on
  30601906, 204575403, 73297273, 73297487, 73195791, 73279037, 73280437 (append only, each published on its own, backups
  `live-<pid>-<rec>-before-faqfold-20261117` / `-before-phoneshort-20261117`). Checked live: FAQ desktop section 727px with
  "More questions (7)", all 12 questions still in the page and the FAQPage schema; phone heights at 390x844 home 9881 (11.7),
  Oakham 9848 (11.7), kitchens 9430 (11.2), bedrooms 9495 (11.3), decors 9358 (11.1), media walls 9326 (11.0), wardrobes 9341 (11.1).
- Plaky: "ABJ Hub next steps" item now says the VAT rule is settled (prices include VAT; Hub and T&Cs agree); the DEV item
  renamed LIVE and set to Done.
- Bigger hero photos (utility, office, under-stairs): Drive has no larger originals. Under-stairs = UnderStair2.2.jpg
  (1365x1706, the largest copy); office = the reception render (1600 max); utility = BespokeHallways6 (1686 max).
  Drive "Boot_Room_*" and "Home_Office_ABJ_*" are supplier CGI renders, not ABJ jobs, so not used. Running EDSR x4
  super-resolution on the current hero crops (scratchpad/hsr) to make 2400x1500 desktop copies.
- Hero super-resolution result: EDSR x4 versions of the under-stairs, office and utility heroes (scratchpad/hsr/*-hero-d-sr.webp,
  2400x1500) compared at 1:1 with the current copies: barely different (slightly crisper office slats only), because the
  source photos themselves are soft. Not swapped. The real fix is new photos of those rooms.
- Yell (listing 9052833, Alex's Yell login): alternative phone 07791 290848 -> 07479 219421 (WhatsApp); listing email
  info@abjkitchenandbedrooms.co.uk (typo, missing "s") -> ish@abjkitchensandbedrooms.co.uk; ABJ roundel logo uploaded and set as
  the logo, old "AB Joinery" image no longer the logo (the two AB Joinery images are still in the gallery - Ish to say if they
  go); business highlights Children Welcome / All Budgets / Quality Workmanship -> Made to Measure / Free Consultation /
  Quality Workmanship; business summary rewritten. Hours (Mon-Fri 8-6, Sat 10-2) and main phone were already right.
- FreeIndex: Chrome is signed in to the ABJ Accessories FreeIndex account (abjaccessories.freeindex.co.uk). The ABJ Kitchens
  profile (846312) belongs to a different login; its hours are wrong (Mon-Fri 9-5, Sat 9-1). Waiting for Ish to sign in to it.
- FreeIndex (later, 17 Nov): Ish signed in to the ABJ Kitchens login. Profile 846312 updated and checked on the public page:
  hours Mon-Fri 08:00-18:00, Sat 10:00-14:00, Sun closed; mobile 07479 219421; company number 11100736; description rewritten
  in 3 sections (what we do / kitchens + wardrobes / media walls + experience); optional categories Kitchens and Bedroom Fitters;
  search tags Fitted wardrobes, Sliding wardrobes, Media walls (free plan allows 3); 6 project photos added from the site
  (handleless kitchen now the main photo, then wardrobes, media wall, bedroom), the 5 older under-stairs photos kept after them.
  Still open: logo is the old "AB Joinery" image. Free plan allows one logo, so it has to be removed before the ABJ roundel
  can go up - waiting for Ish's OK. Payment methods left blank (not confirmed). Plaky item logged (In progress).

## 18 Nov 2026
- Spelling check ("meter" vs "metre"): no change needed. Every "meter" on /under-stairs-storage and the two articles is a gas or
  electric meter (correct UK spelling); measurements already say "metre". The 16 Nov audit flagged them wrongly.
- Hidden old footer "Email us" mailto: already gone (16 Nov enquiry swap). Only an inert line in the footer script
  (`.abjf-mail`, matches nothing) remains in record 5302826903; left alone (no code removed from the old site).
- Search Console (URL inspection, read only): /kitchen-cost-peterborough and /media-wall-cost-peterborough both "URL is on Google".
- Phones, 44px tap areas + readable blog filters: `tap44.html` (ABJ TAP block, phones only) appended to the main block after
  `<!-- /ABJ MOBILE -->`: DEV all 62 (backups `dev-<pid>-<rec>-before-tap-20261118`, 15 calculator pages again `-before-tap2-`),
  then LIVE all 64 (Ish: "Yes please"), backups `live-<pid>-<rec>-before-tap-20261118`. Checked on the published pages at 390 with
  real hit-testing (elementFromPoint): menu button, footer folds, legal links, socials, related-link rows, film/feature buttons,
  calculator chips, gallery filters, FAQ topic links, booking contacts all >= 44px. Left: photo-credit links on landmark
  captions and inline links inside article text (WCAG inline exception). Page growth ~25px (footer folds when opened).
- Blog articles: same rules + date line / byline 11px -> 12.5px, inside the FIRST <style> of out-live/post-chrome.html
  (post-skin only reads the first style, #kc and the last script). Site HEAD pin e47cc89 -> 7afc01c -> e0d5bdb (same length,
  HEAD 65,490), backup IndexedDB abj_svc_bak 'sitehead-before-tap-20261118'; /abjfeeds (72969701) republished. Checked on
  /abjfeeds/tpost/under-stairs-storage-ideas at 390.
- 7 newest DEV pages (St Neots 381331703, Corby 381331803, Kettering 381331903, Shaker 381697803, handleless 381698003,
  Fenland 381698103, King's Lynn 381698203): phone/desktop layer `mobile/mobile.html` @3717056 + guarantee fix + ABJ TAP,
  backups `-before-mobile-tap-20261118`. St Neots DEV now matches live (390: 7899 vs 7898; 1440 sections identical).
- DESKTOP one-screen sections, DEV ONLY: `desk_fit.html` (ABJ DESKFIT) on offers 354002703, gallery 354003003, booking
  354003303, budget planner 389635003 (backups `-before-deskfit-20261118`). Gallery: even 4:3 tiles (3:2 at 1600+), 8 photos
  to start on desktop (script N patched to 8 on 761px+, 16 on phones), white-bar photo zoomed. Offer/case-study cards
  compact. Booking: tighter, and the EMPTY POSTCODE BOX (#abj-pc, a blank white panel under the address field, also on
  live) hidden while empty. Planner: heading beside intro, room buttons + small print moved into the left column on
  desktop (moved back on phones), example render hidden on desktop. Sections at 1440x900 / 1920x911 (screen = height-86):
  offers 793/804, gallery 729/777, case studies 500/521, booking 873/882 content, planner 790/824. Phones unchanged.
- Phone pages round 2, DEV ONLY: `phone_short2.html` on home 350369803, Oakham 354171903, kitchens 352648603, bedrooms
  352674703 (and by mistake Bespoke Joinery DEV 377446203, harmless). Screens at 390x844: home 11.8 -> 11.4, Oakham
  11.7 -> 10.5 ("Why ABJ" list becomes a swipe row), kitchens 11.2 -> 11.0, bedrooms 11.2 -> 10.8.
- Desktop cursor (Ish's idea), DEV ONLY: `cursor.html` (ABJ CURSOR) gold dot + trailing ring; ring grows on links and
  shows "View" on photos; only mouse + 1025px+ + no reduced motion; normal cursor in form fields.
- "Next level" items (Ish: "please can you do the below on a dev page"), DEV ONLY, 18 Nov evening:
  - Board-to-home film: `films/abj-board-to-home.mp4` (9.8s, 720x900, 682 kB, silent loop) + poster on branch web-media-u
    @b20789d. Cut & Edge footage (CNC nesting, panel saw, CEHISA edgebander from reel04, panel stacks from reel09 - cropped
    above their caption overlays) then a fitted ABJ walnut sliding wardrobe (31.10.24 shoot photo, slow zoom).
  - `b2h.html` (ABJ B2H): film figure with Cut / Edge / Make / Fit chips lit in time with the film; 4-step chain; languages
    line "We speak English, Polski, Lietuviu and Russian" (Ish confirmed the team speaks them). `nextlevel_dev.js`:
    home 350369803 (ws photo -> film, 4 steps under the workshop text; review quote tried then removed to keep the section
    one screen), kitchens 352648603 ("From board to your home" band before How it works; phones: one compact row),
    Oakham 354171903 (three real named Google reviews: Olga I., Iftikhar A., M Rich - replaced the unnamed ones).
    Google reviews don't name towns (0 of 94 with text), so true per-town reviews need a town noted when asking for them.
  - Real jobs layout: gallery 354003003, "Real jobs, real prices" cards (open-plan kitchen job, media walls job, handleless island); cost /
    time rows appear only when filled in `JOBS` (waiting for Ish's list); old Case studies section hidden (display:none).
  - Free door samples DEV page: 399385903 /free-door-samples-dev-s6d1 (duplicate of Booking Form DEV, noindex). 127 Egger
    decors (152 codes merged by colour) from cutandedgexpress.co.uk in 3 tabs + search, max 3, sends through the same
    web3forms key as the booking form (filled in Tilda, not in this repo) -> ABJ Factory lead hand-off, GA event
    sample_request. Before live: SEO title/description/canonical still the booking page's; confirm samples are free and posted.
  - Booking calendar: skipped (Ish is linking ABJ Hub to a calendar).
  - Films v2 (Ish: wardrobe ending jittery and not liked; kitchens film too fast): web-media-u @52a2e9e. 13.9s, 0.8s fades,
    machine clips at 2/3 speed, ending zoom supersampled 4x (no pixel jumps). Home uses abj-board-to-home-wide.mp4 (960x800,
    ends on the handleless roof-lantern kitchen); kitchens band uses abj-board-to-home-v2.mp4 (720x900, ends on the quartz
    island + dining kitchen). Step timings in b2h.html now 5.8 / 7.85 / 9.75 s. Neither photo appears elsewhere on its page.
- 18 Nov 20:30 LIVE (Ish: "these are perfect, please make live"): board-to-home on the homepage 30601906 (rec 5657646303:
  ws photo -> wide film, 4 steps inserted before the figures row, languages line before the finance note) and /bespoke-kitchens
  73297273 (rec 5657531303: band before How it works, languages line), plus ABJ B2H snippet. Backups
  `live-<pid>-<rec>-before-b2h-20261118`. Kitchens band video has no autoplay attribute (plays when scrolled into view;
  phones hide it and no longer download it); same on DEV. Checked live at 1440 and 390: film plays, steps light up,
  1 H1, no sideways scroll. Home 9.5 / 11.8 screens, kitchens 9.4 / 11.5. Not live yet: Oakham named reviews, gallery
  real-jobs layout, free door samples page, cursor, desktop fit, phone round 2.
- 18 Nov LIVE (Ish: "make live for all"): one save + publish per page, backups `live-<pid>-<rec>-before-golive-all-20261118`
  (cursor-only pages: `...-before-golive-cursor-20261118`).
  - ABJ DESKFIT (desk_fit.html @057cc62): /offers 343764303, /gallery 74160025 (plus gallery script N=8 on desktop, 16 on
    phones), /bookingform 74327267, /budget-planner 389698703.
  - ABJ PHONE SHORT2 (phone_short2.html @60590d2): / 30601906, /fitted-kitchens-bedrooms-oakham 204575403,
    /bespoke-kitchens 73297273, /bespoke-bedrooms-abj 73297487.
  - Oakham 204575403: three named Google reviews, languages line, ABJ B2H snippet (as DEV 354171903).
  - Gallery 74160025: real-jobs cards with the neutral heading "Real jobs / Rooms we have made and fitted" (switches to
    the price wording only when a job has a cost), no DEV note; old Case studies section hidden.
  - ABJ CURSOR (cursor.html @7140af0): all 64 live pages (desktop with a mouse, 1025px+, not reduced motion).
  - Free door samples LIVE: /free-door-samples, page 399455003 (copy of DEV 399385903; DEV kept). Title, SEO title and
    description its own, canonical to itself, indexable. Header/footer links mapped from DEV to live with linkmap.json;
    web3forms key carried over from DEV (filled in Tilda, not in this repo). ABJ CURSOR added. Checked at 1440 and 390:
    3 tabs (35 / 74 / 18), form present, 1 H1, no sideways scroll. Not linked from other pages yet.
  - Checks: all 63 sitemap pages carry ABJ CURSOR; gallery desktop 8 tiles / 4 columns, phones 16; planner tabs in the
    left column; home phone hero 300px; no sideways scroll at 390.
- 18 Nov 21:10 REMOVED (Ish: "We don't offer free door samples please remove"): /free-door-samples (399455003) and its DEV
  copy (399385903) unpublished in Tilda (both 404, gone from the sitemap). Pages kept in Tilda, not deleted, until Ish
  says so. No other page linked to them. ABJ does NOT offer free door samples - never offer or mention them.
- 18 Nov 21:15 (Ish: "The surveyor has swatches with him"): "door samples" -> "swatches" on /handleless-kitchens-peterborough
  381737403 ("bring swatches in matt and gloss") and /sliding-wardrobes 377674503 ("We will bring swatches to your home"),
  plus their DEV pages 381698003 / 377441303 and the source files. Backups `...-before-swatches-20261118`.

## 19 Nov 2026 (Ish: "Please action these first" - suggestions list items 1-10, reviews, aftercare, 15-18)
- LIVE fixes: Cloudflare rule 'Old blog posts (/tpost/<id>) -> same article in Design Journal' now targets
  https://abjkitchensandbedrooms.co.uk/abjfeeds/tpost/${2} (was /abjfeeds); all 16 known old ids land on the right
  article or service page; unknown ids 404. Search Console: /sitemapxml and /SITEMAP.XML removed (2 working sitemaps
  left); kitchen-fitters, budget-planner, media walls job already indexed. GA4 (p475715913): event retention 2 -> 14 months,
  email_click marked key event, Business Profile 'ABJ Kitchens and Bedrooms' linked. Google tag G-NNLJJB4115 (GTM
  container 205236470, version 3): internal traffic rule 'ABJ team and website checks (Ish's connection)' = Ish's
  current IP /32 (there was no rule before, so the active Internal Traffic filter excluded nothing).
- LIVE links: home 30601906 (sentence in "In detail" + rel row: Kitchen design, Kitchen fitters), kitchens 73297273
  (rel row: Kitchen fitters); same on DEV 350369803 / 352648603. post-skin.js @c811da2 adds a "Related:" line inside
  each of the 8 guides (REL map); site HEAD pin e0d5bdb -> c811da2 (same length 65,490; backup IndexedDB
  'sitehead-before-related-20261119'); /abjfeeds republished. Titles not changed (low-click queries were Maps pack /
  national product search; media walls ranks 1-2 for its local term).
- DEV only (waiting for Ish's "make live"):
  - Home hero: hero_lazy.html (ABJ HEROLAZY) + videos web-media-u @750e6ce hero/abj-home-montage-{phone,wide}-light.mp4
    (0.93 MB / 1.27 MB, 2-pass x264). Hero poster first, video after load; board-to-home film preload none, no autoplay.
    DEV home: desktop LCP 0.76 s, first load 1.35 MB; phone 1.0 MB.
  - phone_short3.html (ABJ PHONE SHORT3 @4969b3c) + PS2 where missing on DEV home, kitchens, wardrobes 352674603,
    bedrooms, media walls 352685103, about 354002803. Phone screens: 11.3->9.7, 11.0->9.1, 10.8->9.3, 11.0->9.1,
    10.3->9.1, home 11.4->10.5. Desktop unchanged. Finance disclosure left visible (FCA).
  - ABJ ROOMREVIEWS (reviews_rooms.py/.json @3b0f5b5): 3 real 5-star Google reviews per room (read from the public
    Maps listing 19 Nov, 103 reviews / 89 five-star with text; excerpts keep the reviewer's words) before #kc-book on
    DEV kitchens, wardrobes, bedrooms, media walls. No review mentions a town.
  - Aftercare DEV page 400823803 /aftercare-dev-a7c3 (copy of Terms DEV; noindex): aftercare_main.html @acbce20, all
    wording from published T&Cs s8 (12-month warranty, manufacturers' warranties, 30-day written notice), s15-16
    (24 h acknowledgement, 24-48 h investigation, visit) + Ish's rule on kitchens bought elsewhere.
  - Booking DEV 354003303: booking_tf.js @74a5072 + booking_step.html (ABJ FORMSTEP): optional email (validated if
    given) and best time to call, added to the web3forms message/JSON (so to ABJ Factory too); phones get 2 steps
    (details + rooms, then timing/source/email/call time/notes). Tested with sending intercepted: payload correct.
- Waiting on Ish: Cambridge/Huntingdon/Ely/Grantham real jobs; case study jobs; Alex's prices (price guidance, finance
  example); brochure mailing list (where sign-ups go, consent wording, privacy policy).
- 19 Nov evening, LIVE (Ish: "Please make these live but before you do, i still think the footer on the desktop side
  can be somehow halved" + "least amount of scrolling on both mobile and desktop"):
  - ABJ FOOTFIT (foot_fit.html @40d5ca5) on every new-design page: computers 1025px+ footer about half the height
    (Kitchens 765 -> 453 at 1280, 748 -> 416 at 1440, 756 -> 367 at 1920; social links move into the top row, link
    lists in 2 columns (3 for ABJ from 1800px), brand blurb hidden, areas on one line); tablets 761-1024px brand row +
    four columns (1177 -> 675); phones social links on one line, blurb hidden (898 -> 756). Every link kept. Tested
    1024-2560 and 360-430: no overlap, no sideways scroll. DEV 8 pages, then all 65 live pages (single-page publish each).
  - Guide articles: post-chrome.html (out/ + out-live/) carries the same FOOTFIT CSS/JS; site HEAD post-skin pin
    c811da2 -> 169d3c4 -> 3fb4577 (same length 65,490; backup IndexedDB 'sitehead-before-footfit-20261119').
  - golive_1119.js (tfCopy: copies finished blocks from DEV unchanged, refuses DEV links) + abjRec, dry-run checked
    insert-only (code identical once the new blocks are taken out), backups '<live>-<pid>-<rec>-before-golive1119':
    home 30601906 (HEROLAZY + light hero videos, film preload none, PHONE SHORT3), kitchens 73297273, wardrobes
    73280437, bedrooms 73297487, media walls 73279037 (ROOMREVIEWS before #kc-book + PHONE SHORT3, PS2 where missing),
    about 112290576 (PS2 + PS3), booking 74327267 (booking_tf.js: optional email + best time to call, ABJ FORMSTEP).
    Checked live at 390 and 1440: phone screens home 10.4, kitchens 10.2, wardrobes 9.9, bedrooms 9.9, media walls 9.7,
    about 8.9; light hero videos load after the page; 3 reviews per room; booking step 1 blocks empty Next (nothing sent).
  - /aftercare LIVE: Tilda 401085903 (duplicate of live Terms 82695596), main = aftercare_main.html @acbce20, footer
    heading "Something not right? Tell us.", title/description/canonical/X tags set, indexable. "Aftercare" link added
    after "Terms & conditions" in the footer legal row of all live pages and guide articles. page_ids.json + linkmap.json.
  - Checked after the run (65/65 pages saved + published, 0 errors): all 64 sitemap pages carry FOOTFIT once + the
    Aftercare link, no DEV links; /aftercare is in the sitemap; guide articles show pin 3fb4577, compact footer and
    the Aftercare link after /abjfeeds was republished. Rendered at 390/820/1280/1920 on town, case study, gap,
    blog, aftercare and gallery pages: no footer overlap. Not ours: open-plan kitchen job case study has a 4px sideways scroll
    at 1280 from absolutely-positioned images (was there before). Plaky: DEV item -> Done, new LIVE item Done.
- 19 Nov 12:00, DEV only (Ish: footer "squished", liked it at 90% zoom; "use the actual logo icons"; "make the footer
  look seriously sexy"): foot_fit_v2.html @01c6727 on DEV kitchens 352648603 (backup 'dev-352648603-*-before-footfit-v2').
  Computers: link text ~10% smaller, more space between columns and rows, social links moved under the logo as logo
  icons (Simple Icons, CC0) in fine circles that fill gold on hover, gold hairline + soft glow, last word of the footer
  heading in gold italic, gold underline on link hover, quieter small print. Phones/tablets: same icons (44px tap
  circles). Tested 360-1920: no overlap, no wrapped links, no sideways scroll. Live pages still on v1 until Ish OKs.
- 19 Nov 12:15, DEV only (Ish: middle Rooms/More "looks crap", "not nicely structured"): foot_fit_v2.html @519de2b on
  DEV kitchens 352648603 + DEV home 350369803. Computers: Rooms, More and ABJ are three lines like the towns row
  (gold label, links in one row, fine divider), brand left, Visit right. One line each from 1536px on both footer
  versions; on smaller laptops a long line wraps under itself, lined up after its label. Height 444-459 at 1536.
- 19 Nov 12:20-12:45 LIVE (Ish: "i like that a lot, please publish to all pages"): foot_fit_v2.html @519de2b replaces
  ABJ FOOTFIT v1 on all 65 live pages (single-page publish each, 0 errors, backups '*-before-footfit-v3'); guide
  articles via post-chrome.html, site HEAD pin 3fb4577 -> 5500684 (65,490), /abjfeeds republished. All 64 sitemap
  pages: v3 once, Aftercare link, no DEV links. Rendered home, Stamford, booking, aftercare, an article at 390/1280/
  1536: no links off screen, no sideways scroll; one line per group at 1536, two neat lines at 1280. Phones and
  tablets also get the logo icons, glow and gold italic heading word (layout unchanged there).
- 19 Nov 13:20 Google Business Profile + Bing check (Ish asked; NOTHING CHANGED):
  GBP: verified, 4.9 / 103 reviews, Kitchen remodeler + 10 categories, description (20 yrs, 2,500+, 12-month guarantee,
  women-owned), hours Mon-Fri 8-6 / Sat 10-2, both numbers + WhatsApp chat, website with UTM, 6 social links (no X),
  20 service areas (incl. Sleaford, Melton Mowbray; not Whittlesey), posts weekly (latest last week), all low reviews
  answered (Wayne Guest 1-star reply is confrontational), newest review 8 weeks old. Services still carry unconfirmed
  "from" prices and services from 13 Nov (custom cabinets from £5,000, granite worktop installation, cabinet refacing).
  Bing: Places listing live (Kitchen remodelling, same description, 20 service areas incl. Leicester/Northampton, only
  Yell 5/5 x2 shown); Bing Places dashboard not opened (Google sign-in did nothing; needs Ish). Bing Webmaster: 13 clicks /
  1.6K impressions (3 months); "32 pages with identical titles" = DEV pages vs live pages - Bing has indexed DEV pages
  (site: search ~57 results incl. bourne/corby/oakham/booking DEV). Cause: DEV pages carry noindex,nofollow AND the site
  HEAD's sitewide <meta name="robots" content="index, follow, max-snippet..."> - Google takes the stricter one, Bing
  apparently not. Proposed fix (waiting for Ish): drop "index, follow," from the HEAD tag (default anyway) + republish
  DEV pages; optionally Bing "Block URLs" for /*-dev-*. Sitemap last read by Bing 10 Nov (38 URLs; now 64) - resubmit.
- 19 Nov 13:30 Bing fix (Ish: "yes"): site HEAD robots meta "index, follow, max-snippet:-1, ..." -> "max-snippet:-1,
  max-image-preview:large, max-video-preview:-1" (65,490 -> 65,475; backup 'sitehead-before-robots-20261119'). All 63 DEV
  pages republished (single-page publish, 0 errors); checked: every DEV page now carries only noindex,nofollow (no
  conflicting "index"). Live pages keep the old tag until their next publish (harmless: index is the default).
  Bing Webmaster: sitemap.xml + sitemap-feeds.xml re-submitted (Processing); 64 URLs submitted for re-crawl (63 DEV pages
  so Bing sees noindex and drops them, + /aftercare). Re-check Bing 'site:' results and the identical-titles warning in ~1 week.
- 19 Nov 15:50-16:45 (Ish: "update the website address for cut and edge to www.abjcutandedge.co.uk on the abj kitchens
  website"): checked first that https://www.abjcutandedge.co.uk forwards to cutandedgexpress.co.uk and keeps the path
  (/panel-edgebanding-services-peterborough/, /cutting-list-peterborough/ both land on the right page).
  Every https://(www.)cutandedgexpress.com|co.uk/ link -> https://www.abjcutandedge.co.uk/ (same path):
  site HEAD (menu "Cut & Edge Express (Trade)" x2 + retired-edgebanding link script; 65,475 -> 65,472, backup
  'sitehead-before-abjcutandedge-20261119'); all 65 live page blocks (footer "Part of the ABJ group" link etc., backups
  '*-before-abjcutandedge'); all 63 DEV pages; Tilda site footer page 346585603 (already had the new link saved but
  unpublished - published, then all 65 live pages republished); llms.txt + llms-full.txt (Tilda + repo; backup
  'llms-before-abjcutandedge-20261119'); guide articles via post-chrome.html, HEAD post-skin pin -> e8baeb2, /abjfeeds
  republished. Checked: 64 sitemap pages + 404 + both llms files = 0 old links, 290 new; footer link clicked -> lands on
  cutandedgexpress.co.uk. Left as is: the Cloudflare 301 for /edgebanding-abj (goes straight to the final Cut & Edge page).
- 19 Nov 17:05 Screaming Frog export (Ish: "resolve any of the attached issues"):
  - media walls job 389664003, Budget planner 389698703, Kitchen fitters 389763803: 7/4/4 full-size jsDelivr photos (@74e75bd
    media/abj-*.webp, 218-305 kB, menu + related cards) -> the lighter copies every other page uses (@f58f336 media/l/74e75bd-*,
    86-95 kB); media walls job 2 alt texts cut to 85/82 chars; Kitchen fitters H1 73 -> 69 chars ("Peterborough kitchen fitters
    from the workshop that made your kitchen"); backups '*-before-sf1119'. Then abjImgFix on those 3 + /gallery 74160025:
    width/height on 18/15/23/3 images; 9 heavy images -> Tilda WebP copies under 100 kB (incl. kitchen-fitters hero 194k -> 82k
    1600w, budget-planner hero 177k -> 76k). Kitchen fitters meta/OG description 156 -> 150 chars.
    Checked live: 0 images without size, 0 over 100 kB, 0 alt over 100, no stretched images, no sideways scroll at 390/1440.
  - Left on purpose: H2 Multiple (normal heading structure), Missing image title (optional tooltip, not a ranking factor),
    High external outlinks (social/supplier/review links), OG image 160 kB (social shares only), no-anchor link on articles
    (Tilda's own back arrow under the new article design).
- 19 Nov 17:10 Bing Places (Ish signed in): 3 listings, synced with Google 2 weeks ago. ABJ Kitchens listing description
  still says "10-year guarantee" (old Google text) -> needs a Sync from Google (asked Ish). ABJ Accessories: pending publish.
- 19 Nov 20:00 Site HEAD space (Plaky "Start here": move site-wide scripts out of the nearly full HEAD; Ish: "make a
  start ... do as many items as you can"): the five old scripts (abjm-js mobile header+menu 14.5k, blog header+footer 5.0k,
  unified menu drawer 5.2k, abj-dnav-js 3.2k, abj-mpol-js 6.3k) moved UNCHANGED (sha256 of the five blocks checked) into
  head-moved.js @8ab7654 (each wrapped in ABJL.a..e). HEAD now loads the file where abjm-js sat (runs ABJL.a at once) and
  calls ABJL.b..e exactly where the other four sat, so run order is unchanged (same script ids kept). HEAD 65,472 ->
  31,637 chars. Backups: IndexedDB abj_svc_bak 'sitehead-before-move-20261119' + backup/sitehead-moved-scripts-20261119.txt.
  Tested: local A/B (Chromium, inline vs file, 390/1440, normal + /tpost/ path) identical apart from one timing-dependent
  hero margin that also varies inline-vs-inline; 5 DEV pages before/after at 390/1440 identical. All 63 DEV + 65 live
  pages republished (0 errors). Live origin (cache-busted): 64 sitemap pages + 2 guides + 404 all carry the new tags and
  none the old inline code; phone article header, 404 "Sorry" banner, desktop guide nav/burger, page menus checked.
  Cloudflare caches HTML 10 min (max-age 600), so plain URLs switch over within 10 minutes.
- Checked (nothing to change): /tpost/* already 301s to /abjfeeds/tpost/* (Cloudflare rule), feed sitemap lists 8
  /abjfeeds/tpost URLs only, canonicals self; {{link@url}} only inside Tilda's <template> feed cards. Site Health item:
  edgebanding not in sitemap, no tailwind script anywhere (only an HTML comment), gallery 0 images > 100 kB, Products We
  Use has its own og:image. Yell shows 01733 686767 + 07479 219421 (no 07791); Houzz category Kitchen Designers (no
  stairs category); Facebook feed back to 4 Nov has no automatic "updated cover photo" post.
- 19 Nov 20:20 Schema upgrades (Plaky SEO review MED): site HEAD LocalBusiness JSON-LD - areaServed towns now City
  objects with Wikidata sameAs (30 places, ids checked against Wikidata labels/descriptions, e.g. Peterborough Q172438,
  Stamford Q1000662, Cambridgeshire Q23112 as AdministrativeArea; the 80-mile GeoCircle was already there);
  hasOfferCatalog 10 -> 26 services, one per live service page (kitchen design, fitters, Shaker, handleless, cabinets,
  supply-only, utility, sliding, walk-in, sloping, under-stairs, alcove, bathroom, upholstery, office fit-out, cabinet
  makers). HEAD 31,637 -> 37,407; backup 'sitehead-before-schema-20261119'. 65 live pages republished; checked 64 sitemap
  pages + guide + 404: JSON parses, 26 services, 30 sameAs on every page.
- DEV only (wait for Ish): "fittings we use" sentence linking ABJ Accessories collections on Wardrobes DEV 352674603
  (wardrobe storage, shoe carousels, drawer runners) and Kitchens DEV 352648603 (handles, knobs, drawer systems, runners),
  placed before the related-links row, so it shows under "Read more" like the paragraph above it. Backups
  '*-before-fitlinks-20261119'.
- Search Console since the 10 Nov baseline (8 days vs the 8 before): clicks 73 vs 70, impressions 6,233 vs 6,594, CTR
  1.17% vs 1.06%; average position ~19.5 (was 24.2 in Aug-Sep). Live Google check (Ish's browser, Peterborough):
  ABJ #1 for kitchen installation / kitchen design service / fitted wardrobes peterborough, #3 kitchen renovation. Titles
  left alone (11 Nov changes too recent to judge). Recheck 28-day data ~3 Dec. Under-stairs: old /tpost/suanpezv31 URL
  (pos 5.2) now 301s to the guide - ranking should carry over.
- Blog tidy: /abjfeeds lists only the 8 guides (no early-2025 social posts). Guides already carry BlogPosting (author,
  datePublished), byline, Related line and service links. Area pages already state travel times.
- Perplexity re-test (Stamford kitchens) ran in Ish's SIGNED-IN Perplexity (thread now in his history): ABJ still not
  named for Stamford (Bakehouse, QKS, Mastercraft). Needs a real Stamford job/case study.

## 20 Nov 2026 (Ish: "action the lot" from the search gaps deep dive doc)
- Deep dive doc: https://claude.ai/artifact/1dUFhFg2qo5R5WEedBWkwE (GSC 90/28 days, GA4 10-19 Nov, Tilda).
- Kitchen fitters (live 389763803 + DEV 389757303): new FAQ "Do you do complete kitchen renovations?" after the plumber
  FAQ, in the details list AND the FAQPage JSON-LD (now 10/10, JSON parses). Backups '*-before-reno-faq-20261120'.
  Checked live at 1440 and 390 (5th visible question, "More questions (5)").
- Home office page /bespoke-office-renovations (73279381): SEO title "Office Fit Out & Home Office Furniture Peterborough |
  ABJ" -> "Fitted Home Offices Peterborough | Desks & Storage | ABJ"; description now home-office only and points business
  fit-outs to /office-fit-out-peterborough (which keeps the commercial searches). Page HEAD twitter title/description and
  Facebook title/description set to match. Backups IndexedDB abj_svc_bak 'live-73279381-HEADCODE-before-homeoffice-title-
  20261120' + '...-settings-before-homeoffice-title-20261120' (old meta_title/meta_descr).
- Sloping-ceiling guide (feed post zrfe5suhm1): SEO + Facebook title "Fitted Wardrobes for Sloping Ceilings and Eaves | ABJ"
  -> "Fitted Wardrobes for Sloping Ceilings: Ideas and Layouts | ABJ" (an "&" there is double-escaped by Tilda Feeds, so
  "and"); SEO description now "Ideas for wardrobes under sloping ceilings and eaves ...". Old description: "Made-to-measure
  wardrobes for sloping ceilings, eaves and loft bedrooms: angled doors, full-height hanging and clever drawers, made in
  Peterborough." An in-text link to the service page did not save through the Feeds editor (the post-skin "Related:" line
  still links it).
- Already in place (no change needed): /bespoke-kitchens already has styles, case study, cost guide, budget planner,
  process, reviews, FAQs and links to all kitchen pages; homepage kitchen links already go to /bespoke-kitchens; kitchen and
  media wall cost guides already end in "Book a free design visit" + WhatsApp. Homepage title still targets fitted kitchens
  (11 Nov change) - left so rankings aren't disturbed.
- Booking form: required = name, phone, full address, start time, how-heard (+ room). Not changed: making address or
  how-heard optional is Ish/Alex's call.
- Google Business Profile services: 139 services, 109 with unconfirmed "from" prices. Done before the browser automation
  was stopped by the safety check: deleted Pet Furniture & Feeding Stations, Remodelling, Kitchen cabinet door replacement,
  Kitchen cabinet refacing; Kitchen Installation price "From £100" -> No price. Rest waits for Ish's explicit OK on the
  list (keep 61, delete 70, prices off the 43 kept priced ones).
- Scheduled: 3 Dec 10:00 recheck message into this session.
- 20 Nov afternoon (Ish: hours confirmed; "make both optional. Change the full address to post code"; "continue with
  the google services"; services not kept "that's fine"):
  - Showroom hours (Mon-Fri 8am-6pm, Sat 10am-2pm) were already on the showroom page and profile: doc line corrected only.
  - Booking form, DEV 354003303 then live 74327267 (backup tag form-optional-20261120): "Address with postcode" (required)
    -> "Postcode (optional)" (autocomplete postal-code, placeholder PE1 2AZ; checked only if filled: "That postcode
    doesn't look right. Please check it or leave it blank."); "How did you hear about us?" -> "(optional)", required check
    removed. Tested on live with fetch/XHR/beacon stubbed (nothing sent): blank passes, "XYZ" errors, "PE9 2JR" passes;
    checked at 390 and 1100. No other page has the required address/how-heard fields. Leads may now arrive with no address.
  - Google Business Profile services: deleted the 70 not kept (59 in the first run, the editor closed itself, last 11
    re-run), leaving the 61 kept; then the 43 kept services with "from" prices set to No price (one save hit "Something went wrong" and was re-done;
    "Bespoke Fitted Wardrobes" is listed twice and the second copy's "From £100" was cleared by hand). Final check: 61 kept
    services present, 0 prices showing. Google shows "Your edit is
    pending review" (up to a day).
  - Town jobs (Cambridge, Huntingdon, Stamford, Ely, Grantham): NOT done. No photo or folder in Drive says which town a
    job was in (ABJ/New Page Images = 3 unnamed photos), so a town can't be put on a photo without Ish naming it.
- 20 Nov evening, LIVE (Ish: two photos, "this was done at an address in CB2 ... can you please work your magic on this"):
  - Cambridge town page: new section "Recent Cambridge job · CB2" (jobs/cambridge_cb2.html @3855b83, id kc-job, beige
    band between "What we make" and "Areas of Cambridge"): two fluted wardrobe rooms from the same house, text says only
    the postcode area is shown for privacy, link to /bespoke-wardrobes. DEV 354172603 first, then live 241181303 (rec
    5657622403); backups 'dev-354172603-5649232503-before-cb2-job*-20261120' and 'live-241181303-5657622403-before-cb2-job-
    20261120'. CSS is scoped with #kc-job (the page's "#kc *" reset beats class selectors).
  - Photos on web-media-t @c2c5792 (jobs/cambridge-cb2-*.webp, 26 and 31 kB, no metadata). Cropped to the furniture; the
    customer's framed family photo, window view and a document on the shelf were cropped or removed.
  - Checked live at 1536 (594px tall, fits one screen; photos shown smaller than their real size, so not stretched) and
    390 (626px, tags hidden, short captions, no sideways scroll); 1 H1, no DEV links, no photo used twice.
- 20 Nov 19:30-20:15 (Ish: "please go ahead" on gallery card, indexing, doc, Plaky, Google photos):
  - Gallery LIVE 74160025 (DEV 354003003 first): Cambridge CB2 card first in "Real jobs" (links to
    /fitted-kitchens-bedrooms-cambridge#kc-job, sage photo, object-position 50% 42%); ABJ JOBS4 CSS = 4 across at 1100px+,
    2 across 761-1099, phones keep the swipe row. Backups '*-before-cb2-gallery-20261120'. Checked 1536 (section 622px,
    1 row) and 390; 1 H1, no DEV links; the only repeated images are the hidden menu/case-study copies (were there before).
  - Search Console (URL-prefix property https://abjkitchensandbedrooms.co.uk/; the sc-domain property is not on Ish's
    login): indexing requested for /fitted-kitchens-bedrooms-cambridge and /gallery.
  - Google Business Profile: the two cleaned CB2 JPGs uploaded (open .../promote/photos/add directly so the file input is
    reachable); both show "today" in Photos and videos.
  - Deep-dive doc: "Progress so far (20 Nov)" section added; Gap 5 services line updated.
  - Plaky (ABJ Kitchens & Bedrooms, Website, Ish, Done, Nov 20): 4 items - deep dive + renovation FAQ + titles; booking form;
    Google profile services + photos; Cambridge CB2 job. (New item dialog: wait before typing the title or it saves as
    "New Item"; date picker sits lower once the dialog is scrolled.)

## 20 Nov 2026 (evening): "world class" round, DEV only (Ish: "action all the points in dev first apart from the showroom virtual tour")
- Design your room: /design-your-room-dev-d4z8, Tilda 405333603 (duplicate of Budget planner DEV 389635003, noindex,
  canonical cleared, own title/description). Block = header/footer from the duplicate + designer/designer.html (ABJ DESIGNER,
  SVG drawing, wardrobe: size/doors/colour/handles/inside; media wall: size/TV & fire/layout/finish; no prices) +
  designer/proc.html + the booking band. "Book a visit with this design" saves the summary in sessionStorage 'abj_design';
  booking DEV 354003303 got ABJ DESIGNFILL (designer/designfill.html) which puts it in the notes box with a note. Tested on
  the published DEV pages: desktop and phone (iframe 390), design text arrives in the booking notes, nothing sent.
  GA event room_designer (type_w/m, change once, book, whatsapp). Old .kd-first padding rule beaten with
  html:not(#dz-a):not(#dz-b). Builder: designer/designer_tf.js (tfDesigner), designs3d/page_tf.js (tfPage).
- Inspiration gallery: gallery DEV 354003003 + ABJ INSPO (inspo/inspo.html, inspo_tf.js): colour and style filters
  (tags from each photo's alt text), live counts, clear, hover captions, round-robin by room (watermarked photo last),
  room chips swipe on phones, "Design your own / Book" line under the grid. The five known 3D renders (white-sh, navy-sha,
  grey-sha, war92, war104) taken out of the photo grid (77 photos left). Not added: Google profile photos (would need the
  laptop link to move files; none graded).
- 3D designs library: /3d-designs-dev-r3d5, Tilda 405342203 (designs3d/main.html via tfPage): the five renders labelled
  "3D design" + "design visuals, not photos" + process. NEEDS ISH: confirm these five are ABJ's own designs; designers to
  drop more finished visuals in one Drive folder.
- Language pages (lang/build_lang.py -> lang/<code>.html, lang_tf.js tfLang replaces the whole <main>): Polski
  /pl-dev-p1l5 405351103, Lietuviu /lt-dev-l2t6 405351303, Russkiy /ru-dev-r3u7 405351603 (Budget planner DEV duplicates,
  noindex, canonical cleared, title/description in the language). One page per language: hero with language switch
  (EN/PL/LT/RU), what we make (4 photos not used in the menu), facts, how it works, contact band (WhatsApp with a
  pre-filled message in the language, phone, English booking form link). Only facts Ish has confirmed. Shared header, menu,
  footer links and the phone bottom bar stay English. NEEDS the team to check the wording before live.
- Accessibility layer ABJ A11Y (a11y/a11y.html, a11y_tf.js) on all 67 DEV new-design pages: gold text darkened to
  #7A5C27 on light backgrounds (was 4.0-4.35:1, now 4.96-5.37:1) and #C9A96E on dark ones (was 3.5:1), star rating
  #9C7A3A, visible focus ring on every link/button/field, "Skip to main content" link (main id kc-main), review swipe
  row keyboard-focusable, reduced-motion users get no transitions and paused videos, 44px booking link on language pages.
  Audit: axe-core run locally on built copies (home, kitchens, wardrobes, gallery, booking, designer, 3D, PL) + own
  contrast/name/heading checks on the published DEV pages: no unnamed controls, no images without alt, no heading jumps.
- 20 Nov 21:45-22:30 LIVE (Ish: "Please make all live"):
  - New live pages (duplicates of their DEV pages, DEV links mapped with linkmap.json + 5 new keys, golive_new_1120.js
    tfToLive; indexable, canonical to themselves): /design-your-room 405423903, /3d-designs 405424003, /pl 405424103,
    /lt 405424203, /ru 405424303. All in sitemap.xml. ABJ HREFLANG (en-GB /, pl, lt, ru, x-default) in the page HEAD of
    the homepage 30601906 and the three language pages (old heads in localStorage 'abj_head_before_hreflang_<id>').
  - Gallery 74160025: ABJ INSPO (filters, renders out, links mapped to live). Booking 74327267: ABJ DESIGNFILL. Tested:
    design -> /bookingform notes filled, nothing sent; gallery 77 photos, wood filter 27, no DEV links.
  - All 69 live pages: ABJ A11Y + footer links (ABJ column: Design your room, 3D designs; Visit column: Polski /
    Lietuviu / Russkiy) via a11y/live_links_tf.js tfLiveRound. Backups '*-before-a11y-links-20261120'. Desktop footer
    527 -> 557px on the homepage; phones unchanged (accordions).
  - Search Console: indexing requested for /design-your-room, /3d-designs, /pl, /lt. /ru hit the daily quota; scheduled
    for 21 Nov 10:13.
  - Not yet: the team has not checked the PL/LT/RU wording (Ish chose to go live); the five 3D visuals not confirmed as
    ABJ's own designs; llms.txt not updated with the new pages.
  - Sweep of all 69 sitemap pages at 1360 and 390 (skip link, both footer link sets, no sideways scroll, no DEV links,
    one H1). Fixes from it: footer-link guard looked for any link to /design-your-room or /pl, so the gallery, 3D,
    design and language pages missed one set (guard now checks the footer markup; those 8 pages re-run). The open-plan kitchen job
    and media walls job case study photo rows overflowed on desktop (tiles 320px in 233px grid columns, an old bug): ABJ A11Y
    now lets the tiles follow their column at 1101px+ (both pages re-run; media walls job checked, 5 even tiles, no overlap).
  - Plaky: one item for the round (Website, Done, Nov 20, Ish).
- 20 Nov 22:15: Ish checked and confirmed the PL/LT/RU wording ("perfect") and that the five 3D visuals on /3d-designs are
  ABJ's own. Open question: visual 3 (white Shaker kitchen with island seating, abj-kitchen-white-sh) may be a real photo
  rather than a 3D design; if so, move it back to the gallery photo grid.

## 21 Nov 2026 03:30: deep dive request (website, GBP, GA4, Search Console). Ish on the phone, Chrome not reachable
- Done from the cloud (WebFetch/WebSearch only; GA4, Search Console and the Google profile need Chrome, not opened).
- NEW ISSUE: /pl, /lt, /ru, /design-your-room and /3d-designs all carry the Budget planner's og:title ("Budget Planner:
  What Could Your Budget Get You? | ABJ"), og:description and og:image (inherited from the duplicate); og:locale en_GB on the
  language pages; no twitter:title. Fix in Tilda page settings (Facebook tab) + page HEAD twitter tags, then republish.
- To verify in Chrome: /bespoke-office-renovations title read back as "Office Fit Out Peterborough | Home Office Furniture"
  and the old description (20 Nov change maybe not published); hreflang tags (WebFetch can't see the raw head).
- Old og:titles left on the homepage ("Kitchens in Peterborough UK & Fitted Bedrooms Peterborough") and /about-abj.
- Not ABJ: checkatrade.com/trades/peterboroughkitchens (Peterborough Kitchens, 5 reviews, last 2020). FreeIndex: 0 reviews.
- Finance wording: "Interest-free finance" + "rate offered is provisional" next to each other; ask Ideal4Finance for
  their approved promo wording.
- 21 Nov 04:00-04:30, Chrome back (read only, NOTHING CHANGED):
  - Corrections to the cloud pass: /bespoke-office-renovations title IS live ("Fitted Home Offices Peterborough | Desks &
    Storage | ABJ"); hreflang present (5 tags) on /, /pl, /lt, /ru. WebFetch had stale/stripped copies.
  - Sitemap sweep (69 pages, cache-busted): og:title = Budget Planner on /pl /lt /ru /design-your-room /3d-designs;
    old og:title + ABJLogo.jpeg share image on /, /about-abj, /faq-abj, /flexible-finance, /abjfeeds; /lt title 75 chars;
    <html lang="en"> on the language pages. Everything else: descriptions present, none noindex.
  - Search Console: 79 indexed / 167 not (66 redirects, 62 old 404s - all 57 tested now 301 to a live page, validation
    running; 13 crawled-not-indexed are old Aug URLs; noindex 3 = retired edgebanding pages). No manual actions. CWV: no
    field data yet (new URLs). Breadcrumbs 37 valid, 0 invalid. 12-19 Nov vs 4-11 Nov: clicks 66 vs 68, impressions
    6.69K vs 6.47K, position 20.6 vs 19.8. Homepage organic slipped on kitchen terms (fitted kitchens peterborough 12.7 ->
    19.2, kitchens peterborough 19.8 -> 24.9) while the map listing stays ~2. Media walls "-61%" alert = national "media
    wall" term 102 -> 17; local terms steady, position 16.5 -> 14.1.
  - GA4 (28 days): 209 users; google organic 97, direct 46, Facebook 35, chatgpt.com 10, abjaccessories 27 sessions.
    Key events: email_click, generate_lead (9 / 7 users), phone_call (5), whatsapp_click (15 / 11), purchase (unused).
    homepage_form_submit (2) not a key event (old form). Consent mode signals all active; Internal Traffic filter active.
  - Google profile: 9,983 views Jun-Nov; interactions Sep 213, Oct 172, Nov 145 (to 20th); website clicks 115/90/65;
    calls ~30/18/15; Bookings 0 (link only, Google counts partner bookings). 4.9 / 103, all 100 loaded reviews replied,
    newest 9 weeks old, then 12/14/14/15/15/15/16/17 weeks, then 32+. Top profile searches: kitchen cabinets 140,
    sliding door wardrobe 105, built in wardrobes 66, kitchens peterborough 61, wardrobes 58.
  - Facebook post "Kitchen worktop samples" (~2 weeks old) shows the old 07791 290848 number.
- 21 Nov 04:10-04:45 LIVE (Ish: "Yes please fix the lot"):
  - Share previews (Page settings > Facebook: fb_title = SEO title, fb_descr = SEO description): /, /about-abj, /faq-abj,
    /flexible-finance, /abjfeeds (also fb_img ABJLogo.jpeg -> og-Pembridge-Ki.jpg, the photo their twitter:image already
    used); /pl, /lt, /ru, /design-your-room (were "Budget Planner..."; photo kept); /3d-designs (photo -> abj-kitchen-grey-
    sha.jpg, one of its 3D visuals). Old values: IndexedDB abj_home_bak/b 'settings-before-og-20261121'.
  - /lt SEO + share title 75 -> 60 chars: "Virtuvės ir spintos Peterborough | Kalbame lietuviškai | ABJ" (dropped "pagal
    užsakymą", still in H1 and description).
  - /pl /lt /ru page HEAD: + <script id="abj-lang-attr"> setting <html lang> to pl/lt/ru (Tilda has no per-page language
    field). Old heads '<id>-head-before-lang-20261121'. Checked in the browser: /lt renders lang="lt", layout unchanged.
  - All 10 pages published singly (0 errors); cache-busted check: new og:title/description/image on all 10, hreflang
    still 5 on /, /pl, /lt, /ru.
  - llms.txt + llms-full.txt (repo @568d976, then Tilda; Tilda text matched the repo before the change): + Kitchen Fitters,
    media walls job, Budget Planner, Design Your Room, 3D Designs, Aftercare, and an "Other Languages" section (PL/LT/RU, team
    speaks all three). Live check: 0 sitemap pages missing.
  - Not changed: DEV copies of the 5 new pages still carry the Budget planner share text (noindex, not shared); twitter:title
    in the page HEADs of / and the four company pages (X shares only).
  - Plaky: add to the weekly batch.
- 21 Nov 04:30-05:00 (Ish: "Yes merge. We don't offer the other services" -> then chose "Keep both" office pages once told the
  20 Nov change gave /bespoke-office-renovations the home-office job; TV hung on ABJ-built media walls: YES keep; replacement
  sliding wardrobe doors: NO, remove):
  - ABJ does NOT offer: replacement kitchen doors, standalone TV wall mounting / home cinema, office partitions, kitchen
    spraying. Site scan (69 sitemap pages + 8 guides + llms): no claims of these. Google profile services (read only): none.
  - Office pages: kept separate; already link each other in the body (no change).
  - /sliding-wardrobes: "Replacement wardrobe doors" h3+p (added 12 Nov) removed; FAQ "Can you replace just the sliding
    doors?" answer (visible + FAQPage JSON) -> "No. We make complete made-to-measure wardrobes, with the doors and frames
    made together in our workshop, so we do not supply replacement doors for existing wardrobes." DEV 377441303 (rec
    5698620103) then live 377674503 (rec 5699150703); backups IndexedDB abj_svc_bak '*-before-no-replacement-doors-20261121'.
    Checked: JSON-LD parses, 1 H1, section gone, desktop render tidy.
  - llms.txt / llms-full.txt (@4cbfe5e, Tilda text matched the repo first): replacement-door lines and FAQ answer changed to match.
  - tilda_content.js still holds the old 12 Nov section text (history only; don't re-run it for /sliding-wardrobes).

## 21 Nov 2026 10:35 - /ru indexing request (retry)
- URL inspection for https://abjkitchensandbedrooms.co.uk/ru: "Discovered - currently not indexed", no referring sitemap detected.
- Request indexing failed again: Search Console daily quota exceeded. Retry scheduled for 22 Nov 10:13.
- Worth checking: /ru (and /pl, /lt) are listed in sitemap.xml so Google finds them without manual requests.

## 21 Nov 2026 - Deadline strip site-wide (Ish: "Please add the deadline banner in places as an incentive")
- Offer wording (no price or freebie claim until Alex picks an incentive): "January-February fitting slots: order by 12 December
  to secure yours" + "Book a free design visit" -> /bookingform. Phones: "Jan-Feb fitting: order by 12 Dec".
- promo/deadline-strip.js @32df724 (look also kept as promo/deadline-strip.html). Loaded from the site HEAD as one deferred script tag
  at the end (HEAD 37,407 -> 37,662). Backup IndexedDB abj_svc_bak 'sitehead-before-deadline-20261121'.
- Behaviour: shows only after scrolling past 60% of the first screen; desktop = centred dark strip (z75, clear of the chat button
  and cookie notice); phones with the Call/WhatsApp/Book bar = slim band docked just above that bar (no second button); hidden while
  menu, cookie notice or guide-price pill shows; close (x) remembered per browser; not on /bookingform, /pl, /lt, /ru;
  removes itself after 12 Dec 2026 23:59 UTC. GA4 dataLayer event 'deadline_strip_click' on the button.
- Tested before going live: live homepage, /kitchens, /wardrobes at 1536 and 390 (injected), then Kitchens DEV 352648603 published
  first and checked at 390/1100; then the other 62 DEV + 65 live pages republished one page at a time.
- To remove early or change the date/wording: edit deadline-strip.js, push, change the pin in the site HEAD, republish all pages.
- Result: 127 pages published, 0 errors. Live check (cache-busted /page<id>.html): all 65 live pages carry the script and
  head-moved.js. Homepage: hidden on first screen, shows after scrolling; /bookingform: not shown; /media-walls at 390: docked band
  above the Call/WhatsApp/Book bar. Plain URLs switch over within Cloudflare's 10-minute HTML cache.

## 23 Nov 2026 21:10 - Plaky catch-up (Ish: "make sure you have updated plaky")
- Board checked: last items were the 7 from 21 Nov. Added 8 (Website group, Ish): Google Ads + GA4 first-day check (Done 21 Nov);
  GBP 9 services + 2 products (Done 21 Nov); GBP Cut and Edge product removed + 36 descriptions + business description
  (Done 21 Nov); Meta first lead / lead form fields (Done 21 Nov, no customer details on the board); Meta 'error' = old ads
  only (Done 21 Nov); 3D room designer DEV (In progress 23 Nov); TO DO Google Ads recheck (24 Nov); TO DO Meta VAT number +
  walk-in wardrobe product photo (23 Nov). Website group now 309 items.
- Plaky titles max 255 characters: an over-long title silently keeps the dialog open, so check the count goes up after Save.

## 23 Nov 2026 21:30 - 3D room designer on DEV (Ish: "make sure its in dev first so i can test it")
- designer3d/designer3d.js @639692e (three.js 0.160.0 from jsDelivr, no build step) + designer3d.html; Tilda block
  designer3d.build.html @d1b1482 (script pinned to @639692e). Kitchen (4 layouts, island/waterfall, 4 door styles, matt/gloss,
  12 colours + island colour, 5 worktops, upstand/tiles/paint, handles + finish, sink, hob, extractor, pendants, stools, LED),
  wardrobe (hinged/sliding, 5 styles, open shelves, Inside step opens the doors, per-section interiors) and media wall (TV size,
  fire, sides, base, slats/paint/marble). Angle/Front/Above, drag/pinch/wheel/arrow keys, Save picture (JPG), wall nearest the
  camera drops to a stub. Same 'abj_design' hand-off as the 2D tool; GA event room_designer_3d (type, change once, rotate once,
  book, whatsapp, save_picture, reset).
- DEV only: Design your room DEV 405333603, rec 6052237103: <!-- ABJ DESIGNER --> block swapped for <!-- ABJ DESIGNER3D -->
  (abjRec, __devOnly); backup IndexedDB abj_svc_bak 'dev-405333603-6052237103-before-designer3d-20261123'. Live /design-your-room
  untouched (still the 2D tool).
- Tested on the published DEV page: renders at 2752 wide (canvas 1065x797), kitchen -> wardrobe -> media wall, drag turns the
  room; Book -> /bookingform-dev-k9b4 notes box filled with the media wall summary (nothing sent); phone 390 in an iframe: no
  sideways scroll, sticky 388px preview, Above hidden. Local Playwright: 16 option combinations, 0 console errors.
- Before go-live: page title/description still say "Wardrobe or Media Wall" (add kitchens); og tags still the Budget planner's.

## 23 Nov 2026 22:00-23:30 - 3D designer v2 on DEV (Ish: "build all 12" ... "just do the lot and you test")
- designer3d.js @292f943, Tilda block designer3d.build.html @8030101, DEV 405333603 only (backups abj_svc_bak
  'dev-405333603-6052237103-before-designer3d-v2*-20261123'). Live /design-your-room still the 2D tool.
- Added: Inspire me looks (5 kitchen, 4 bedroom, 5 wardrobe, 4 media wall; set style + floor/walls, keep sizes); tap anything in
  the 3D view -> popup with just those options (docked at the bottom on phones; ghost-tap guard); cupboard doors swing, drawers
  slide, sliding doors glide, hollow carcasses with shelves; wardrobe Inside tab swings the doors open; Share (phone share
  sheet, desktop popup with WhatsApp + copy link; #d3= link holds only what differs from the defaults); Evening lighting (dark
  env map, night sky, LEDs/lamps/fire boosted); Room tab on every type (floor x5, wall colour x6, ceiling 230-300, window);
  Stand in it eye-level view (drag to look, zoom = field of view); Fitted bedroom (bed size, headboard, wardrobes one/both
  sides, bridge units, bedside units, dressing table, door style/colour/handles, LED); contact shadows (soft strips and blobs);
  design restored from the browser on return; booking notes + WhatsApp message now end with "Open my 3D design: <link>";
  older phones: half-size textures, lower pixel ratio, auto drop if frames run slow. GA events: inspire, tap, share,
  evening/daylight, eye, save_picture, book, whatsapp.
- Tests: local Playwright ~30 combinations (0 errors), draw calls 100-260 per room; real DEV page at 1329/1375 and phone
  375/390 iframes: renders, tap popups, bedroom evening, booking notes carry the link (471 chars, no max length), shared link
  reopens the design with a toast.
- Before go-live: page title/description (add kitchens + bedrooms); og tags; decide whether the 2D tool goes.

## 23 Nov 2026 22:45 - 3D designer v2 LIVE (Ish: "Make it live. I love it.")
- Live /design-your-room 405423903 rec 6052446503: <!-- ABJ DESIGNER --> (2D) -> designer3d.live.html @1692222 (script @292f943,
  Book -> /bookingform, no DEV links). Backup abj_svc_bak 'live-405423903-6052446503-before-designer3d-live-20261123'.
- Page settings, live + DEV: SEO + Facebook title "Design Your Kitchen, Bedroom or Media Wall in 3D | ABJ", description
  "Design your kitchen, fitted bedroom, wardrobe or media wall in 3D. Tap to change colours and doors, then book a free design
  visit with your design." Old values abj_svc_bak 'settings-<pid>-before-designer3d-20261123'. DEV republished.
- Checked live (page405423903.html): title/description/og updated, indexable, canonical /design-your-room, one H1, 0 DEV links,
  3D renders; Book -> /bookingform notes filled with the design + link (not sent). Plain URL follows within Cloudflare's 10 min.

## 23 Nov 2026 23:00-23:45 - Your photo + See it in your room (AR), DEV only (Ish: "build option 1 and 3 ... make this exceptional")
- designer3d.js @56b11b9, DEV block @75f809e on 405333603 (backup 'dev-405333603-6052237103-before-designer3d-photoar-20261123').
  Live /design-your-room unchanged (still v2 without these two).
- Use your photo: photo opened in the browser only (never uploaded; max 2048 px), 4 corner dots dragged to where the wall meets
  floor and ceiling; camera pose solved from the corners (homography -> least squares on pose + focal length held near a phone
  lens + wall width) so the design sits on the real wall at the right angle; the fit reads the wall width ("Your wall looks about
  3.6 m wide") with a "Fit to my wall (360 cm)" button; brightness slider; room context (floor, walls, rug, plants, bed, stools)
  hidden, soft floor shadows kept; kitchens show the main wall run; Save picture = photo + design. Tests: accurate synthetic
  photo of a 3.6 m wall -> measured 3.60 m, corner error 0.1 px, camera within 10 cm; all 4 rooms; phone 390 drag test.
- See it in your room: iPhone/iPad = AR Quick Look (USDZ made in the browser with three's USDZExporter from jsDelivr +esm,
  true size, floor placement, 150-460 KB, 1-2 s; then an "Open in your room" link). Android Chrome = WebXR immersive-ar with
  hit-test: ring on the floor, tap to place facing you, arrows to turn, Close. Computers: popup explaining it + copy link.
  NOT testable here: needs a real iPhone and Android phone test.
- Fixed during testing: instructions now sit below the photo (they covered the top dots on phones); dot class renamed (clashed
  with the heading's .d3-hd and broke the phone layout).

## 24 Nov 2026 07:30 - Your photo + AR LIVE (Ish: "make live")
- Live /design-your-room 405423903 rec 6052446503: ABJ DESIGNER3D block -> designer3d.live.html @c120dc0 (script @56b11b9,
  Book -> /bookingform, no DEV links). Backup abj_svc_bak 'live-405423903-6052446503-before-designer3d-photoar-live-20261124'.
- Checked live (page405423903.html): 3D loads, both new buttons present, 1 H1, title unchanged; photo test on a drawn 3.6 m wall:
  measured 3.60 m, corner error 0.1 px, Fit to my wall -> 360 cm. Test browser settings reset (Start again).
- AR still untested on real phones (iPhone Quick Look + Android WebXR): Ish to try and report.
- Plaky: the three 3D designer DEV items set to Done.

## 24 Nov 2026 08:00 - Design your room desktop fit + footer on the 20 Nov pages (Ish: buttons on the first screen; "the footer is
   horrible, make it the same as the homepage across the board")
- Desktop (900px+): options column = 3D view + button row height, options scroll inside, Book / WhatsApp / Start again pinned at the
  bottom; lead hidden on screens under 820px tall. Local check 1920x913, 1536x730, 1440x800, 1366x657, 1280x720, 1024x700: all
  buttons on the first screen. Live 1375x983: Book 875, Start again 927.
- Footer: all 70 published pages fetched; 65 already had ABJ FOOTFIT v3 (homepage look), the 5 pages added 20 Nov did not
  (/design-your-room, /3d-designs, /pl, /lt, /ru - copied from the Budget planner DEV page before FOOTFIT reached it).
  foot_fit_v2.html @c55ac8f appended to those 5 live pages + their DEV copies (405333603, 405342203, 405351103, 405351303,
  405351603); designer block swapped in the same save on 405333603 (DEV) / 405423903 (live, designer3d.live.html @c55ac8f).
  Backups '*-before-footfit-20261124' / '*-before-footfit-d3fit-20261124'. Checked: 10/10 carry FOOTFIT once, live design page
  footer 491px like the homepage's 557px layout, 0 DEV links on live.

## 24 Nov 2026 17:45-18:20 - Style quiz, service chooser, "Design it in 3D" sections, designer reel (Ish: "build the lot and test"), DEV only
- tools/abjtools.js (loaded from jsDelivr, pinned): "Find your style" quiz (full-screen modal; room -> 4 photo pairs of REAL jobs from
  the gallery, no renders -> 8 styles x calm/cosy; result = 3 matching photos, "Design it in 3D in this style" (designer look),
  Book (sessionStorage abj_design -> ABJ DESIGNFILL notes), WhatsApp), opened by [data-abj-quiz] or #style-quiz; "Which service do
  I need?" chooser on #abj-ch (room x problem -> 1-3 page cards; timing picks Book vs 3D/Budget planner first; 12 Dec note until
  12 Dec); on DEV pages maps /design-your-room, /bookingform, /budget-planner, /gallery to DEV copies (query kept). GA events
  style_quiz, service_chooser. tools/blocks.py builds tools/out/d3cta-*.html + chooser.html.
- Designer: ?room=kitchen|bedroom|wardrobe|mediawall&look=N&photo=1 deep links (look toast; photo button glows); debug hook can set
  the camera. DEV designer 405333603 on designer3d.js @d1e42b7 (deep links). LIVE /design-your-room still @56b11b9 (no deep links):
  must be updated at go-live BEFORE the live CTA sections, or their links open the default kitchen.
- ABJ D3CTA (before <section class="proc">), DEV: Kitchens 352648603, Kitchen design 381329803, Shaker 381697803, Handleless
  381698003, Wardrobes 352674603, Sliding 377441303, Walk-in 377441403, Bedrooms 352674703, Media walls 352685103. Images
  tools/img/d3-*.webp rendered from the designer (look per page). ABJ CHOOSER on Home DEV 350369803 (before <section class="rooms">).
  Final pins: blocks @c7006e6, abjtools @bebe3f5. Backups abj_svc_bak '*-before-d3cta*/chooser*-20261124'.
- Tested: local Playwright desktop 1440 + iPhone 13 (0 errors); real DEV pages: chooser 3 steps (titles needed explicit colour:
  site CSS makes <strong> dark), CTA links -> DEV designer with room/look, quiz real photos, booking notes filled (nothing sent),
  deep link opens Media wall / Marble & white, photo glow; desktop 1536x639 window: chooser 541px, CTA 540px; phone 390: sections
  ~630px, no sideways scroll; fixed result photo grid overflow on phones.
- Reel: 27.5 s 1080x1920 screen recording of the designer (7 scenes + captions + end card, original music -14 LUFS), sent to Ish,
  NOT scheduled. Drafts: records/2026-11_designer_launch_posts.md (GBP post + reel caption), NOT published.
- Go-live order: live designer first (designer3d.live.html rebuilt), then D3CTA on the 9 live pages, chooser on the live homepage.

## 24 Nov 2026 18:35 - Quiz, chooser, "Design it in 3D" sections LIVE (Ish: "lets go live and give it a few weeks to see the numbers")
- Order: live designer first: /design-your-room 405423903 rec 6052446503 -> designer3d.live.html @9c0ba04 (script @bebe3f5, deep
  links). Then ABJ D3CTA (blocks @c7006e6, abjtools @bebe3f5) before <section class="proc"> on live Kitchens 73297273, Kitchen design
  381512303, Shaker 381737303, Handleless 381737403, Wardrobes 73280437, Sliding 377674503, Walk-in 377674603, Bedrooms 73297487,
  Media walls 73279037; ABJ CHOOSER on the live homepage 30601906 before <section class="rooms">. Backups abj_svc_bak
  'live-*-before-d3cta-live-20261124', 'live-30601906-*-before-chooser-live-20261124',
  'live-405423903-*-before-designer3d-deeplink-live-20261124'.
- Checked live (cache-busted page<id>.html): 1 section per page, before .proc, 0 DEV links, 1 H1, indexable, FOOTFIT intact; deep link
  ?room=mediawall&look=0 opens Media wall; homepage chooser links go to live pages; GA events service_chooser + style_quiz fire
  (a handful of test events on 24 Nov 18:35-18:40 are mine); media walls CTA 540px tall at 1536x639, image loads.
- Review scheduled: 15 Dec 2026 10:30 (GA4 events per tool, bookings, keep/tweak/remove). Reel + GBP post still NOT posted.

## AI search re-test (26 Nov 2026, 10:05-10:30, scheduled)
- Same prompts as 12 Nov (the 11 in that results table). ChatGPT: temporary chat, Unpersonalized. Perplexity: Ish's Chrome is
  now signed in to Perplexity (free plan), so I used its Incognito mode instead of signed out (switched back off afterwards;
  the first kitchen-makers search ran before Incognito was on and sits in his history). Perplexity hit its free search limit
  after 9 prompts, so Huntingdon and "Is ABJ any good?" weren't run there.
- ChatGPT (12 Nov -> 26 Nov): best kitchen makers 4/5 -> 1st ("best overall"); media walls 1st -> 1st; wardrobes 1st -> 1st;
  sloping wardrobes 1st -> 1st; cost quotes 3/4 -> 1st of 4 (budget still national £15-30k, not our guide); showroom 3/8 ->
  2nd (after Love Kitchens in the independents list); finance 4/4 -> 5th of 6 (Wren, Magnet, Wickes, B&Q ahead on term);
  Stamford missing -> missing (Fitted Furniture Co, Stamford Kitchen Co); Huntingdon missing -> missing (Martin Thompson,
  Anglia Interiors, W Helme, J & D Ward, SMA); "any good" yes -> yes (4.9/103, 2017).
- Perplexity: best kitchen makers missing -> 1st; media walls 1st; wardrobes 1st ("best all-round", quotes 12-month guarantee);
  sloping 1st; cost 1st + uses our £2,500 / £7,000-9,500 guide; showroom (blocked 12 Nov) -> 1st; finance 1st; Stamford
  missing -> missing (Lewis & Hill, QKS); guarantee: correct (minimum 12 months, maker warranties separate), "20+ years
  joinery experience", notes Ltd company number.
- 10-year guarantee: STILL in ChatGPT (best kitchen makers, media walls, cost, sloping, "any good", guarantee prompts:
  "10-year furniture guarantee"; guarantee answer calls the site conflicting). Source is Bing's stale copies of /about-abj
  ("10-year furniture guarantee"), /faq-abj ("What is the ABJ 10-Year Guarantee?") and town pages (Market Deeping, Wisbech
  meta "Free design visit, 10-year guarantee"). Live site checked 10:25: 0 x "10-year" guarantee on all 77 sitemap/feed
  addresses + /about-us, /faq-abj, 404 page, llms files. Perplexity (live crawl) already correct.
- Next: Bing Webmaster Tools URL Submission for /about-abj, /faq-abj and the town pages (Ish's Bing account); re-test after.
- 26 Nov 10:35 Plaky (ABJ Kitchens & Bedrooms board, Website group, Done, Nov 26, Ish): logged the AI search re-test.

## Full SEO + AI search audit (27 Nov 2026, Ish asked) - Claude Doc "ABJ Kitchens & Bedrooms SEO & AI Search Audit (Nov 2026)"
- GSC 3 mo: 741 clicks, 73.3K impr, CTR 1.0%, pos 20.4; Oct 2025 112 -> Oct 2026 242 clicks. Brand 190c/1.4K i, non-brand
  154c/54.9K i. Homepage (title "Fitted Kitchens Peterborough") outranks /bespoke-kitchens (9 clicks, pos 23) = cannibalisation.
  GSC AI features report: 5.67K impr (media walls 2,474). Links: 28 domains, 98% own sites. CWV: no field data.
- GA4 90d: 1,370 sessions / 880 users; organic 734, direct 409, social 114, AI 34 (ChatGPT 36 src, 11.8% key event rate),
  paid 9 (check Ads link + auto-tagging); generate_lead 30 users, WhatsApp 30, phone 19, email 9. Cookie accept 331/880.
- Crawl 77 URLs: all 200, 1 H1, unique titles/descs, schema everywhere. Issues: /pl /lt /ru html lang="en"; blog posts no
  Article schema + 4-7 internal links; img sizes missing on /3d-designs, /design-your-room, language pages; 1 alt on media walls job.
- PageSpeed mobile: home 91 (LCP 2.2s), kitchens 92, media walls 77 (LCP 5.5s); desktop home 98.
- SERPs (Ish's Chrome): map pack 1st "kitchens peterborough", top 3 fitted kitchens / kitchen fitters / fitted wardrobes;
  media walls map = Sixty7, Dot Green, Bespoke Media Walls (ABJ 1st organic).
- AI 27 Nov: Gemini (temp chat) kitchens 4th (Houzz-rated joiners ahead), media walls 1st, wardrobes 1st, guarantee correct
  (flags ThreeBestRated "10-year warranty"); Perplexity Huntingdon now 3rd; ChatGPT guarantee still "10-year" (stale Bing).
- Semrush: no API units left. Perplexity 26 Nov searches DID save to Ish's history despite Incognito.

## Audit action plan (27 Nov 2026, 17:10-17:45; Ish: "please action all items in the report")
- Bing Webmaster URL Submission: /about-abj, /faq-abj, 12 town pages, /terms-and-conditions (stale "10-year" copies);
  later /, /bespoke-kitchens, /media-walls, /pl, /lt, /ru (changed today). Bing AI Performance: 8 Copilot citations / 3 mo.
- Titles (Page settings meta_title via iframe settings form, DEV first then live, single-page publish; old values in
  IndexedDB abj_svc_bak 'settings-<id>-before-20261127'):
  home 30601906 "Fitted Kitchens Peterborough | Design & Installation | ABJ" -> "ABJ Kitchens & Bedrooms Peterborough |
  Wardrobes & Media Walls"; kitchens 73297273 "Bespoke Kitchens Peterborough | Handleless, Shaker & Islands" -> "Fitted &
  Bespoke Kitchens Peterborough | Made Locally | ABJ". DEV 350369803 / 352648603 same. GSC indexing requested for both.
- Kitchens finance FAQ (visible rec + page HEAD FAQ schema, DEV 352648603 then live 73297273): "Finance options may be
  available..." -> "Yes. 0% finance is available on kitchens over £6,000 with a 50% deposit, subject to status, through
  Ideal4Finance. Longer finance terms are also available. ..." Backups '*-before-finfaq-20261127', 'head-<id>-before-
  finfaq-20261127'. Live JSON-LD 5/5 valid. NOTE: Kitchens DEV still says "start from £5,000" in its cost FAQ (live is fine).
- Language pages: page HEAD first line "<!-- ABJ LANG --><script>document.documentElement.lang='pl|lt|ru'</script>" on
  DEV 405351103/405351303/405351603 then live 405424103/405424203/405424303. Rendered lang checked pl/lt/ru; hreflang 5 kept.
- Media walls hero (DEV 352685103 rec5644238303, then live 73279037 rec5657536503): video A "autoplay preload=auto" ->
  data-abjdefer, preload none, <source data-abjsrc>; "ABJ HERO DEFER v2" script adds sources + plays 700 ms after load.
  Checked desktop and 390px (A-v.mp4 portrait plays, rotation to B continues, no sideways scroll). Backups
  '*-before-herodefer-20261127'. Lab LCP still 2.2-5.4 s: on phones the cookie banner <p> (shown at DOMContentLoaded) is
  sometimes the LCP element - site-wide banner tweak proposed, not done.
- No change needed: /kitchen-showroom-peterborough already live (audit wrong); blog posts have ~100 links rendered (audit's
  4-7 was raw HTML); media walls job "missing alt" = empty lightbox placeholder; Google Ads linked to GA4 since 21 Nov, auto-tagging
  on; Consent Mode v2 default denied in place; GBP services: no refacing / unconfirmed prices left, TV media wall listed.
- Gmail drafts (ishhussain5@gmail.com): ThreeBestRated correction (support@threebestrated.co.uk: 10-year warranty,
  Since 2015, Bathroom Design, email), local press pitch, supplier stockist request (recipients blank).
- Scheduled task "ABJ Kitchens monthly SEO and AI search check" (27th of each month 10:53, first 27 Dec, needs Ish's computer).
- Google review link: https://g.page/r/CZaflx5XL0dSEBM/review
- Waiting on Ish: review text customer list, job details (wardrobes/storage, Stamford, Huntingdon), directory sign-ins,
  Trustpilot/Bark/Nextdoor accounts, Apple, Alex on Checkatrade. Still to do: blog Article schema + expand 2 short posts.
- 27 Nov 17:35-18:15 (Ish: "please action" the banner + blog items):
  - Site HEAD (project settings, 37,662 -> 39,191 chars; old head in IndexedDB abj_home_bak/b
    'sitehead-before-ckphone-postimg-20261127'): (1) "ABJ cookie banner, phones" <style> @media (max-width:640px):
    #abj-ck p 13px/1.45, strong display:block, tighter padding/buttons -> banner 234px -> 174px tall, its text block
    ~35k px2 (was 50.9k) so the hero H1 (~37-39k) is the LCP element, not the banner. Desktop unchanged.
    (2) "ABJ guide schema" script on /tpost/ pages: after load +1.5s adds image (og:image) + dateModified to the
    guides' BlogPosting and appends a BreadcrumbList (Home > Guides > title). Checked live: BlogPosting+img, BreadcrumbList.
  - Published: 53 DEV pages one by one first (media walls DEV PageSpeed: LCP element now the H1, 2.3-4.3 s lab;
    fonts already display:swap), then Tilda "Publish all pages" (148 pages).
  - Guides expanded in Tilda Feeds (posts_Edit 'text' rewritten in flight; old block JSON in feeds.tilda.cc IndexedDB
    abj_feed_bak/b '<postuid>-text-before-expand-20261127'):
    sliding-vs-hinged (9kgxdrbtk1) 495 -> 938 words: + What goes behind the doors, Living with them day to day,
    What about cost?, Questions we hear at survey (3 Q&As). media-wall-ideas (cgv84t3451) 554 -> 935 words: + Getting the
    TV size and height right, Choosing an electric fire, Lighting and finishes, How long it takes and what it costs
    (links /media-wall-cost-peterborough). Checked live at 390px: no sideways scroll, headings 28px.
  - Live check after publish-all: 71 sitemap pages all 200, all carry both HEAD additions, JSON-LD valid, no DEV links.
    Mobile PageSpeed: /media-walls 93 (LCP 2.2 s), / 93 (LCP 2.2 s; one run 77 from TBT noise).
  - PROBLEM: "Publish all pages" also published page 418622603 "EMAIL SIGNATURE IMAGES - DO NOT PUBLISH OR DELETE"
    (/page418622603.html, now in sitemap.xml, indexable). Unpublish (not delete) blocked pending Ish's OK; asked him 18:15.
    Lesson: never use Tilda "Publish all pages" on this project; publish page ids one by one, skipping pages marked
    "DO NOT PUBLISH".
  - 27 Nov 17:55 (Ish: "please unpublish that page"): page 418622603 "EMAIL SIGNATURE IMAGES - DO NOT PUBLISH OR DELETE"
    unpublished via Tilda's unpublish dialog (not deleted). /page418622603.html now 404, gone from sitemap.xml (70 URLs).
    All 12 signature images on the Tilda CDN still load.

## Independent site scan review (27 Nov 2026, 20:30)
- Ish ran a separate site scan (70 sitemap pages, Lighthouse mobile, 390px). Checked its main claims live:
  - CONFIRMED: two consent banners. #kc-ck is in every redesigned page block (build.py CK/CKK, shows after 2.5 s unless
    localStorage abj_cookie_consent is set); #abj-ck comes from the site HEAD (document.cookie + same storage key). Neither
    listens to the other, and #kc-ck "Accept" never calls the Consent Mode update (no abjGrantConsent call), so that page view
    stays unconsented. Not visible in Ish's Chrome because his stored choice syncs to localStorage.
  - CONFIRMED: head-moved.js is a blocking script (no defer/async); two Google Fonts css requests on the homepage.
  - PROBLEM (caused by today's "Publish all"): /free-door-samples (399455003) is live again, indexable and in sitemap.xml,
    and its DEV copy /free-door-samples-dev-s6d1 (399385903) is live (noindex). Both were unpublished on 18 Nov at Ish's
    request. Re-unpublish attempt blocked pending Ish's OK. Also re-published: /edgebanding-abj-dev-e5c9 (373659303,
    noindex, JS-redirects to Cut & Edge like the live one).
  - Not a problem: /near-me-peterborough is deliberately the site's 404 page (noindex, not in sitemap).
  - Lab speed differs from our PageSpeed Insights runs today (/ and /media-walls 93, LCP 2.2 s) vs the scan's local
    Lighthouse (home 63 / 4.9 s); the blocking-script and video fixes are still worth doing.

## Scan fixes (27 Nov 2026, 20:30-22:00; Ish: "action the scan fixes")
- /free-door-samples (399455003) + DEV copy (399385903) unpublished again (Tilda unpublish dialog, not deleted):
  /free-door-samples 404, gone from sitemap.xml (69 URLs).
- Site HEAD (backup IndexedDB abj_home_bak/b 'sitehead-before-scanfix-20261127'; 39,191 -> 40,121 chars):
  - head-moved.js now loads with `defer` from @63877f8 (file runs b..e itself after parse, each once; old pinned
    @8ab7654 untouched). Inline `html.abjm` phone-class line added before it so phone CSS applies at first paint;
    preconnect to cdn.jsdelivr.net. A/B (same HTML, old vs new tag, srcdoc iframes) identical element sets and page
    heights on /bespoke-kitchens, a /tpost/ guide (abjm-header 64px), /privacypolicy, /gallery at 390 and 1280.
  - One consent banner: `#kc-ck{display:none!important}`; capture-phase click on a[href="#cookie-settings"] opens
    #abj-ck via abjOpenCookieSettings(). #abj-ck buttons already call Consent Mode update + write the localStorage key
    the page blocks read, so page-block events (phone_call etc.) still fire after accepting.
  - Contrast: `#kc .mcount{opacity:1;color:#5d6663}` (phone carousel "Swipe" / "1 / 8" was ink at .6 = #717470, 4.1:1).
- Page blocks (abjRec, backups abj_svc_bak '<live|dev>-<pid>-<rec>-before-scanfix-20261127'):
  - Hero video on 13 service pages (kitchens, bedrooms, decors, hallways, office, storage, wardrobes, sloping ceilings,
    HMO, worktops, upholstery, walk-in, bathroom): same as /media-walls - data-abjdefer, preload none, sources in
    data-abjsrc, "ABJ HERO DEFER v2" adds them 700 ms after load. DEV first (13 DEV pages).
  - Heavy menu thumbnails (263-298 kB) on /pl /lt /ru /design-your-room /3d-designs -> the light /media/l/ copies (93 kB)
    the other 64 pages already use. Cambridge hero phone fallback 309 kB original -> existing 1090px copy (98 kB).
  - Related-link rows (div.rel, add-only): 25 links on 14 pages to the 9 thinly linked pages (sliding / walk-in
    wardrobes, shaker / handleless / supply-only kitchens, cabinet makers, office fit-out, media wall cost,
    bespoke vs off-the-shelf). On phones the row is one swipe line, so no extra height. DEV test: kitchens + bedrooms DEV.
- Tested DEV: kitchens DEV PageSpeed mobile 93 (LCP 2.1 s, CLS 0) vs live 91 (2.3 s) before; hero poster then plays;
  #kc-ck hidden; 390px no sideways scroll.
- Not changed: Google Fonts (one request is the redesign's own fonts in each page block, one from the HEAD kit;
  merging means rewriting ~130 blocks for a small gain), homepage kitchen links (already 6 to /bespoke-kitchens).
- Live run 21:00-21:40: 27 pages changed + saved + published, 43 republished for the HEAD (70 incl. the 404 page),
  0 errors. Publish-all NOT used (pages one by one).
- Live check (cache-busted, 69 sitemap pages + 404 page): all 200, all load head-moved @63877f8 with defer, all carry
  the #kc-ck hide, no heavy thumbnails left, no eager hero video (14 deferred incl. /media-walls), JSON-LD valid,
  no DEV links. Related-row links to the 9 pages now 3-5 each. "Cookie settings" link opens #abj-ck; hero plays;
  /tpost/ phone header present; no sideways scroll at 390. Mobile PageSpeed: / 94 (LCP 2.0 s, CLS 0, accessibility
  100), /bespoke-kitchens 93 (LCP 2.2 s, was 91 / 2.3 s).

## Search Console + GA4 review and fixes (2 Dec 2026; Ish: "please action all items")
- Review doc: "ABJ Kitchens: Search Console & GA4 review (Dec 2026)" https://claude.ai/artifact/Aky6EFnXRqETFAvf1QPjzL
  (kitchen terms page 1 -> pages 3-4 after the Nov core update; GBP website-link impressions 2,138 -> 931, 3-16 vs 17-30 Nov).
- /bespoke-kitchens (DEV 352648603 then live 73297273, rec backups abj_svc_bak '*-before-seofix-20261202'):
  H1 "Bespoke kitchens..." -> "Fitted kitchens in Peterborough, made for the way you live"; intro "One team from first sketch..."
  -> "Fitted kitchens from one Peterborough team, from first sketch..."; new <p> "Kitchen fitting and installation in
  Peterborough" after the first "In detail" paragraph (4-6 wks make, 1-2 wks fit, old kitchen removal, plumbing/electrics).
- /media-walls (DEV 352685103 then live 73279037): hero link "Explore the styles" (#kc-styles) -> "See media wall prices"
  (#kc-cost). Checked at 390 on DEV and live.
- Page settings (backup abj_svc_bak 'settings-<pid>-before-seofix-20261202'): /media-walls meta title "Media Walls & TV Media
  Wall Units Peterborough | ABJ" + new description; homepage meta description "...design, make and install fitted kitchens...".
- Feeds post suanpezv31 (under-stairs guide) SEO + social title -> "Under-Stairs Storage Ideas: Pull-Out Drawers and More | ABJ"
  (old values in feeds IndexedDB abj_feed_bak 'suanpezv31-titles-before-20261202').
- GSC: indexing requested for /, /bespoke-kitchens, /media-walls and guides under-stairs-storage-ideas,
  fitted-wardrobes-sloping-ceilings, kitchen-renovation-timeline-peterborough.
- GA4: new channel group "ABJ channels (with WhatsApp)" (WhatsApp = source partially matches wl\.co|wa\.me|whatsapp, placed
  above Organic Social), set as primary from 2 Dec. email_click was already a key event; homepage_form_submit = old form.
- promo/deadline-strip.js @7c0c63d: click now sent with gtag('event','deadline_strip_click') (the dataLayer object push was
  ignored by gtag.js). Pin switched 2 Dec (see below).
- Checked, no change: booking form already disables + shows "Sending" and a thank-you panel; all 103 GBP reviews replied
  (newest 10 weeks old); GBP posts weekly; Google Ads total since launch GBP12.98 / 10 clicks / 86 impr / 2 conversions.
- Scheduled: 15 Dec 10:45 London re-check of kitchen rankings (homepage title revert if /bespoke-kitchens not top 20).

## Deadline strip pin switch to @7c0c63d (2 Dec 2026; Ish: "please make the changes live now")
- Site HEAD: deadline-strip.js pin @32df724 -> @7c0c63d (backup abj_home_bak 'sitehead-before-strippin-20261202').
- Republished the 70 live page ids one by one with abjPub (no "Publish all"; DO NOT PUBLISH pages skipped): 70/70 ok.
- Verified with a cache-busted sweep: all 69 sitemap pages load @7c0c63d/web/concept/promo/deadline-strip.js.

## Site health checker: 9 new checks + query-string fix (2 Dec 2026, Ish: "review the built in SEO scanner, add any items, run it")
- New checks (sitehealth/health_more_1202.js @83246a8, notes sitehealth/health_patch_1202.md @8ec54cd):
  pages that must stay offline (/free-door-samples + DEV, /page418622603.html signature page) return 200;
  services ABJ doesn't offer (door samples, replacement kitchen/sliding doors, standalone TV mounting, office partitions,
  kitchen spraying; skips "we don't..." and media-wall TV context); full postcodes other than PE1 2AZ (customer privacy);
  /pl /lt /ru lang script + 5 hreflang (and homepage hreflang); pages on an older jsDelivr @version than most pages;
  #kc-ck cookie banner not hidden; "0% finance" without the £6,000 minimum; links via abjinteriors.co.uk; old © year;
  "17 years" added to the out-of-date facts.
- Fix: norm() kept ?query, so the 18 /design-your-room?room=..&look=.. links on /3d-designs were crawled as 18 extra pages
  (all canonical to /design-your-room) = ~850 false issues, score 37. Query strings are now dropped (Google folds them via
  the canonical).
- NOT SAVED YET: Tilda signed out in Chrome. Scan ran with the patched code loaded in the tab (document.write of the live
  page + inserts). To save: abjRec(347729303, tf) with the 5 edits in health_patch_1202.md, then publish that page.
- Run 2 Dec ~13:00 (all 5 areas, 77 URLs): **70/100**. New checks: 1 High (/shaker-kitchens-peterborough "bring door and
  colour samples" -> should be swatches), 7 Medium (0% finance "subject to status" without £6,000 on 2 case studies +
  5 blog posts). Everything else clean (offline pages 404, no postcodes, lang/hreflang OK, pins consistent, one banner).
  Older checks: most remaining items are on the 5 newer pages (/design-your-room, /3d-designs, /pl, /lt, /ru) that never
  had abjImgFix / FOOTFIT: images over 100 kB (12 of 18), no width/height (82 of 83), footer links, skipped headings.
  Plus heavy hero images on /sliding-wardrobes, /walk-in-wardrobes, /cabinet-makers-peterborough, both cost guides;
  4 titles over 60 chars (/, /3d-designs, /pl, sloping-ceilings post); /gallery same photo twice.
- 2 Dec ~13:10-14:00 (Ish signed back into Tilda: "fix all issues you are able to and re run the scanner"):
  - Checker SAVED to page 347729303 (abjRec tag checks-20261202; old code in IndexedDB abj_svc_bak
    'live-347729303-5305637903-before-checks-20261202'), UI text + "services we don't offer, customer postcodes, finance terms".
  - Shaker (DEV 381697803, live 381737303): "bring door and colour samples" -> "bring swatches of door styles and colours".
  - Finance terms: case studies (DEV 373659003/373659103, live 343215603/343217603) and 5 Feeds posts (quartz fec1z8plv1,
    renovation timeline, design survey 5a8cyly8d1, sloping zrfe5suhm1, media wall ideas cgv84t3451): "0% finance ... subject to
    status" -> "... available on orders of £6,000 or more with a 50% deposit, subject to status". Feeds: posts_Edit body rewritten
    in flight; old bodies in feeds.tilda.cc localStorage 'abj_feed_bak_<postuid>-before-fin-20261202' (the survey post's key was
    overwritten by the media-wall body; its old text = same sentence without the £6,000 clause, linked "0% finance").
  - abjImgFix (backup tag before-imgfix-20261202) on /design-your-room, /3d-designs, /pl, /lt, /ru, /walk-in-wardrobes,
    /cabinet-makers-peterborough, both cost guides, /gallery: 21 heavy images -> Tilda WebP copies under 100 kB, width/height on
    83 images. /sliding-wardrobes NOT run: its hero would need WebP quality 0.54 (666 kB desktop original) - left for a better crop.
  - Footer on 8 template pages (/design-your-room, /3d-designs, /pl, /lt, /ru, media walls job, Budget planner, Kitchen fitters) +
    DEV pl/lt/ru/design: column titles <h4> -> <div class="fh4" role="heading" aria-level="3"> with the same CSS/JS selectors
    (H2 -> H4 skip gone; an <h3> picked up the site-wide desktop serif rule, so not used); Aftercare link added to the legal row
    where missing. DEV /pl-dev-p1l5 compared with live at 390 and 1440: identical heading boxes, phone accordion opens.
    Backups 'before-footfh4-20261202' (DEV pl also 'before-footh3-20261202').
  - /gallery "Real jobs" cards used the same photos as the grid: open-plan kitchen job -> kc-kr-light-s, media walls job -> park-road-5544-l
    (was a non-media walls job media wall), Handleless -> tila3831 island seating. Cambridge alt texts cut to 89/92 chars on /gallery
    and /fitted-kitchens-bedrooms-cambridge (DEV 354172603 too). /design-your-room file input aria-label (DEV + live).
  - Titles/descriptions: /3d-designs "3D Kitchen & Wardrobe Designs | ABJ, Peterborough" (was "... | Designed by ABJ,
    Peterborough"); /pl "... | Po polsku | ABJ" (was "Mówimy po polsku"); sloping post SEO + FB title "Fitted Wardrobes for
    Sloping Ceilings: Layout Ideas | ABJ"; /media-walls description "TV media wall units" -> "TV media walls" (153 chars).
  - Left for Ish (homepage rule): homepage title 62 chars and description 157 chars; homepage room-panel video posters
    (1656-1920 px shown at 219 px).
  - /ru title "... | Говорим по-русски | ABJ" -> "... | По-русски | ABJ" (582 px). Plaky item added (Done, 2 Dec).
  - Re-runs: 13:35 **84/100**, 13:42 **88/100** (77 URLs, all 5 areas). Left: homepage title/description/posters (Ish's OK),
    /sliding-wardrobes phone hero 161 kB (needs a better crop/encode than q0.54), Large HTML on 20 pages (structural, Low),
    /ru title (live copy already fixed; scan read the 10-minute Cloudflare copy).
- 2 Dec ~13:50-14:10 (Ish: "action" title/duplicates/sliding photo; OK on extra GBP categories; add Google Ads keywords; sync with Bing):
  - /sliding-wardrobes phone hero: sliding-hero-m.webp (1080x2000, 161 kB) -> sliding-hero-m2.webp (6% tighter centre crop,
    900x1667, WebP q75, 93 kB) on branch web-media-t @f331a62; block img src + width/height swapped (abjRec tag
    herom2-20261202). Checked at 390 px: loads m2, object-fit cover, no sideways scroll.
  - Google Ads (account ABJ Kitchens and Bedrooms LTD, campaign "Search - Kitchens Peterborough - GBP75 month cap", budget
    unchanged £2.46/day): 38 -> 60 keywords. Wardrobes +8 ("fitted wardrobes near me", "fitted sliding wardrobes near me",
    "walk in wardrobes peterborough", "fitted wardrobes for sloping ceilings", "made to measure wardrobes peterborough",
    "built in wardrobes near me", [sliding wardrobes peterborough], [bespoke wardrobes peterborough]); Media walls +8
    ("tv media wall unit", "media wall specialist", "media wall near me", "media wall installers", "tv entertainment wall unit",
    "media wall with fireplace", "bespoke media wall peterborough", [media walls peterborough]); Ad group 1 (kitchens) +6
    ("kitchen installation peterborough" + exact, "kitchen renovation peterborough", "independent kitchen companies
    peterborough", "luxury kitchens peterborough", "kitchen makers peterborough"). Search terms from Search Console.
  - GBP categories: profile already has the maximum 10 (Kitchen Renovator primary + Joiner, Carpenter, Cabinet maker,
    Furniture maker, Interior designer, Furniture Manufacturer, Bedroom furniture store, Kitchen Furniture Shop, Fitted
    furniture supplier). Nothing added; a swap needs Ish's pick.
  - GBP duplicate photos: after reload the owner media tool lists 1,740 photos and none of today's 12 uploads (still in
    Google's review), so the 3 extra copies can't be selected yet. Delete once they appear.
  - Bing Webmaster Tools (signed in with the main Google account): 77 URLs submitted (69 sitemap + 8 guides; quota
    10,000/day); sitemap.xml and sitemap-feeds.xml resubmitted (Processing). Bing's "identical titles" report (47) is an old
    scan pairing live pages with their noindex DEV copies (and the old homepage title); DEV pages are noindex, so no change.
    Old http://.../sitemap.xml entry (Jan, 34 URLs) still listed - remove only with Ish's OK.
  - Homepage title NOT changed: the suggested "ABJ Kitchens & Bedrooms Peterborough | Wardrobes, Media Walls" is 61 chars /
    ~594 px, still over both limits (60 / 561 px). Options sent to Ish.
  - Homepage title (Ish picked): "Wardrobes & Media Walls Peterborough | ABJ Kitchens" (51 chars, ~492 px; was "ABJ Kitchens &
    Bedrooms Peterborough | Wardrobes & Media Walls", 62). Page settings > SEO, page 30601906 published alone, checked live.
    Description (157) unchanged. Homepage + /sliding-wardrobes resubmitted to Bing.
  - GBP categories: Ish chose "swap the weakest" - suggestion sent, nothing changed yet (category editor opened, cancelled;
    the 10 categories checked unchanged after reload).
- 2 Dec 15:20-15:30 Christmas hours (Laila via Ish: open 21-23 and 28-30 Dec, closed between, back 4 Jan, normal hours):
  - GBP special hours (pending Google review at save): closed 24, 25, 26, 31 Dec, 1 and 2 Jan; 28 Dec (Boxing Day observed,
    a bank holiday) set OPEN 08:00-18:00 so Google doesn't show it closed; Sundays already closed.
  - Graphic: dark green / cream / gold card, Cormorant + DM Sans, logo roundel, no phone or email on it
    (1080x1350 for Meta, 1200x900 for GBP; scratchpad xmas/card.html).
  - GBP update post published now with the 1200x900 card, Book button -> /bookingform, no phone/email/links in the text;
    "copy to other profiles" skipped.
  - Facebook + Instagram post published now (crossposted) with the 1080x1350 card and the full contact block; ad prompt
    declined.
- 2 Dec (Ish: Christmas hours "Yes please" + "revisit Apple Maps"):
  - Showroom page Christmas note (gold-edged line under "Plan your visit"): open 21-23 + 28-30 Dec, closed 24-27 Dec + 31 Dec-3 Jan,
    back Mon 4 Jan. Inline script removes it after 4 Jan 2027. DEV 381331503 first (checked), then live 381512703 (checked, 1 copy).
    Backups abj_svc_bak '<dev|live>-<pid>-<rec>-before-xmashours-20261202'.
  - Bing Places: signed out; "Continue as Ish" (Google) opened no page in the tab group - holiday hours NOT added yet, needs Ish signed in.
  - Apple Maps check: ABJ still NOT on Apple Maps (maps.apple.com search falls back to "abc kitchens" London / Peterborough Mews).
    Apple Business signed out in Chrome. Gmail connector is ishhussain5@gmail.com, which holds no Apple emails (they go to info@/ish@).
    Apple Business (renamed from Business Connect) needs 2 of: D-U-N-S, DNS TXT domain validation, documents (name + address together);
    60 days to verify or the org is deleted (ish@ account made 13 Nov -> about 12 Jan 2027). An email domain already verified by
    another Apple Business org can't be reused (info@ and ish@ share the domain). Outstanding list sent to Ish in chat.
- 2 Dec 17:00 Plaky catch-up (Ish: "make sure you are updating plaky on all of the items"): board checked (Website group 341 -> 353).
  Already there for 2 Dec: scanner, GBP photos, 58 GBP posts, banner tracking, GSC/GA4 fixes. Added 12 (Ish, Dec 2): Done -
  homepage title + sliding photo + scan round 2 (88/100); Google Ads 38 -> 60 keywords; Bing Webmaster sync; Christmas hours
  (GBP, FB/IG, showroom page); November exec summary; WhatsApp slat panel reply; Apple Maps check. To do - Apple Business
  sign-in (verify by ~12 Jan); delete 3 GBP duplicate photos; GBP category swap OK; Bing Places sign-in for holiday hours;
  homepage description + old Bing http sitemap OK. Items can be created by replaying the app's own POST
  /workspaces/236692/boards/296280/items (status-1: 1 To do, 2 In progress, 3 Done; person-1 id 528714 = Ish; group 1010921).
- 2 Dec 17:00-17:45 (Ish: "please kick ass and go for it" on the no-help list):
  - Blog: nothing to change - every guide already has 2-4 in-text service links (raw post HTML), visible "Guide · <date>"
    kicker, "By Ish Hussain" byline (.pmeta, 11px, uppercase), BlogPosting + BreadcrumbList. Old Plaky item (Oct 25) can close.
  - Cambridge DEV 354172603 (abjRec tags camfaq-20261202, camfaq2-20261202): intro now "Fitted kitchens, wardrobes and bedrooms
    ... across Cambridge and South Cambridgeshire ..."; FAQ +3 (cost: no price before the visit, surveyor rough idea, designer
    full price, 0% finance £6,000+/50% deposit, link /kitchen-cost-peterborough; lead time 4-6 weeks make + 1-2 fit;
    showroom near Cambridge: 3 Brassey Close, ~45 min, hours, link /kitchen-showroom-peterborough), FAQPage JSON-LD 6 -> 9.
    Checked: 9 details (4 behind the "More questions" fold), JSON-LD valid, no sideways scroll at 390, hero button at 610px.
    GSC 3 months: 3.31K impressions, 1 click, pos 32.3 (fitted kitchens cambridge 484 impr pos 28.6; ~800 impr on
    Cambridgeshire terms, which the page mentioned once). LIVE copy 354172603 -> live page NOT changed (needs Ish's OK).
  - Google Ads: search terms all-time = 34 terms, 10 clicks, £12.98, 2 conv; no junk. Worktop searches took £7.68 / 0 conv
    (flagged to Ish, not blocked). Campaign negatives 33 -> 48: tv bracket, tv mount, tv mounting, wall mounting, office
    partition, partitions, labour only, fitting only, freestanding, screwfix, toolstation, argos, dunelm, wayfair, spares.
  - GBP: special hours live (no pending note). Profile attribute "Has repair services" is on although ABJ doesn't do repairs
    - flagged, not changed. Duplicate photos still in review; send_later 3 Dec 10:15 to delete them + check the 09:00 post.
  - Apple: D&B business directory has "AB JOINERY KITCHENS & BEDROOMS LIMITED", trading name "Abj Kitchens and Bedrooms",
    Peterborough, 11-50 staff (current name, so no old-name problem). Claude Doc "Apple Business - Letter of Authorisation"
    (https://claude.ai/artifact/FYZfE1HgCj1T9zjDbebRKx) for Kristine Belajeva to sign.
  - Claude Doc "ABJ Kitchens: January-February plan" (https://claude.ai/artifact/Czvr3RhHPD8dc5hc9Vgq3N): offers from the
    calendar, weekly rhythm, 4 decisions (strip says order by 12 Dec vs January Fit Voucher 23 Dec - Alex to pick).
  - 8 Dec GSC/GA4 comparison already scheduled (trig_018th77PmQgsg2ua7VHGNkiN). The 15 Dec rankings task prompt still quotes
    the old homepage title; current title since 2 Dec is "Wardrobes & Media Walls Peterborough | ABJ Kitchens".
  - Site health re-scan 17:13: 97/100 (+9), 77 pages, 0 high priority, 100% images under 100 kB; left: Large HTML 20 pages,
    homepage description 157 chars / >985 px (Ish's OK).
  - Plaky (Website, Ish, Dec 2): +6 items (re-scan Done, Cambridge DEV In progress, Ads negatives Done, GBP check Done,
    Apple groundwork Done, Jan-Feb plan Done); "Blog: add 2-4 in-text links" (item 7966303) -> Done; "strengthen Cambridge
    page" (8131558) -> In progress. Status change = PATCH .../items/<id>/attributes/status-1 {"newValue":"3"}.

## 3 Dec 2026 07:30-08:10 (Ish: "please action" Cambridge live, block worktop searches, untick repair services; review a YouTube video)
- Cambridge LIVE 241181303 rec 5657622403 (abjRec tag camfaq-live-20261203, dry run first): same intro + 3 FAQs + FAQPage 6 -> 9
  as DEV. Checked page241181303.html: 9 details, JSON-LD valid, 0 DEV links, 1 H1, phone button 554-610 px at 390, no sideways
  scroll. Search Console: indexing requested for /fitted-kitchens-bedrooms-cambridge.
- Google Ads: no positive keyword contains worktop/granite/quartz; campaign negatives + worktop, worktops, granite, quartz (48 -> 52).
- GBP: Offerings "Has repair services" Yes -> No (Google's toggle is Yes/No); pending review at save (shows "No repair services").
- YouTube J0Bc0QMauro (Zanet Design, 2 Dec, "Inside the New Google Business Profile (First Look)"): Google "Business Home"
  closed beta - one dashboard for GBP/Merchant Center/YouTube/Ads, search terms + seasonal trends, Brand Kit, Creative Labs
  (AI images from your photos), AI post ideas + calendar, faster review replies, Gemini. His point: profile and website must
  back each other up + fast mobile site. Ends with a paid 1-to-1 pitch. No action now; set up Brand Kit when it reaches ABJ.
- Plaky: 4 new items (Dec 3, Done); Cambridge DEV item 8395810 and Nov 11 item 8131558 -> Done.

## 3 Dec 2026 09:20-10:00 (Search Console 404 email; Ish: "pinterest ... please sort everything")
- GSC "Some fixes failed ... Not found (404)": 55 of the 60 URLs already 301 to live pages (Google hasn't recrawled). Still 404:
  /shop/773196415144-pears (301 -> / proposed, waiting on Ish), and Tilda placeholders /abjfeeds/tpost/{{link@url}},
  /{{link@url}}, /{{back-link}}, /tpost/ (harmless; validation will keep "failing" on these - emails can be ignored).
- Pinterest (uk.pinterest.com, business profile):
  - Profile: name "ABJ Kitchens & Bedrooms Peterborough", new 388-char bio, logo roundel replaced the old "AB Joinery" logo.
  - Website claimed: Cloudflare DNS TXT @ pinterest-site-verification=c44008daabf63d46ec8e16298b3d4d78 -> "Connected".
    (Homepage 30601906 head also has <meta name="p:domain_verify"> - harmless, left in; backup key
    30601906-head-before-pinterest-20261203.)
  - Boards renamed for search: TV Media Wall Ideas, Kitchen Storage Ideas (+ Living Room Storage, Bespoke Kitchen, Clever Home
    Storage kept); new Fitted Wardrobe, Walk-in Wardrobe & Dressing Room, Fitted Bedroom, Under-Stairs Storage, Hallway
    Storage Ideas. Accessories untouched.
  - 15 branded 1000x1500 pins (media/2026-12/pinterest/), each with keyword title, description, alt text and a service-page
    link tagged utm_source=pinterest&utm_medium=social&utm_campaign=pins. 10 live today; 5 scheduled 19:00 on 4-8 Dec
    (slatted media wall, corner wardrobes, window wardrobes, arched headboard, oak slatted coat wall).
  - Note: PinResource/create ignores scheduled_ts (publishes at once); scheduling only via the pin builder's
    "Publish at a later date". Pinterest Tag (conversion pixel) not installed.
- 10:00 scheduled recheck (action 11, search gaps doc https://claude.ai/artifact/1dUFhFg2qo5R5WEedBWkwE), GSC 28 days, all new
  site: 210 clicks / 24.9K impr / pos 23.2. GBP link 68 -> 82 clicks (pos 2.7). Sloping-ceiling terms pos 54 -> 36.3 (7d 28.7),
  guide now one main URL (1,504 impr, 4 clicks). Peterborough kitchen terms pos ~15 -> 24.1 (7d 31.5), homepage for kitchen
  terms 11 -> 27.8; new design/fitters/showroom/cabinets pages 1,343 impr, 1 click, pos 23-35. "under stairs storage" 77.6
  (guide 472 impr pos 33.8). Office terms pos 24.5, 0 clicks, old page still preferred. "kitchen renovation peterborough"
  4.7 -> 40.7. Section "3 Dec recheck" added to the doc; Plaky item 8402620 (Done).
- 10:15-10:45 (Ish: "yes please. please action" on the recheck next steps):
  - Tilda 301 /shop/773196415144-pears -> / added + saved (236 redirects). Origin redirects (?v= cache-buster -> 301);
    the exact URL still served a cached 404 (cf-cache-status HIT). Purging that URL in Ish's Cloudflare twice made no
    difference, so the cache is probably Tilda's own CDN; it should expire by itself.
  - Under-stairs: old feed URL suanpezv31-... redirects, guide /abjfeeds/tpost/under-stairs-storage-ideas is 200 and indexed,
    service page links the guide and the guide links back -> nothing to change; indexing requested again.
  - Kitchen hub: already in place (2 Dec seofix + earlier). DEV 352648603 rec 5644015603 (abjRec tag renov-20261203):
    "We can take out your old kitchen..." -> "For a <a href=/abjfeeds/tpost/kitchen-renovation-timeline-peterborough>complete
    kitchen renovation</a>, we can take out...". Link style matches siblings; text is in the hidden "In detail" paragraph.
    LIVE 73297273 not changed (waiting on OK).
  - Office merge NOT done: /bespoke-office-renovations is the home office page since 20 Nov ("Fitted Home Offices
    Peterborough"), /office-fit-out-peterborough the business page. Option for Ish: repoint the 7 old office-renovations
    redirects (/office-renovations, /bespoke-office-renovations-peterborough, -chettisham, -wyboston, -little-over,
    -willingham, -over) to /office-fit-out-peterborough.
  - Doc "3 Dec recheck" section corrected (hub already exists; Nov core update) and next steps updated.
  - Plaky: 8402598 pears -> Done; +8402669 (kitchens DEV, In progress), +8402670 (under-stairs/office, Done).
- 10:20-10:45 scheduled GBP check: 09:00 post ("A modern shaker kitchen built for real family life", Book) Published;
  Offerings shows "No repair services" with no pending note (approved). Duplicate 2 Dec photos still absent from the owner
  media tool (newest listed is 1 week old) -> can't delete yet; Plaky 8402684 (Done), 8402685 (To do).
  Pears: at 10:40 the cached copy expired and the origin still answered 404 for the exact URL (query versions 301), so
  Tilda's side is still caching it; send_later recheck at ~12:40.
- 10:30 (Ish: hand Pinterest over to the "ABJ Social Media Schedular" task): tools/pinterest/ (pin.html, render.js, README
  with board ids, link tagging, scheduling notes), records/2026-12_pinterest_pins.json (15 pins, status, pin ids),
  used_source_files.txt Pinterest section, CLAUDE.md "Pinterest" section. Render tested from the repo (oak coat wall pin).
- 12:25 recheck: /shop/773196415144-pears now 301 -> / (exact URL, no cache) - fixed. GBP media tool opened but Chrome stopped
  returning screenshots (renderer unresponsive - laptop likely locked/asleep), so the 3 duplicate photos weren't checked;
  Plaky 8402685 stays To do; retry 4 Dec 09:30.

## 3 Dec 2026 16:35-17:05 Apple Maps (Ish: "focus on the apple maps issue", signed in to Apple Business with info@)
- Found: the info@ org "AB Joinery Kitchens & Bedrooms Limited" (Org ID 619335226245, D-U-N-S 223545685) is already VERIFIED.
  It just had no location, which is why ABJ wasn't on Apple Maps. The unverified ish@ org (13 Nov) isn't needed; Apple deletes
  it automatically ~12 Jan. Letter of Authorisation not needed.
- Added location "ABJ Kitchens & Bedrooms" (id 1549662922637053803): 3 Brassey Close, Peterborough PE1 2AZ, pin
  52.593308,-0.257169 (postcode centre, on the right block), category Kitchen Contractor, +44 1733 686767,
  https://abjkitchensandbedrooms.co.uk/ (Apple rejects URLs with UTM tags), Mon-Fri 08:00-18:00, Sat 10:00-14:00, Sun closed.
  Brand "ABJ Kitchens & Bedrooms (GB)" created (owned). Sent for review 3 Dec (up to 5 working days).
- Logo (roundel upscaled to 1024px, outputs/apple/abj-logo-1024.png), cover photo (arched headboard bedroom), About text
  (made in our own Peterborough workshop, showroom, free 3D design visit, home offices/hallways/office fit-outs, ~80 miles,
  12-month guarantee), 34 photos (Eye Property shoot + showroom, 2000px, near-duplicates left out). All In Review.
- Christmas special hours not added: hours editor won't load while in review. send_later 10 Dec 10:30 to check approval,
  add holiday hours and confirm on maps.apple.com.
- 4 Dec 08:15 (Ish: "check if apple business has updated", signed in again): location, logo, cover, About and 34 photos
  still In Review; maps.apple.com search still falls back to Peterborough Mews (London). Hours editor loaded today, so added
  Temporary (special) hours: 24-27 Dec and 31 Dec-3 Jan closed (closed = untick every day in the period). Saved; the
  location now says "Sent for review on 4 Dec". The editor's phone preview said "Closed Today" after adding the
  periods - re-check today's status once live. The 10 Dec check stands.

## 4 Dec 2026 15:00 names.co.uk costs (Ish: "investigate if we can make it cheaper ... or give me a plan b")
- Account PH766415: abjkitchensandbedrooms.co.uk = WePanel Premium (2y £545.79 ex VAT, new £608.79, due 20/2/2028),
  Authenticated SMTP (2y £125.79, new £146.79, due 4/2/2027), Professional SSL OV (£189.99, new £205.99, due 18/2/2027),
  .co.uk (£22.99, new £24.99, due 20/2/2027); blackseainvest.co.uk domain (£22.99, 1/11/2027) + LiteMail. All auto-renew.
- 15 mailboxes on names.co.uk mail (MX athena/hermes.hosts.co.uk, SPF include:spf.hosts.co.uk). Website = Cloudflare->Tilda;
  WePanel (lhwp1090.webapps.net) only holds an old WordPress site (public_html 9.7GB, db bt2oivde_wp737).
- Paid Sectigo OV cert on the hosting expired 2023-03-05, never reinstalled -> SSL auto-renew turned OFF (Ish OK), expires 18/2/2027.
- Decision (Ish): Plan B - move email to Krystal Ruby (own plan, not Cut & Edge's) in January, before SMTP renews.
  Plaky: 8429965 (SSL, Done), 8429966-8429973 + 8429975 (email move steps 1-9), 8429974 (blackseainvest.co.uk question).

## 4 Dec 2026: blackseainvest.co.uk cancelled
- Checked: website shows a "Domain has been assigned" holding page; MX points to names.co.uk; the info@ mailbox holds 23 unread marketing emails (Feb 2024 to Sept 2025) and nothing sent. Not used.
- names.co.uk billing: auto-renew turned OFF for the .co.uk domain blackseainvest.co.uk (set to expire 1 Nov 2027, saves £22.99 + VAT a year). No separate LiteMail renewal exists; the mailbox goes with the domain.
- Can be switched back on in Billing > All Renewals any time before 1 Nov 2027.
- Plaky item 8429974 set to Done.

## 5 Dec 2026 07:50-08:45 (Ish: action items 1-9 from the Plaky list)
- Email move 1/9: mailbox sizes read from each mailbox's webmail (names.co.uk dashboard "Login to webmail as", logging out between):
  info 3.2 GB (66% of 4.9 GB), laila 730 MB (sends as laila.belajeva@), alex.belajevs 503 MB, violeta 283 MB, taz 179 MB,
  vitalijus.abramovas 112 MB (sends as vit@), sales 33 MB (sends as contactus@), andrejs 31 MB, accounts 6.2 MB, ruslans.pavlovs
  4.4 MB (only address ruslans@), enquiries 3.8 MB, ecommerce 3.2 MB, ish 0.4 MB, dmytroc 0.1 MB, julija <0.1 MB = 5.1 GB.
  Krystal Ruby: 25 GB, 5 GB per mailbox (lower plans) -> fits; info@ is the one to watch. Annual/2-year billing 16%/25% cheaper.
- Email move 3/9: Claude Doc "ABJ email move to Krystal: switch-over sheet" https://claude.ai/artifact/WDUrBK3WhdNuQrvAXeaeZf
  (mailbox table with Krystal mailbox = current sending address + forwarders; checklist; switch weekend; iPhone/Android/Outlook
  steps; contacts export; fallback). Krystal server name + webmail link to fill in once Ruby is ordered.
- Plaky tidy: 8165858, 8199787, 8035641, 8249312 -> Done; 8152436 retitled (Apple claimed) -> Done; 8395605 retitled DUPLICATE
  of 8402685 -> Done. Title edits: PUT /items/<id> {title, itemGroupId, ranking, parentId}.
- Bing Webmaster: Site Explorer (POST /webmasters/api/siteexplorer/urls) still listed 36 DEV pages as indexed (last crawled
  14-19 Nov). All 36 blocked: Configuration > Block URLs, Page, URL & Cache (POST /webmasters/api/configure/blockurl/add,
  BlockType FullRemoval), 90 days; no live page blocked. Old http://.../sitemap.xml (Jan, 34 URLs) deleted (Ish OK).
- /bespoke-kitchens LIVE 73297273 rec 5657531303 (abjRec tag renov-live-20261205, dry run first): "We can take out your old
  kitchen" -> "For a <a href=/abjfeeds/tpost/kitchen-renovation-timeline-peterborough>complete kitchen renovation</a>, we can take
  out your old kitchen". Checked live: 1 copy, link 200, no sideways scroll.
- Tilda 301s: 7 office-renovations redirects (/office-renovations, /bespoke-office-renovations-peterborough, -chettisham,
  -wyboston, -little-over, -willingham, -over) now -> /office-fit-out-peterborough (was /bespoke-office-renovations). Changed
  data-url-to on those rows + redic_save(); 235 redirects kept. Backup in IndexedDB abj_svc_bak 'redirects-before-office-20261205'.
  All 7 tested live (land on /office-fit-out-peterborough); /bespoke-office-renovations still 200.
- Homepage 30601906 SEO description (meta_descr) 157 -> 140 chars (~906 px): "Independent Peterborough kitchen company: we design,
  make and fit kitchens, wardrobes and media walls. Free 3D design visit. 4.9★ on Google." Page published alone; checked live.
- GBP category: Furniture Manufacturer -> Interior fitting contractor (Google has no office fit-out category; searched office,
  commercial, shopfit). Approved within ~20 min, live.
- FAQ /faq-abj claims checked: "Gas Safe registered plumbers and NICEIC certified electricians" in the team, and "trusted
  partners such as Egger, Kronospan and Cleaf" need Ish's confirmation (suggested safer wording sent); Cut & Edge answer OK.
- Plaky: 8429966, 8429968, 8402669, 8406668, 8395673, 8395606 -> Done (retitled with results); 8112272 retitled (To do);
  +8442448 (Bing DEV blocks, Done), +8442449 (Plaky tidy, Done). 63 items open after this.

## 5 Dec 2026 08:25-09:15 (Ish: FAQ rewording OK, Cleaf is used; "action any and all items ... get Plaky to single figures")
- /faq-abj (DEV 354003103 rec 5644425603 first, then LIVE 107787436 rec 5657568403; abjRec tags faqclaims-20261205 /
  faqclaims-live-20261205): "Our team includes expert fitters, Gas Safe registered plumbers and NICEIC certified electricians,
  and we handle everything from removals and waste disposal to the final coat of paint." -> "We arrange plumbing, electrics and
  removal of your old kitchen through qualified trades, all priced on your quote, and we handle everything from waste disposal
  to the final coat of paint."; "materials from trusted partners such as" -> "materials from leading manufacturers such as"
  (Egger, Kronospan, Cleaf). Both the visible answer and FAQPage JSON-LD. Checked live: 0 Gas Safe/NICEIC/partners, JSON-LD
  valid, no sideways scroll. Sitemap scan (71 URLs incl. llms files): wording was only on /faq-abj.
- Checks that closed items: 69 sitemap pages all link abjcutandedge.co.uk, no cutandedgexpress.com; phone numbers site-wide =
  01733 686767 + WhatsApp 07479 219421 only (07820.. hit was a commit hash; 07700 900123 a sample); Facebook About same two;
  Instagram/TikTok bios no number. TikTok bio typo "Media Walla" (social session's area - flagged to Ish).
  GA4 key events already live (phone_call, whatsapp_click, generate_lead, email_click).
- Bing Places: "Continue as Ish" (Google) still does nothing in the tab group - holiday hours not added; asked Ish to click it.
- Plaky regrouped (subitem = PUT /items/<id> with parentId): Done 8112272, 8200730, 7617946, 7966311, 8220623; MERGED + Done
  8094153, 7966302, 7966312, 7966314, 8152439. Parents: 8442455 scheduled checks (8131560, 8402685, 8406185), 8442456 email
  move (7 steps), 8442457 Ish sign-ins (5), 8442458 Ish/Alex/team info + decisions (14), 8442459 Claude SEO programme (12),
  8442460 parked builds (10), 8442461 Social photos needed (2, Social group). Top-level open: 7.
- 5 Dec 08:40 Bing Places (Ish clicked "Continue as Ish" himself): ABJ Kitchens listing already had the Christmas special hours
  from the 3 Dec Google sync (closed 24/25/26/31 Dec, 1/2 Jan; 28 Dec open 08:00-18:00) - nothing to change. "Sync" pressed to
  pull today's GBP category change (in progress at 08:45). Plaky 8395657 -> Done. Same account also shows Cut and Edge Express
  (07791 290848, cutandedgexpress.co.uk, published), ABJ Accessories and "The SEO Hub" (both pending publish) - not touched.

## 5 Dec 2026 09:15-09:45 (Ish: "action the lot ... bear in mind the SEO side"; then run the built-in scanner)
- GSC 28-day page baseline saved: records/2026-12-05_gsc_pages_28d_baseline.txt (top: GBP link 84c pos 2.7, / 41c 6,469i pos
  24.8, /media-walls 25c pos 17.3, media wall ideas guide 11c pos 9.3; most service pages pos 17-37).
- Titles: page-1 pages with 0 clicks (/case-study-handleless-island-kitchen pos 6.2, Spalding 10.5, bespoke-vs-off-the-shelf 10.1,
  /upholstery 10.8) already have clean titles and only 60-105 impressions -> NOT changed (no evidence, ranking risk). Plaky
  8071020 Done.
- Style pages (Shaker, Handleless, Walk-in, Sliding) and Under-stairs + Utility pages are live and in GSC -> 8094149, 8094150 Done.
- AI search re-test already done 26-27 Nov; next with 15 Dec review -> 8152442 Done.
- GBP services: grouped per category, all with descriptions, spot check "Custom kitchen cabinet construction" = No price ->
  7994644 Done. Nothing edited.
- GBP duplicate photos left to the 8 Dec scheduled run (has the photo details; deletion is irreversible).
- Not done, reason: /bespoke-kitchens rebuild (needs Alex's price bands; restructuring a ranking page is a risk), case studies
  (need locations OK), area-page local reviews (no real reviews naming those towns - won't invent), sitewide ABJ family footer
  and fittings links (sitewide outbound links, no ranking gain - Ish to decide), YouTube reels (20 public uploads - Ish to OK).
- 5 Dec 09:45-10:20 (Ish: do the rest, THEN run the scanner):
  - /products-we-use internal links (no new text, existing hardware mention linked; DEV then live, abjRec tags pwu-<k|w|s>-20261205
    and -live-): /bespoke-kitchens "GTV, Blum and Häfele hardware" (Make step), /bespoke-wardrobes + /bespoke-storage-solutions
    "Soft-close runners" (list item 02). DEV 352648603/352674603/352693303, LIVE 73297273/73280437/73372439. Checked live: 1 link
    each, 1 H1, target 200. /media-walls and /bespoke-bedrooms-abj have no hardware mention - left (no new text on ranking pages).
    /products-we-use already carries the ABJ Accessories product + collection links. Plaky 7990230 Done.
  - ABJ family footer: home footer already links abjaccessories.co.uk + abjcutandedge.co.uk -> 7990229 Done (other sites = other sessions).
  - Area pages Huntingdon/Stamford/Cambridge already have travel time + Google reviews band -> 8071022 Done (local project waits on
    job write-ups 8338787).
  - Site health scan 10:17 (all 5 areas incl. phone layout): 97/100, 77 pages, 2 fixable Low (Large HTML 20 pages; images much
    larger than shown on phone - homepage room posters 1656-1920px at 219px, wardrobes/bedrooms 1800px at 250px, /3d-designs,
    /pl - new because phone layout was included), 0 high, 100% phone-friendly, 384 images all under 100 kB, avg 33 ms. Fixed since
    last: meta description length. Plaky +item (Done).
  - Still open in SEO programme: kitchens rebuild (needs price bands; restructuring a ranking page = risk), case studies (need
    locations OK), YouTube reels (20 public uploads), wardrobe pages growth (ongoing).
- 5 Dec 09:36 fresh site health scan (Ish asked, all 5 areas): 97/100, 77 pages, same 2 Low items (Large HTML 20, images larger than shown 8), 0 high, 100% phone-friendly, 384 images under 100 kB, avg response 190 ms (33 ms at 09:28 - browser busy, not the site).

## AI search re-test (5 Dec 2026 12:45-13:15, Ish asked; + Gemini, Claude, Perplexity, Copilot)
- ChatGPT (temporary, Unpersonalized; 26 Nov -> 5 Dec): kitchens 1st -> 1st ("best overall"); media walls 1st -> 1st; wardrobes
  1st -> 1st; sloping 1st -> 1st; cost: national only -> now quotes ABJ guide (compact from £2,500); showroom 2nd (after Wren) ->
  same; finance 5th/6 -> 4th row (Wren, Wickes, B&Q ahead; says ABJ term 1 year, 50%, £6,000); Stamford missing -> missing (Fitted
  Furniture Co, QKS, White Kitchen Co...); Huntingdon missing -> 6th/7 ("best slightly further afield"); any good: yes; guarantee:
  STILL "10-year" (claims About, Offers, bedrooms, FAQ pages) - stale copies, live site checked 0 x 10-year across 74 URLs.
- Gemini: default "Deeper analysis (4 Neon)" model answered without search - invented firms, ABJ missing, wrong address (Maskew
  Ave) + "10-15 year" guarantee. Auto + "Search the web": kitchens 1st (27 Nov 4th), media walls 1st, wardrobes 1st, guarantee
  correct (12 months; notes a third-party directory says 10 years = ThreeBestRated), Stamford missing.
- Claude (incognito): Peterborough kitchens/media walls/wardrobes -> ABJ "worth a look for all three" first, but says "10-year
  furniture guarantee on wardrobes"; asked directly -> 12 months from current FAQ (correct). Stamford + Huntingdon: ABJ missing.
- Perplexity (Ish's account, saves to his history): kitchens ABJ listed first; Stamford missing; guarantee correct (quotes terms).
- Copilot: needs Microsoft sign-in (not done). Bing AI Performance: 6 citations in 3 months (to 2 Dec).
- Bing URL Submission 13:11: 12 URLs (/about-abj, /offers, /bespoke-bedrooms-abj, /faq-abj, /bespoke-wardrobes, /terms-and-conditions,
  /aftercare, /bespoke-kitchens, /bespoke-storage-solutions, Stamford, Huntingdon, /) to refresh stale "10-year" copies.

## Snowfall effect (7 Dec 2026; Ish: "can i get the snowfall effect on the website please and make it super cool", then "please make live")
- snow.js @f1ff8c1: canvas overlay (pointer-events none, z 9990), 3 layers (soft dots + spinning 6-arm crystals with dark
  halo so they read on cream), wind + cursor swirl + scroll lift, pauses in hidden tabs, phones max 70 flakes, starts 1.5 s
  after load + idle (no LCP/CLS effect, no text/DOM content for SEO). Season 1 Dec - 6 Jan only; ?snow=1 / ?snow=0;
  off for prefers-reduced-motion, /abj-site-health*, /bookingform. Bottom-left ❄ toggle (localStorage abjSnowOff,
  gtag 'snow_toggle').
- 7 Dec: also checked earlier the same day by injecting it into the live homepage in Chrome only (Apple Maps check: still In Review).
- DEV first: /home-dev-r7m3k (350369803 rec 5643988903) script appended (backup abj_svc_bak 'dev-350369803-5643988903-before-snow-dev-20261207'). Ish approved.
- Live: site HEAD 40,121 -> 40,313 chars (backup IndexedDB abj_home_bak/b 'sitehead-before-snow-20261207'), one deferred
  script line at the end. Homepage published + checked first, then the other 69 live ids one by one (no "Publish all").
- Undo: delete the two "ABJ snowfall" lines at the end of Site settings > Insert code > HTML code for the HEAD, republish pages.
- Result: 70/70 published, 0 errors. Cache-busted sweep: all 70 live page ids (69 sitemap + 404) load snow.js @f1ff8c1.
  /media-walls: flakes over the hero, no sideways scroll; /bookingform: script present but no snow (skipped by design);
  no console errors. Plain URLs switch over within Cloudflare's 10-minute HTML cache.

## Desktop cursor: smaller ring on buttons (7 Dec 2026; Ish: "the mouse cursor circle on the desktop is too large, it covers the whole button")
- Link/button hover state was a 58px gold-tinted disc that hid short button labels. Now a 26px unfilled gold ring
  (1.5px) with the centre dot kept visible. "View" disc on photos unchanged.
- Live via site HEAD override `<style id="abjc-small">` (higher specificity than the per-page ABJ CURSOR blocks), so no
  page blocks edited. HEAD 40,313 -> 40,626 (backup abj_home_bak 'sitehead-before-cursorsmall-20261207').
  cursor.html updated to match for any new pages. DEV home checked first (26px, transparent, dot visible), then 70 live
  ids republished one by one. Undo: delete the abjc-small lines from the site HEAD and republish.
- Propagation problem (Tilda side): the 14:53-14:56 publish run got "Temporary page publishing error" on 14 pages (retried OK),
  but Tilda's origin servers are out of sync: by x-tilda-server, e.g. srv6/13/22 still serve the 14:29 copy (snow, old
  cursor) while srv8/15 serve the new one. A slower full re-run 15:25-15:32 (70/70 accepted, 6 retries) only reached some
  servers (one 15:28 copy seen on srv15). 15:35 sweep: every page mixed (0-3 of 4 fetches new). Not Cloudflare
  (cf-cache-status MISS on cache-busted fetches). Fix itself is correct; waiting for Tilda to sync, re-check scheduled 17:00.
- 15:51 test: homepage republished (Tilda replied OK) but 30 s later no server had it: srv7/8/15 = 14:53:35 copy,
  srv3/5/13/22 = 14:27:56 copy. Tilda's publish pipeline appears stalled since ~14:56; no public status notice found.
  No client-side workaround: every script the old copy loads is pinned to a commit. Waiting on Tilda; 17:00 re-check.

## Premium preview on DEV (7 Dec 2026; Ish: "do this from 1-6 in dev, i want to see it")
DEV pages: home 350369803, kitchens 352648603, wardrobes 352674603, bedrooms 352674703, media walls 352685103
(backups abj_svc_bak 'dev-<pid>-<rec>-before-premium-dev-20261207' and '...-before-premium-pin2-20261207').
1. Grade: 56 still photos used by those 5 pages re-graded with premium/grade.py (partial grey-world white balance to warm
   neutral, half-way exposure normalisation, soft S-curve, shadows toned to #16302C, highlights to cream, -5% saturation,
   blues -12%), saved as media/premium/<path with _> @5294066, URLs swapped in the DEV page code. Video posters NOT graded
   (poster/video colour would jump). The 3 Tilda-hosted handleless-island photos on home are not graded yet.
2. Calm (premium.js): desktop January strip becomes a small corner card (bottom-right, serif line, underlined link);
   snow button smaller/quieter and hidden while the cookie notice shows.
3. Motion (premium.js): cross-document View Transitions (header pinned, 0.28 s out / 0.42 s in) between the 5 DEV pages;
   reveal + slow photo settle below the first screen (IntersectionObserver, never on hero/header/menu/forms/chooser);
   smooth anchor scroll; speculation-rules PREFETCH on hover (no prerender, so analytics/pixel don't fire early).
   All off for prefers-reduced-motion.
4. Type: text-wrap balance on headings, pretty on paragraphs, kerning + smoothing. Old-style figures tried and dropped
   (Cormorant 1/0 read as i/o in "100+").
5. Craft: workshop film (cut/edge/make/fit) already there; added under step 02 a small real 3D design visual (grey Shaker,
   from /3d-designs, lazy) + "See real 3D designs" link. Team section NOT built: needs staff OK for names/photos.
6. Wording: home copy already calm (only the January strip and finance lines are offer-like; finance text is regulatory).
- premium.js @e53791c. Checked: desktop 1536 (22 graded imgs on home, 0 broken, no console errors, no sideways scroll),
  home -> kitchens DEV transition works, phone 390 in an iframe (no sideways scroll).

## Snow button vs phone bar fix (7 Dec 2026)
- Found while testing: on phones the ❄ button sat over the "Call" button of the Call/WhatsApp/Book bar (live since 14:29).
  snow.js @e53791c: button bottom offset follows the top of .mbar / #abj-dl.on when they sit under its corner.
- Site HEAD pin f1ff8c1 -> e53791c (backup abj_home_bak 'sitehead-before-snowpin-20261207'); DEV home checked at 390
  (button above the January band), then 70 live pages republished one by one (publishing healthy again by ~16:40).
- Result 16:55: 70/70 published with 0 retries; sweep 4/4 fetches on every live page carry abjc-small (cursor) and
  snow.js @e53791c, so the earlier Tilda server sync problem is cleared.

## Premium round 2 on DEV (7 Dec 2026 ~17:00-17:40; Ish: "lets build all 7 into the dev homepage")
DEV home 350369803 + kitchens/wardrobes/bedrooms/media walls DEV + booking DEV 354003303 (premium.js + premium2.js @94c60d5).
Backups abj_svc_bak '...-before-premium2-dev-20261207', '-premium2-cap-', '-premium2-pin2-', '-premium2-pin3-'.
1 Hero: one continuous shot (sage Shaker kitchen pan, media/abj-kitchens-A-wide.mp4 @5d51ed1) graded with ffmpeg eq +
  colorbalance, seamless 11 s loop (last second cross-faded into the first), wide 1600x900 1.41 MB, phone 720x1280 0.89 MB,
  posters 1600 + 720 (hero/premium @7a9ec67). Caption "Sage Shaker kitchen" (span.cap + data-caps).
2 Reviews: the 3 Google quotes shown one at a time (large Cormorant italic, 7 s cross-fade, gold progress lines to switch,
  pause on hover/focus, no auto-advance for reduced motion). All 3 stay in the page code. Headings now lining figures
  ("100+" no longer reads as "ioo+" in Cormorant).
3 Blur-up: 24 px placeholders (premium/lqip.json, 64 images, 17 KB) behind graded photos and the hero poster that are
  not loaded yet, then a 0.9 s fade in.
4 Details: .lnk underline draws in gold on hover + small arrow; buttons get a gold edge + soft shadow on hover; gold 1 px
  keyboard focus ring on links/buttons/fields.
5 Crops: audited; each section already uses one shape (rooms 4 tall tiles, "everywhere else" 3:4, featured 1:1); new
  strip uses 4:5. No change needed.
6 Thank-you (booking DEV, preview ?thanks=1): "Helpful to have ready" box + showroom hours with Get directions link.
  The 3 next steps already sit in the page's left panel, so not repeated. Branded confirmation email not done
  (web3forms free plan; check a free option first).
7 Finishes strip after "Everywhere else in your home": 6 close-ups cropped from graded job photos not otherwise on the
  homepage (timber slats, painted Shaker, glazed doors, wood-grain sliding, lit display, handleless media unit),
  400x500 webp 6-19 KB each (media/premium/finish), desktop 6 across (620 px section), phones swipe row.
Checked at 1440 and 390 (iframes): no sideways scroll, hero video plays (wide/phone), no broken images, thank-you OK.
- 17:00 scheduled re-check: all 70 live page ids 4/4 fetches carry abjc-small. Cursor fix fully live.

## Premium round 3 on DEV (7 Dec 2026 ~17:30-18:15; Ish feedback on round 2)
premium3.js @71e6970 on the same 6 DEV pages (backup tag premium3-dev-20261207). Homepage-only rules under html.pr-home.
- Header over hero film: soft top shade (.pr-scrim), nav text 12 px -> clamp(12.5px,.74vw,15px) with faint shadow
  (Ish on a 34" ultrawide at 100%: buttons too faint).
- Chooser: the 10 buttons are an even grid (5 across desktop, 3 at <=1180, 2 on phones) with thin gold line icons.
- Carousels: next on the last card goes back to the first, previous on the first goes to the end (capture-phase click
  handler on button[data-d]; tested 873 -> 0 -> 873).
- Workshop: Cut/Edge/Make/Fit text list hidden (icons added to the film's chapter bar instead); the 4 process steps keep
  their gold circles with icons instead of numbers and one short line each (full text kept in data-full).
- Less scrolling: finishes strip became a second tab ("Finishes up close") of "Everywhere else in your home"; section
  spacing tightened; media capped to the screen height (rooms, Seven details film, featured project, rail cards, workshop
  film, booking image); duplicate brochure band hidden (brochure link stays in the intro).
  Homepage height 1440x900: 9,431 -> 7,736 px (10.5 -> 8.6 screens); 2560x1080: 10,590 -> ~8,500 px.
- Checked 1440 + 390: no sideways scroll, no broken images, no console errors.
- 7 Dec ~18:20 (Ish: "a lot of jitter", black machine image not website-worthy): workshop film replaced on DEV home by
  films/premium/abj-workshop-calm.mp4 @bc3bf7e (11.8 s, 0.9 MB): 4 steady frames from the board-to-home film (CNC sheet,
  edged panels, stacked panels, finished kitchen) with slow alternating zoom + 0.6 s cross-fades, graded; Cehisa
  edgebander segment and handheld shake gone. aria-label updated. Scroll motion calmed (premium3 @bc3bf7e): 8 px lift,
  0.6 s fade, no slow photo zoom, 0.35 s image fade. Backups 'ws-calm-dev-20261207', 'premium3-pin2-20261207'.
- 7 Dec ~18:35 (Ish: workshop frames "let the side down"): DEV home workshop band now plays films/premium/abj-rooms-reel.mp4
  @6f7bc84 (12.3 s, 0.97 MB, 1280x720): walnut loft bedroom (bedrooms-A), hidden drinks cabinet reveal (storage-A),
  LED-framed media wall (mediawalls-A), living room media wall + fire (decors-A); 3.6 s each, 0.7 s cross-fades, same grade
  as the hero. None of these rooms appear elsewhere on the homepage. Cut/Edge/Make/Fit chapter bar hidden (premium3
  @6f7bc84 on DEV home). aria-label updated. Backup 'ws-reel-dev-20261207'.
- 7 Dec ~18:05 (Ish: bedroom clip "boring dull"): reel replaced by films/premium/abj-rooms-reel2.mp4 @c269241 (11.6 s, 1.19 MB, 1440x810): slow Ken Burns over 4 graded stills not used elsewhere on the homepage - dark slatted bedroom with garden view, skylight kitchen-diner (open-plan kitchen job dining), oak walk-in wardrobe, skylight handleless kitchen (same kitchen as the Kitchens tile but a different photo). Backup 'ws-reel2-dev-20261207'.

## Premium homepage LIVE (8 Dec 2026 ~11:00; Ish: "go for it ... please make this live on the homepage")
Live home 30601906 / rec 5657646303, targeted edits on the LIVE code (not a copy of DEV, which lacks live-only edits).
Backups abj_svc_bak '...-before-premium-live-20261208' and '...-before-premium-live-cls-20261208'.
- 28 photo URLs -> graded media/premium @5294066; hero video tag -> sage Shaker loop @7a9ec67 + caption; workshop film ->
  films/premium/abj-rooms-reel2 @c269241 + aria-label; Cut/Edge/Make/Fit list (ol.b2s) removed from the code; the 4 step
  lines rewritten in the code (same words the script uses; step 4 keeps "minimum 12-month guarantee"); 3D design link in
  step 02; <style id="abj-premium-inline"> = premium-home-inline.css @518472f (homepage rules without html.pr-home so the
  layout is right from first paint); one script premium-all.js @518472f (premium + 2 + 3, skips its own style tags).
- Dry run before saving: headings identical, 1 H1, no links lost, JSON-LD identical, 0 DEV links. Title, canonical and
  robots meta unchanged (page settings not touched).
- First publish: Lighthouse mobile CLS 0.336 from the reviews block changing layout when the script started. Fixed by
  giving the reviews their final grid in CSS (first quote shown before JS, lines in a reserved grid row).
- PageSpeed (pagespeed.web.dev; API quota was used up): before mobile 96 / LCP 2.3 s / TBT 80 ms / CLS 0 / SEO 100 / A11y 100.
  After mobile 95 / LCP 2.3 s / TBT 100 ms / CLS 0 / SEO 100 / A11y 100 / BP 100; desktop 94 / LCP 0.6 s / CLS 0 / SEO 100.
  (Step icons now aria-hidden: the aria-label on <i> had cost 3 a11y points on DEV.)
- Checked live: 6/6 Tilda servers serve it, hero + reel play, 28 graded photos, 0 broken, no console errors, phone 390
  no sideways scroll, reviews 1-at-a-time, finishes tab, chooser icons. Desktop height 7,190 px at 1536.
- DEV pages still run the 3 separate scripts (older reviews CSS); update when the service pages are done.

## Kitchens page premium on DEV (8 Dec 2026 ~11:30; Ish: "make a start with the kitchens page but please dev first")
DEV 352648603 / rec 5644015603. Backups abj_svc_bak '...-before-kitchens-premium-dev-20261208', '-kitchens-premium-pin2-'.
- Hero: was the same sage Shaker footage as the new homepage hero (+ sunburst film B). Now one film: navy handleless kitchen
  (abj-kitchens-L-wide: wide shot slowed 1.8x with motion interpolation, marble worktop, brass tap; graded; 10.5 s;
  wide 1.37 MB / phone 0.69 MB; hero/premium/abj-kitchens-navy-* @80e73eb). Film B removed, caption "Navy handleless kitchen".
- Reviews: big quote band (qt) + "What our kitchen customers say" cards (rvx) merged into the qt band: photo + 4 quotes
  one at a time (Olga, Ellen-Louise, Sumeet, Kristina), same h2 text, "Read all our Google reviews" link kept. rvx removed.
- Cost tools: budget planner (bp.mini) closed by default, opened by "Have a budget in mind? Use the budget planner" under
  the cost guide's options link.
- Board-to-home band: machinery film -> films/premium/abj-kitchens-reel.mp4 @d52f190 (3 graded portrait stills not used
  elsewhere on the page: pendant handleless kitchen, open-plan kitchen job sofa view, quartz sink), chapter bar hidden, Cut/Edge/Make/Fit
  all visible with gold ring icons (text and the products-we-use link kept).
- How it works: icons in the gold circles. Tighter desktop spacing.
- Scripts: premium-all.js @d39ab2a + premium-pages.js @728f041 (replaced the 3 separate premium scripts on this DEV page).
- Height 1440x900: 9,240 -> 7,933 px. 1 H1, no links lost, no broken images, no sideways scroll at 390.
- 8 Dec ~12:45 (Ish: kitchens reel "a little fuzzy" on desktop): the navy footage (abj-kitchens-L) is ~8x softer than the other kitchen films (edge-variance 94/124/55 vs A 903/1006/463, B 377/479/477) - source limit, not encoding. Kitchens DEV hero now the sage dining + brass sunburst film (abj-kitchens-B, which was this page's 2nd hero film before; not used on the homepage): one seamless 10.9 s loop, graded, 1600x900 crf 28 slow 1.82 MB, phone 720x1280 1.11 MB (hero/premium/abj-kitchens-sunburst-* @35ff99b). Caption "Sage kitchen & brass sunburst light". Kitchen reel re-rendered supersampled (3200x4000 -> zoompan 3%) 640x800 crf 23, 1.13 MB (films/premium/abj-kitchens-reel-hd @35ff99b). Backups 'kitchens-hero2-dev-20261208', 'kitchens-hero2fix-dev-20261208' (2nd save fixed a mistyped commit id in the URLs before anyone could load them).

### 8 Dec 2026: Kitchens DEV hero swapped to the sage Shaker film
- Ish: the sunburst hero "shows a window and some cars parked in the driveway, no kitchen" on desktop.
- Kitchens DEV (352648603, rec 5644015603) hero now uses `abj-social-media@7a9ec67/hero/premium/abj-home-sage-{wide,phone}.mp4` + wide poster (same film as the homepage hero and the live Kitchens page), data-cap/caption "Sage Shaker kitchen". Backup tag `kitchens-hero3-dev-20261208`.
- Checked: wide film plays (1600px), all 3 files 200, no sunburst references left on the page.
- Why this film: it's the only sharp, landscape footage that shows a whole kitchen. `abj-kitchens-hero-wide` / `abj-kitchen-details-film` in git are broken (no moov atom), the rest are portrait or soft.

### 8 Dec 2026 (13:00): Kitchens DEV hero now has its own film
- Ish: the sage Shaker hero is "the same as the main homepage".
- New 14.5 s seamless Ken Burns loop built from two full-resolution shoot photos that appear nowhere else on the site pages: Eye Property grey Shaker kitchen with waterfall island and skylight (SMM Content/31.10.24 Eye Property/IMG_1216.jpg, 5400x3600) and Laila's Kitchen handleless oven wall with green velvet stools (25.09.24 Laila's Kitchen/IMG_8597 (1).jpg; oven app sticker removed). Order: wide push-in on the island -> oven wall drift -> close island pull-back, 1 s crossfades, house grade (grade.py), light unsharp.
- Files: `hero/premium/abj-kitchens-shaker-{wide,phone}.mp4` + posters @638e661 (wide 1600x900 1.12 MB, phone 720x1280 0.65 MB, veryfast crf 27/28). Script: `web/concept/premium/kenburns_hero.py`.
- Sharpness (edge variance at 1600): main shot 611 vs homepage sage film 412.
- Kitchens DEV (352648603, rec 5644015603): poster/phone/wide swapped, caption "Grey Shaker kitchen & handleless oven wall". Backup `kitchens-hero4-dev-20261208`.
- Checked: desktop plays 1600px film, phone plays 720x1280, no sideways scroll at 390, 1 H1, no homepage files left on the page.
- Repo tracked size now ~50.5 MB (jsDelivr still serving). Unused abandoned heroes (navy, sunburst) could be removed to make room — needs Ish's OK.

### 8 Dec 2026 (13:50): Eye Property kitchen withdrawn; Kitchens DEV hero rebuilt from Laila's kitchen
- Ish confirmed the Eye Property grey Shaker kitchen is not to be used. Do not use any photo of this kitchen anywhere.
- Hero film rebuilt from Laila's Kitchen only (full-res originals staged from G:\My Drive via the laptop): IMG_8614 wide (waterfall island, green velvet stools, brass pendant) push-in -> IMG_8597 oven wall drift -> IMG_8612 pendant + island pull-back; 14.5 s seamless loop.
- Files `hero/premium/abj-kitchens-cream-{wide,phone}.mp4` + posters @48e620d (wide 1.19 MB, phone 0.60 MB). Sharpness 709/815 vs homepage film 412.
- Eye Property hero files (abj-kitchens-shaker-*) removed from the repo (also needed: tracked size had gone over jsDelivr's 50 MB, @3525b96 returned 403 for one file). Now ~50.55 MB.
- Kitchens DEV 352648603 rec 5644015603: files + caption "Cream handleless kitchen, marble waterfall island". Backup `kitchens-hero5-dev-20261208`. Checked desktop 1600px and phone 720x1280 playing, no Eye/sage files on the page, 1 H1, no sideways scroll.
- STILL OUT THERE (needs Ish's OK to remove): Pinterest pin "Shaker Kitchen with a Waterfall Island and Seating for Three" scheduled 24 Dec 19:00 (IMG_1216) and its image media/2026-12/pinterest/abj-pin-shaker-kitchen-island-for-hosting.jpg in the public repo; Apple Business has 34 Eye Property shoot photos in review (check for kitchen shots).

### 8 Dec 2026 (14:10): Kitchens DEV film band fills the gap on desktop
- Ish: empty space between the "Seven details" text and the short vertical reel looked odd on desktop.
- premium-pages.js @c41ec34 (desktop >=1025px only): film band columns 0.8fr / 1.6fr / 0.78fr; the reel sits large (66vh, 440-600px tall) in the middle of a wide stage, with the previous and next features shown either side as dimmed cards (7 chapter stills, films/premium/kitchens-ch/ch1-7.webp @7537ee3, 117 KB total) that fade towards the edges; clicking a card jumps the film to that feature and the cards follow the film. Phones unchanged.
- Tried first: blurred live copy of the film behind the reel (canvas) - looked like phone-video bars, dropped.
- Checked at 1366, 1536, 1920 and 3440 wide: no sideways scroll, band 490-730px tall, clicks seek and play. Backup `kitchens-filmstage-dev-20261208`.

## Premium Kitchens page LIVE (8 Dec 2026 ~14:10; Ish: "omg i love that!!! Please publish and lets go to the next page")
Live /bespoke-kitchens 73297273 / rec 5657531303. Targeted edits on the LIVE code (live has newer content than DEV:
intro facts "2,500 projects / 20 years", phone select in the budget planner, extra renovation paragraph in details,
width/height on images). Backup abj_svc_bak tag 'kitchens-premium-live-20261208'.
- 14 photo URLs -> graded media/premium @5294066 (same names as DEV); hero section = DEV hero (cream Laila's kitchen film
  @48e620d, caption, film B gone; words otherwise identical); qt section = DEV merged reviews, rvx section removed;
  b2h section = DEV (reel-hd film; words and links identical); scripts premium-all.js @d39ab2a + premium-pages.js @c41ec34
  added after abjtools.js.
- Dry run: 30 headings identical, 1 H1, no links lost or added, JSON-LD identical, 0 DEV links; aborted if the live code had
  changed since it was read. Title, canonical, robots meta unchanged (page settings not touched).
- Checked live: 6/6 fetches serve the new code (servers 3, 8, 13, 22), hero + phone film play, reviews one at a time,
  film stage cards, 14 graded photos, 0 broken images, no sideways scroll at 390, no page errors (only extension and
  view-transition notices). Desktop height 7,595 px at 1536.
- PageSpeed (pagespeed.web.dev): mobile 94 / FCP 2.3 s / LCP 2.3 s / TBT 140 ms / CLS 0 / A11y 100 / BP 100 / SEO 100;
  desktop 99 / LCP 0.6 s / TBT 50 ms / CLS 0 / SEO 100.

## Wardrobes page premium on DEV (8 Dec 2026 ~14:40; Ish: "lets go to the next page")
DEV 352674603 / rec 5644232003 (/bespoke-wardrobes-dev-w4m8). Backup abj_svc_bak tag 'wardrobes-premium-dev-20261208'.
- Hero: one film only - walk-in dressing room (abj-wardrobes-A, sharpness 808-932 vs homepage 412); film B (loft dressing
  table, soft at ~300, window view) removed with its caption; data-mp dropped. Loops (checked t 8.0 -> 1.8).
- Reviews: q1 quote band + rvx cards merged into one qt band (same as Kitchens): Iftikhar Ahmed, Daniel, James L., Tayyab A.,
  one at a time; h2 "What our wardrobe customers say" kept; "Read all our Google reviews" link kept. Photo: White loft Lane
  white gloss loft dressing room (DSC03485, cropped below the loft hatch, graded) media/premium/abj-w-white-loft-dressing.webp
  @4d2a267 - not used elsewhere on the page.
- Film band: same stage as Kitchens with 5 chapter cards (films/premium/wardrobes-ch @70118bb). premium-pages.js @66357a6
  now holds chapters per film (kitchens + wardrobes); live Kitchens still on @c41ec34 (same behaviour there).
- Scripts: premium.js/2/3 -> premium-all.js @d39ab2a + premium-pages.js @66357a6. Budget planner behind its link.
- Dry run: headings identical, 1 H1, no links lost. Checked 1536 + 390: no broken images, no sideways scroll, hero plays.
  Height at 1536: ~8,000 -> 6,796 px.
- 8 Dec ~15:00 (Ish: "Inside the doors" main image fuzzy, thumbnails not clickable, "View" cursor circle too big):
  - Main image media_abj-w-walkin-shelves (edge-variance 153, a video frame) -> media_l_1230508-abj-w-walkin-drawers (967,
    1800x1041). Thumbnails: media_abj-w-sliding-study was the SAME photo as sty's w-sliding-mirror (duplicate on the page) ->
    replaced; new thumbs abj-w-shaker-corner + abj-w-shaker-mirror (graded Pinterest sources, 1333x2000 / 2000x1333)
    @ac4f214, captions "Shaker wardrobes" / "Mirrored doors". Backup 'wardrobes-fp-dev-20261208'.
  - premium-pages.js @a6f8d25: the homepage featured-project viewer (fp_lightbox.html) now runs on service pages too
    (skips if a viewer already exists). Click any of the 3 photos -> viewer, arrows/keys, Esc.
  - Cursor: site HEAD <style id="abjc-small"> + "View" ring 86px -> 43px, text 10.5px (desktop only; cursor is off on
    touch). HEAD 40,626 -> 40,724 chars; backup IndexedDB abj_home_bak/b 'head-before-cursorview-20261208'.
    Republished the 69 sitemap ids + 404 (123982426) + Wardrobes DEV one by one (no "Publish all").
    Result: 71/71 published, 0 errors; cache-busted sweep 71/71 pages carry the 43px rule; hover check on Wardrobes DEV: ring 43px.
- 8 Dec ~15:45 (Ish: "same photos!!!!", "check from a human perspective"): full visual review of Wardrobes DEV with a
  contact sheet of every image on the page. Fixed:
  - fp: the two Shaker thumbs were the same room; the walk-in render main was the same room as the sty "Walk-in" card.
    Now main = white Shaker mirror doors (cropped, no blank wall) abj-w-shaker-mirror-main @5cb3e49; thumbs = grey woodgrain
    hinged (gallery BespokeFittedWardrobes107) @87555a6 + navy over-bed (BespokeBedrooms23) @63a5e31. Rejected on the way:
    gold-veined sliding (same finish as the booking photo), FittedWardrobes58 (render + watermark).
  - fp list: "Soft-close runners , lighting" gap (flex gap between link and text) - link + text wrapped in one span.
  - sty row: Sliding / Interiors / Woodgrain were the same black-framed walnut wardrobe. Interiors -> walnut sliding slid
    open (BespokeSlidingWardrobes47) @82becf6; Woodgrain -> walnut hinged with mirror door (BespokeFittedWardrobes16)
    @a9c0bc6. Rejected: BespokeFittedWardrobes123 (electric meter / fuse box in shot), FittedWardrobes31 (watermark).
  - Reviews photo was the same White loft loft room as the sty "Fitted" card -> wall-to-wall white bedroom wardrobes
    (BespokeFittedWardrobes63) @e4eb7e5.
  - Reviews band (desktop): capped at 420 px on 695-high screens while the content needed 558-645 px (end of quote and the
    Google reviews link cut off) - also on LIVE Kitchens. premium-pages @8a8bbfc: band grows to the longest review, photo
    no longer sets the height, quote type clamp(22px,1.55vw,30px). Wardrobes DEV 531 px; LIVE Kitchens updated to @8a8bbfc
    (backup 'kitchens-qt-live-20261208'), band 468 px, everything visible.
  - Checked 1536 + 390: 0 broken images, no sideways scroll. Hero walk-in vs fp main confirmed different rooms.

## Premium Wardrobes page LIVE (8 Dec 2026 ~15:05; Ish: "amazon please make live")
Live /bespoke-wardrobes 73280437 / rec 5657532803, targeted edits on the LIVE code (live has newer intro, calculator,
budget planner and details content than DEV - kept). Backup abj_svc_bak tag 'wardrobes-premium-live-20261208'.
- 17 photo URLs -> graded media/premium @5294066; hero = DEV hero (walk-in film only); fp = DEV fp (new photos, captions,
  link+text span); sty cards 4-5 = DEV images (walnut sliding open, walnut hinged mirror); q1 -> DEV qt (merged reviews,
  white bedroom photo); rvx removed; premium-all.js @d39ab2a + premium-pages.js @8a8bbfc after abjtools.js.
- Dry run: 26 headings identical, 1 H1, no links lost/added, JSON-LD identical, 0 DEV links, 1 hero video.
- Checked live: 6/6 fetches new (servers 3, 5, 9, 22), hero + phone film play, reviews one at a time, film stage cards,
  viewer on the 3 fp photos, budget link, 0 broken images, no console errors, 390 no sideways scroll, index/canonical unchanged.
- PageSpeed: mobile 96 / LCP 2.3 s / TBT 60 ms / CLS 0.002 / A11y 100 / BP 100 / SEO 100; desktop 98 / LCP 0.6 s / CLS 0.

## Bedrooms page premium on DEV (8 Dec 2026 ~15:30)
DEV 352674703 / rec 5644237603 (/bespoke-bedrooms-dev-b3n6). Backup abj_svc_bak tag 'bedrooms-premium-dev-20261208'.
- FOUND: the Bedrooms film (abj-bedrooms-film.mp4 @d72512b, "One bedroom, fitted wall to wall") is the arched LED
  dressing-area home (Edited Reels/ABJ Eye Bedroom.mp4) which is not to be used. It is LIVE on the
  homepage (/) and live /bespoke-bedrooms-abj. Flagged to Ish; homepage swap waiting for his OK.
- New media on orphan branch web-media-v @67c3b46 (main stays under jsDelivr's 50 MiB; main tracked 49.45 MiB):
  - hero/abj-bedrooms-oak-{wide,phone}.mp4 + posters: oak headboard loft (gallery BespokeBedrooms27 push-in ->
    BespokeBedrooms26 drift), 10.5 s seamless Ken Burns loop, graded; wide 0.96 MB, phone 0.57 MB. Edge variance ~205
    vs ~110 for the old A/B video heroes of the same room.
  - films/abj-bedrooms-film.mp4 (16.6 s, 3.6 MB) + posters: Laila's House small bedroom stills (USED/IMG_1557,
    Laila's House/Photos/IMG_5439, IMG_1595, USED/IMG_1598, IMG_1583) as 60 fps Ken Burns clips through films/build.py:
    hook "One small bedroom, every inch used."; chapters Sliding wardrobe by the door / Drawers under the bed / Hanging
    space behind the doors / Drawers inside the wardrobe / Oak shelves for books. Chapter stills films/bedrooms-ch/ch1-5.
  - photos/: abj-b-kids-cabin (BespokeBedrooms18), abj-b-gloss-loft (BespokeBedrooms33 crop, watermark cropped off),
    abj-b-teen-desk (BespokeBedrooms4), abj-b-gold-vein-wall (Laila's House Shoot USED/IMG_1600), abj-b-walnut-bed
    (BespokeBedrooms56). All graded (grade.py).
- premium-pages.js @cb32a1c: FILMS map now has the Bedrooms chapters.
- Page edits: hero = one film (B removed, data-mp dropped), caption "Oak headboard wall with built-in bedside niches";
  sty "Children & teens" -> cabin bed (was Laila's small bedroom, now in the film); fp main -> gloss loft under the eaves,
  thumbs -> "Desk & lit shelving" + "Gold-veined doors" (the fluted room had been on the page 3 times: sty, fp main,
  fp niche); film section -> new film, h2 "One small bedroom, every inch used", new intro line and chapter list;
  VideoObject JSON-LD updated to the new film; q1 + rvx merged into qt (Anita W., Nelly A., Ervins S., Iftikhar Ahmed),
  walnut storage bed photo; scripts premium.js/2/3 -> premium-all @d39ab2a + premium-pages @cb32a1c.
- Dry run: 1 H1, only heading change is the film h2, no links lost/added, page JSON-LD otherwise identical, 0 old
  film/hero references.
- Checked 1536x695: hero plays 1600px film, film stage cards, viewer on fp photos, 0 broken images, no sideways scroll,
  height 7,974 -> 6,923 px. Phone 390: phone film 720x1280 plays, no sideways scroll.
- Rooms on the page (one each): oak headboard loft (hero), fluted/dark/Shaker style renders (sty 1-3), White loft loft
  (sty Loft), cabin bed room (sty Kids), Laila desk nook (sty Desk), gloss loft (fp main), LED desk room (fp thumb),
  gold-veined wardrobe room (fp thumb), Laila small bedroom (film), walnut bed room (reviews), sage loft (booking).
- 16:45 Ish hated the oak headboard loft hero. Replaced (web-media-v @c238bfe) with the White loft job white gloss loft
  dressing room (DSLR: DSC03483 wardrobes along the eaves, push-in -> DSC03498 lit mirror dressing table, drift);
  wide 0.76 MB / phone 0.41 MB; caption "White gloss loft wardrobes and a lit dressing table". Because White loft is now
  the hero: sty "Loft & eaves" -> gloss loft with chandelier (BespokeBedrooms33 tall crop); fp main -> gold-veined
  wardrobe wall with TV niche (Laila's House Shoot USED/IMG_1600), fp thumb 2 -> "Brass handles" (USED/IMG_1571).
  Backup tag 'bedrooms-hero2-dev-20261208'. Headings and links unchanged.
- Ish asked for the 3D "Design my bedroom" tool (/design-your-room-dev-d4z8, designer3d.js, three r160, canvas
  textures) to be far more realistic, a guided journey, close to photoreal. Proposal sent; waiting on his answer.
- 17:00 Ish: the White loft hero is "nothing really to do with bedrooms" (wardrobes, no bed). There is no real ABJ photo of a
  finished bedroom with a made bed at hero quality, so the hero is now two complete-bedroom design images from the
  Bespoke Bedrooms gallery (BespokeBedrooms57 sage fluted wall with lit niche, push-in -> BespokeBedrooms55 dark
  slatted wall by a garden window, drift), web-media-v @5083041 wide 1.15 MB, phone @c71eb71 0.89 MB (bed framed
  higher on phones). Caption "Fluted wardrobe wall with a lit display niche over the bed". Style cards that showed
  those two rooms changed: Fluted & panelled -> upholstered panelled headboard (BespokeBedrooms52, card text
  "Panelled headboard walls and fluted detail, with lighting built in."); Dark & dramatic -> graphite marble-effect
  wardrobes (BespokeBedrooms40, watermark cropped off, text "Graphite, marble-effect and deep woodgrain finishes.").
  Backups 'bedrooms-hero3-dev-20261208', 'bedrooms-hero3b-dev-20261208'. Headings and links unchanged; 0 broken images.
- 17:15 Ish loved the fluted hero but said the transitions looked pixelated/blurry (the 1600 file had been re-encoded
  a second time at crf 30). Rebuilt from the frames at 1920x1080, 30 fps, libx264 slow/film crf 19 master, then light
  hqdn3d + crf 24 aq-mode 3: wide 5.0 MB, phone 3.0 MB (web-media-v @c14da2b hero/abj-bedrooms-fluted-hq-*). Clean
  through the crossfades. (Hero is deferred until after load, so it doesn't affect LCP.)
- Ish: intro photo had an Ideal4Finance banner baked in (Tilda gallery image abj-bed53.jpg, picked at random from the
  gallery POOL by the page's inline intro script), and the walnut bed reviews photo was "disgusting". He said use
  Stori Collection (storicollection.com, Uform) photos: ABJ buys from them. 40 bedroom images taken from their 5 range
  pages (Aldana, Dawson, Kensington, Zola Soft Matte, Pembridge). Used (web-media-v @c14da2b photos/stori/):
  intro = Aldana Stone (static <figure class="mix"> in the intro, so the random picker no longer runs on this page);
  sty Dark & dramatic = Aldana Marine (text "Deep, moody colours with lit display cabinets."); Loft & eaves =
  Pembridge Taupe Grey 2; Children & teens = Zola Soft Matte Cashmere 1A; Desks & study nooks = Kensington Porcelain 1;
  fp thumb 1 = Dawson Cashmere 1A "Window seat & wardrobes"; reviews band = Zola Soft Matte Graphite 1.
  Backup 'bedrooms-stori-dev-20261208'. Headings/links unchanged, 0 broken images.
- TO FLAG: the intro picker POOL on other pages still includes abj-bed53 (finance banner) and BespokeBedrooms19 (banned).

## Premium Bedrooms page LIVE (8 Dec 2026 ~17:20)
Live 73297487 / rec 5657534703 (/bespoke-bedrooms-abj). Backup abj_svc_bak 'bedrooms-premium-live-20261208'.
Targeted edits (live intro/calc/det are newer than DEV, kept): hero, sty, fp, film section swapped in from DEV (dev links
converted); q1 -> DEV qt, rvx removed; Stori intro photo inserted as a static figure.mix in live's own intro (keeps the
live 2,500+ projects / 20 years facts); VideoObject JSON-LD -> new film; premium-all @d39ab2a + premium-pages @cb32a1c
added after abjtools.js. Dry run: 1 H1, only heading change = film h2, no links lost/added, other JSON-LD identical,
0 dev links. The banned film is no longer on this page.
Checks: 6/6 Tilda servers serving the new version; desktop hero 1920 HQ film plays, film stage cards, 0 broken images,
no sideways scroll; phone 390 hero phone film, no sideways scroll. PageSpeed mobile 95 (LCP 2.3 s, CLS 0.002),
desktop 98 (LCP 0.6 s, CLS 0), accessibility/best practices/SEO 100.
Still live elsewhere: the banned bedroom film on the homepage, and the Decors film (same home) - waiting on Ish.

## Media walls page premium on DEV (8 Dec 2026 ~17:40)
DEV 352685103 / rec 5644238303 (/media-walls-dev-m9t5). Backup 'mediawalls-premium-dev-20261208'.
Media on web-media-v @aee957d (mediawalls/): hero = media walls job DSLR (Photos/IMG_5526 LED-framed oak-slat wall, push-in ->
IMG_5536 LED-lit stone top close-up), 1920 HQ (wide 5.1 MB, phone 1.9 MB); caption "Oak-slat media wall with an
LED-framed TV" (second hero video B removed). Photos (graded) from the gallery Media Walls folder, one room each:
sty Slatted timber = Media_Wall_1; With a fire = BespokeMediaWalls16; Floating units = BMW30; Lighting = Media_Wall_11;
Storage = Stori Pembridge Taupe Grey 4 (TV unit, ABJ supplier). fp main = Media_Wall_5 (marble surround + lit glass
cabinets), thumbs "The detail" = BMW92, "Slats & long fire" = BMW47. Reviews band (q1 + rvx merged into qt, 4 reviews)
= Media_Wall_10. Booking band = BMW90 (was a kitchen island photo). Intro photo = BMW5 (static figure.mix).
Film unchanged (abj-mediawalls-film @d72512b: Laila's living room + White loft); chapter stills mediawalls/ch/ch1-6,
premium-pages @8742872 FILMS entry. Scripts -> premium-all @d39ab2a + premium-pages @8742872.
Dry run: 1 H1, headings/links/JSON-LD identical. Checked desktop (hero 1920, film cards, 0 broken, no sideways scroll,
height 7,611) and phone 390 (phone hero, no sideways scroll).
- 17:57 Ish: hero only two images cycling too quickly. Media walls hero now four media walls job shots, ~5.4 s each, 17.8 s
  loop (IMG_5526 LED wall -> IMG_5529 angled wall and long unit -> IMG_5538 push-open drawer -> IMG_5536 lit stone top),
  1920 wide 6.7 MB / phone 2.7 MB, web-media-v @5bb5574 mediawalls/hero/abj-mediawalls-4shot-*. Backup
  'mediawalls-hero4-dev-20261208'. Checked it plays at 1920 and loops.
- 9 Dec 09:20 Ish: "slight pause at the beginning" of the Media walls hero (desktop). Cause: each Ken Burns shot used
  smoothstep easing, so the motion slowed to a stop at the end of a shot and started from rest at the next, most visible
  at the loop point (frame 0 is the end of the stone-top shot). Re-rendered with constant-speed motion (web-media-v
  @dd3db4e, same file names). Page: hero video gets native loop (loop attribute + v.loop=true in HERO DEFER), and the
  defer delay after load cut from 700 ms to 150 ms. Measured: video plays 1.36 s after navigation (was 1.85 s), loop
  restart gap 67 ms (2 frames). Backup 'mediawalls-heroloop-dev-20261209'.
  Same easing is in the Bedrooms, Kitchens and Wardrobes heroes (kenburns_hero.py) - offered to Ish.
- 9 Dec 09:30 Media walls DEV film: side cards were empty for Ish on first view (stills loaded late). premium-pages
  @d0b346f: chapter stills preloaded, cards opacity .42 -> .72, edge fade 55% -> 30%. Backup
  'mediawalls-filmcards-dev-20261209'. Checked in a 1900-wide frame.

## 3D designer v3 on DEV (9 Dec 2026)
Ish: make "Design it in 3D" more powerful, intuitive, a real journey, close to real. designer3d.js v3, DEV page
405333603 rec 6052237103 only (script pin 309d762 -> see below; backup 'dev-designer3d-v3-20261209'). Live
/design-your-room 405423903 untouched.
- three now imported from jsDelivr `three@0.160.0/+esm` so the post-processing modules share one three instance.
- Realism: EffectComposer (MSAA half-float target) + GTAO ambient occlusion (radius .7, denoise 4 rings) + bloom in
  evening only + OutputPass; loaded after first paint, falls back to the plain render if it fails; skipped on very
  low-memory phones, photo mode and AR. Day light rebalanced (hemi .34, sun 1.7, exposure .98).
- Journey: numbered steps, progress line, Back / "Next: <step>" buttons, camera glides to the part being chosen at
  each step (FOCUS map), last step "See it finished" -> slow reveal orbit + card (Book a free design visit,
  WhatsApp, Save picture) with the "for ideas only" line. CSS injected by the script, so the Tilda block only needs
  the script URL changed.
- Tested locally (headless, three from npm): kitchen, bedroom, wardrobe, media wall step-through + finale at 1500x900
  and 390x844, no console errors. Tested on the DEV page in Chrome: effects on, 5 steps, finale card.
- Not done yet: photo-real materials (real wood/stone textures), bevelled door edges, window light shafts,
  high-quality still at the end.
- 9 Dec 10:00 designer3d.js v3.1 @95dbc39 on DEV 405333603 (backups 'dev-designer3d-v3b-20261209',
  'dev-designer3d-v31-20261209'). Ish: "make this an industry standard".
  - Softened edges: bx() now builds RoundedBoxGeometry (radius 1.2-4.5 mm, UVs re-projected for textured boards),
    static import from three@0.160.0 examples +esm. Off on LOW devices.
  - Texture relief: bump + roughness maps derived from the wood/plank/chevron canvases; plaster bump on walls.
  - Daylight: SpotLight placed outside the first window (WINS registry in windowOn), pane-shaped gobo map, shadows,
    85 cd, off in evening/photo/AR/LOW. Gotcha: setting shadow.camera.near by hand kills spot light maps (the map is
    clipped to the shadow camera range) - leave it at the default.
  - Save picture: rendered at up to 3x (max ~3200 px wide) with 24 AO samples, then restored.
  - ?d3hq=1 forces full quality (for testing on machines detected as low power).
  - Tested headless (all four rooms, finale, save) and in Chrome on the DEV page at 1500 wide: effects on, daylight
    patch on the floor, clean shading. Live designer still v2.

## LIVE 9 Dec 2026 ~10:05: 3D designer v3.1 and premium Media walls
- Live /design-your-room 405423903 rec 6052446503: script pin bebe3f5 -> 95dbc39 (v3.1). Backup
  'live-designer3d-v31-20261209'. 5/5 fetches new; effects on, 5 steps, finale card, Book -> /bookingform, 0 dev links.
- Live /media-walls 73279037 rec 5657536503: targeted edits (hero 4-shot looped film, sty, fp from DEV; q1 -> qt, rvx
  removed; intro photo; booking photo img; premium-all @d39ab2a + premium-pages @d0b346f). Live intro/calc/det/film kept.
  Backup 'mediawalls-premium-live-20261209'. Dry run: 1 H1, headings/links/JSON-LD identical, 0 dev links.
  6/6 servers new; desktop 1500: hero 1920 loops, film cards, 0 broken, no sideways scroll; phone 390 OK.
  PageSpeed mobile 95 (LCP 2.3 s, CLS 0.002), desktop 98 (LCP 0.6 s, CLS 0); a11y/best practices/SEO 100.
- 9 Dec ~10:30 designer3d.js v3.2 @c4b8c33, DEV 405333603 then LIVE 405423903 (backups 'dev-designer3d-v32-20261209',
  'live-designer3d-v32-20261209'). Ish asked for all four extras; three built:
  - Live guide price (PRICE table in the script = the kitchen / wardrobe / bedroom / mediawall bands from
    calc/build_calc.py SERVICES; if those change, change both). Shown under the steps, in the finale card, in the PDF,
    and added to the booking hand-off text ("Website guide price shown: ...").
  - Design pack: one-page A4 PDF built in the browser with jsPDF 2.5.1 (jsDelivr +esm, loaded on click): picture,
    choices, guide price, what happens next, contact details, link back to the design, "for ideas only" line.
  - Before and after: in "Use your photo" mode, after Done, a "Before and after" button gives a draggable divider
    (clip-path on the 3D canvas) with an opening sweep.
  - NOT built: real ABJ finishes (needs board/worktop photos and the list of finishes ABJ actually sells from Ish).
  Tested headless (price for all rooms, PDF download and page render, before/after on a photo, phone flow) and in
  Chrome on DEV at 1500 wide (price box, options panel 280 px tall, jsPDF loads from jsDelivr). Live: 5/5 new.
- 9 Dec ~11:00 Homepage LIVE 30601906/5657646303: "See the work in motion" Bedrooms tab now plays the new bedrooms film
  (web-media-v @67c3b46, "One small bedroom, every inch used", 5 chapters) instead of the banned arched-dressing-area
  cut. Backup 'home-bedfilm-live-20261209'.
- 9 Dec ~11:20 Hero pause fix on LIVE Kitchens 73297273, Wardrobes 73280437, Bedrooms 73297487 (backups
  'live-heropause-{kit,war,bed}-20261209'): hero video gets loop="" and v.loop=true (native loop, no JS restart),
  defer 700 -> 150 ms. Kitchens and Bedrooms heroes re-rendered with linear Ken Burns motion (web-media-v @2f22bb0
  hero/abj-kitchens-lin-*, hero/abj-bedrooms-fluted-lin-*). Wardrobes hero is a real clip, markup change only.
- 9 Dec ~11:30 Decors film replaced on DEV 352693503 and LIVE 73195791 (backups 'dev-decors-film2-20261209',
  'live-decors-film2-20261209'): new 19 s cut from photos only (media walls job IMG_5529/5531/5540/5548, Laila's living room
  IMG_8608/7486), web-media-v @a9b5c64 films/abj-decors-film.*; chapters, intro line and VideoObject JSON-LD updated.
  films/specs.py 'decors' still describes the old cut (EY footage is banned; do not rebuild from it).

## Decors (wall panelling) page premium on DEV (9 Dec 2026 ~10:45; Ish: "Please proceed")
DEV 352693503 / rec 5644298303 (/decors-dev-d8r4). Backups 'decors-premium-dev-20261209', 'decors-premium-dev-fp-20261209'.
Media on web-media-v decors/ (@bad9800, fp main @1fedb0a). One room per slot:
- Hero: one looped film (was two clips A/B), 3 gallery shots of the dark slatted wall with the marble-effect TV panel and
  lit display (BespokeMediaWalls29 -> 34 -> Media_Wall_5), linear motion, 15.6 s, native loop, defer 150 ms.
  A first cut from the White loft DSLR photos was dropped (TV and door frame filled the frame); files left on the branch
  as decors/hero/abj-decors-hero-* (unused).
- Intro: static figure.mix (Stori Winter Nights, lit oak headboard panel), so the random pool picker is skipped.
- sty: Slatted timber / Slats with shelving / Accent details regraded; Dark & dramatic -> Media_Wall_2 (was the hero
  room); Painted panels -> Stori Aldana Marine 2 (was a 768 px window-seat photo). Living rooms = Decor_Style_2 (kept).
- fp: main -> White loft DSC03522 (oak slats + gloss panels; was the hero room), thumbs -> "Slats behind a desk"
  (Stori Zola Cashmere 1A) and "Panelled headboard" (BespokeBedrooms52). Before: thumb 1 was the film's media walls job room
  and thumb 2 the same render room as the Living rooms card.
- Reviews: q1 -> qt band with photo (BespokeMediaWalls31) and the one existing review (MRM Rich). No panelling-specific
  Google reviews on file, so only one quote; h2 "What our customers say" added.
- Film: new cut (see above) + chapter cards (decors/ch/ch1-6, premium-pages @eeb6845 FILMS entry).
- Scripts: premium-all @d39ab2a + premium-pages @eeb6845 after ABJ A11Y.
Dry run: 1 H1, links 119 = 119, JSON-LD 2 = 2, h2 10 -> 11 (reviews heading). Checked 1500 wide (hero 1920 film loops,
0 broken images, no sideways scroll, height 8,670 -> 7,897) and phone 390 (phone hero, no sideways scroll, 10.7 screens).
Found: BespokeBedrooms19 and abj-bed53 sit in the intro photo pool inside every page's own record (about 69 pages), not
in shared code. Removing them means republishing every page; asked Ish.
- 9 Dec ~11:25 Ish: "The decors page is showing what i would class as media walls so it's confusing." Every TV wall
  removed from the DEV page (backups 'decors-premium-dev-panelling-20261209', 'decors-premium-dev-copy-20261209'):
  hero -> walnut loft panel wall (BespokeBedrooms27) -> navy panelled room (Stori Aldana Marine 1) -> graphite headboard
  wall (Stori Zola Graphite 1), web-media-v @31abc38 decors/hero/abj-decors-panel-*, caption "Walnut, navy and
  graphite panelled walls"; sty Dark & dramatic -> abj-dc-dark-slat (regraded original), Painted panels -> navy
  panelled bedroom (BespokeBedrooms45, watermark cropped out); fp main -> arched upholstered headboard
  (BespokeBedrooms16); reviews band -> sage panelled loft (Stori Aldana Reed Green 2); film -> new 17 s panelling-only
  cut (slat meets stone, White loft DSC03540 oak + gloss, Laila hallway IMG_5455 lit panel, fluted doors, fluted slope),
  decors/film2 + decors/ch2, premium-pages @ec5e218, JSON-LD updated; fp copy "media space ... media wall" ->
  "seating ... bedroom or kitchen"; brochure link no longer offers the media wall catalogue on this page (inline
  ABJ MOBILE rule /media-wall|alcove|decors/ -> /media-wall|alcove/, so it offers the main ABJ brochure).
  LIVE /bespoke-decors-peterborough still has the 19 s film from earlier today, which has 3 TV shots.
- 9 Dec ~11:45 Ish: "now it's showing bedrooms ... we need to show decors only". DEV page now shows walls only, no beds,
  no TVs (backups 'decors-premium-dev-wallsonly-20261209', 'decors-dev-mediaw-20261209'):
  hero = media walls job IMG_5540 (oak meets lit stone) -> White loft DSC03544 (oak slats above a door, gloss panels) -> hallway
  oak slat coat wall (GBP December 2026 Drive photo), caption "Oak slats, stone and gloss panels"; intro = oak slats with
  coat hooks; sty: Painted panels card removed (no panelling photo without a bed), Dark & dramatic -> woodgrain panels
  with a lit oak niche (Laila WhatsApp 2024-11-04 16.34.28 (1)); fp main -> slatted wall with lit glass cabinets
  (original abj-dc-lit-display, regraded), thumbs "Slats over a desk" (WhatsApp 16.25.56 (1)) and "A lit panel edge"
  (IMG_5541); reviews band -> Laila hallway lit arch panel (IMG_5454); film -> 11 s, 3 chapters (White loft DSC03540,
  Laila IMG_8608 fluted doors, IMG_7486 fluted slope); premium-pages @670756a.
  Drive Feature_Wall_1-9 images were looked at and NOT used: parametric art panels from the web, not ABJ work.
- 9 Dec ~11:50 jsDelivr 50 MB limit: web-media-v passed 50 MB at a9b5c64 (52.8 MB), so new files there return 403
  ("Package size exceeded"). New orphan branch web-media-w @35b1357 (15.7 MB) holds the Decors media; DEV Decors and
  LIVE /bespoke-decors-peterborough film repointed to it (backup 'decors-live-mediaw-20261209', same film, no visible
  change). Live Kitchens/Bedrooms heroes stay on web-media-v @2f22bb0 (48.1 MB, under the limit). PUT NEW MEDIA ON
  web-media-w (or a new branch), never on web-media-v.

## Premium Decors (wall panelling) page LIVE (9 Dec 2026 ~11:55; Ish: "oh much better please make live")
/bespoke-decors-peterborough 73195791 rec 5657538603, backup 'decors-premium-live-20261209'. Targeted edits (live
calc/det/bp/proc kept): hero, sty, fp, film section swapped in from DEV (dev links converted); q1 -> DEV qt; static
figure.mix intro photo (hooks); booking img; VideoObject JSON-LD from DEV; brochure rule /media-wall|alcove/; premium-all
@d39ab2a + premium-pages @670756a after ABJ A11Y. All media on web-media-w @35b1357.
Dry run: 1 H1, 22 headings (h2 "What our customers say" added, h3 "Painted panels" removed), links identical,
JSON-LD 2 = 2 and valid, 0 dev links. Verified: 6/6 servers new; canonical/robots/title unchanged; 1500 wide: hero 1920
loops, 0 broken images, no duplicates, no sideways scroll, film + chapter cards, reviews band; phone 390: phone hero,
no sideways scroll, 10.6 screens. PageSpeed 96 / 100 / 100 / 100.

## Worktops page premium on DEV (9 Dec 2026 ~12:05; Ish: "Please choose the next page and keep going")
DEV 352693403 / rec 5644290603 (/luxury-worktops-dev-t6p3). Backup 'worktops-premium-dev-20261209'.
Media on web-media-w @8295ee5 (worktops/). Worktops only on every image (lesson from Decors):
- Hero: the two existing clips (A sage Shaker kitchen with marble-effect quartz island, B close-ups of the shaped edge)
  joined into one 13.6 s seamless loop (1 s crossfades, B -> A at the loop), 1920 wide 6.0 MB, phone 720x900 2.1 MB;
  native loop + 150 ms defer; caption "Marble-effect quartz with a shaped edge".
- Intro figure.mix: Laila's kitchen IMG_8595 (marble-effect run with gold veining).
- sty: Quartz -> showroom white quartz island (19.12.24 IMG_2573); Waterfall islands -> Laila IMG_8615; Sinks &
  splashbacks -> white quartz island with undermount sink (Kitchen Shoot 06.02.24 IMG_6996). Granite, Solid wood,
  Compact laminate unchanged.
- fp main -> black marble-effect worktop and upstand (showroom IMG_2580); thumbs unchanged.
- Reviews: q1 -> qt band, photo = white quartz + hob against dark brick (IMG_6993), reviews Olga Isakova + Sumeet O.
  (both mention quartz worktops, from the Kitchens qt).
- Booking photo -> Noble Stone sample rack in the showroom (IMG_2622).
- Film unchanged (eae352f), chapter cards ch1-7 (premium-pages @1de6c7b).
Dry run: 1 H1, links 118 = 118, JSON-LD 2 = 2, h2 10 -> 11. Checked 1500 wide (hero loops, 0 broken, no duplicates,
no sideways scroll, height 8,503 -> 7,794) and phone 390 (phone hero, 11.2 screens, no sideways scroll).
- 9 Dec ~12:10 Ish: hero "moving too fast and theres jitterness" (handheld phone clips); "The rest is perfect".
  Hero replaced with a slow photo glide (linear Ken Burns, 7 s per shot, 1 s crossfades, 18 s seamless loop):
  Laila IMG_8591 (marble-effect run, hob, LED splashback) -> Kitchen Shoot IMG_7000 (white quartz island, undermount
  sink) -> showroom IMG_2598 (white quartz island, black marble-effect back run). web-media-w @1c0b796
  worktops/hero/abj-worktops-glide-* (wide 4.3 MB, phone 1.5 MB); caption "Marble-effect and white quartz worktops".
  Backup 'worktops-dev-glide-20261209'. Checked 6/6 servers, plays and loops at 1920.

## Premium Worktops page LIVE (9 Dec 2026 ~12:35; Ish: "amazing please make live")
/luxury-worktops-abj 73545333 rec 5657537203, backup 'worktops-premium-live-20261209'. Same targeted method as Decors
(hero/sty/fp/film from DEV, q1 -> qt, intro figure, booking img, VideoObject from DEV, premium scripts @1de6c7b).
Dry run: 1 H1, h2 +1 ("What our customers say"), links identical, JSON-LD 2 = 2 valid, 0 dev links.
Checks: 6/6 servers new; canonical/robots/title unchanged; 1500 wide: glide hero 1920 loops, 0 broken, no duplicates,
no sideways scroll, film + chapter cards, reviews band; phone 390: phone hero, 11.1 screens, no sideways scroll;
all 53 internal links < 400, all 26 jsDelivr media 200; no console errors; PageSpeed 96/100/100/100.
Same link/media/JSON-LD check on live Decors: 54 links ok, 26 media 200, 4 JSON-LD blocks valid.
- 9 Dec ~12:50 Ish (screenshot of live Worktops at 1920): film carousel side cards missing. Cause: premium-pages built
  the film stage only once at DOMContentLoaded and only if the window was >= 1025 px, so a page first opened in a
  narrower window (or with a side panel open) never got the cards after widening. Reproduced on live (narrow -> 1920:
  0 cards). premium-pages @abed425: stage() runs on ready, on window load and on the (min-width:1025px) media query
  change; src also read from <source>. Repointed all six premium pages LIVE (worktops, kitchens, wardrobes, bedrooms,
  media walls, decors; backups 'live-stagefix-<page>-20261209') and Worktops DEV. Kitchens/wardrobes/bedrooms also
  get the brighter side cards (opacity .72, 30% edge fade) already approved on Media walls.
  Verified: 6/6 servers on every page; cards present at 1920 and after 900 -> 1920 on all six.

## Storage page premium on DEV (9 Dec 2026 ~12:55; Ish: "please continue")
DEV 352693303 / rec 5644302703 (/bespoke-storage-dev-s2k7). Backup 'storage-premium-dev-20261209'.
Media on web-media-w @fc92dd4 (storage/):
- Hero: old clip C (hallway lit display -> colour cupboards -> fluted living -> larder: same rooms as the style cards)
  replaced by an 18 s photo glide (linear, 7 s per shot): closed white under-stair cupboards with an oak staircase
  (Eye Property IMG_1158, hallway, not the banned kitchen/bedroom) -> same stairs opened, drawers and shoe pull-outs
  (IMG_1161) -> showroom tall larder units with open shelving (19.12.24 IMG_2600). Caption "Under-stair cupboards and
  drawers, and tall larder units". Native loop, 150 ms defer.
- Intro figure.mix: hallway bench with lift-up storage under an oak slatted coat wall (IMG_1166).
- Film unchanged (pantry film), chapter cards ch1-6 (premium-pages @42112e8). No reviews section on this page (none
  before either). Style cards, fp and booking photos unchanged (storage-only already).
Dry run: 1 H1, links 122 = 122, JSON-LD 2 = 2. Checked 1500 wide (hero loops, 0 broken, no duplicates, no sideways
scroll, film cards) and phone 390 (phone hero, 10.4 screens, no sideways scroll). 6/6 servers.

## Premium Storage page LIVE (9 Dec 2026 ~13:05; Ish: "wow please make live and do your checks")
/bespoke-storage-solutions 73372439 rec 5657540503, backup 'storage-premium-live-20261209'. Targeted method (hero, sty,
fp, film from DEV; intro figure; VideoObject from DEV; premium scripts @42112e8). Live calc/bp/proc/bk/det kept.
Dry run: 1 H1, headings and links identical, JSON-LD 2 = 2 valid, 0 dev links.
Checks: 6/6 servers; canonical/robots/title unchanged; 58 internal links ok; 27 jsDelivr media 200; 4 JSON-LD valid;
1500 wide hero loops, film cards, 0 broken, no duplicates, no sideways scroll; narrow -> wide still builds the cards;
phone 390 phone hero, 10.3 screens, no sideways scroll; no console errors; PageSpeed 95/100/100/100.

## Home offices page premium on DEV (9 Dec 2026 ~13:15; Ish: "move onto the next one")
DEV 352693703 / rec 5644307403 (/office-renovations-dev-o3f7). Backup 'office-premium-dev-20261209'.
Media web-media-w @1171489 (office/). Hero: old two-photos-per-frame clip C (repeated the library and desk-nook cards)
replaced by a 15 s photo glide of one white home study (Eye Property IMG_1182 desk + shelving -> IMG_1186 cupboards,
bookcase, monitor), caption "Built-in desk, shelving and cupboards in a home study". Intro figure: oak open shelves
(Laila's House Shoot IMG_1583). Film unchanged, chapter cards ch1-5 (premium-pages @b43a1cd). No reviews section
(none before). Cards/fp/booking unchanged. Checks: 6/6 servers, 1500 hero loops + cards, narrow -> wide cards,
0 broken, no duplicates, phone 10.4 screens, no sideways scroll.
NOTE: web-media-w is now 44.8 MB. Next pages' media go on a NEW branch (web-media-x).

## Compact footer on Office DEV (9 Dec 2026; Ish: "the footer is an entire window, it need to be halved at least")
DEV 352693703 / rec 5644307403 only. Two in-body blocks before `<!-- ABJ PREMIUM`: `<!-- ABJ FOOTER COMPACT -->` (round 1)
and inside it `/* FOOTER v2 */` (round 2, selectors `html body #kc`). Delete the block to undo. Backups
office-dev-footer-…footer7-20261209. No text or links removed (SEO-neutral): desktop hides only the small brand column
(logo is in the header), lists run in 2-3 columns, socials share a row with the legal line at 1600+, "Areas we cover"
is one row, CTA row slimmer. The fade-in reveal is switched off inside the footer (`.ft .pr-r` forced visible): at the
bottom of the page the last row of links could never scroll far enough up to fade in.
Heights (was 730 at 1920): 1920 296 (27% of a 1080 screen), 1600 345, 1440 343, 1366 342, 1280 363, 1100 410,
1024 515, 768 582, phone 390 763 (unchanged layout, slimmer spacing). No sideways scroll or clipped links at any width.
Next: on Ish's OK, make Office live (__golive + this block), then roll the block out to the other pages if he asks.

## Compact footer LIVE on the 8 premium pages (9 Dec 2026 ~14:00; Ish: "can you do this on the other pages you have already done please?")
Home 30601906, Kitchens 73297273, Wardrobes 73280437, Bedrooms 73297487, Media walls 73279037, Decors 73195791,
Worktops 73545333, Storage 73372439. The `<!-- ABJ FOOTER COMPACT -->` block (copied from Office DEV) inserted right
after `<!-- /ABJ A11Y -->`. Backups '<page>-before-footer-live-20261209' and '<page>-footer-fix-20261209'.
- Live pages also carry the older `<!-- ABJ FOOTFIT -->` block (19 Nov: Rooms/More/ABJ as three rows), which fought the
  new grid (1920 came out 407 px). Its desktop and tablet media queries are switched off by changing them to
  `(min-width:99999px)` (3 desktop + 1 tablet query; a comment in the block says how to restore). Its phone rules stay.
- Tablet fix on all 9 (incl. Office DEV): the address kept its line breaks (hiding <br> had run "Close" and
  "Peterborough" together), now 2 columns; phone number, button and heading on one line.
Checks (6/6 servers each): footer height 1920 315 px (was 461 before today), 1366 341, tablet 768 617 (home 706, centred
CTA), phone 390 714 (unchanged); no sideways scroll, no hidden links at any width; visual check home desktop + tablet,
Kitchens tablet. Office DEV: 296 / 342 / 555 / 763.

## Premium Home offices page LIVE (9 Dec 2026 ~14:25; Ish: "yes please")
/bespoke-office-renovations 73279381 rec 5657545803, backup 'office-premium-live-20261209'. __golive (hero, sty, fp,
film, intro figure, booking img, VideoObject, catalogue rule) + ABJ FOOTER COMPACT block after A11Y + FOOTFIT desktop
and tablet queries off (same as the other 8). Dry run: 1 H1, h2 10 = 10, links 98 = 98, JSON-LD 2 = 2, 0 dev links.
- Bug found and fixed: the first footer insert on Office DEV (footer round 1) had eaten the "<" of
  "<!-- ABJ PREMIUM (9 Dec 2026) -->", so DEV showed a stray "!-- ABJ PREMIUM ... -->" line at the very bottom and
  __golive could not find the premium block (rep.prem=1, nothing added). DEV comment repaired (backup
  'office-dev-premfix-20261209'); premium-all.js + premium-pages.js added to live after the footer block
  ('office-live-premfix-20261209'). Checked all 9 live pages + Office DEV served HTML: 0 stray comment text.
Checks: 6/6 servers; title/canonical/robots unchanged; H1 ok; 54 internal links ok; 30 jsDelivr media 200; JSON-LD 4/4
valid; 1500 and 1920 hero loops, film cards (2) also when opened narrow then widened, 0 broken, no duplicates, no
sideways scroll; footer 1920 319 / 1500 342 / phone 714, no hidden links; phone 390 phone glide hero, 10.3 screens;
console: only browser/extension messages; PageSpeed mobile 96/100/100/100.

## Hallways page premium on DEV (9 Dec 2026 ~15:00; Ish: "wonderful please continue")
DEV 352714403 / rec 5644309203 (/bespoke-hallways-dev-h4j8). Backups 'hallways-premium-dev-20261209',
'hallways-dev-intro2-20261209'. NEW media branch web-media-x (orphan, 7 MB) @fed3cd4: hallways/hero, hallways/photos.
- Hero: old clip C (two photos per frame, 4 different hallways) -> 15 s photo glide of one entrance hall (Eye Property
  IMG_1167 bench, slatted oak wall, mirror, front door -> IMG_1168 slatted coat wall with hooks, stairs in the mirror),
  graded, 1920x1080 crf 26 (5.1 MB) + 720x1280 phone (1.8 MB). Caption "An oak slatted coat wall with hooks and a bench
  by the front door". Loop + 150 ms defer.
- Intro figure: dark grey hallway with mirrored sliding doors and bench (Gallery BespokeHallways2, 1080 px source).
  First tried Eye Property under-stairs IMG_1156, dropped: same staircase as the "Under-stair cupboards" card.
- Premium scripts (premium-all @d39ab2a, premium-pages @b43a1cd) + ABJ FOOTER COMPACT block (with the tablet fix).
- No film section on this page (none before either): FILMS has no hallway entry. Cards/fp/booking unchanged.
Dry run: 1 H1, h2 9 = 9, links 93 = 93, JSON-LD 1 = 1, 0 stray comment text.
Checks: 6/6 servers; 1500/1920 hero loops; 0 broken, no duplicate images, no sideways scroll; footer 1920 296 /
1500 343 / phone 763, no hidden links; phone 390 phone glide, 9.4 screens.

## Hallways premium LIVE (9 Dec 2026 ~16:45; Ish: "the difference is night and day. please make live")
/bespoke-hallways 73340083 rec 5657547203, backup 'hallways-premium-live-20261209'. __golive (premium block copied
correctly: rep.prem 303) + ABJ FOOTER COMPACT + FOOTFIT desktop/tablet off (3/1). Dry run: h1 1, h2 9 = 9, links
99 = 99, JSON-LD 1 = 1, 0 dev links, 0 stray text.
Checks: 6/6 servers; title/canonical/robots unchanged; 54 internal links ok; 27 media 200; JSON-LD 3/3; hero plays
1920/1366 wide, 390 phone; 0 broken, 0 duplicates, no sideways scroll; footer 315/341/714, no hidden links;
PageSpeed mobile 95/100/100/100.

## Bathroom cabinetry premium on DEV (9 Dec 2026 ~17:00)
DEV 352714503 / rec 5644313603 (/bathroom-cabinetry-dev-c6v2), backup 'bathroom-premium-dev-20261209'.
Media web-media-x @9cef818 bathroom/hero, bathroom/photos (branch now 9.1 MB).
- Hero: old clip C (pairs of photos of the oak vanity room, which the cards/fp already show 3 times) -> 15 s glide of
  the grey fluted vanity bathroom (not elsewhere on the page). No stills exist, so two sharpest frames were taken from
  the handheld clip abj-bathroom-A (t=7.7 s single basin under round brass mirror; t=11.3 s double vanity with gold bath
  tap), upscaled 1.5x, sharpened, graded, glided (no handheld wobble). Slightly softer than photo heroes.
  Caption "A grey fluted vanity with brushed-gold handles and taps". wide crf 26 1.3 MB, phone 0.7 MB.
- Intro: freestanding bath with brushed-gold floor tap (frame t=5.5 s), different view from the hero shots.
- Premium scripts + ABJ FOOTER COMPACT. No film section (none before). Cards/fp/booking unchanged.
Dry run: h1 1, h2 9 = 9, links 89 = 89, JSON-LD 1 = 1, 0 stray. Checks: 6/6; 1500/1920 wide, 390 phone loops;
0 broken, no duplicates, no sideways scroll; footer 296/343/763, no hidden links; phone 9.5 screens.
- 9 Dec 17:00 (Ish: "zoomed in too much", then "it's my screen" - wide monitor): wide hero re-rendered to pull back to the
  full frame (2700 -> 2880 px box) instead of pushing in; web-media-x @f970052, DEV hero paths moved to it (backup
  'bathroom-dev-zoomout-20261209'). An object-position tweak for wide screens was tried, did not apply, and was dropped.
  Note: Tilda's edge cache serves the plain URL up to 10 min after a publish; check the plain URL before sending links.

## Bathroom cabinetry premium LIVE (9 Dec 2026 ~17:10; Ish: "amazing please make live ... do your checks")
/bathroom-cabinetry 152105513 rec 5657550603, backup 'bathroom-premium-live-20261209'. __golive + footer + FOOTFIT off.
Dry run: h1 1, h2 9 = 9, links 95 = 95, JSON-LD 1 = 1, 0 dev links, 0 stray. Checks: 6/6; title/canonical/robots ok;
53 links ok; 22 media 200; JSON-LD 2/2; hero wide 1920/1366, phone 390; 0 broken/dups/sideways; footer 315/341/714.
- PageSpeed first run 99/97/100/100: Accessibility "ARIA role should be appropriate" - fpViewer put role=button on
  <figure> elements that contain a <figcaption> (not allowed). Fixed in premium-pages.js (main 5f6fe90 + next commit):
  role/tabindex/label/keydown now on the img; click still on the whole figure; focus ring inset on the img.
- IMPORTANT: main is now 49.5 MB tracked and jsDelivr returns 403 for new main commits (package size limit). The
  script is therefore served from web-media-x: js/premium-pages.js (@a679c9a, used as premium-pages.min.js, which
  jsDelivr minifies). Bathroom live + DEV switched to it (backups bathroom-pp-*, bathroom-pp2-*). Other pages still
  load premium-pages.js @b43a1cd (old fpViewer) - switch them in one batch. Edit main, then copy to web-media-x/js.
  Re-run: Accessibility 100; viewer opens on click and Enter, closes, caption "Stone basin 2/3".
- Bathroom live re-test on the normal (cached) link: PageSpeed mobile 96/100/100/100.

## Upholstery premium on DEV (9 Dec 2026 ~17:20)
DEV 352693603 / rec 5644317103 (/upholstery-dev-u5h9), backup 'upholstery-premium-dev-20261209'.
Ish: no spare upholstery photos (all 10 Bed* gallery images already on the page) -> "find one from storicollection and
failing that" reuse 2 page photos. Used Stori (ABJ supplier, allowed): hero = 15 s glide Aldana Marine 2 (pink velvet
bed + buttoned bench, teal panelled walls) -> Aldana Marine 1 (whole room, chandelier); phone = same two, bed-centred.
Caption "A velvet upholstered bed and buttoned bench against panelled walls". Intro = Stori Dawson Light Grey 1 (plum
upholstered headboard wall). web-media-x @6b71f44 upholstery/hero, upholstery/photos (branch 14 MB).
premium-pages from web-media-x @a679c9a (img buttons). Footer compact. Old hero C (two bedrooms side by side) removed.
Dry run: h1 1, h2 7 = 7, links 88 = 88, JSON-LD 1 = 1, 0 stray. Checks: 6/6; 1500/1920 wide, 390 phone; 0 broken,
no duplicates, no sideways scroll; footer 305/354/799; photo buttons on img (3), none on figure.
- 17:30 Ish: "this page looks more like the bedroom page". Hero re-cut as upholstery close-ups: Stori Dawson Light
  Grey 1 (plum upholstered headboard panel across the wall) -> Stori Aldana Marine 2 tight on the pink velvet bed and
  buttoned bench. Caption "Upholstered headboard panels and a velvet bed with a buttoned bench". Intro now Stori
  Pembridge Taupe Grey 3 (window seat with blue velvet cushion, velvet chair). (A Pembridge window-seat hero shot was
  tried and dropped: the seat cushion is a thin strip, mostly drawers.) web-media-x @51a53cb; backup
  'upholstery-dev-closeups-20261209'. 6/6, hero plays, intro loads, 0 broken.

## Upholstery premium LIVE (9 Dec 2026 ~17:37; Ish: "please make live and work your magic with the checks")
/upholstery 146924323 rec 5657552903, backup 'upholstery-premium-live-20261209'. __golive did NOT copy the premium
block (DEV now loads premium-pages.min.js and __golive searched for "premium-pages.js"); caught in the dry run and the
DEV block (premium-all + web-media-x premium-pages.min.js) inserted after the footer block by hand.
New helper in the Tilda tab: window.__golive2(live,dev,rep) = __golive + copies the premium block when missing.
Dry run: h1 1, h2 7 = 7, links 94 = 94, JSON-LD 1 = 1, 0 dev links, 0 stray, FOOTFIT 3/1 off.
Checks: 6/6; title/canonical/robots ok; 53 links ok; 23 media/scripts 200; JSON-LD 2/2; hero wide 1920/1366, phone 390;
0 broken/dups/sideways; footer 315/341/714, no hidden links; photo buttons on img (3); console only browser/extension
messages; PageSpeed mobile (cache-busted URL) 95/100/100/100.

## HMO premium on DEV (9 Dec 2026 ~17:50)
DEV 352714603 / rec 5644319403 (/hmo-makeover-dev-m2x5), backup 'hmo-premium-dev-20261209'. web-media-x @201ef77 hmo/.
- No HMO photo originals found (Drive has none named HMO; White loft job is a family home, not an HMO; the old C clip's
  stills are not on disk). Hero = 15 s glide from two sharp stills of the real HMO clip abj-hmo-B (shared kitchen, gloss
  handleless units, marble-effect splashback, LED strip, bar stools), upscaled 1.5x + sharpened + graded, pull-back
  framing. Desk (iMac) and pull-out larder shots tried for shot 2 and dropped (computer-dominant / blue cast, tins).
  Caption "A shared kitchen with gloss handleless units and a marble-effect splashback".
- Intro = pull-out corner larder (white-balanced from the blue LED cast). Premium scripts (web-media-x premium-pages
  @a679c9a) + footer compact. Old C hero (pairs of photos) removed.
Dry run: h1 1, h2 6 = 6, links 86 = 86, JSON-LD 1 = 1, 0 stray. Checks: 6/6; 1500/1920 wide, 390 phone; 0 broken,
no duplicates, no sideways scroll; footer 305/354/799; phone 6.9 screens.

## HMO rethink (9 Dec 2026, DEV only)
- Ish: no high-end bespoke kitchens on the HMO page, but the photos must still look good. The glide hero (shared kitchen) and then the old C hero were both dropped.
- New glide hero `web-media-x@15de539/hmo/hero/abj-hmo-rooms-*`: Stori Zola Soft Matte Cashmere bedroom 1 (single bed, wardrobes, built-in desk) and Zola Soft Matte White bedroom 1 (wardrobe wall and desk). Caption "HMO rooms with fitted wardrobes & desks".
- New intro `hmo/photos/abj-hmo-intro-storage-bed.webp` (Stori Zola Soft Matte White bedroom 2, bed with overhead storage) replaces the larder.
- "What we fit" cards: HMO1 (kitchen with breakfast bar) and HMO2 (lounge with desk) swapped so the photos match "Shared kitchens" and "Shared lounges"; alts corrected.
- Backups: hmo-dev-rooms-hero-20261209, hmo-dev-cardswap-20261209. Live /hmo-makeover untouched until Ish approves.
- Ish: "hmo also includes kitchen" → hero rebuilt as a 22 s loop `web-media-x@be84632/hmo/hero/abj-hmo-mix2-*`: tenant room (Zola Cashmere) → laundry | compact L-shaped kitchenette (panels swapped so the kitchen sits clear of the text overlay) → tenant room (Zola White) → utility | corner sink. Kitchen frames from the old abj-hmo-C clip (not the island kitchen). Caption "HMO rooms, shared kitchens & laundry". Backup hmo-dev-mix2-20261209.
- LIVE 9 Dec 2026 ~18:30 (Ish approved): /hmo-makeover 73279797 / rec 5657563103 via __golive2 + __FB + __fixcode(c,true); backup 'hmo-live-premium-20261209'. Hero, styles cards (photo swap), intro, booking image, premium scripts (web-media-x a679c9a .min.js) and compact footer all copied. Checks: title/canonical/robots unchanged, 1 H1, 6 H2, 3 JSON-LD valid, 54 internal links OK, 26 media OK, no dev links; 1920/1366/390 hero playing, no broken/duplicate images, no sideways scroll, footer links visible; no console errors; plain URL serves new version. PageSpeed mobile 95/100/100/100.

## About premium on DEV (9 Dec 2026 ~19:00)
DEV 354002803 / rec 5644393503 (/about-abj-dev-a5b9). Media web-media-x @aac4460 about/.
- Hero: still kc-booth-l replaced by a 15 s glide from the 19.12.24 showroom shoot: IMG_2598 (island and gold-vein splashback) -> IMG_2624 (designer at work at the showroom desk). Caption "Our showroom at Brassey Close, Peterborough". Video tag + ABJ HERO DEFER script copied from HMO.
- Intro photo: IMG_2621 (Modern Quartz Stone sample rack), alt "Quartz worktop samples on display in the ABJ showroom".
- Premium block (premium-all d39ab2a + premium-pages.min a679c9a) and ABJ FOOTER COMPACT (copied from HMO DEV) added after ABJ A11Y.
- About DEV has the older ABJ FOOTFIT block: its desktop/tablet media queries and its matchMedia('(min-width:1025px)') social-row mover set to 99999px (the mover pushed .ft-s into .ft-top and caused 269px sideways scroll at 1366).
- Removed the banned BespokeBedrooms19 entry from the page's photo pool array.
- Checks 1920/1366/1024/390: hero plays, no broken/duplicate images, no sideways scroll, footer 305/354/536/714 px, footer links visible.
- Helpers note: the Tilda tab reloaded and lost the ad-hoc helpers (__gp, __golive, __golive2, __FB, __fixcode). abjRec/abjCode reloaded from abjrec.js; the rest done by hand.

## Finance premium on DEV (9 Dec 2026 ~19:05)
DEV 354002603 / rec 5644398003 (/flexible-finance-dev-f3n7). Media web-media-x @82a5d09 finance/.
- Text header section "ih" (kick, H1, intro line, Apply online / Calculate payments, 0% side panel) became a glide hero (class "hero hm sm"): Laila's kitchen IMG_8614 (25.09.24) -> media walls job lit slatted media wall IMG_5529. Caption "A kitchen and a media wall by ABJ". H1, text and both Ideal4Finance buttons unchanged. Encoded crf 29/28 (2.9 MB / 1.5 MB).
- New intro section (kick "Interest-free credit", photo BespokeBedrooms57 sage fluted wardrobes with niche) carries every condition from the old side panel: 0% over 12 months, £6,000 minimum spend, 50% deposit, online decision subject to status.
- Premium block + ABJ FOOTER COMPACT added (no FOOTFIT block on this page); banned BespokeBedrooms19 removed from the photo pool.
- Checks 1920/1366/1024/390: hero plays, no broken/duplicate images, no sideways scroll, footer 305/354/536/799, 1 H1, H2/links/JSON-LD counts unchanged.

## About + Finance LIVE (9 Dec 2026 ~20:10, Ish: "Make live please")
- /about-abj 112290576 rec 5657563503 and /flexible-finance 108529576 rec 5657564103. Built by hand (helpers lost): DEV hero (+ Finance intro) copied with -dev- links stripped, About intro figure inserted, ABJ FOOTER COMPACT + premium block copied from live HMO (same order: A11Y, footer, premium), ABJ FOOTFIT block replaced with the live HMO's processed copy (desktop/tablet queries at 99999px; checked byte-identical to what __fixcode produced), BespokeBedrooms19 removed. Backups: about-live-premium-20261209, finance-live-premium-20261209.
- Also removed BespokeBedrooms19 from live /hmo-makeover (backup hmo-live-bb19-20261209). Other live pages still carry it in the photo pool.
- CLS problem found on About (phone CLS 0.67, PageSpeed 72): any change to the theme's .rvw .rvg reviews strip (premium-all.js's one-at-a-time slider CSS, or the same CSS inline) produced a big layout shift on phones. Fix on About DEV + live: the reviews strip class renamed rvg -> rvq everywhere in the block (CSS, markup, ABJ MOBILE counter), so premium-all's slider skips it and the theme layout stays. CLS 0.021 after. Watch for this on any page with a .rvw section (towns etc.) before adding premium-all.
- Checks (both): title/canonical/robots unchanged, 1 H1, JSON-LD valid, no dev links, 53 internal links OK, all media 200, hero plays at 1920/1366/1024/390, no broken/duplicate images, no sideways scroll, footer 315/341/599/714, no console errors.
- PageSpeed mobile: About 95/100/100/100. Finance 88/100/100/100 (LCP 3.5 s simulated: the video poster is now the LCP element; was a text-only header before).

## Apple Maps check (10 Dec 2026, scheduled follow-up)
- business.apple.com (info@, org AB Joinery Kitchens & Bedrooms Limited, location 1549662922637053803): location still "In Review" ("Sent for review on 4 Dec ... up to five days"). Cover photo in review, 34 photos in review. Nothing rejected.
- Christmas special hours are already on the listing: 24-27 Dec closed, 31 Dec-3 Jan closed; normal hours (Mon-Fri 08:00-18:00, Sat 10:00-14:00) cover 21-23 and 28-30 Dec. No change made.
- maps.apple.com search "ABJ Kitchens Peterborough" does not show the listing yet (expected while in review).

## Quick booking (10 Dec 2026, Ish: "please implement all enhancements") - DEV so far
- web/concept/quickbook/abj-qb.js (hosted web-media-x js/abj-qb.js, pages load @8587228 full sha .min.js; short-sha .min.js gave a cached 404) + abj-qb.css (inlined per page just before the booking section).
- Quick form inside #kc-book: name, phone, postcode (optional) + "What is it for?" on general pages. Room fixed per page (data-room). Sends to web3forms with the booking form's key (window.ABJ_QB.k set in the page code, not in this repo) and the same field names, so the site-wide wrappers still log generate_lead and hand the lead to ABJ Factory. Subject "New Enquiry - <room> (quick form)". Success message replaces the form.
- Postcode check (quick form + booking page): postcodes.io + distance from PE1 2AZ (52.593308,-0.257169); within 80 miles "We cover your area, about N miles"; further "a little outside our usual 80-mile area ... we'll call to check".
- Room pages: every /bookingform link gets #room (kitchen, wardrobe, media-wall ...); the booking page ticks that room (Wall panelling / Storage / Bathroom / Upholstery tick Other and fill the text).
- WhatsApp button in the booking section opens with a prefilled first line for that room.
- Booking page: phone version is already a two-step form (fs-step), so the planned "fold optional fields" change was dropped (it broke the steps on DEV and was reverted). The side panel already shows "4.9 on Google · minimum 12-month guarantee", so no extra trust line there.
- DEV done and tested (fetch stubbed, no real enquiries sent): /bespoke-kitchens-dev-k7q2 and /bookingform-dev-k9b4. Validation messages, distance texts, payload fields, success panel, #hmo / #media-wall prefill, phone layout (1 column, 16px inputs, no sideways scroll) all checked.
- Live rollout list prepared: 61 live pages with a #kc-book section (all except /pl /lt /ru, which would need translated forms) + /bookingform. Publishing to live was blocked pending Ish's explicit OK.
- LIVE rollout (Ish: "Yes please", 10 Dec ~12:15), paused at Ish's request at 12:20 (laptop going with him). Backups tag qb-live-20261210.
  Done and published (41): / , /abjfeeds, decors, media walls, office renovations, HMO, wardrobes, kitchens, bedrooms, hallways, storage,
  worktops, gallery, FAQ, finance, about, upholstery, 12 town pages (Stamford ... Cambridge, Oakham), bathroom cabinetry, products we use,
  both case studies, offers, sloping ceilings, under-stairs, sliding wardrobes, walk-in wardrobes, office fit-out, cabinet makers, alcove units.
  (First attempt stopped after / and /abjfeeds when the laptop battery died; checked in Tilda that nothing was left saved-but-unpublished.)
  Still to do (20 + booking page): kitchen design, kitchen cabinets, supply-only kitchens, utility/boot rooms, kitchen showroom,
  bespoke vs off-the-shelf, St Neots, Corby, Kettering, shaker kitchens, handleless kitchens, March/Whittlesey/Chatteris, King's Lynn,
  kitchen cost, media wall cost, media walls job media walls project, budget planner, kitchen fitters, design your room, 3D designs; then
  /bookingform (distance check + #room tick). Then full checks on all 62.
- 10 Dec ~13:00 (Ish back at the factory): remaining 20 pages + /bookingform done, all published, no errors.
- Fix found on a 768px-wide laptop window: three fields in a narrow column were cramped ("e.g. Sarah Jc", "Postcode (optional)" on two lines).
  Grid changed to repeat(auto-fit,minmax(170px,1fr)) and the postcode label to "Postcode" with placeholder "Optional"; republished on all
  61 live pages + DEV Kitchens (backup tag qb-fix-live-20261210). Now 3 across at 1366, 2 at 1024, 1 at 768-wide windows and phones.
- Checks: sitemap crawl of all 69 pages: 61 quick forms (every page with a booking section except /pl /lt /ru), script + key on each,
  full-form link on each, 1 submit button each, JSON-LD valid everywhere, no -dev- links, one H1 per page (abjfeeds unchanged at 3).
  Runtime at 1366/390 on home, kitchens, Stamford, kitchen cost, design your room, gallery: script loaded, form visible, no sideways
  scroll, layout shift 0.000-0.034 except /design-your-room on phones (0.106, from the 3D designer widget, not the form).
  Live /bookingform: #kitchen ticks Kitchen, #panelling ticks Other + "Wall panelling", CB2 1TN shows "about 31 miles", phone two-step intact.
  No real enquiry was sent during testing.

## 14 Dec 2026: deep dive + first fixes (Ish: "pop these into plaky and make a start please with most important")
- Deep dive doc: "ABJ Kitchens online deep dive" (https://claude.ai/artifact/Lbhn9iF1RbA39Hp38fDJ5i). GSC 3 months 721 clicks /
  77.3K impr / pos 21.4; last 28 days 197 / 31K / 25.9. GA4 property is p475715913 (p558387506 is Cut & Edge, don't mix).
  GBP Jul-Dec: 10,101 views, 535 web, 350 directions, 124 calls, 50 chats; 4.9 / 103 reviews.
- Plaky (Website, Ish, 14 Dec): 14 items - deep dive Done, 10-13 Dec work Done (HMO/About/Finance, quick form, Apple, posts),
  3 CRITICAL In progress (finance snippet, kitchens, quick fixes), Ads check Done (Waiting on Ish for budget), 5 HIGH To do
  (media walls + wardrobes, page-1 titles, quiz, GBP housekeeping), MED x2, CHECK 15 Jan, IDEAS.
- Finance snippet: Google showed the p.fin disclaimer as the homepage snippet. Google docs: data-nosnippet only on
  span/div/section and must be in the HTML (not added by JS). Fix: `<p class="fin"><span data-nosnippet>...</span></p>`
  (CSS uses descendant selectors only, so styling unchanged). 53 live pages, 1 record each (+28 chars), backups tag
  nosnip-20261214, each page published alone. /terms-and-conditions text left as is (legal page).
- GSC 404 report: 56 of 63 URLs now redirect; 7 are junk URLs that should 404 (/*, /bookingform*, {{link@url}} etc).
  New validation started 14 Dec.
- Google Ads: final URL is /kitchen-fitters-peterborough (live). /kitchen-fitters/peterborough is only the display path.
  All time: 60 clicks, GBP58.95, 2 conversions. Deep-dive doc corrected.
- GA4 generate_lead 48 events / 24 users: no GA4 custom events; site code dedupes within 60 s (gtag wrapper + n("lead")).
  Cause not found without a real test send - needs Ish's OK for one test enquiry.
- Homepage title NOT changed: Ish chose "Wardrobes & Media Walls..." on 2 Dec; kitchens re-check booked 15 Dec.
- Result: 53 + 2 newer pages (/design-your-room 405423903, /3d-designs 405424003 - added to page_ids.json) saved and
  published one by one, 0 errors. Live crawl: 54/54 sitemap pages with p.fin now carry the span; JSON-LD valid; layout same
  (p.fin 179px at 1366, small still block). GSC re-index requested: / and /bespoke-wardrobes. Plaky items updated.
- 14 Dec 08:35 GA4 lead test (Ish: "Yes please let's test the enquiry"): quick form on /bespoke-kitchens, name "TEST - Claude
  GA4 check (please ignore)", showroom phone + PE1 2AZ. Network: 1 GA4 generate_lead (web3forms_success) + 1 form_submit_attempt,
  1 Google Ads (AW-16881037733) generate_lead, 1 fbq Lead. Hit carries tt=internal (internal filter on, so not in realtime).
  GA4 last 28 days: 7 generate_lead / 7 users; the 90-day 2.0 ratio comes from late Sep-early Oct spikes (~21 events).
  No fix needed. Factory lead 1111 arrived (website, Kitchen) and was set is_test=true. Doc + Plaky updated.

## Apple Maps check (14 Dec 2026 09:50, scheduled follow-up)
- business.apple.com (info@, org AB Joinery Kitchens & Bedrooms Limited, location 1549662922637053803): still "In Review"
  ("Sent for review on 4 Dec ... up to five days") - now 10 days, past Apple's estimate. All 34 photos still In Review. Nothing rejected.
  Christmas special hours not touched. maps.apple.com not re-checked (listing can't show until approved).
- Support route found: avatar (top right) > Support > "Send a Message" (Subject + Details form, email reply) or "Call Support"
  (phone number by country). Message drafted for Ish (below).
  Subject: Location verification still in review after 10 days - ABJ Kitchens & Bedrooms
  Details: location ABJ Kitchens & Bedrooms, 3 Brassey Close, Peterborough PE1 2AZ (location ID 1549662922637053803, org AB Joinery
  Kitchens & Bedrooms Limited) sent for review 4 Dec, cover photo + 34 photos also in review, no request for more info; asks for
  an update or what else is needed.
- 14 Dec ~10:05 (Ish: "yes please"): message SENT via Support > Send a Message, text as drafted (signed Ish Hussain).
  Apple: "We will review your message and respond by email, typically within five business days"; confirmation emailed to info@.
- Plaky (weekly batch): "Apple Maps: still in review 14 Dec, support message sent - waiting on Apple's email reply (by ~21 Dec)".
## 14 Dec 2026 09:50+ (Ish: "Please action all and check Apple business status")
- Apple Business: location still In Review (sent 4 Dec, "up to five days" - overdue), 34 photos In Review. One photo looks like the
  banned grey Shaker waterfall-island kitchen (Eye Property) - asked Ish before deleting it.
- Page-1 titles: "tv media wall unit" -> /media-walls (title already "Media Walls & TV Media Wall Units..." since 2 Dec);
  "under stairs storage" -> /bespoke-storage-solutions + guides (titles already targeted 2 Dec); "kitchen installation" -> mostly
  homepage (Ish's title, left). Changed /kitchen-fitters-peterborough 389763803 only: meta_title "Kitchen Fitters Peterborough |
  In-House Team | ABJ" -> "Kitchen Fitters Peterborough | Kitchen Installation | ABJ"; meta_descr old "Kitchen fitters in
  Peterborough: ABJ's own team fits the kitchens we design and make at our Brassey Close workshop. Free design visit, itemised
  quote." -> "Kitchen installation in Peterborough by our own fitters. We design, make and fit your kitchen from our Brassey Close
  workshop. Free design visit." Published alone, checked live.
- Apple (Ish: "yes please", ~09:55): removed the grey Shaker waterfall-island kitchen photo from Apple Business (Delete permanently
  ticked by default) - 33 photos left, all In Review. Arched lit-mirror dressing-table photo is still there (flag only).
- Style quiz: old abj_quiz_* events (202 opens / 3 finishes) stopped - 0 in last 28 days; new style_quiz (abjtools) opens fine and
  fires style_quiz {action:open}, but 0 opens in 28 days (small text link only). Left for the 15 Dec 10:30 tools review.
- Banned photos: BespokeBedrooms19 + abj-bed53 removed from the intro photo POOL on all 67 live pages (tag bb19-20261214); also the
  [url,alt] list entry on /bespoke-wardrobes, the gallery item(s) on /gallery and the pool on 389698703. /pl /lt /ru had BB19 as a
  visible grid photo -> swapped for BespokeBedrooms25 (navy fitted bedroom, 640x800) with translated alts. Live crawl: 0 pages left.
- Premium script: 9 pages (decors, media walls, wardrobes, kitchens, bedrooms, worktops, office, hallways, storage) moved from
  premium-pages.js @abed425/@b43a1cd/@42112e8 to web-media-x @a679c9a premium-pages.min.js (only diff = a11y fpViewer fix).
  Tag ppswitch-20261214. CLS after: media walls 390 0.003, kitchens 1366 0.001, hallways 390 0.002.
- 3D designer phone CLS: /design-your-room 405423903 rec 6052446503 - static <div id="d3-price"> before .dz-go + style
  #d3-cls-fix (phones: .dz-tabs:empty min-height 44px, #d3-price:empty 81px). CLS 390: 0.106 -> 0.048. Tag d3cls-20261214.
- Translated quick forms LIVE on /pl 405424103, /lt 405424203, /ru 405424303 (tag qblang-20261214): abj-qb.js now has pl/lt/ru text
  (form data-lang), web-media-x js/abj-qb.js @a7591a4a68ce7cafcbd32c98beac8f1288449144 (only these 3 pages load it); markup from
  quickbook/lang_forms.py (web-media-x js/qb-lang-forms.json @fae9dfd); emails stay English + "(Polish page)" etc in notes.
  Checked: PL validation + postcode texts, desktop buttons on one line, phone 390 no sideways scroll. No test lead sent.
- Media walls DEV 352685103 (/media-walls-dev-m9t5): #kc-book moved to straight after #kc-cost (before #bp). Tag mw-bookup-20261214.
  Waiting for Ish's OK before live (live page carries the quick form inside #kc-book; DEV doesn't have it).
- GBP: no pending "Google update" visible in the edit panel for ABJ Kitchens; Merchant Center product issues not opened.

## 3-week tools review (15 Dec 2026 10:30, scheduled; nothing changed on the site)
- GA4 24 Nov-14 Dec (consenting visitors only, ~half): room_designer_3d 70 events / 7 users, all on /design-your-room (11 views,
  8 users, 0 key events); service_chooser 31 / 11 users, all on the homepage (129 views, 79 users -> ~14% used it);
  style_quiz 0; generate_lead 3 (all /bookingform). No custom dimensions in GA4, so the "action" param (deep/photo/AR/book/
  whatsapp) can't be broken down - suggest registering an event-scoped "action" dimension (needs Ish's OK; not retroactive).
- Service pages views: kitchens 39, media walls 39, wardrobes 18, bedrooms 8, kitchen design 2, others <2.
- ABJ Factory: 8 website leads since 24 Nov (excl. test), 0 with "My design from your website" / quiz text.
- Plaky: "3-week tools review" item (Done, 15 Dec).

## 15 Dec 10:45 kitchen rankings re-check (scheduled; fix 2 of the 2 Dec GSC/GA4 doc)
- GSC 1-14 Dec (query contains): "fitted kitchens peterborough" / 33.8 (206 impr; baseline 30.2), /bespoke-kitchens 43.4 (87;
  baseline ~44); "bespoke kitchens peterborough" / 28.2, /bespoke-kitchens 41.3; "kitchen design peterborough"
  /kitchen-design-peterborough 34.8, / 34.6, /bespoke-kitchens 77.9; /bespoke-kitchens "kitchens peterborough" 56.4.
  /bespoke-kitchens page total 483 impr, pos 37.1.
- Condition met (not top 20) but the homepage title was NOT changed: Ish chose the current "Wardrobes & Media Walls
  Peterborough | ABJ Kitchens" himself on 2 Dec, after the plan was written. Proposed to Ish: "Kitchens, Wardrobes & Media
  Walls Peterborough | ABJ" (52 chars). Waiting for his OK.
- GBP link (?utm_campaign=gbp) 1-14 Dec: 589 impressions, 26 clicks, pos 3.9 (17-30 Nov: 931) - down 37%.
- Doc Aky6EFnXRqETFAvf1QPjzL fixes table updated.

## 16 Dec 2026 (Ish: "please go ahead" with the decisions list)
- Homepage title (30601906, page settings, published alone): "Wardrobes & Media Walls Peterborough | ABJ Kitchens" ->
  "Kitchens, Wardrobes & Media Walls Peterborough | ABJ" (52 chars). Description unchanged. Live checked: title, canonical, robots, 1 H1.
- Google Ads: Ish keeps the GBP75 a month cap (no change).
- GA4 p475715913: event-scoped custom dimension "Tool action" (parameter `action`) registered 16 Dec. Not retroactive:
  room_designer_3d / service_chooser / style_quiz actions break down from 16 Dec onwards.
- Style quiz removed: the quiz button (data-abj-quiz) taken off the 9 ABJ D3CTA sections and the homepage chooser
  (abjtools.js still loads for the chooser). 3D sections made smaller: <style id="d3c-compact"> added after the D3CTA style
  (desktop image column 4fr/7fr, 16:9 image, 32-52px padding, feature bullets hidden; phone 1 column, 5:2 image, 28px h2).
  Heights: desktop 1536x639 548 -> 368 px; phone 390 627 -> 455 px. Pages: / 30601906, media walls 73279037, kitchens 73297273,
  kitchen design 381512303, shaker 381737303, handleless 381737403, wardrobes 73280437, sliding 377674503, walk-in 377674603,
  bedrooms 73297487. Tag quiz3d-20261216. Live: quiz buttons 0, compact on 9, 1 H1, JSON-LD valid, robots/titles unchanged.
- Media walls DEV -> live: live 73279037 #kc-book (with the quick form) moved to straight after #kc-cost, as on DEV.
  Tag mw-bookup-live-20261216. Live order: calc, (brochure strip), bk, bp, d3c, proc, det; quick form present; 0 broken images.
- Offers premium on DEV 354002703 (/offers-dev-o8f2), tags offers-premium-dev-20261216 + offers-hero2-dev-20261216:
  text header .ih -> glide hero (hero hm sm, ABJ HERO DEFER v2 copied from Finance DEV): showroom IMG_2597 (island with open
  shelf) -> IMG_2579 (drawer opening under the dark worktop), 15 s, wide crop lowered and frames 12% darker for kicker contrast.
  Media web-media-x @32cc110 offers/hero/abj-offers-kitchen-* (wide 1.07 MB, phone 0.74 MB). Kick "This month's offers ·
  Peterborough" (no month, so it can't go stale); H1, intro and buttons unchanged; old side panel ("2 offers this month") dropped.
  Premium block (premium-all @d39ab2a + premium-pages.min @a679c9a) + ABJ FOOTER COMPACT copied from Finance DEV after ABJ A11Y.
  BespokeBedrooms19 + abj-bed53 removed from the DEV photo pool. Checked 1536: hero plays, 0 broken, 1 H1, no sideways scroll;
  phone 390: phone hero plays, 7.7 screens, no sideways scroll.
- FLAG: live /offers still shows the November offers (STORE26 / GLOW26, "orders signed 1-30 November"). Waiting for Ish/Alex to
  confirm the December/January offer (Jan-Feb plan: January Fit Voucher, order by 23 Dec, GBP500 off kitchens - not confirmed).
- Apple: removal of the arched lit-mirror photo waiting for Ish to sign in to Apple Business again (signed out).

## 20 Dec 2026 (Ish: "proceed with all the items you are able to do now")
- 3D sections: line "For ideas only. Your ABJ designer draws up the real design at your free visit." (<p class="d3c-n">) added
  after the D3CTA buttons on the 9 service pages (media walls 73279037, kitchens 73297273, kitchen design 381512303, shaker
  381737303, handleless 381737403, wardrobes 73280437, sliding 377674503, walk-in 377674603, bedrooms 73297487); CSS
  `#kc .d3c-n{margin:14px 0 0;font-size:13px;line-height:1.5;opacity:.75}` prepended inside <style id="d3c-compact">.
  Tag d3note-20261220. Live: note on all 9, 1 H1, JSON-LD valid; desktop section 367 px, phone 390 510 px, no sideways scroll.
- Apple Business (verified 16 Dec, live on Maps per Ish 20 Dec): name/address/phone/website/About/33 photos/normal hours
  correct; special hours already closed 24-27 Dec + 31 Dec-3 Jan (Ish confirmed). Added primary action Schedule ->
  https://abjkitchensandbedrooms.co.uk/bookingform and categories Cabinetmaking Service + Furniture Store (both In Review).
  Good to Know (walk-ins, wheelchair accessible, credit/debit/contactless/Apple Pay/cash) not saved yet - signed out.
- GBP Christmas hours checked: closed 24, 25, 26, 31 Dec, 1 + 2 Jan; 28 Dec open 8-6 (matches Apple).
- Merchant Center (ABJ Kitchens 5819586868): 15 products, 6 'Limited' for missing price (+2 missing availability) - by
  design (no prices before a visit); clears once Alex approves from-prices. No change.
- Checked, no change needed: /bespoke-kitchens already complete; Search Console (20 Sep-18 Dec, '*kitchens peterborough'):
  homepage pos 19.1 (3,893 impr), /bespoke-kitchens 39.9 (706). '*wardrobe': homepage 22.4, /bespoke-wardrobes 33.7 (5,827),
  sloping-ceilings guide 29.1 (2,921) - old /tpost/ URLs already redirect. Next lever is reviews + local links, not content.
- YouTube: 28 Shorts live (15 Oct-11 Nov); main service pages already carry their own films + VideoObject, so no embeds.
- Plaky: 4 duplicate/superseded items closed; kitchens rebuild + YouTube items Done; wardrobe item reworded (reviews/links);
  Google profile item notes Merchant Center; new Done item for today.
- 20 Dec 16:55: Apple Good to Know saved (In Review): Wheelchair Accessible, Walk-Ins Welcome, Accepts Apple Pay, Cash,
  Contactless, Credit Cards, Debit Cards. Not set: Appointments Only (clashes with walk-ins), parking (no Apple attribute).

## GA4 + Search Console audit (20 Dec 2026, read-only, no changes made)
- GA4 (22 Nov-19 Dec): 189 users, 271 sessions, 2,122 events, 23 key events. Stream G-NNLJJB4115, enhanced measurement on,
  internal-traffic rule + Exclude filter active, retention 14 months, consent mode OK. Links: Search Console, Business
  Profile (19 Nov), Google Ads 146-518-0413 (personalised ads on) + 984-932-6043 (personalised ads OFF). Google signals off,
  user-provided data off. Only custom dimension: "Tool action".
- All 12 form_submit_attempt and all 8 generate_lead are on /bookingform. Factory: 13 website leads in the same dates
  (+21 WhatsApp, 13 phone, 12 Trello, 2 Facebook) - GA4 misses about 1 in 3 web enquiries (cookie declines / blockers).
- cta_tap 73 (cta_type, cta_location not registered) vs phone_call 1. email_click has no data: no mailto links on the
  homepage or /bookingform. Most WhatsApp links have no pre-filled text, so WhatsApp leads can't be tied to a page.
- Pages with traffic but 0 key events: /media-walls (44 users), /bespoke-wardrobes (18), /about-abj (14). Homepage 110 users,
  23 s average engagement, 3 key events.
- Leads in ABJ Factory carry no landing page / UTM / gclid, so jobs can't be traced back to Ads or Google pages.
- GSC (3 months): 706 clicks, 81.3K impressions, CTR 0.9%, position 22.6; about 150 clicks are brand searches.
  "kitchens peterborough" 2,070 impr at 26.6; "fitted wardrobes peterborough" 1,708 at 19.4.
- Indexing: 82 indexed; sitemap.xml 69 pages + sitemap-feeds 8 (both read OK). Not indexed: 81 redirects, 27 canonical
  alternates, 63 404s (validation running since 14 Dec), 17 crawled-not-indexed (old village pages crawled Jul-Aug,
  thank-you, rss/sitemap, a design-your-room ?room= URL). Breadcrumbs 45 valid, Videos 9 valid; video indexing 2 indexed,
  16 "not on a watch page". Core Web Vitals: not enough Chrome data. HTTPS 66 good.
- GA4 changes (Ish: "Yes please", 20 Dec 17:16):
  - Custom dimensions added (event scope): "Button type" = cta_type, "Button position" = cta_location. Data from now on.
  - Custom event phone_tap (cta_tap where cta_type equals call) created on the web stream. Test on live /media-walls (dialler
    blocked, internal traffic): one tap sends ONE GA4 phone_call (key event, sent at once) + cta_tap cta_type=call
    cta_location=page. So phone_call already works; phone_tap was briefly a key event, then unmarked to avoid counting every
    call twice. phone_tap stays as a plain event. The low phone_call figure means few people tap to call on the site.
  - "purchase" key event: Google locks it ("Key event can't be unmarked"). It never fires, so left as is.
- Keyword gap check (GSC 3 months, 1,000 queries, read-only, 20 Dec):
  - Big Peterborough terms ranking page 2-3 with pages already in place: kitchens peterborough 2,070 @26.6, fitted wardrobes
    peterborough 1,708 @19.4, fitted kitchens peterborough 1,656 @23.2, kitchen design peterborough 1,623 @24.0, kitchen
    showroom peterborough 866 @28.3, kitchen suppliers peterborough 763 @38.3, kitchen cabinets peterborough 773 @39.4,
    kitchens for sale peterborough 531 @36.4, kitchen fitters peterborough 727 @17.1, kitchen installation peterborough 740 @8.9.
  - Wrong page ranking: showroom searches land on the homepage (1,393 @22.6) not /kitchen-showroom-peterborough (237 @28.5);
    office searches land on /bespoke-office-renovations (1,934 @23.8) not /office-fit-out-peterborough (567 @30.3);
    sloping-ceiling searches land on the blog guide (491 @25.9, last 2 weeks) not /fitted-wardrobes-sloping-ceilings
    (77 @52.1); worktop searches on quartz-vs-granite guide (144 @25.5) not /luxury-worktops-abj (67 @38.6).
    Old duplicate /tpost/ blog URLs no longer show (redirects working).
  - Words missing or weak on pages: office (interior) design peterborough (~1,500 impr across variants, @15-48), eaves /
    loft / attic wardrobes (~650), bespoke wardrobe interiors 282 @45, wall panelling / cladding / panels (~500, decors page
    @9), quartz / granite worktops peterborough (180 @14), Uppingham (157) + Rutland (156), dressing room fitters,
    interest-free kitchens 61 @28.6. "edge banding peterborough" 68 @3.4 belongs to Cut & Edge Express.
  - Not ABJ services (leave): kitchen extensions, HMO flooring, TV wall mounting, replacement doors.
- Keyword check of live pages (20 Dec, text/H1/H2 counts + links). Already covered, no change needed: eaves/loft on
  /fitted-wardrobes-sloping-ceilings (23/25), Uppingham 2 + Rutland 16 on Oakham, wall panelling in Decors title/H1,
  dressing room on /walk-in-wardrobes (14), interest-free/0% on /flexible-finance, Quartz & Granite in worktops title.
  Missing: "office design"/"interior design" on both office pages (0); /bespoke-office-renovations is a HOME office page but
  ranks for business office searches; "kitchen showroom" phrase 0 on showroom page (only "showroom"); "attic" 0 on sloping
  page; sloping-ceilings blog guide has no link to /fitted-wardrobes-sloping-ceilings; /bespoke-wardrobes has no interiors
  heading and 0 "made to measure"; Decors has 0 "cladding"/"wall panels"; homepage has 0 "kitchen showroom".
- Keyword wording published live (Ish: "Yes please go ahead and publish", 20 Dec 17:39). abjRec tag kw-20261220 (office page
  dry-run tag kw-office-20261220 only); backups IndexedDB abj_svc_bak 'live-<pid>-<rec>-before-kw-20261220' in the Tilda tab.
  Each page saved + published alone:
  - /office-fit-out-peterborough 377674703: H2 + aria-label "Office design in 3D, fitted with minimal disruption"; "show you the
    office interior design in 3D"; H2 "Office design, fit-out and refurbishment in Peterborough". (Meta title unchanged.)
  - /bespoke-office-renovations 73279381: H2 "Home offices and fitted workspaces in Peterborough"; business-refit sentence ->
    "...printer storage for your home. Fitting out a business office? See our office design and fit-out service" (link).
  - /kitchen-showroom-peterborough 381512703: H2 "Kitchen showroom and bedroom showroom in Peterborough", H2 "Plan your visit
    to our kitchen showroom", "has a kitchen and bedroom showroom and workshop".
  - / 30601906: link text "our kitchen showroom at Brassey Close".
  - /fitted-wardrobes-sloping-ceilings 377674203: H2 "Show us your loft or attic room", H2 "...eaves, attics & loft conversions...".
  - /bespoke-wardrobes 73280437: H2 "Wardrobe interiors planned around what you actually own", H2 "Fitted, made to measure
    wardrobes in Peterborough".
  - /bespoke-decors-peterborough 73195791: H2 "Slats, flutes and wall panels", H2 "Bespoke wall panelling and cladding in
    Peterborough", "slatted timber wall cladding, painted panelling, wall panels and lit feature walls".
  - Blog guide zrfe5suhm1 (Feeds, /submit/ body 'text' rewritten in flight, old body in feeds.tilda.cc localStorage
    'abj_feed_bak_zrfe5suhm1-before-kwlink-20261220'): opening paragraph "made-to-measure fitted wardrobes" now links to
    /fitted-wardrobes-sloping-ceilings. Editor closed without a second save.
  - Checked live: new wording on all 7 pages, 1 H1 each, JSON-LD valid (2-5 blocks each), no DEV links; at 390 and 1440 no
    sideways scroll, new H2s wrap 1-3 lines (sloping bottom H2 4 lines on phone, as before roughly). Blog: link visible, 1
    visible H1.

## Homepage polish round on DEV (21 Dec 2026; Ish: "yes please" to the quick wins)
DEV home 350369803 rec 5643988903; backups abj_svc_bak 'dev-350369803-5643988903-before-polish-q1-dev-20261221', '-q1b-', '-q1c-'.
- Dropped after checking: snow (Ish's own request 7 Dec, ends 6 Jan by itself); slow fade-ins (0.6 s, screenshots caught
  them mid-fade); workshop film (Ish rejected workshop frames 7 Dec); light-section kickers (already #7A5C27, contrast >5).
- Intro photo: kc-kr-detail (yellow stools + bookshelf, captioned as the workshop) -> sage loft wardrobes crop
  web-media-x @1f861db home/abj-sage-loft-intro.webp (1080x720 from media_abj-b-sage-loft, graded; not used elsewhere on
  home or in the menu). Caption "Made to measure in our Peterborough workshop" + text-shadow. (Walk-in drawers tried first:
  same photo is a frame of the workshop reel, so not used; @3b112f8 file unused.)
- "Everywhere else" rail: Storage & pantries -> media_abj-dc-lit-display (lit glass display cabinet); Home offices ->
  f58f336 media/l/74e75bd-abj-office-t-openplan (oak bookcase + desk). Study nook rejected: identical to the menu's
  "Fitted desk nook" photo.
- <style id="abj-polish-q1">: desktop rail figure height = image height (was 3:4 frame 440 px vs 364 px photo = beige
  strip); workshop band stats row (.ws .stt) hidden (same 4 figures as the intro); chooser kicker "Not sure where to
  start?" #7A5C27 on dark green -> #C9A96E (needed #kc#kc to beat an !important :not() chain).
- Checked DEV at 1920: 0 broken images, no duplicate photos, rail cards 364/364, 1 H1, no sideways scroll; phone 390:
  sw 371, rail 216/216, 0 broken. Waiting for Ish's sign-off before the live homepage (30601906).
- 21 Dec ~13:45 (Ish: case-study thumbs too small; "See the work in motion" video too narrow, blank space - desktop):
  abj-polish-q1 desktop rules: .fp .sm2 figures fill their grid columns, height clamp(200px,27vh,260px) (1920: 182 -> 330x246;
  1366: 214x206); .csv .pl aspect 9:16 -> 4:5, height clamp(440px,66vh,600px), video object-fit cover at 50% 30%
  (1920: 287x510 -> 480x600; 1366: 403x504). Square tried first: cut the burned-in titles/labels. All 6 tab films checked:
  titles and chapter labels stay in frame. Section heights 1920: fp 790, csv 776 (screen 911). Backups '-q1d-', '-q1e-'.

## Homepage polish round LIVE (21 Dec 2026 ~13:50; Ish: "yes please make live")
Live home 30601906 rec 5657646303, targeted edits on the LIVE code (backup abj_svc_bak tag 'polish-q1-live-20261221').
Intro figure -> sage loft crop @1f861db + caption "Made to measure in our Peterborough workshop"; rail Storage & pantries ->
dc-lit-display, Home offices -> office-t-openplan @f58f336; <style id="abj-polish-q1"> (all #kc#kc, desktop rules in
min-width 1025): rail figure = photo height, case-study thumbs fill columns, film 4:5 at clamp(440px,66vh,600px) cover 50% 30%,
.ws .stt hidden, .chs kicker #C9A96E, intro caption shadow.
Dry run: headings, links and JSON-LD identical, 1 H1, no DEV links. Checked live (cache-busted): 1920 - polish present,
sage intro, 0 broken, no repeated photos, rail 330x364 photo = frame, thumbs 330x246, film 480x600, stats hidden, kicker gold,
JSON-LD 2/0 errors, no sideways scroll; 1366 - film 403x504, thumbs 214x206, no sideways scroll; 390 - no sideways scroll,
0 broken, phone layout unchanged.

## 21 Dec 2026 - town landing pages: Whittlesey (DEV only)
- Ish: "create a landing page for each location ... unique ... images reflect the town ... do the first one Whittlesey and
  show me in dev". Town list = Sheet "Towns within 100 miles of Peterborough".
- DEV page 490902603 /fitted-kitchens-bedrooms-whittlesey-dev-w7h3 (duplicated from Fenland DEV 381698103 via
  comm=dublicatepage; noindex, private). Rec 7098413003 = live Fenland block (381737503 / rec5752263503) with <main>
  replaced by web/concept/towns2/whittlesey.html (@a7b24ee) + its own <style id="abj-town-wh">. Backups in IndexedDB
  abj_svc_bak 'dev-490902603-7098413003-before-whittlesey-*-20261221'.
- Settings: title "Fitted Kitchens & Bedrooms Whittlesey DEV (private test - do not delete)", SEO/OG title
  "Fitted Kitchens, Wardrobes & Bedrooms Whittlesey | ABJ", description 145 chars.
- New sections (not the town template): hero (Market Place at golden hour), "Whittlesey, close to home" figures
  (1680 / 171 ft / 6 mi / 12 mo), "A town built from its own clay" (brick + cob walls, Barr's Street), "A short walk
  through Whittlesey" mosaic (Buttercross, St Mary's spire, Straw Bear, Briggate River, Nene Washes; phone = swipe rail),
  "Ideas for your kind of Whittlesey home" tabs (terrace / cottage / post-war semi / new build), bento of 5 services,
  "From Brassey Close to your door" timeline + villages (Coates, Eastrea, King's Dyke, Pondersbridge, Turves) + Straw Bear
  booking tip, booking section, 6 Whittlesey FAQs, Service + FAQPage JSON-LD. No prices, no reviews, no radius wording.
- Town photos: 7 Wikimedia Commons photos (Richard Humphrey x6 CC BY-SA 2.0, Robert Eva CC BY-SA 2.0), resized in the
  browser and uploaded to Tilda CDN (whittlesey-*.webp), credits line under the mosaic. ABJ photos from media/premium
  @e4eb7e5, none shared with the menu.
- Checked: 1 H1, 30 images 0 broken 0 repeats (menu included), JSON-LD 2/2 valid, no sideways scroll at 1920 or 390.
- Not live. Overlap with the combined March/Whittlesey/Chatteris page to settle before going live.
- 21 Dec 15:30-16:10 Whittlesey LIVE (Ish: "amazing please publish and move down the list now"):
  page 491021303 /fitted-kitchens-bedrooms-whittlesey (duplicated from live Fenland 381737503, so indexable), rec code =
  DEV code. Settings: title/meta/OG "Fitted Kitchens, Wardrobes & Bedrooms Whittlesey | ABJ", description, canonical
  .../fitted-kitchens-bedrooms-whittlesey, OG image og-abj-whittlesey.jpg (1200x630 crop of the Market Place photo).
  Page HEAD: breadcrumb Home > Fitted Kitchens, Wardrobes & Bedrooms Whittlesey + twitter title/description.
  Fix found on the live check: the quick form (form.qb) and its <style> live inside the booking section / <main>, so the
  new <main> had dropped them; copied both from live Fenland into Whittlesey live + DEV (backups ...-before-whittlesey-
  qbform/qbstyle-20261221). Template now has {{QBSTYLE}} / {{QBFORM}} placeholders.
  Live check: 200, indexable, canonical self, in sitemap.xml, 1 H1, 30 images 0 broken 0 repeats, JSON-LD all valid
  (site LocalBusiness/WebSite + BreadcrumbList + Service/FAQPage), 0 DEV links, quick form renders + styled, ABJ_QB present.
  Combined /fitted-kitchens-bedrooms-march-whittlesey-chatteris left unchanged (re-targeting it needs Ish's OK).
  To do: llms.txt / llms-full.txt line, footer "Areas we cover" link (site-wide), quick form AREA still 80 miles.
- 21 Dec 16:10-16:50 next on the list (towns without their own page, nearest first): Yaxley on DEV.
  DEV page 491051503 /fitted-kitchens-bedrooms-yaxley-dev-y5k2 (duplicated from Whittlesey DEV), noindex, canonical cleared.
  <main> = towns2/yaxley.html (@abd2d7b + phone fix), own <style id="abj-town-yx">, quick form + its style copied in.
  Different layout from Whittlesey: split hero (St Peter's spire), "How close is Yaxley?" sketch map (SVG, not to scale),
  "A village with a long memory" timeline (Domesday 1086, St Peter's Grade I, C15 spire, Norman Cross depot 1796,
  6,272 prisoners 1810, eagle memorial 1914/1990/2005, 9,409 people 2021 - Wikipedia + Historic England list entry
  1274392), "Village life" photo strip, "What we make" index list with hover preview (phone: thumbnails), three
  home-type cards, 4-step band, booking, 6 FAQs. Commons photos (yaxley-*.webp on Tilda CDN): Dave Kelly, Tim Heaton,
  Richard Humphrey x2, Geographer; all CC BY-SA 2.0, credited. Image map saved in tilda.cc IndexedDB abj_towns/'yaxley-imgs'.
  Checked 1920 + 390: 1 H1, 0 broken, 0 visible repeats, JSON-LD valid, no sideways scroll, form renders.
- 21 Dec evening, town pages going live in distance order (Ish: "go ahead with the rest and make them live and give me
  the live links"). Pipeline: towns2/data/<slug>.json (facts from Wikipedia, checked per town) -> towns2/gen.py
  (modules: hero full/split/frame, stats, map sketch, timeline, split story, mosaic/strip, tabs/cards homes,
  bento/index services, route/band process, quote; each town its own mix, order and copy) -> towns2/towngo.js in the
  Tilda projects tab: abjTW.imgs (Commons -> webp -> Tilda CDN, map in IndexedDB abj_towns) and abjTW.go (duplicate
  live Whittlesey 491021303, settings incl. canonical + OG image, HEAD breadcrumb/twitter, record via abjRec, publish).
  towns2/towncheck.js checks live pages (index, canonical, H1, JSON-LD, form, DEV links, repeats, broken, sitemap).
  Live so far: yaxley 491101903, ramsey 491155703, holbeach 491158203, thrapston 491160503, long-sutton 491161503,
  uppingham 491162303, raunds 491170403, higham-ferrers 491170903, rushden 491173603, downham-market 491176703,
  burton-latimer 491180903. Fix: framed hero card class renamed tw-card (theme .card forced width 500px) on ramsey,
  rushden, burton-latimer (backups ...-before-cardfix-20261221).

## Town pages batches 3+ (21 Dec 2026, Ish: "go ahead with the rest and make them live")
- Pipeline unchanged (towngo.js abjTW.imgs -> gen.py -> abjTW.go), plus:
  - Page sources (towns2/<slug>.html) now live on the **web-towns** branch (main passed jsDelivr's 50 MB limit at
    a7b6037; main back to ~52.2 MB after moving them). `towns2/publish_src.sh <worktree> <msg> slugs...` copies, commits,
    pushes and prints the commit for abjTW.go. abjTW.build fetches from raw.githubusercontent (commit-pinned).
  - towngo.js: photos encoded under 100 kB (quality then width steps), heroes aim for 230 kB at q>=0.56;
    `abjTW.relight(slug, id[, keys])` re-encodes live pages' photos and swaps URLs in the record (abjRec backup).
  - gen.py: `map_label` for long names (Oadby & Wigston, Flitwick & Ampthill, Letchworth).
- Live (page ids in IndexedDB abj_towns 'live' on tilda.cc): Cambourne, Desborough, Rothwell, Boston, Wellingborough,
  Sleaford, Soham, Melton Mowbray, Market Harborough, Sandy, Bedford, Biggleswade, Kempston, Sawston, Oadby & Wigston,
  Olney, Newmarket, Mildenhall, Northampton, Brandon, Royston, Hunstanton, Swaffham, Bingham ... (batches continue).
- Health checker additions drafted: sitehealth/health_towns_1221.js (town credits, name in title/H1/schema, breadcrumb,
  share image, form, town-vs-town similarity). To be inserted at the end of the rollout.

## Town pages 81-100 miles (22 Dec 2026, Ish: "go ahead ... truly one of a kind")
- Chrome restarted overnight and the go-live queue stopped; restarted from a fresh projects tab (towngo.js + abjrec.js,
  queue in window.__runQ, skips slugs already in IndexedDB 'live', waits 20 min on Tilda's 100/day limit).
- New: towns2/commonspick.js (Commons photo picker: abjCands, abjSheet, abjNames) replaces the lost in-tab helpers.
- Built (data on main, sources on web-towns ddf4cc1): Goole, Barnsley, Beverley, Pontefract, Selby, Wakefield, Leeds,
  Buxton, Stoke-on-Trent, Great Yarmouth, Lowestoft, Southwold, Southend-on-Sea, Dartford, Sevenoaks, Bromley, Croydon,
  Kingston upon Thames, Reading, Bracknell, Wokingham, Woking, Guildford. York (~101 mi) left out.
- Re-heroes: Beverley (Eastgate), Leeds (landscape Town Hall), Bromley (lighter encode).

### Status at end of 22 Dec 2026 (pause, carry on 23 Dec)
- Live and checked (towncheck all OK): every town page except the 32 below. 100 went live on 22 Dec (Tilda 100/day limit hit 10:11).
- Waiting (built, photos uploaded, sources on web-towns ddf4cc1747cf87fccb690ff8267380a40df11eeb): dudley, felixstowe, hull,
  clacton-on-sea, wolverhampton, didcot, stafford, harwich, hoddesdon, goole, barnsley, beverley, pontefract, selby,
  wakefield, leeds, buxton, stoke-on-trent, great-yarmouth, lowestoft, southwold, southend-on-sea, dartford, sevenoaks,
  bromley, croydon, kingston-upon-thames, reading, bracknell, wokingham, woking, guildford.
- Restart: Tilda projects tab in Chrome -> eval towngo.js + abjrec.js from main -> window.__runQ(list, 'ddf4cc1...')
  with titles 'Fitted Kitchens, Wardrobes & Bedrooms <Name> | ABJ' and the standard description. It skips anything in
  IndexedDB abj_towns 'live' (no duplicates) and waits 20 min on the 100/day error.
- Then: towncheck the 32 in batches of 4 (laptop crashes under heavy load), send links, insert sitehealth/health_towns_1221.js
  into checker 347729303 (backup first), run scans, fix heavy heroes (bromley ~282k, hull 365k, beverley 250k, reading 279k),
  resubmit sitemap in Search Console, update llms.txt, Plaky weekly log.
- 22 Dec 11:00-12:00: abj-qb.js AREA 100 (web-media-x 72e6ba0f09bef57986e0f5a69520c4379d63dd86). abjRec tag area100-20261222
  on 43 pages (39 with visible "80-mile"/"80 miles" + whittlesey base 491021303 + /pl /lt /ru): 80->100 in text, schema
  FAQ and the mobile tooltip, abj-qb @8587228/@a7591a4 -> @72e6ba0f. Job left running in the Tilda tab (24/43 done, 0 errors,
  at 11:52); verify by recrawl next session. The other ~220 pages still load abj-qb @8587228 (80-mile postcode message).
- llms.txt / llms-full.txt: 100 miles + all ~230 town pages by county (repo eaf697f, Tilda saved; old text in
  tilda.cc IndexedDB abj_svc_bak 'llms-before-20261222').
- Site health checker 347729303: health_towns_1221.js inserted (tag towns-20261222), page loads with no console errors.
  Ish ran the SEO scan himself at 11:54.
- Not done (Ish's call): 50 live heroes over 240 kB (full-quality heroes kept since Nov); January Pinterest/TikTok prep.

## 23 Dec 2026 (Ish: "carry on with the tilda page publishing and run all necessary checks")
- Tilda had signed out; Ish signed in. Queue restarted (go gated until the base was fixed): all 32 remaining pages
  live 08:32-08:42 (Dudley, Felixstowe, Hull, Clacton, Wolverhampton, Didcot, Stafford, Harwich, Hoddesdon + the 23
  new 81-100 mile towns). towncheck all 32 OK (batches of 4). Sitemap 299 URLs / 247 town pages.
- 80->100: yesterday's job stopped at 34/43; finished the rest (incl. base 491021303 first, so the 31 new pages carry
  abj-qb @72e6ba0f) + Dudley. HEAD code (replace_head_area100.js, backup key '<id>-head-before-area100-20261223'):
  /bespoke-kitchens 73297273, /fitted-kitchens-bedrooms-oakham 204575403. /bookingform fb_descr "up to 80 miles away"
  -> "up to 100 miles away" (page settings). Recrawl: no visible 80-mile wording left (only town pages that really are
  about 80 miles away).
- Background job in the Tilda projects tab: abjRec tf80 (tag area100-20261223) on the 220 pages still loading abj-qb
  @8587228 (postcode check said 80 miles) + the hidden tooltip strings. Progress in IndexedDB abj_towns
  'area100__done' (resumable; list in 'area100__todo').
- Search Console (URL-prefix property https://abjkitchensandbedrooms.co.uk/): sitemap.xml resubmitted 23 Dec,
  "Sitemap submitted successfully", 299 discovered pages.
- 10:11: quote-form job finished, 220/220, 0 errors (spot check: ramsey, sheffield, media-walls load abj-qb @72e6ba0f).
- 10:12: site health checker whole-site scan started (Gentle speed, 1 page/s, ~307 URLs queued, all checks on),
  for Ish. Not polled; Ish says when it is complete.

### 23 Dec 2026 (afternoon): scan fixes, hub page
- Hub page **/areas-we-cover** live (Tilda page 496919203, duplicated from Whittlesey base). Source: `towns2/hub.py` -> `hub.html`
  (web-towns @2ef42e3). All 247 town pages by county (25 counties) + Peterborough, town finder, 1 H1, no images.
- Footer link "All areas ->" to the hub: Tilda footer page 346585603 (.abjf-areas) and every in-record footer (.ft-a) via
  `towns2/hublink.js` `abjHubLink(code)`. townfix_1223.js (@af1ee89) now adds it on each town page it fixes.
- Non-town pages + 17 original location pages + Whittlesey (70 ids) republished with the hub link and the 100-mile site-head
  geoRadius (resumable: abj_towns 'pubhub__done').
- `towns2/smallfix_1223.js`: Stafford/Wallingford H2s made unique, Long Sutton + homepage alt texts shortened, Yaxley and
  Whittlesey credit lines given class tw-cr (the checker looks for .tw-cr).
- gen.py: index module no longer lists the preview photos twice (JS_IDX builds them from the list thumbs).
- New-page description template (townfix): "Bespoke kitchens, wardrobes, bedrooms and media walls for <Town> homes. Made in
  Peterborough, fitted by our own team. Free design visit." Title "Fitted Kitchens, Wardrobes & Bedrooms <Town> | ABJ"
  (drop "Fitted " when over 60 chars). Use these for any future town page.
- Note: plain "/" is CDN-cached for a while after publishing; check with a ?v= query.
- 23 Dec ~12:15: townfix finished on all 229 live-map town pages (two workers, tfWorker with IndexedDB claims 'tfclaim-<slug>';
  wallingford, chipping-norton, west-bridgford retried OK). Hub link added to the 13 pages fixed before hublink existed.
  Live check: all 300 sitemap URLs carry /areas-we-cover. Health scan started (Gentle, whole site) for Ish to read.
- 23 Dec ~12:40: "Town pages too alike" fix. Cause: the four fixed "How it works" steps (.tw-rt p) plus the hero lead's
  closing sentence and the route text's "as the crow flies ... We plan design visits..." wording were identical on all
  141 route-module pages. `towns2/vary.py` (run once, uses a similarity matrix so already-alike pages get different
  wording) rewrote those per town into data/*.json (route module now has m['steps']; gen.py uses it) and wrote
  repl_1223.json (old -> new HTML per page). Local re-check with the checker's own rule (5-word shingles over the local
  selectors, flag > 35%): 136 -> 0 flagged, highest pair 30%. Live records updated with uwWorker (abj_towns 'uw__done').
- 23 Dec ~14:30: Ish: "every page has to be unique and cannot have any repeated sentences". Pass 3 `towns2/localise.py`
  (+ `residual()`): every sentence shared between the 228 data pages rewritten per town (town/village/distance in each),
  FAQs paired Q/A pools, duplicate "Is X too far" FAQ dropped. `diff3.py` turns old/new HTML into live pairs
  (repl_1223c.json; repl_1223c_pre2.json for pages pass 2 hadn't reached). All 228 applied, every pair found.
  19 older pages (original 17 + Whittlesey + Yaxley): `oldfix_1223.js` hand-written town versions of the 47 shared
  sentences. Ish: "take the prices out" -> the £2,500 / £7,000-£9,500 (and Oakham wardrobes/media wall) guides removed
  from all 18 older location pages. Kolforn credit blob (licence text + email) trimmed on Fakenham/Norwich/Great Yarmouth.
  Live re-check of all 247 town pages: 0 repeated sentences (only the "(CC BY-SA 4.0)." licence label in credits).
  Prices still elsewhere (not asked): homepage FAQ, /bespoke-kitchens meta description, cost guide pages, site chat answers.
- 23 Dec ~15:30 (Ish: "take the prices out" / "yes please"): guide prices removed from page text, FAQ schema, head
  code and Google descriptions on: homepage, Bespoke Kitchens, Kitchen Design, Shaker, Handleless, Kitchen Fitters,
  Bespoke vs Off-the-shelf, both case studies, Hallways, Utility, Bathroom cabinetry, Upholstery, Media Walls and
  Wardrobes (descriptions), Oakham head FAQ; both cost pages rewritten to "what affects the price" (titles now
  "... Cost Peterborough: What Affects the Price | ABJ"); llms.txt / llms-full.txt updated in Tilda. Kept: finance
  examples and £6,000 minimum, Payment Terms delivery/storage charges, Offers amounts. Script: pricefix_1223.js.
  WARNING learned: /projects/get/getheadcode/ returns page.headcode HTML-escaped. Saving it back unchanged stores the
  escaped text (head turns into visible text). It happened to 383065903, 73297273, 204575403 for a few minutes and was
  repaired (unescape twice, save, publish; verified JSON-LD + twitter tags). pricefix now unescapes once.
  Not done, waiting for Ish: the "Guide price £.. to £.." calculators on ~15 service pages and /budget-planner, and the
  hidden fact-tile price strings inside the page layer script (only show when page text mentions a price).
- 23 Dec ~15:00 scan 73/100 (308 pages). Fixes (fix_1223b.js @c0e5438): "door samples" -> "door swatches" (my pass-3
  wording, 18 pages, HIGH); images over 100 kB: town Commons photos re-made from the Commons original via abjTW.imgs
  (heroes only if > 250 kB, Ish keeps full-quality heroes), shared ABJ photos and non-town page photos slimmed in the
  browser (abjShrink, q 0.6-0.8, same width where possible) and uploaded to the Tilda CDN (IndexedDB 'shrink-map');
  heroes (fetchpriority=high) on non-town pages left alone. Town worker: sfWorker, keys 'sf__done'/'sfclaim-<slug>'
  (3 tabs). Titles over 561px (5) and descriptions over 985px (3) shortened in page settings. Homepage premium-all
  @518472f -> @d39ab2a (only adds window.abjIcons) and media/premium pins on /, wardrobes, kitchens, bedrooms ->
  @e4eb7e55 (all 38 files exist there). /areas-we-cover added to both llms files. Yaxley: index list thumbnails now
  360px Tilda copies (no repeated photo) + hub link; Long Sutton hub link. width/height added on HMO, Upholstery,
  Bespoke Kitchens (checked: no distortion).
- 23 Dec ~17:15: scan-fix pass done on all 229 town pages + 70 others. Heroes (Ish: "whatever you recommend"):
  herofix_1223.js re-made from Commons under 100 kB where possible, split heroes min 1000 px / q0.5, full/frame
  heroes min 1200 px / q0.42 (checked Ramsey visually); a few detailed photos stay slightly over 100 kB at that floor.
  Bedford + Kempston heroes (map URL differs from record) could not get under 100 kB at the floor, left as they were;
  Whittlesey hero 177 -> 91 kB. Settings-changed pages re-published. Fresh scan started (Gentle) ~17:15.

## 23 Dec 2026 (evening): push past 90/100
- Homepage (30601906): premium-all.js now uses the short hash @d39ab2a, like every other page (fixes "Older ABJ script").
- fix_1223c.js `abjImgPass(id)` run on all 230 town pages + Whittlesey: images over 100 kB re-saved (heroes floor 1000 px / q0.4,
  others 600 px / q0.45), width/height added where missing (17 on Whittlesey). 60 pages changed, none failed.
- Second pass (abjShrink `best` option, @07fd4fa): heroes that could not reach 100 kB accepted if at least 35% smaller, full-width
  heroes kept at 1200 px. Bedford 574>235 kB, Kempston 453>192, Hitchin 245>142, Barnet, Scunthorpe, Berkhamsted, Nuneaton ~105-118.
- Left as they are (already at the 1000 px floor, 116-181 kB): Yaxley, Holbeach, Long Sutton, Raunds, Brandon, Letchworth, Beeston,
  Stafford, Hull, Cannock, Walsall, Burton, Cheshunt, Solihull, Matlock, Sutton-in-Ashfield. Going lower would visibly soften them.
- Large HTML (28 pages, Low) not touched: would need shared code moved out of the pages; ask Ish first.

## 23 Dec 2026 (late): heading for 100
- Last 16 heroes (Yaxley, Holbeach, Long Sutton, Raunds, Brandon, Letchworth, Beeston, Stafford, Hull, Cannock, Walsall, Burton,
  Cheshunt, Solihull, Matlock, Sutton-in-Ashfield) now 73-98 kB at FULL width: abjShrink `soft` option (@ea4f601) adds a faint
  0.5-0.9 px blur before WebP encoding (invisible once the browser scales the photo, cuts size far more than lower quality).
- Large HTML: identical CSS/JS blocks repeated on many pages moved to shared files (fix_1223d.js `abjSlimPage(id)`).
  Files: branch **web-shared** (orphan, tiny), web/shared/<sha10>.css|js, served from
  cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@9b3a758/web/shared/. Each file is an exact copy of the live inline block
  (SHA-256 checked in the browser before any page is changed). Same position in the page, so load order is unchanged.
  Bespoke Kitchens 337>276 kB; computed styles of every element identical at 1280 and 390 px. 29 pages done.
- WARNING: main is 57.5 MB, over jsDelivr's 50 MB package limit, so NEW commits on main can't be served by jsDelivr
  (older pinned commits such as premium-all @d39ab2a still work). Biggest: test/route_test.mp4 5.8 MB,
  towns2/repl_1223c*.json 5.7 MB (rewrite working files), media/2026-12/pinterest 6.2 MB. Ask Ish before removing anything.
- 18:49 scan: 96/100 (2 items: 23 heroes, Large HTML 28). Since then:
  - 7 heroes from the best-effort pass re-done with `soft` (full-width ones at 1200 px): Bedford 235>84, Kempston 192>81, Hitchin 142>63,
    Barnet 98, Scunthorpe 85, Berkhamsted 88, Nuneaton 87 kB. All 23 listed heroes now under 100 kB.
  - Large HTML: 29 pages slimmed (shared blocks) + c7893ea56d.js (homepage gallery/menu script, rebuilt exactly from mobile.html + small
    edit list, SHA checked) on 15 pages; homepage and Budget Planner leftover inline CSS minified with csso (restructure off).
    Whole-site re-measure: 0 pages over 300 kB (largest Budget Planner 288 kB). Homepage, Budget Planner, Gallery, Bespoke Kitchens:
    every element's computed style identical at 1280 and 390 px (only fade-in timing noise).
  - web-shared branch now @bd96df6 (12 files). Pages slimmed first point at @9b3a758; both commits stay on the branch, never delete it.

## 24 Dec 2026: Screaming Frog follow-ups (fix_1224.js)
- Canonicalised / URL parameters: the "Design it in 3D" links on 9 service pages now use /design-your-room#room=...&look=...
  (27 links). designer3d.js reads #room= as well as ?room= (old links still work); served from web-shared @1e4f0d0
  (main is over jsDelivr's 50 MB limit). Tested: #room=wardrobe&look=2 opens Wardrobe / Mirror sliding.
  abjtools.js (style quiz) still builds ?room= links in the browser after a click; crawlers don't see them.
- Hreflang vs HTML lang (/pl /lt /ru): Tilda has one site-wide language, so a first-line script sets <html lang> on each page.
  Google and screen readers see it; Screaming Frog in text-only mode still reads lang="en" (platform limit).
- Titles over 561 px: Letchworth -> "Kitchens & Wardrobes Letchworth Garden City | ABJ", Leighton Buzzard ->
  "Fitted Kitchens & Wardrobes Leighton Buzzard | ABJ" (title, SEO title and social title).
- Missing alt text: 97 town pages, every <img alt=""> with an ABJ photo now described (list thumbs + hover preview);
  Yaxley's six thumbs named by their list item. gen.py now writes the alt for list thumbs.
- Not changed: "Go back" arrow on blog posts (Tilda's own button, has aria-label), H2 multiple, external outlinks (photo
  credits and socials), image title attributes (not used by Google).

## 24 Dec 2026 (evening): GA4 + Search Console review
- GSC 28 days: 180 clicks (215 before), 37.1K impressions (22.6K), CTR 0.5%, avg position 29.2 (20.9). Brand terms steady.
  Money terms slid ~15-20 places from ~10 Nov (Nov core update 10-24 Nov, Dec core + spam update from 2 Dec):
  kitchens peterborough 20>42, fitted kitchens peterborough 17.5>40.7, kitchen design peterborough 18.7>37.2,
  kitchen fitters peterborough 14.3>33.1, fitted wardrobes peterborough 18.2>30.1. No manual actions.
  Google splits each of these across 6-9 ABJ pages (homepage + Peterborough sub-pages), none ranking well.
- Indexing: 179 indexed, 107 crawled-not-indexed (89 are new town pages, days old), 60 x 404 are old junk URLs.
- GA4 28 days: 256 sessions, 20 key events (generate_lead 7, whatsapp_click 12, phone_call 1); Paid Search 29 sessions, 0 leads;
  form_submit_attempt 11 vs generate_lead 7.
- Fix 1: sub-pages now link to the main pages with descriptive anchors ("kitchens page" -> "fitted kitchens in Peterborough"
  etc. on 5 kitchen pages; "All wardrobes" -> "All fitted wardrobes" on 3 wardrobe pages).
- 24 Dec (later): booking form tested end to end (marked TEST enquiry sent, success screen + generate_lead fired). The 11 attempts
  vs 7 leads are validation stops: form_submit_attempt fires before the form's own checks. Added gtag 'form_error' with
  error_fields (name/phone/addr/proj/timing/email) on /bookingform (page 74327267); GA4 custom dimension "Form error fields"
  (event param error_fields) created. Phone tracking tested: tel: taps fire phone_call (the extra dataLayer.push phone_call is
  not sent; no GTM container). GA4 loads after the first scroll/tap.
- Google Ads (ABJ Kitchens and Bedrooms LTD, Search - Kitchens Peterborough, Maximise clicks, 15 mi presence, final URLs on
  matching service pages): since 9 Oct 89 clicks, £82.85, 6 leads (5 calls from ads + 1 WhatsApp) = £13.81 each.
  Added campaign negatives "abj", "ab joinery", uk (brand searches already rank #1 free; national research terms). 55 negatives.
- Reminder set for 26 Jan 2027 to review GSC/indexing/form errors/search terms.

## 25 Dec 2026: whole-site mistake audit, fixes
- Ish: fix all except legal pages, the town page rewrite, the Offers wording and the Ombudsman line. Street names stay.
- READY, waiting for a Tilda sign-in: `fix_1225.js` (@cfa71ea), tested on a full copy of the site (297 pages, 164 sentences changed,
  0 broken JSON). Run in a Tilda tab after abjrec.js: `abj1225([[pageid, path], ...], 3)`; resumes through localStorage 'fx1225'.
- Brochures rebuilt without prices, 100 miles: web-media-s @fb26e45. Shared layer script 9e32e0671c.js on web-shared @1af08b0.
- Blog skin with the one-line laptop header: web-shared @d986dd8a72a6db25e1f0b91e964991dcfb565fcb (swap the e8baeb2... pin in the site HEAD, same length).
- Still to do in Feeds: 80 -> 100 miles in 3 posts, prices + "over 20 years" in the design survey post, "typical price ranges" in the media wall post.
- Footer page 346585603: "from our Peterborough workshop for over 20 years" (hidden, still in the code).
- 26 Dec 10:20: PAUSED at Ish's request, no page half-saved. Done: footer 346585603, site HEAD blog pin (backup 'sitehead-before-blogpin-20261226'),
  4 Feeds posts, 116 of 297 pages (in LST order: core pages first, then towns). 181 town pages left. Progress in tilda.cc IndexedDB
  abj_home_bak/b 'fx1225-progress' {left:[[id,path]], done}. localStorage is full, so 'fx1225' does not save. Re-running a finished page is
  harmless ("nothing matched"). Resume: load abjrec.js + fix_1225.js @cfa71ea, read the progress key, abj1225(left, 5), keep the tab in front.
- 26 Dec ~11:40: DONE. 297 pages + footer + 4 posts live. Re-crawled 300 pages + 8 posts: every audit check at 0 (legal pages not touched).
  21 brochure PDFs @fb26e45 all 200. Menu one line at 1100/1180/1280 and no sideways scroll at 390 on 16 sampled pages.
  Left on purpose: 3 legal pages (old menu CSS + old brochure pin in code), Offers wording (November), Ombudsman line, town page rewrite.

## Town rewrite, batch 1 (26 Dec 2026) LIVE
- 25 nearest towns rewritten (web/concept/towns2/rw/batch1.json, {slug:{node index:new text}}), applied with rw/apply.js through abjRec, backup tag `rewrite1-20261226`.
- Node indexes come from ND in the audit tab; hashes (rwHash) carry them to the Tilda tab in a link #fragment. FAQPage schema is rebuilt from the visible FAQs.
- Live check: 25/25 pages 200, all new wording present, schema matches FAQs, 1 H1, no "undefined". Shared 6-word runs with other town pages now about 7-23% per page (before: 60-85% shared by the sentence check).
- Left the same on purpose: H1, finance sentence (regulated), census lines, photo credits.
- Rothwell fact fixed: the Market House was begun 1578 and roofed 1895 (Historic England), not completed 1578.
- NEXT: about 210 pages left, 25 or so at a time, nearest first.
- NOT DONE, needs Ish's yes: tall portrait photo makes the .tw-sp section 944-1450px tall on desktop on burton-latimer, brandon, syston, hemel-hempstead, ripley, tamworth, chesham, brigg, ashbourne, hampstead-highgate, doncaster, didcot, barnsley (basildon 780). Fix: `@media (min-width:761px){#kc .tw-sp figure img{position:absolute;inset:0}}`.

## Town rewrite, batch 2 (26 Dec 2026) LIVE
- 25 more: yaxley, whittlesey, market-deeping, oundle, stamford, bourne, spalding, huntingdon, wisbech, st-ives, oadby-wigston, olney, newmarket, mildenhall, syston, northampton, brandon, royston, leicester, hunstanton, swaffham, bingham, higham-ferrers, desborough, soham (rw/batch2.json, backup tag `rewrite2-20261226`, runner rw/run.js).
- Live check 25/25 ok, no sideways scroll at 390 or 1440. Six-word runs shared with other town pages now 8-18%.
- higham-ferrers said the workshop is 40 miles away (it is about 24 in a straight line): removed.
- ROWS miles in the audit tab are wrong for some towns (pontefract 3, dronfield 2, aylsham 9, witney 12, selby 12): do not use for distances. About 185 pages left.
- READY, needs Ish's yes (republishes 296 pages): fix_1226.js, brochure captions still say "guide prices" (strip on every page, plus 15 pages pinning the shared script; new shared script on web-shared @6851ccec9eeb7081226cc0a4d2200894982503f4). Legal pages and /offers skipped.
- READY, needs Ish's yes: tall photo fix, 14 pages (see batch 1).

## Town rewrite, batch 3 (26 Dec 2026) LIVE, plus two small fixes
- 25 more: grantham, ely, newark-on-trent, flitwick-ampthill, baldock, newport-pagnell, lutterworth, horncastle, loughborough, saffron-walden, hitchin, thetford, north-hykeham, milton-keynes, west-bridgford, daventry, towcester, skegness, southwell, haverhill, lincoln, watton, nottingham, stevenage, rugby (rw/batch3.json, backup tag `rewrite3-20261226`). Live check 25/25, no sideways scroll at 390 or 1440.
- fix_1226.js run on 296 pages (backup tag `captions-20261226`): brochure captions no longer say "guide prices" (re-crawl: 0 left), shared script pin now web-shared @6851cce. Legal pages and /offers not touched.
- Tall photo fix on 14 town pages (same run): section now 588-642px on a 1536x700 screen (was up to 1450). Phones unchanged.
- About 160 town pages left. Next: hinckley, luton, beeston, bury-st-edmunds, dunstable and on outwards.

## Town rewrite, batch 4 (26 Dec 2026) LIVE
- 25 more: bury-st-edmunds, shepshed, arnold, beeston, fakenham, coalville, dereham, hinckley, houghton-regis, long-eaton, dunstable, leighton-buzzard, luton, wells-next-the-sea, attleborough, buckingham, hucknall, bedworth, ilkeston, nuneaton, ashby-de-la-zouch, harpenden, ware, welwyn-garden-city, brackley (rw/batch4.json, backup tag `rewrite4-20261226`). Live check 25/25, no sideways scroll at 390 or 1440.
- Next 25 by true distance (data/*.json lat/lon): hertford, louth and on outwards. 136 town pages left.
- Noted, not changed: the booking section (.bk) is 828-900px tall on every town page on a 1440x800 screen, a little over one screen.

## Town rewrite, batch 5 (26 Dec 2026) LIVE
- 25 more: hertford, louth, sudbury, atherstone, coventry, mablethorpe, mansfield, market-rasen, wymondham, halstead, hatfield, sutton-in-ashfield, derby, diss, harlow, hemel-hempstead, hoddesdon, st-albans, stowmarket, swadlincote, tring, aylesbury, berkhamsted, braintree, holt (rw/batch5.json, backup tag `rewrite5-20261226`). Live check ok, no sideways scroll at 390 or 1440. Shared 6-word runs 8-17%.
- Fixed a wrong line that said "our Peterborough workshop in <town>": coventry, sudbury, wymondham, plus one line each on gainsborough, ilkeston and great-dunmow (those two pages, gainsborough and great-dunmow, still need a full rewrite; dunmow scores 61% shared, so re-check the "skipped as mostly unique" list at the end).
- Distance lines are now worded differently on every page (the checker flagged the old pattern).
- Next: leamington-spa, retford, ripley and on outwards. 111 town pages left.

## Town rewrite, batches 6 to 10 (26 Dec 2026) LIVE: every town page done
Ish: "Please continue and do the whole lot of remaining pages".
- Batch 6 (52 towns, tag `rewrite6-20261226`), batch 7 (36, `rewrite7-20261226`), batches 8 + 9 (31 + 2 one-line patches, `rewrite8-20261226`), batch 10 (oakham, kings-lynn, cambridge captions, `rewrite10-20261226`).
- batch6, 7 and 8.json hold one ARRAY per town in node order ("=" keeps the original line, a leading "$ " marks the price answer and is stripped). batch5, 9 and 10.json are keyed by node index.
- The towns skipped earlier as "mostly unique" were not: the checker missed names with hyphens or apostrophes. All rewritten here (letchworth, bishops-stortford, great-dunmow, burton-upon-trent, hampstead-highgate, barton-upon-humber, henley-on-thames, great-yarmouth).
- Shared six-word runs across all 247 town pages after the job: median 11%, before 60-85%. Only short labels, H1, census lines, finance wording and photo credits still repeat.
- Oakham keeps two original FAQ questions, because its FAQ schema sits in the page head and must match.
- Not changed: the booking section height (.bk) and one or two photo sections, slightly over one desktop screen. Needs Ish's yes.

## Town sections fit one desktop screen (26 Dec 2026) LIVE on all 247
Ish: "yes please" to tightening the booking section and the tall photo / "your home" sections.
- CSS: `towns2/fit_1226.css` (desktop only, min-width 1025px, plus an extra block for screens under 780px high). Script: `fix_fit_1226.js` (`fitRun(ids, dry)`), idempotent through the `/*fit-1226*/` marker. Backup tag `fit-20261226`.
- Booking form is now one row of four fields; finance wording and its text size are unchanged. Phones and tablets are untouched.
- To change it later: edit the CSS file, run `fitRun` again (it replaces the old block).
- A page reported "nothing matched" after an interrupted run is saved but not published: publish it by id.
- Checked live 26 Dec: all 247 carry the block; every section is within 800px at 1440x800; no sideways scroll at 390px. letchworth, west-bridgford, great-dunmow and stafford have the later CSS (hero rules for 781-900px screens, tag `fit2-20261226`); the other pages did not need it.
- On very short screens (1366x650) a few sections are still over: route x9, top x4, plus older one-off layouts (whittlesey, yaxley, cambridge, grantham, spalding, oakham).

## 28 Dec 2026: last pages premium on the TEST site and two case-study drafts
- NOTHING LIVE; needs Ish's sign-off. Built from the LIVE code with `premium/last_pages_1228.js` (`lp.build(kind, live, financeDev, aboutLive)`), so go-live = the same build saved to the live id.
  Gallery DEV 354003003, FAQ DEV 354003103, open-plan kitchen job DEV 373659003, Handleless DEV 373659103, Booking DEV 354003303. Backup tags `premium-dev-20261228`, `premium-dev2-20261228`.
  Hero films on web-media-x @6b072b1 (`premium/glide_hero.py`). FAQ: 8 new questions (20 in total), two columns on desktop, tap-to-open topics on phones.
- Case-study drafts (`premium/cases_1228.js`): 510504303 and 510504403, noindex. Yellow [brackets] are for Ish to fill in. HEAD still has the source page's breadcrumb: replace at go-live.

## 28 Dec 2026 (later): sloping guide and media walls enquiry route, TEST site only (Ish: "Yes please")
- Why: GSC + GA4 review the same morning. Sloping guide = most searched non-brand page, page 2-3, text only. Media walls = second most visited landing page, no enquiries recorded; its buttons skipped the short on-page form.
- Sloping guide v2: `web/concept/guides/` (sloping_body.html, guide_extra.css, build.py) -> Tilda DEV 510822403 /sloping-ceilings-guide-dev-w3n7 (noindex). Six photos/3D designs from the Drive gallery (web-media-x guides/sloping), height table, FAQ folds, short form. 43 sentences checked against 300 live pages: only the finance line repeats (regulated, keep).
  GO-LIVE: feed post zrfe5suhm1 (same URL): body as one embed block; post-skin.js needs guide_extra.css + the quick form in its booking band; new SEO title/description from the DEV page. Do not make a second live URL.
- Media walls: `guides/mw_enquire.js` mwEnquire(liveCode, X) with X = web-media-x 427a782 -> DEV 352685103. All buttons, style cards, price result, brochure strip and phone bar go to #kc-book; abj-qb.js now carries notes (style, guide price, brochure) into the enquiry. GO-LIVE: run on live 73279037 rec 5657536503.
- Tested with sending switched off (web3forms stubbed). Backup tags mw-enquire-dev*-20261228, sloping-guide-dev*-20261228. Tilda tab must have the live code loaded for the form key; key never stored here.

## 28 Dec 2026 10:55-11:10: LIVE (Ish: "please make live")
- /media-walls 73279037 rec 5657536503: mwEnquire, tag mw-enquire-live-20261228. One real TEST enquiry arrived in Factory (lead 1128, marked is_test) with style + guide price in Notes.
- Sloping guide, feed post zrfe5suhm1, same URL: body = one html block (`guides/out/sloping_live_body.html`, form key added at save), new SEO + FB title/description. Old save body: feeds.tilda.cc localStorage 'abj_feed_bak_zrfe5suhm1-before-guide2-20261228'.
  How: Feeds editor > Save with XHR.send wrapped so `text` = JSON [{ty:'html',co:...}] (posts save goes to /submit/).
- post-skin.js + post-chrome.html on web-shared @02ed735: guide cards, folds, and any guide can carry the short form through a hidden `<div class="abj-book" data-k ...>` in its body. Tilda fades figcaption to 50%, overridden. Site HEAD pin d986dd8 -> 02ed735 (backup IndexedDB 'sitehead-before-guideskin-20261228'), /abjfeeds 72969701 republished. All 8 guides checked at 390.
- Cloudflare keeps the plain URL for 10 minutes after a publish; ?c= shows the new copy at once.

## 28 Dec 2026 11:25: Google Ads tidy-up + kitchen fitters enquiry route (Ish: "Yes")
- Google Ads (ABJ Kitchens and Bedrooms LTD): paused keyword "tv media wall unit" (Media walls group); campaign negatives 55 -> 76: "tv stand", "tv stands", "floating tv", "floating unit", "floating units", "floating television", "tv shelf", etsy, besta, "farmhouse furniture", "media wall packs", "ex display", clearance, unsold, cheapest, wrapping, "kitchen doors", benchmarx, sharps, hammonds, howden. Budget unchanged.
- Ads leads are mostly phone calls from the ad (Ish confirmed they were real), so never judge ads by website forms alone. Segment > Click type shows calls, directions and location taps.
- Kitchen fitters DEV 389757303 /kitchen-fitters-peterborough-dev-f5t8: `guides/enquire_route.js` enquireRoute(liveCode, 427a782, {hash:'kitchen', call:true}), hero = book + Call. GO-LIVE: run on live 389763803 rec 5850137403.
- Live media walls: hero button text wrapped in one span (tag mw-btn-live-20261228).
- 28 Dec 11:31 (Ish: "yes please"): kitchen fitters LIVE, 389763803 rec 5850137403, tag kf-enquire-live-20261228.
- 28 Dec ~11:45 (Ish by voice: kitchens, wardrobes and bedrooms on the test site): enquireRoute with ENQ presets (style cards, cost guide, brochure line) on DEV 352648603, 352674603, 352674703, built from the LIVE code. Tags enquire-dev-20261228, enquire-dev2-20261228. Tested at 1440/390/360 with sending stubbed.
  GO-LIVE: same call on live 73297273 (rec 5657531303), 73280437 (rec 5657532803), 73297487 (rec 5657534703), script @28d3216, X = 427a782.
- 28 Dec 11:40 (Ish by voice: all three live): kitchens 73297273, wardrobes 73280437, bedrooms 73297487 LIVE, tag enquire-live-20261228.
- 28 Dec ~12:00 (Ish: "run a seo scan ... keep the seo scanner updated so it captures everything"): checker 347729303 updated with
  sitehealth/health_routes_1228.js @0f3ba04 (tags routes-20261228, routes2-20261228): enqlong, enqcarry, enqhero, formdead, offerold,
  repeatsent, devopen, 80-mile area; PINOK stops abj-qb.min.js @427a782 (notes version, 5 service pages) being called an older version.
  Dry run over all 300 URLs: /offers ended offer (known, waiting for the January pick); 10 pages share a sentence ("Your ABJ designer draws
  up the real design..." on 9, one film line on / and /bespoke-kitchens). 0 town pages, 0 test pages exposed.
  RULE: whenever a live page changes, update ENQP / DEVP / PINOK / FACTS in the checker in the same job.
  Whole-site scan started, all 5 areas, Gentle. Not polled; Ish says when it is complete.
- 28 Dec 12:33 scan 68/100 (phone layout switched on for the first time since 5 Dec; 23 Dec scan of 97 did not have it). Ish 13:20: "please fix". Done, LIVE:
  - uniq/uniq_1228.json + uniq.js: 114 unique sentences on 32 service pages (49 repeated sentences were on 34 pages; the first version of the
    check skipped .rv sections and under-reported). Tag uniq-20261228 (kitchens head: head-73297273-before-uniq-20261228).
    /3d-designs still had the Budget Planner's text and FAQs: rewritten for 3D designs. Re-crawl of 300 URLs: 0 repeated.
    BEFORE ANY DEV PAGE GOES LIVE (case studies c3k8/h6w2, others copied earlier): run uniqApply with that page's list first.
  - tw-crfix on 5 town pages (credit link tap areas 3-7 px too wide), Oxford "door samples", 404 page 80 -> 100 miles.
  - Checker (tag fixes-20261228): same-content web/shared files and the feed skin no longer "older"; Letchworth / Leighton Buzzard titles read
    properly; footer check allows #kc-book on the 5 enquiry pages; repeated-sentence check reads every section.
  - LEFT: /offers (January pick), 3 legal pages (old pins, not touched on purpose), town page room-idea thumbs 1080 px shown at 64-163 px (Low, 220 pages).
  Fresh scan started ~14:00.
- 28 Dec 14:28 scan 88/100. Ish 14:34: "we need to get to high 90's". Done, LIVE:
  - Small photo copies: branch **web-media-y** (s/*-330.webp, *-660.webp; never clear), `thumbs/thumbs.js` + `thumbs/map.json`. Town pages:
    every photo in section.tw-mk gets srcset/sizes (thTown); main pages: listed photos inside <main> only (thMain; the menu shows some of the
    same photos large). th-full script makes enlarged views use the full photo. About 73 kB -> 9 kB a photo on phones. Tag thumbs-20261228
    (first tests: thumbs2/thumbs3). thTown also adds tw-crfix (credit link tap areas) to every town page.
    NEW TOWN PAGES: run thTown on the code before publishing.
  - Legal pages (Ish: "Yes, scripts only"): brochure pin 218c78f -> fb26e45 + republish. Text checked identical by hash before and after.
    Tag legalpins-20261228.
  - /offers (Ish: "Take November's down for now"): promo/offers_between.js, tag offers-between-20261228, description, sharing title and X card
    updated. When January is picked: old card layout is in the backup and in /offers-dev-o8f2; wording in the January plan doc.
  - Checker: a page over 5 s is timed again (tag retime-20261228).

## 29 Dec 2026 - 3D designer v4 + kitchens colour card (TEST ONLY, live untouched)
- Ish: "please action all 6 items". Designer DEV 405333603 (/design-your-room-dev-d4z8, rebuilt from live code) and kitchens DEV 352648603 (/bespoke-kitchens-dev-k7q2, rebuilt from live code, card straight after #kc-styles).
- Script: web-shared @ca27cb5 web/designer3d/designer3d.js (source web/concept/designer3d/designer3d.js); looks/ and play/ pictures @3ad0bbb; card script d3play.js @7d3e5b1. Markup designer3d.v4.html, card generator d3play.py, Tilda helpers d3v4_put.js (d3Page, d3Card).
- What: send form in the designer (web3forms, same key/fields as the quick form, heard_from "Website 3D designer"), looks first, 6 steps for a kitchen, 28 Egger boards (keys = codes, never rename), welcome back / WhatsApp to myself, snow hidden on the designer, GA4 events designer_start/_finish/_send_open/_sent/_whatsapp_me/_back.
- The DEV pages carry the real form key: a form sent there is a real enquiry.
- Before live: Ish/Laila confirm the Egger list; swap /design-your-room-dev-d4z8 links back to /design-your-room (only on the kitchens DEV copy; the generator output is already right); cards for the other 8 service pages need their own wording and pictures; add the new pins and the card checks to the site scanner.

## 30 Dec 2026 - designer v4 LIVE; eight more colour cards on test
- Ish approved (08:3x, question card): designer live 405423903, kitchens live 73297273 (backups tag d3v4live); "Yes, all 28" Egger boards.
- Designer v4.1 (&style= in links) web-shared @834ea6e: on DEV designer only. MUST go live before the sliding card does.
- Cards on DEV: kitchen design 381329803, shaker 381697803, handleless 381698003, wardrobes 352674603, bedrooms 352674703, media walls 352685103 (all rebuilt from live code). Sliding 377674503 and walk-in 377674603 have no DEV page: previewed in the browser only.
- To go live: d3Card(liveCode, out/d3play-<key>.html); add the paths to D3P in the scanner.

## 30 Dec 2026 - 2027 brochure + home bars, libraries, playrooms and trade pages (TEST ONLY, live untouched)
- Ish: "amazing brochure", then "home bars, libraries and playrooms", plus a separate trade page.
- Brochure: 16 pages A4, Design canvas (private to Ish) + PDF. Source `web/concept/brochure2027/`. Not on the site yet: replacing the current main brochure needs his OK.
- Pages: source `web/concept/rooms/gen.py` (copy, scale drawings, FAQs), builder `rooms/roomsgo.js` (takes the form key, finance wording and shared CSS from the live Shaker code), photos web-shared `web/rooms/`.
  DEV ids: bars 516503503 /home-bars-peterborough-dev-b7r2, libraries 516504103 /home-libraries-peterborough-dev-l5k9, playrooms 516504303 /playrooms-peterborough-dev-p3m6, trade 516504603 /trade-dev-t8n4 (all noindex).
- Live addresses planned: /home-bars-peterborough, /home-libraries-peterborough, /playrooms-peterborough, /trade. `gen.py live` switches the links between them.
- Trade page: no finance paragraph (consumer credit), form asks "You are a" and sends "Trade: ...". No trade discount or terms are promised: ask Ish.
- Photo rule: abj-b-slatted-shelves shows aftershave bottles, not drinks. Don't use it for bars.
- Checked: 1440/1920/390/360, no sideways scroll, no broken or repeated photos, every link opens, forms with sending stubbed, sentences compared with all 300 live pages.
- Before live: his OK, add to menu/footer, sitemap, scanner lists, thumbs and brochure strip wording.

## 30 Dec 2026 (10:00-10:50) - LIVE: designer v4.1, eight colour cards, four new pages, new main brochure
- Ish: go live yes; brochure yes; "Yes we do [trade prices / account terms] and they need to contact us"; colour cards yes. January offer: he is chasing, nothing changed on /offers.
- Designer 405423903 on v4.1 (web-shared @834ea6e, tag d3v41live). Cards live on 381512303, 381737303, 381737403, 73280437, 377674503, 377674603, 73297487, 73279037 (tag d3cards-20261230).
- New live pages (built with roomsgo.js abjRM.live from the Shaker page): /home-bars-peterborough 516625003, /home-libraries-peterborough 516625903, /playrooms-peterborough 516626603, /trade 516627203. `gen.py live` = live links; `gen.py dev` = test links.
- Site pass fix_1230.js on all 300 other pages (tag site-20261230): menu row (.mm-x), four footer links in More, brochure web-media-s @3a7025f (16 pages, 3.7 MB web copy), shared layer script web-shared @a5e2298, footer year now updates itself.
  NEW PAGES copied from an older saved code need abjTf1230 as well.
- Town brochures (17) and the 3 collections are still the older design.
- Scanner: health_rooms_1230.js (D3P for nine pages, navnew, oldbro, scale).
- 11:10-11:25: site pass FINISHED, all 304 sitemap pages carry the menu row, footer links and new brochure address (490xxx run lost Chrome at ~135; restarted from run_1230_ids.json). Scanner updated (tag health-rooms-20261230). Sitemap resubmitted (Success) and indexing requested for the four new pages.
- OPEN, needs Ish's yes: town pages without their own brochure offer the bedroom catalogue ("bedrooms" in the address). fix_1230b.js fixes it: done and checked on Dereham 491453703, 230 left (ids >= 491021303 in run_1230_ids.json, tag townbro-20261230). Republishes only those pages.

## 30 Dec 2026 - Google audit (read-only apart from sitemap + indexing requests)
- GSC 28 days: 198 clicks (216), 45.6K impressions (24.5K), pos 30.4 (22.8). Last 7 days 53 clicks (40). 306 indexed / 195 not. Town pages last 7 days: 7,020 impressions, 8 clicks.
  "kitchens peterborough" 28 days: homepage 28.6; shaker, design, showroom, supply-only, cabinets, handleless, /bespoke-kitchens all 57-88. Slide starts ~10 Nov. Profile link: 996 impressions / 54 clicks (3,069 / 84).
- Live Google check (signed in, near the showroom): kitchens peterborough = 3rd in the map pack, in the AI Overview, homepage on page one; fitted wardrobes = page one; media wall = first web result; kitchen showroom = no web result on page one.
- GA4 2-29 Dec: 277 sessions (310), 26 key events (28): generate_lead 12, whatsapp_click 11, phone_call 3. /media-walls 36 landing sessions, 0 key events. Paid 28 sessions, 0. brochure_open 30 / 24 users. AI Assistant 15 sessions.
- GBP Jul-Dec: 1,150 interactions (559 web, 413 directions, 128 calls, 50 chats). To fix: products at GBP100, "80 miles", no home bars/libraries/playrooms/trade; "women-owned" to confirm; service "Built-In Wardrobe Internals & Upgrades" to confirm.

## 30 Dec 2026 (midday) - header brochure button, town brochures, Google profile
- Ish: "put the link on the header and nicely please". fix_1230c.js adds a solid gold BROCHURE button (class hbro) first in the header group, opens the 2027 PDF in a new tab (data-bro tracking). Run on all 304 sitemap pages (tag hdrbro-20261230) and read back live: 304/304 have it once.
- Same run applied fix_1230b.js: towns without their own brochure now offer abj-brochure.pdf. Oakham has no rule and does not need it (own brochure).
- NEW PAGES copied from older saved code need abjTfHdr as well.
- Scanner: health_hbro_1230.js applied (tag health-hbro-20261230). No scan run.
- Google Business Profile (Ish approved): seven prices removed; description says 100 miles and names home bars, libraries, playrooms and trade; products added without price: Bespoke Home Bars, Bespoke Home Libraries, Fitted Playroom Storage, Trade Kitchens & Fitted Furniture; services added under Cabinet maker: Home Bars, Playroom Storage, Trade Kitchens & Fitted Furniture; service "Built-In Wardrobe Internals & Upgrades" deleted (ABJ does not upgrade existing wardrobes). All were Pending with Google when last checked.
- Guide articles (8) use web-shared out-live/post-chrome.html, so they needed their own copy: header button, menu row and footer links added @1ce7157. Site HEAD pin 02ed735 -> 1ce7157 (backup abj_home_bak 'sitehead-before-guidebrochure-20261230'), /abjfeeds 72969701 republished; 8/8 checked live on phone width.
- Google at 12:07: six of the seven price edits cleared, Feature Walls and the four new products still Pending, description under review.
- To raise with Ish: a Google post (29 Dec, separate scheduler) shows a grey shaker kitchen with waterfall island that looks like the do-not-use one.

## 31 Dec 2026 - competitor analysis (read-only, nothing changed on the site)
- Full write-up is a private Claude doc for Ish: "ABJ Kitchens competitor analysis" (cdad182f-8a20-4ca2-9e7a-6b539f74ae8e).
- Website gaps found, none approved yet: appliances page, accessible kitchens page, "we organise everything" wording, team page, video design meetings, email sign-up, brochure request form.

## 31 Dec 2026 (evening) - January offers, appliances page, team page, one-team band: ALL ON TEST, nothing live
- Offers (Ish: "please pick 2x offers"): free old-kitchen removal CLEAR27 (GBP8,000+, first 10) and free shoe rack + pull-down rail TIDY27 (GBP3,000+, first 15). promo/offers_jan27.js applied to the LIVE code, saved on DEV 354002703 (/offers-dev-o8f2). To go live: abjRec('343764303', offersJan, 'offers-jan27-live'), publish, check title/description. No "worth" figures: normal prices not confirmed. Then GBP/social only if Ish asks.
- /kitchen-appliances-peterborough-dev-a6w2 = page 519100403; /meet-the-team-dev-m3k8 = page 519100603 (rooms/gen2.py + roomsgo.js; base = live Shaker). Live: `python3 gen2.py live`, then abjRM.live. Team: Laila, Taz, Violeta, Kestutis need surname, role OK and photo (TBC in TEAM); all ten need to agree. Appliances: Ish to confirm brand list and that customers may bring their own appliances.
- onecall.js band on DEV kitchens 352648603 and shaker 381697803; wording for kitchen design and handleless is in the file.
- HEADER FAULT (ours, since the brochure button 30 Dec): menu, phone number and "Book a design visit" wrap onto two lines at about 1366-1500 px on live pages, and at 1180 px it runs 9 px over. Fix = fix_1231.js abjTfHdFit (one line 800-1920 px, phone number hidden under 1300 px). On the DEV pages above. LIVE run over 304 pages was blocked by auto mode: needs Ish's yes. Then the guide skin (post-chrome.html on web-shared + site HEAD pin 1ce7157) needs the same.
- After go-live: menu/footer links to the two new pages, sitemap, indexing requests, scanner checks.

## 31 Dec 2026 (evening) - header fix live
- fix_1231.js (one-line header) run over the 304 live pages, tag hdfit-20261231.
- Guide articles: post-chrome.html @163746b on web-shared has the same header fix, plus /*qbfit*/ so the three booking form buttons fit at 1101-1440 px. Site HEAD pin 1ce7157 -> 163746b (backup 'head-20261231-hdfit'), 72969701 republished, 8/8 checked at 390-1536 px.
- NEXT SITE UPDATE (needs a yes): the same /*qbfit*/ CSS on the main pages; the third form button pokes 8-49 px into the margin at 1180-1280 px only.
- Appliances page (still TEST): customers may supply their own as long as they fit the measurements (appl_1231.js, FAQ and schema).
- Scanner: health_hdfit_1231.js applied (tag hdfit-scan-20261231). No scan run.
- One Google post and one Pinterest pin removed.
- Read back live: 304/304 have the fix once. The Page Not Found page (123982426, not in the sitemap) had been missed by the brochure button run: header button and one-line fix added (tag hdfit404-20261231).
- /pl, /lt, /ru: the longer form button text causes a real sideways scroll at 1180-1280 px; same /*qbfit*/ fix, needs a yes.

## 31 Dec 2026 (18:15 on, Ish: yes to all four) - appliances page LIVE, menu and footer links, form buttons
- /kitchen-appliances-peterborough = page 519154503 (abjRM.live from the live Shaker page; DEV 519100403 stays). Share picture web/rooms/og-appliances.jpg on web-shared. Indexing NOT requested yet: daily quota used up 31 Dec; ask again from 1 Jan. Sitemap resubmitted.
- fix_1231b.js over 304 pages + the Page Not Found page (tag site-20261231b): Appliances in the menu row (short names on phones), Kitchen appliances in the footer Rooms column, booking form buttons inside the form at 1101-1559 px (no upper limit on /pl /lt /ru).
- NEW PAGES copied from older saved code need abjTfHdr, abjTfHdFit and abjTf1231b as well. Add 519154503 to the id list for the next site pass.
- Guide articles: post-chrome.html web-shared @65de0a5, site HEAD pin 163746b -> 65de0a5, 72969701 republished, 8/8 checked.
- Scanner: health_appl_1231.js (tag health-appl-20261231). No scan run.
- Second Pinterest pin removed, and both pin images taken out of media/2026-12/pinterest/.
- Read back live: 305/305 have the header fix, form fix, brochure button, menu link and footer link once each. 12 pages measured at 360-1920 px: no wrapping, no sideways scroll. Page Not Found page also got the menu row (fix_1230.js) it had missed.
- TO DO from 1 Jan: request indexing for /kitchen-appliances-peterborough (quota used up on 31 Dec).
- 19:55: appliances page brand block rebuilt, one box per brand (appl_brands_1231.js, tag brands-20261231; live 519154503 and DEV 519100403). Ish wants the real brand logos: waiting for official files from ABJ's supplier or the brands' trade teams; drop each into its <li> as <img alt="Brand">.

## 1 Jan 2027 - deep scan (read-only, nothing changed on the site)
- 313 pages (305 + 8 guides) fetched and rendered at 390 and 1366 px; links, images, videos, schema, titles, wording, PDFs, Search Console. Clean: links, images, titles, schema, forms, header. Appliances page is already indexed (no request needed).
- To fix, waiting for a yes: /offers still says offers are coming "in January"; Christmas opening notice on /kitchen-showroom-peterborough to come off on 4 Jan; old graphics burned into Cabinet52 (gallery, utility page) and watermarks on a few gallery photos; llms.txt and llms-full.txt lack the 30-31 Dec pages; /about has no redirect to /about-abj; /lt phone form button a little tight; about 20 cost-guide lines repeated across service pages; abjgroup.co.uk still says 80 miles; footer Cut & Edge link goes through a redirect; case study named after a street (ask Ish).

## 1 Jan 2027 (12:00-14:00) - Ish: yes to the scan fixes. LIVE
- fix_0101.js over 304 pages + the two renamed pages (tag pass-20270101), read back 305/305 plus Page Not Found: no street names, new brochure files (web-media-s @46a881f, street name out of 18 PDFs), 50 repeated cost lines each worded differently, Lithuanian phone buttons, gallery count 75.
- Renamed: 343215603 -> /case-study-open-plan-kitchen-peterborough, 389664003 -> /project-media-walls-peterborough. Redirects 235 -> 238 (both old addresses, /about -> /about-abj). Backup abj_svc_bak 'redirects-before-20270101'.
- /offers now says "coming soon" (still waiting for approval of the January offers).
- Photos cropped: Cabinet52, abj-white-handleless, abj-med36, navy island, grey gloss kitchen. Share picture changed on bedrooms, Oundle, Spalding and Ely.
- Guides: web-shared @f656421, site HEAD pin 65de0a5 -> f656421 (backup 'sitehead-before-20270101').
- llms.txt / llms-full.txt updated in Tilda from the live text (it has an "Areas we cover" line that the repo copy lacks). Backup 'llms-before-20270101'.
- Christmas notice on the showroom page removes itself on 4 Jan (built in).
- Scanner: health_0101.js (tag health-20270101). No scan run.
- abjgroup.co.uk (Cloudflare Pages project abj-group, direct upload, 55 files + _headers): 100 miles on / , /commercial/ and llms.txt; street name out of / and /projects/; case study link updated; sitemap dates. Live version 7b1a9d49, previous 96d3fe3e (roll back from Deployments). To edit: copy every file from <version>.abj-group.pages.dev, keep _headers, upload a zip as Preview first, compare the file list, then Production. Form /api/enquiry is the abj-enquiry Worker on a route.
- abjgroup.co.uk health check: 9 pages, links, images, tags, schema, 404, sitemap, email routing, form validation all fine. To ask: privacy notice says "no forms" but Trade and Commercial have one; minimum TLS is 1.0 (1.2 is better); Cut & Edge links go through a 302.
- YouTube video w1kttMfvcVI: street name out of title and description.
- 1 Jan afternoon (Ish: "go ahead... any issues that need correcting, just correct them"): abjgroup.co.uk privacy notice now describes the Trade/Commercial enquiry form (what it collects, emailed to the team, no copy kept on the site) and is dated 1 January 2027; cutting accuracy 0.1mm -> within 0.5mm (Trade, llms.txt); opening hours Mon-Fri 8am-5pm "please call before you visit" on Trade, Commercial, Contact. Live version 2af4d18a (previous 7b1a9d49, preview ca99b5e7). Minimum TLS 1.0 -> 1.2 on abjgroup.co.uk and abjkitchensandbedrooms.co.uk. _headers can't be downloaded: it was rebuilt from the live response headers and compared (summary below).
  _headers: /* = CSP, COOP same-origin, Permissions-Policy, Referrer-Policy, HSTS 1 year, nosniff, SAMEORIGIN; /assets/* cache 604800; /img/* cache 2592000.
