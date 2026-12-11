// Service worker بسيط: بيخلّي السيستم يتثبّت كتطبيق.
// عمدًا مش بيخزّن نسخة قديمة من الصفحة: كل فتح بيجيب آخر نسخة من النت (عشان أي تحديث يظهر فورًا).
// لو مفيش نت بس بيعرض صفحة "مفيش إنترنت". مش بيلمس اتصال الداتا بيز (Supabase) خالص.
const V = "classy-v1";
const OFFLINE = "offline.html";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll([OFFLINE, "icons/icon-192.png"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;   // أي حاجة بره (Supabase / خطوط / مكتبات) المتصفح بيتعامل معاها عادي
  if (r.mode === "navigate") {
    e.respondWith(fetch(r, { cache: "no-cache" }).catch(() => caches.match(OFFLINE)));
  }
});
