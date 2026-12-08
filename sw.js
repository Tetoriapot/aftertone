const scope=self.registration.scope;
const prefix='aftertone:'+scope+':';
const cacheName=prefix+'b38aed36f80012b5';
const urls=["THIRD-PARTY-NOTICES.txt","alpine-ridge.jpg","assets/before-DlXB8727.png","assets/brush-CmSNdA6M.webp","assets/bubbles-demIj1cs.webp","assets/canvas-Bf1_rqsD.webp","assets/cement-CRoTde1O.webp","assets/chalk-CwRR95a-.webp","assets/cinematic-BUbJ8nqt.webp","assets/cutout-12-58-C1oO3BId.png","assets/cutout-3-58-B20anFXB.png","assets/cutout-6-10-B8Z8RSdg.png","assets/cutout-6-58-DntJjUg3.png","assets/cutout-6-90-BVSep7xE.png","assets/diffuse-BbSdEfgU.webp","assets/emboss-BOIVswrs.webp","assets/etching-ClJwHxgQ.webp","assets/glass-fHr-kkMx.webp","assets/glowEdges-BnnsoZ1j.webp","assets/grainFilm-b4AfBRxD.webp","assets/grayscalePencil-6Luo9Ew8.webp","assets/hex-Dk9NpiFk.webp","assets/index-BIO7k7Gt.css","assets/index-D6DIlXzM.js","assets/lightScreen-D0tI5G6D.webp","assets/line-Dn4jHGLg.webp","assets/marker-DITRqlpN.webp","assets/oil-DWKjt9ld.webp","assets/pastel-Cvm0_EuH.webp","assets/pencil-D6r_ajxm.webp","assets/photocopy-Nb5ZccHo.webp","assets/plastic-Bte5CFtU.webp","assets/reduce-DEyp0tPA.png","assets/rgbShift-DuwgYKfm.webp","assets/scratch-CbedbqBv.webp","assets/softBlur-C7jxWwdR.webp","assets/sponge-Bsq_Si4Z.webp","assets/square-UiME3ycD.webp","assets/strokes-CiTaHJYc.webp","assets/sumi-BJBnNTct.webp","assets/triangle-DMrBrfPS.webp","assets/watercolor-CdTz9RaF.webp","assets/worker-CdgD6H9N.js","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"].map(f=>new URL(f,scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls))));
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith(prefix)&&n!==cacheName)await caches.delete(n);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);if(!url.href.startsWith(scope))return;
 const key=e.request.mode==='navigate'?new URL('index.html',scope).href:url.href;
 if(!urls.includes(key))return;
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(e.request)));
});