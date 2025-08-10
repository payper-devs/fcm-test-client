// public/firebase-messaging-sw.js
/* eslint-disable no-undef */
importScripts('/firebase-config-sw.js');
importScripts('https://www.gstatic.com/firebasejs/9.6.11/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.6.11/firebase-messaging-compat.js');

firebase.initializeApp(self.firebaseConfig);

function swLog(...args) {
  console.log(...args);
  self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(cs => cs.forEach(c => c.postMessage({ type: 'SW_LOG', args })));
}

// 일반 Push 이벤트 (DevTools Test push 포함)
self.addEventListener('push', (e) => {
  swLog('📥 [SW] push event');
  let data = {};
  try { data = e.data?.json() || {}; } catch { data = { text: e.data?.text?.() }; }
  const n = data.notification || {};
  const title = n.title || 'Push';
  const body  = n.body  || (data ? JSON.stringify(data) : '');
  const icon  = n.icon  || '/icons/Group131.png';
  e.waitUntil(self.registration.showNotification(title, { body, icon }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('http://localhost:5173'));
});
