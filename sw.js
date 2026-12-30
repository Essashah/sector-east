// Keeps the whole game on the phone so it opens without internet. FILES is filled in by the build: { path: content hash }.
const FILES = {"app.webmanifest":"89cf25f34681","assets/index-C_6BdYDP.js":"b242bd593dae","data/height.bin.gz":"722b60b66b2f","data/map.json":"9b8bbb3dc122","data/maps.bin.gz":"3b9096f7add2","icon-180.png":"785d4d3bed90","icon-512.png":"a623f17e42c0","index.html":"66398c979e27"}, NAME = 'sector-east', key = p => new URL(`${p}?v=${FILES[p]}`, registration.scope).href;
addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME); // files that did not change are kept, so an update only downloads what is new
  await Promise.all(Object.keys(FILES).map(async p => { if (await c.match(key(p))) return; const r = await fetch(key(p), { cache: 'no-store' }); if (!r.ok) throw new Error(`${p}: ${r.status}`); await c.put(key(p), r); }));
  await skipWaiting();
})()));
addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(NAME), want = new Set(Object.keys(FILES).map(key)); for (const r of await c.keys()) if (!want.has(r.url)) await c.delete(r); await clients.claim();
})()));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  const p = decodeURIComponent(new URL(e.request.url).pathname.slice(new URL(registration.scope).pathname.length)) || 'index.html'; if (!FILES[p]) return;
  e.respondWith((async () => (await (await caches.open(NAME)).match(key(p))) || fetch(e.request))());
});
