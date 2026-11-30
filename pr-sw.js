/* Service worker du « Rapport photo PDF » : l'outil fonctionne hors connexion une fois ouvert.
   Pages : réseau d'abord, copie locale si pas de réseau. Fichiers statiques : copie locale, mise à jour en arrière-plan. */
const V = 'mb-photo-report-v1';
const CORE = ['/assets/vendor/pdf-lib-1.17.1.min.js', '/assets/vendor/exifr-lite-7.1.3.umd.js', '/assets/vendor/heic2any-0.0.4.min.js', '/assets/pwa/photo-report-192.png'];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(CORE).catch(() => {});
    try {
      const page = self.registration.scope;
      const r = await fetch(page, { cache: 'no-cache' });
      if (r.ok) {
        await c.put(page, r.clone());
        const html = await r.text();
        const urls = [...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)].map((m) => m[1]).filter((u) => !/\.(jpg|jpeg|webp)(\?|$)/.test(u));
        await Promise.all([...new Set(urls)].map((u) => c.add(u).catch(() => {})));
      }
    } catch (err) {}
    self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('mb-photo-report-') && k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try { const r = await fetch(req); if (r.ok) (await caches.open(V)).put(req, r.clone()); return r; }
      catch (err) { const c = await caches.open(V); return (await c.match(req, { ignoreSearch: true })) || (await c.match(self.registration.scope)) || Response.error(); }
    })());
    return;
  }
  if (!url.pathname.startsWith('/assets/')) return;
  e.respondWith((async () => {
    const c = await caches.open(V); const hit = await c.match(req);
    const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
