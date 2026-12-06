/* PulseChart push-notification service worker. Upload alongside index.html as "sw-push.js". */
self.addEventListener("push", (e) => {
  let d = { title: "PulseChart alert", body: "Price alert triggered" };
  try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title, {
    body: d.body, tag: d.tag || "pulsechart", icon: undefined, badge: undefined
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) { if ("focus" in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow("./");
  })());
});
