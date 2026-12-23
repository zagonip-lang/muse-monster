/* Muse Monster service worker — site root, so it controls the whole
   scope and Chrome can offer a real install. Precaches the page, both
   monster loops, the poster, the icons and every voice clip (weather
   fragments included) so he opens and talks largely offline. Pages are
   network-first so updates land when online; live weather never cached. */
'use strict';

var CACHE = 'muse-monster-v4';

var PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/monster-poster.jpg',
  'assets/purple-monster-loop.mp4',
  'assets/purple-monster-talking.mp4',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/icon-maskable-192.png',
  'assets/icon-maskable-512.png',
  'assets/apple-touch-icon.png',
  'assets/voice/animals.mp3',
  'assets/voice/books.mp3',
  'assets/voice/bucharest.mp3',
  'assets/voice/bye.mp3',
  'assets/voice/coffee.mp3',
  'assets/voice/compliment-1.mp3',
  'assets/voice/compliment-2.mp3',
  'assets/voice/compliment-3.mp3',
  'assets/voice/compliment-4.mp3',
  'assets/voice/compliment-5.mp3',
  'assets/voice/date.mp3',
  'assets/voice/dreams.mp3',
  'assets/voice/fact-1.mp3',
  'assets/voice/fact-2.mp3',
  'assets/voice/fact-3.mp3',
  'assets/voice/fact-4.mp3',
  'assets/voice/fact-5.mp3',
  'assets/voice/fact-6.mp3',
  'assets/voice/fact-7.mp3',
  'assets/voice/fact-8.mp3',
  'assets/voice/fallback-1.mp3',
  'assets/voice/fallback-2.mp3',
  'assets/voice/fallback-3.mp3',
  'assets/voice/fallback.mp3',
  'assets/voice/food.mp3',
  'assets/voice/game-giveup-1.mp3',
  'assets/voice/game-giveup-10.mp3',
  'assets/voice/game-giveup-2.mp3',
  'assets/voice/game-giveup-3.mp3',
  'assets/voice/game-giveup-4.mp3',
  'assets/voice/game-giveup-5.mp3',
  'assets/voice/game-giveup-6.mp3',
  'assets/voice/game-giveup-7.mp3',
  'assets/voice/game-giveup-8.mp3',
  'assets/voice/game-giveup-9.mp3',
  'assets/voice/game-higher.mp3',
  'assets/voice/game-lower.mp3',
  'assets/voice/game-start.mp3',
  'assets/voice/game-win.mp3',
  'assets/voice/greet.mp3',
  'assets/voice/happy.mp3',
  'assets/voice/hello.mp3',
  'assets/voice/help.mp3',
  'assets/voice/how-are-you.mp3',
  'assets/voice/idea-1.mp3',
  'assets/voice/idea-2.mp3',
  'assets/voice/idea-3.mp3',
  'assets/voice/idea-4.mp3',
  'assets/voice/idea-5.mp3',
  'assets/voice/idea-6.mp3',
  'assets/voice/joke-1.mp3',
  'assets/voice/joke-2.mp3',
  'assets/voice/joke-3.mp3',
  'assets/voice/joke-4.mp3',
  'assets/voice/joke-5.mp3',
  'assets/voice/joke-6.mp3',
  'assets/voice/joke-7.mp3',
  'assets/voice/joke-8.mp3',
  'assets/voice/maria.mp3',
  'assets/voice/mic-blocked.mp3',
  'assets/voice/mic-unsupported.mp3',
  'assets/voice/movie.mp3',
  'assets/voice/music.mp3',
  'assets/voice/plan.mp3',
  'assets/voice/sad.mp3',
  'assets/voice/space.mp3',
  'assets/voice/stressed.mp3',
  'assets/voice/thank.mp3',
  'assets/voice/time.mp3',
  'assets/voice/tired.mp3',
  'assets/voice/travel.mp3',
  'assets/voice/weather.mp3',
  'assets/voice/weekend.mp3',
  'assets/voice/who.mp3',
  'assets/voice/wx-advice-jacket.mp3',
  'assets/voice/wx-advice-roads.mp3',
  'assets/voice/wx-advice-umbrella.mp3',
  'assets/voice/wx-advice-water.mp3',
  'assets/voice/wx-advice-wrap.mp3',
  'assets/voice/wx-cond-changeable.mp3',
  'assets/voice/wx-cond-clear.mp3',
  'assets/voice/wx-cond-drizzling.mp3',
  'assets/voice/wx-cond-foggy.mp3',
  'assets/voice/wx-cond-mostly-clear.mp3',
  'assets/voice/wx-cond-overcast.mp3',
  'assets/voice/wx-cond-partly-cloudy.mp3',
  'assets/voice/wx-cond-raining.mp3',
  'assets/voice/wx-cond-showery.mp3',
  'assets/voice/wx-cond-snowing.mp3',
  'assets/voice/wx-cond-stormy.mp3',
  'assets/voice/wx-fail.mp3',
  'assets/voice/wx-intro.mp3',
  'assets/voice/wx-temp-0.mp3',
  'assets/voice/wx-temp-1.mp3',
  'assets/voice/wx-temp-10.mp3',
  'assets/voice/wx-temp-11.mp3',
  'assets/voice/wx-temp-12.mp3',
  'assets/voice/wx-temp-13.mp3',
  'assets/voice/wx-temp-14.mp3',
  'assets/voice/wx-temp-15.mp3',
  'assets/voice/wx-temp-16.mp3',
  'assets/voice/wx-temp-17.mp3',
  'assets/voice/wx-temp-18.mp3',
  'assets/voice/wx-temp-19.mp3',
  'assets/voice/wx-temp-2.mp3',
  'assets/voice/wx-temp-20.mp3',
  'assets/voice/wx-temp-21.mp3',
  'assets/voice/wx-temp-22.mp3',
  'assets/voice/wx-temp-23.mp3',
  'assets/voice/wx-temp-24.mp3',
  'assets/voice/wx-temp-25.mp3',
  'assets/voice/wx-temp-26.mp3',
  'assets/voice/wx-temp-27.mp3',
  'assets/voice/wx-temp-28.mp3',
  'assets/voice/wx-temp-29.mp3',
  'assets/voice/wx-temp-3.mp3',
  'assets/voice/wx-temp-30.mp3',
  'assets/voice/wx-temp-31.mp3',
  'assets/voice/wx-temp-32.mp3',
  'assets/voice/wx-temp-33.mp3',
  'assets/voice/wx-temp-34.mp3',
  'assets/voice/wx-temp-35.mp3',
  'assets/voice/wx-temp-36.mp3',
  'assets/voice/wx-temp-37.mp3',
  'assets/voice/wx-temp-38.mp3',
  'assets/voice/wx-temp-39.mp3',
  'assets/voice/wx-temp-4.mp3',
  'assets/voice/wx-temp-40.mp3',
  'assets/voice/wx-temp-41.mp3',
  'assets/voice/wx-temp-42.mp3',
  'assets/voice/wx-temp-43.mp3',
  'assets/voice/wx-temp-44.mp3',
  'assets/voice/wx-temp-45.mp3',
  'assets/voice/wx-temp-5.mp3',
  'assets/voice/wx-temp-6.mp3',
  'assets/voice/wx-temp-7.mp3',
  'assets/voice/wx-temp-8.mp3',
  'assets/voice/wx-temp-9.mp3',
  'assets/voice/wx-temp-m1.mp3',
  'assets/voice/wx-temp-m10.mp3',
  'assets/voice/wx-temp-m11.mp3',
  'assets/voice/wx-temp-m12.mp3',
  'assets/voice/wx-temp-m13.mp3',
  'assets/voice/wx-temp-m14.mp3',
  'assets/voice/wx-temp-m15.mp3',
  'assets/voice/wx-temp-m16.mp3',
  'assets/voice/wx-temp-m17.mp3',
  'assets/voice/wx-temp-m18.mp3',
  'assets/voice/wx-temp-m19.mp3',
  'assets/voice/wx-temp-m2.mp3',
  'assets/voice/wx-temp-m20.mp3',
  'assets/voice/wx-temp-m3.mp3',
  'assets/voice/wx-temp-m4.mp3',
  'assets/voice/wx-temp-m5.mp3',
  'assets/voice/wx-temp-m6.mp3',
  'assets/voice/wx-temp-m7.mp3',
  'assets/voice/wx-temp-m8.mp3',
  'assets/voice/wx-temp-m9.mp3',
  'assets/voice/wx-wind-10.mp3',
  'assets/voice/wx-wind-15.mp3',
  'assets/voice/wx-wind-20.mp3',
  'assets/voice/wx-wind-25.mp3',
  'assets/voice/wx-wind-30.mp3',
  'assets/voice/wx-wind-35.mp3',
  'assets/voice/wx-wind-40.mp3',
  'assets/voice/wx-wind-45.mp3',
  'assets/voice/wx-wind-5.mp3',
  'assets/voice/wx-wind-50.mp3',
  'assets/voice/wx-wind-55.mp3',
  'assets/voice/wx-wind-60.mp3',
  'assets/voice/wx-wind-65.mp3',
  'assets/voice/wx-wind-70.mp3',
  'assets/voice/wx-wind-75.mp3',
  'assets/voice/wx-wind-80.mp3',
  'assets/voice/wx-wind-calm.mp3',
  'assets/voice/wx-wind-intro.mp3',
  'assets/voice/wx-wind-unit.mp3',
  'assets/voice/wyr-1.mp3',
  'assets/voice/wyr-2.mp3',
  'assets/voice/wyr-3.mp3',
  'assets/voice/wyr-4.mp3',
  'assets/voice/wyr-5.mp3',
  'assets/voice/wyr-6.mp3',
  'assets/voice/wyr-answer.mp3'
];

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
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function putInCache(request, response) {
  if (!response || (response.status !== 200 && response.status !== 0)) return;
  var copy = response.clone();
  caches.open(CACHE).then(function (cache) {
    cache.put(request, copy).catch(function () {});
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.hostname === 'api.open-meteo.com') return; /* live weather stays live */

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
      fetch(request).catch(function () {
        return caches.match(request, { ignoreSearch: true });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        putInCache(request, response);
        return response;
      });
    })
  );
});
