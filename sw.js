// الحاسبة انتقلت إلى cable.zivanu.com — هذا الملف يمسح النسخة القديمة المحفوظة
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
