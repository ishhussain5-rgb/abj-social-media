// node tools/pinterest/render.js <workdir>
// <workdir>/pins.json (see records/2026-12_pinterest_pins.json for the fields) + <workdir>/img/<id>.jpg
// -> <workdir>/out/abj-pin-<id>.jpg (1000x1500, JPEG q88). Fonts: run `npm i @fontsource/cormorant-garamond @fontsource/dm-sans`
// inside tools/pinterest/ first (pin.html loads them from ./node_modules). Prints each pin id + headline bottom (keep < ~1400).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=path.resolve(process.argv[2]);const pins=JSON.parse(fs.readFileSync(path.join(dir,'pins.json')));
fs.mkdirSync(path.join(dir,'out'),{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500},deviceScaleFactor:1});
for(const x of pins){await p.goto('file://'+path.join(__dirname,'pin.html'));
await p.evaluate(([x,src])=>{const i=document.getElementById('ph');i.src=src;i.style.objectPosition=x.pos||'50% 50%';document.getElementById('h').innerHTML=x.head},[x,'file://'+path.join(dir,'img',x.id+'.jpg')]);
await p.waitForFunction(()=>document.getElementById('ph').complete&&document.fonts.status==='loaded');await p.waitForTimeout(150);
const h=await p.evaluate(()=>document.getElementById('h').getBoundingClientRect().bottom);
await p.screenshot({path:path.join(dir,'out','abj-pin-'+x.id+'.jpg'),type:'jpeg',quality:88});console.log(x.id,Math.round(h));}
await b.close();})();
