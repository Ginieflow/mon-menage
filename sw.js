// Service worker minimal : nécessaire pour que Chrome et Samsung Internet proposent « Installer ».
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* rien : le réseau répond normalement */ });
