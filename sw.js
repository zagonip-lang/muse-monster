/* Francesco service worker — site root, so it controls the whole
   scope and Chrome can offer a real install. Precaches the page, both
   monster loops, the poster, the icons and every voice clip (weather
   fragments included) so he opens and talks largely offline. Pages are
   network-first so updates land when online; live weather never cached. */
'use strict';

var CACHE = 'muse-monster-v51';
var VOICE_CACHE = 'lm-voice-v51'; /* v51: new voice, old lm-voice cache deleted on activate */
var PRECACHE = ['./','index.html','manifest.webmanifest','assets/monster-poster.jpg','assets/purple-monster-loop.mp4','assets/purple-monster-talking.mp4','assets/icon-192.png','assets/icon-512.png','assets/voice/intro-francesco.mp3','assets/voice/hello.mp3','assets/voice/extra-know.mp3'];


self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(PRECACHE.map(function (url) {
        return cache.add(url).catch(function () { /* one missing file must not sink the install */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return (key === CACHE || key === VOICE_CACHE) ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function putInCache(request, response) {
  if (!response || (response.status !== 200 && response.status !== 0)) return;
  var copy = response.clone();
  var isVoice = /\/assets\/voice\//.test(new URL(request.url).pathname);
  caches.open(isVoice ? VOICE_CACHE : CACHE).then(function (cache) {
    cache.put(request, copy).catch(function () {});
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.hostname === 'api.open-meteo.com' || url.hostname === 'api.duckduckgo.com' || url.hostname.endsWith('wikipedia.org')) return; /* live search/weather never cached */

  if (request.mode === 'navigate' || /\/index\.html$/.test(url.pathname) || url.pathname === '/') {
    event.respondWith(
      fetch(request).then(function (response) {
        putInCache(request, response);
        return response;
      }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match(new URL('index.html', self.location).href);
        });
      })
    );
    return;
  }

  if (request.headers.has('range')) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit.arrayBuffer().then(function (buf) {
          var m = /bytes=(\d*)-(\d*)/.exec(request.headers.get('range') || '');
          var start = m && m[1] ? parseInt(m[1], 10) : 0;
          var end = m && m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
          end = Math.min(end, buf.byteLength - 1);
          if (start > end) start = 0;
          return new Response(buf.slice(start, end + 1), {
            status: 206,
            headers: {
              'Content-Type': hit.headers.get('Content-Type') || 'video/mp4',
              'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
              'Accept-Ranges': 'bytes'
            }
          });
        });
        return fetch(request).then(function (response) {
          /* cache a full copy for offline range playback */
          if (response.status === 200) putInCache(request, response);
          return response;
        });
      })
    );
    return;
  }

  if (/\/assets\/voice\//.test(url.pathname)) {
    event.respondWith(fetch(request).then(function(response){
      if(response.status===200) putInCache(request,response);
      return response;
    }).catch(function(){ return caches.match(request,{ignoreSearch:true}); }));
    return;
  }
  /* stale-while-revalidate: instant from cache, refreshed in the
     background so a replaced clip/video never stays stale forever */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(request).then(function (response) {
        putInCache(request, response);
        return response;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
