/* NTPure: retire legacy application caches. No fetch interception. */
'use strict';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.allSettled(names.filter(name => /^(ntpure-|ntpam-)/i.test(name)).map(name => caches.delete(name)));
    await self.clients.claim();
    await self.registration.unregister();
    // Existing documents can remain open; their next navigation uses the network.
  })());
});
