/* CFCX retirada: actualización final para instalaciones anteriores.
   Sin caché nueva, manifiesto, reproductores, consultas de canales ni captura de fetch. */
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('cfcx-')).map(key => caches.delete(key)));
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    await self.registration.unregister();
    // Las ventanas antiguas cargan el acceso de transición y abandonan la interfaz retirada.
    await Promise.all(windows.filter(client => client.url.startsWith(self.registration.scope))
      .map(client => client.navigate(self.registration.scope).catch(() => {})));
  })());
});
