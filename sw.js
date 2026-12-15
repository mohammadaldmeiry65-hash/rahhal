// Rahhal offline helper. Keeps the game working without internet after the first visit.
// Only files from this site are cached; ad and other outside requests are never touched.
const VERSION = 'rahhal-v14';   // change this whenever site files change, so phones fetch the new version
self.window = self;                       // map-data.js writes to window.MAP
importScripts('assets/map-data.js');
const IDS = self.MAP.cities.map(c => c.id);

const SHELL = [
  './', 'index.html', 'privacy.html', 'manifest.webmanifest',
  'assets/app.js', 'assets/map-data.js', 'assets/fonts.css', 'assets/ads.js',
  'assets/fonts/montserrat-latin.woff2', 'assets/fonts/reem-kufi-arabic.woff2',
  'assets/fonts/tajawal-400-arabic.woff2', 'assets/fonts/tajawal-700-arabic.woff2', 'assets/fonts/space-mono-400-latin.woff2',
  'assets/rahhal-walk.webp', 'assets/rahhal-point.webp', 'assets/rahhal-cheer.webp', 'assets/rahhal-wave.webp',
  'assets/hero-ending.jpg', 'assets/icons/icon-192.png',
  ...IDS.map(id => `assets/voice/ar/${id}.mp3`),
  ...IDS.map(id => `assets/voice/en/${id}.mp3`)
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;   // outside requests pass straight through
  if (url.pathname.includes('/films/')) return;                               // films stream from the network
  // sounds are asked for in pieces (range requests); answer with the whole saved clip
  if (req.headers.has('range')) {
    e.respondWith(caches.match(url.href, { ignoreVary: true }).then(hit => hit || fetch(req)));
    return;
  }

  // pages: try the network first so updates arrive, fall back to the saved copy offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }

  // pictures, sounds, fonts and the hero video never change: keep the saved copy, no re-download
  const heavy = /\.(mp4|jpg|png|webp|mp3|woff2)$/.test(url.pathname);
  // code and data: answer from the cache at once, refresh it in the background
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req);
    if (hit && heavy) return hit;
    const fresh = fetch(req).then(res => {
      if (res.ok && res.status === 200) cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    return hit || fresh;
  }));
});
