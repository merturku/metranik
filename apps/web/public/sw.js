// Metranik servis çalışanı: hesaplar tarayıcıda çalıştığından, bir kez açılan sayfalar internetsiz de açılır.
// - /_next/static (içerik özetli dosyalar): önbellek öncelikli
// - sayfalar (navigasyon) ve diğer GET istekleri: ağ öncelikli, çevrimdışıysa önbellekten
// API ve üçüncü taraf istekleri (asistan, Supabase) hiç önbelleğe alınmaz.
const SURUM = "metranik-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((anahtarlar) => Promise.all(anahtarlar.filter((k) => k !== SURUM).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const istek = e.request;
  if (istek.method !== "GET") return;
  const url = new URL(istek.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/fonts/") || url.pathname.startsWith("/wasm/")) {
    e.respondWith(
      caches.match(istek).then(
        (c) =>
          c ||
          fetch(istek).then((r) => {
            if (r.ok) {
              const kopya = r.clone();
              caches.open(SURUM).then((k) => k.put(istek, kopya));
            }
            return r;
          }),
      ),
    );
    return;
  }

  e.respondWith(
    fetch(istek)
      .then((r) => {
        if (r.ok) {
          const kopya = r.clone();
          caches.open(SURUM).then((k) => k.put(istek, kopya));
        }
        return r;
      })
      .catch(() => caches.match(istek).then((c) => c || caches.match("/uygulama"))),
  );
});
