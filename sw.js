/* 離線遊玩：由 site.py 自動產生，請不要手動修改清單 */
const FILES={
"index.html": [
"313aec3b91",
2362078
],
"app.webmanifest": [
"525e5bd6d2",
541
],
"icon-180.png": [
"dbaef63fe0",
47048
],
"icon-192.png": [
"56e9d6b82c",
52469
],
"icon-512.png": [
"71efa093d6",
249829
],
"icon-mask-512.png": [
"8eb5320e2f",
232060
],
"anim/big_beetle_standing.webp": [
"4cbd38db95",
621302
],
"anim/butterfly.webp": [
"4c23d93c33",
431188
],
"anim/female_beetle.webp": [
"3509e8bb96",
452734
],
"anim/firefly.webp": [
"88a1c13a28",
274878
],
"anim/hero_adult_flying.webp": [
"aa64f4b8b1",
601956
],
"anim/hero_adult_happy.webp": [
"479f6f411a",
786874
],
"anim/hero_adult_standing.webp": [
"56e42f45da",
571598
],
"anim/hero_hatching.webp": [
"96b3edf3cb",
686912
],
"anim/hero_larva_curled.webp": [
"388ab23e2f",
512094
],
"anim/hero_larva_eating.webp": [
"46d857257f",
563002
],
"anim/hero_pupa_sleeping.webp": [
"69c7411f45",
466576
],
"anim/mole_peeking.webp": [
"d06a593635",
514742
],
"anim/worm_happy.webp": [
"a7e6e2b54c",
305916
],
"voice/end.mp3": [
"c005a70e43",
49975
],
"voice/fact1.mp3": [
"8b3cc33c4f",
40780
],
"voice/fact10.mp3": [
"fcb820f5e6",
51856
],
"voice/fact2.mp3": [
"55b493f6e8",
53109
],
"voice/fact3.mp3": [
"1f7cd96c16",
42243
],
"voice/fact4.mp3": [
"68de971c0e",
47676
],
"voice/fact5.mp3": [
"07e3f96c4f",
49139
],
"voice/fact6.mp3": [
"21909852c8",
49139
],
"voice/fact7.mp3": [
"c2a5696e7f",
48512
],
"voice/fact8.mp3": [
"a39836bd88",
51020
],
"voice/fact9.mp3": [
"248ad2c11b",
53527
],
"voice/grow.mp3": [
"cb602b32e4",
21345
],
"voice/help.mp3": [
"6fa307f342",
93234
],
"voice/how1.mp3": [
"2745a74828",
46422
],
"voice/how10.mp3": [
"3235297210",
50184
],
"voice/how2.mp3": [
"e5476b9266",
52900
],
"voice/how3.mp3": [
"a98b5fa9e8",
53945
],
"voice/how4.mp3": [
"02d8f5c403",
50184
],
"voice/how5.mp3": [
"c37147c65a",
52691
],
"voice/how6.mp3": [
"08bf9fe5b8",
47885
],
"voice/how7.mp3": [
"f1e36a064a",
50184
],
"voice/how8.mp3": [
"fa02474132",
40571
],
"voice/how9.mp3": [
"530ea7ae60",
52274
],
"voice/lock.mp3": [
"c0976fcee2",
18628
],
"voice/skin.mp3": [
"34237775ca",
29704
],
"voice/slow.mp3": [
"7d2cf7b6c9",
15075
],
"voice/tip1.mp3": [
"0fe81740db",
38690
],
"voice/tip10.mp3": [
"eebd411796",
33256
],
"voice/tip2.mp3": [
"0cfe024d19",
28659
],
"voice/tip3.mp3": [
"3c4b394333",
29704
],
"voice/tip4.mp3": [
"b061218b16",
29286
],
"voice/tip5.mp3": [
"b06ad911dc",
38272
],
"voice/tip6.mp3": [
"739392a4fa",
27614
],
"voice/tip7.mp3": [
"55ad125538",
32003
],
"voice/tip8.mp3": [
"f7938cdbcf",
31794
],
"voice/tip9.mp3": [
"e55d8cc22d",
30749
],
"voice/win1.mp3": [
"23b68fdad8",
18628
],
"voice/win10.mp3": [
"01845e885a",
17374
],
"voice/win2.mp3": [
"16c1bb8a84",
20718
],
"voice/win3.mp3": [
"04c4213335",
17792
],
"voice/win4.mp3": [
"ee0646f9ff",
15702
],
"voice/win5.mp3": [
"a24102225b",
17583
],
"voice/win6.mp3": [
"1fc6830139",
18210
],
"voice/win7.mp3": [
"6eb4666ede",
14448
],
"voice/win8.mp3": [
"32ad2ee303",
11314
],
"voice/win9.mp3": [
"a416eff44d",
22389
]
};
const BOX='xiaojiao-files',key=f=>new URL(f+'?v='+FILES[f][0],registration.scope).href;
const tell=m=>self.clients.matchAll({includeUncontrolled:true}).then(a=>a.forEach(c=>c.postMessage(m)));
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const box=await caches.open(BOX),need=[];for(const f in FILES)if(!await box.match(key(f)))need.push(f);
  const total=need.reduce((a,f)=>a+FILES[f][1],0);let got=0,last=-1;
  const one=async f=>{for(let t=0;;t++)try{const r=await fetch(key(f),{cache:'no-store'});if(!r.ok)throw Error(f+' '+r.status);await box.put(key(f),r);break}catch(x){if(t>2)throw x;await new Promise(r=>setTimeout(r,800*(t+1)))}
    got+=FILES[f][1];const p=Math.round(got/total*100);if(p!==last){last=p;tell({p})}};
  await Promise.all([0,1,2,3].map(async()=>{while(need.length)await one(need.shift())}));
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const box=await caches.open(BOX),ok=new Set(Object.keys(FILES).map(key));for(const r of await box.keys())if(!ok.has(r.url))await box.delete(r);
  await self.clients.claim();tell({done:1})})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
  const f=decodeURIComponent(u.pathname.slice(new URL(registration.scope).pathname.length))||'index.html';if(!FILES[f])return;
  e.respondWith(caches.open(BOX).then(b=>b.match(key(f))).then(m=>m||fetch(r)))});
