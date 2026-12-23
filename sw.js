// Offline-Speicher für die gehostete Version (Tablet / „Zum Home-Bildschirm“) – gilt für alle Fächer
const CACHE = 'lernpfad7-7b55ee1d';
const FILES = ['./', './index.html', './mathe/Mathe-Lernpfad.html', './physik/Physik-Lernpfad.html', './chemie/Chemie-Lernpfad.html', './biologie/Biologie-Lernpfad.html', './englisch/Englisch-Lernpfad.html', './geographie/Geographie-Lernpfad.html', './geschichte/Geschichte-Lernpfad.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Netz zuerst (damit Aktualisierungen ankommen), sonst aus dem Speicher
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
