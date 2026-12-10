// Ancien site : ce service worker efface l'ancienne app du téléphone et renvoie vers la nouvelle adresse.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({type: 'window'})) c.navigate('https://bus-grand-tunis.pages.dev/');
})()));
