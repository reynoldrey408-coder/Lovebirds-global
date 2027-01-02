'use strict';
self.addEventListener('push', function(event) {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch (_) { payload = { body: event.data ? event.data.text() : '' }; }
  const notification = payload.notification || payload;
  const title = notification.title || payload.title || 'LOVERBIRDS GLOBAL';
  const options = {
    body: notification.body || payload.body || payload.message || 'You have a new notification.',
    icon: notification.icon || payload.icon || '/favicon.ico',
    badge: notification.badge || payload.badge || '/favicon.ico',
    data: notification.data || payload.data || { url: '/' },
    tag: notification.tag || payload.tag || undefined
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const data = event.notification.data || {};
  const target = data.url || data.link || '/';
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
    for (const client of list) {
      if ('focus' in client) {
        if ('navigate' in client && target) client.navigate(target);
        return client.focus();
      }
    }
    return clients.openWindow(target);
  }));
});

/* PWA shell support — keep the existing push-notification handlers above. */
const LB_PWA_CACHE = 'loverbirds-pwa-shell-v1';
self.addEventListener('install', function(event) {
  event.waitUntil(caches.open(LB_PWA_CACHE).then(function(cache) {
    return cache.addAll(['/', '/site.webmanifest', '/favicon-premium.svg', '/api/config']);
  }).then(function() { return self.skipWaiting(); }));
});
self.addEventListener('activate', function(event) {
  event.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(key) { return key.startsWith('loverbirds-pwa-shell-') && key !== LB_PWA_CACHE; }).map(function(key) { return caches.delete(key); }));
  }).then(function() { return self.clients.claim(); }));
});
self.addEventListener('fetch', function(event) {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  event.respondWith(fetch(request).then(function(response) {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(LB_PWA_CACHE).then(function(cache) { cache.put('/', copy); });
    }
    return response;
  }).catch(function() {
    return caches.match('/').then(function(cached) { return cached || Response.error(); });
  }));
});
