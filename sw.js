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