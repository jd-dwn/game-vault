// Game Vault offline cache. Version 3994c1386f
const V='gv-3994c1386f',CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','fonts/schibsted-grotesk.woff2',
 'img/deck.webp','img/house.webp','img/sushi.webp','img/kitten.webp','img/fish.webp','img/stone.webp','img/tiles.webp','img/temple.webp','img/bull.webp','img/wizard.webp','img/dice.webp','img/mind.webp','img/one.webp','img/flip.webp','img/wolf.webp','img/kiss.webp','img/hat.webp','img/bean.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='gv-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('gv-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}))).catch(()=>new Response('',{status:504})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>c.match('index.html').then(x=>x||Response.error())))))});
