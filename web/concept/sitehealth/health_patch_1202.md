# Site health checker update, 2 Dec 2026 (page 347729303, /abj-site-health-x7k2q9)

Insert-only, plus one small replace. Old block code is backed up by abjRec in IndexedDB abj_svc_bak
('live-347729303-<rec>-before-checks-20261202').

1. Insert `health_more_1202.js` (9 new checks) just before `function crawlExtra(P,d,html,url){`.
2. `function crawlExtra(P,d,html,url){\n try{` -> same + `try{captureMore(P,d,html,url)}catch(e){}`
3. `S.site.old={};` -> `try{await fetchMore()}catch(e){}` + same
4. `function analyseExtra(pages,ok,idx){` -> same + `try{analyseMore(ok)}catch(e){console.warn("analyseMore",e)}`
5. REPLACE in norm(): `return ORIGIN+p+x.search}catch(e){return null}}` -> `return ORIGIN+p}catch(e){return null}}`
   Links with ?query (e.g. the 18 /design-your-room?room=...&look=... links on /3d-designs) were crawled as
   18 extra pages, all canonical to /design-your-room, which added ~1,000 false issues and dropped the score to 37.
   Google folds them into /design-your-room through the canonical, so the checker now does the same.
6. UI text: the Business facts box description gains "services we don't offer, customer postcodes, finance terms".
