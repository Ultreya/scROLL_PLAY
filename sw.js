const CACHE='scroll-play-20261128-library3';
const CORE=['./','index.html','app.css','library.js','player.js','catalogue-model.js','library-ui.js','cloud-library.js','account-ui.js','manifest.webmanifest','help.html','credits.html','icons/scroll-play-icon.png','assets/scroll-play-logo.jpg','basic-pitch.js','model-data.js','catalogue.json','source-index.json'];
const PIANO_NOTES='A0 C1 Ds1 Fs1 A1 C2 Ds2 Fs2 A2 C3 Ds3 Fs3 A3 C4 Ds4 Fs4 A4 C5 Ds5 Fs5 A5 C6 Ds6 Fs6 A6 C7 Ds7 Fs7 A7 C8'.split(' ');
for(const dir of ['piano','electric-piano'])CORE.push(...PIANO_NOTES.map(note=>dir+'/'+note+'.mp3'));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>(key.startsWith('piano-codex-')||key.startsWith('scroll-play-'))&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)||url.pathname.includes('/api/')||url.pathname.endsWith('/sync-config.json'))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(event.request.mode==='navigate'?new Request(event.request,{cache:'no-cache'}):event.request);if(response.ok)await cache.put(event.request,response.clone());return response;}catch(e){const saved=await cache.match(event.request,{ignoreSearch:true});if(saved)return saved;if(event.request.mode==='navigate'){const home=await cache.match('index.html');if(home)return home;}throw e;}})());
});
