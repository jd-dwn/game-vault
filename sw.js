// Game Vault offline cache. Version 4964592944
const V='gv-4964592944',CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='gv-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('gv-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}))).catch(()=>new Response('',{status:504})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>c.match('index.html').then(x=>x||Response.error())))))});
