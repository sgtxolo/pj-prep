/* Service worker: funciona sin conexión tras la primera visita */
const C = 'pjprep-v11';
const NN = Array.from({ length: 13 }, (_, i) => String(i + 1).padStart(2, '0'));
const CORE = ['./', 'index.html', 'css/app.css', 'js/app.js', 'data/temario.js', 'data/esquemas.js', 'manifest.webmanifest', 'img/icon.svg',
  ...NN.map(n => `data/preguntas/t${n}.js`), ...NN.slice(2).map(n => `data/esq/t${n}.js`)];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => { })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // red primero (para recibir actualizaciones), caché si no hay conexión
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r => { const cp = r.clone(); if (r.ok) caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
