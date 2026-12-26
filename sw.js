// Game Vault offline cache. Version 08a5dfba31
const V='gv-08a5dfba31',CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='gv-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const timeout=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r('t'),ms))]);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open('gv-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}))).catch(()=>new Response('',{status:504})));return}
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);try{const n=await timeout(fetch(r,{cache:'no-cache'}),4000);if(n.ok)c.put(r.mode==='navigate'?'index.html':r,n.clone());return n}catch(x){return (await c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}})())});
