(function () {
  'use strict';

  /* ---- config ---- */
  var WEDDING = new Date('2026-12-27T00:00:00+07:00'); // Vietnam time (UTC+7)
  var SRC_W = 1060;                                    // source art width (px)
  // stripe edges of the source art (px), alternating light/dark starting with light
  var EDGES = [0, 133, 298, 477, 652, 833, 997, 1183, 1340, 1484];
  var LIGHT = '#e1e6cf', DARK = '#aeb69a';

  var hero  = document.getElementById('hero');
  var stage = document.getElementById('stage');

  /* ---- stripes behind the stage, aligned with the artwork, full-bleed ---- */
  function paintStripes() {
    var h = hero.getBoundingClientRect(), s = stage.getBoundingClientRect();
    var u = s.width / SRC_W, top = s.top - h.top;
    var edges = EDGES.slice(), i;
    for (i = 0; i < 8; i++) edges.unshift(edges[0] - 170);              // extend upwards
    for (i = 0; i < 8; i++) edges.push(edges[edges.length - 1] + 170);  // extend downwards
    var firstIdx = -8, stops = [];
    for (i = 0; i < edges.length - 1; i++) {
      var color = ((firstIdx + i) % 2 === 0) ? LIGHT : DARK;
      stops.push(color + ' ' + (top + edges[i] * u).toFixed(1) + 'px ' + (top + edges[i + 1] * u).toFixed(1) + 'px');
    }
    hero.style.backgroundImage = 'linear-gradient(to bottom,' + stops.join(',') + ')';
  }
  paintStripes();
  window.addEventListener('resize', paintStripes);
  window.addEventListener('orientationchange', paintStripes);

  /* ---- start animations only when all hero images are decoded ---- */
  var imgs = Array.prototype.slice.call(stage.querySelectorAll('img'));
  var started = false;
  function start() {
    if (started) return; started = true;
    paintStripes();
    requestAnimationFrame(function () { document.body.classList.add('ready'); });
  }
  Promise.all(imgs.map(function (im) {
    return (im.decode ? im.decode() : Promise.resolve()).catch(function () {});
  })).then(start);
  setTimeout(start, 4000); // safety net on very slow connections

  /* ---- "Open our invitation" -> smooth scroll to details ---- */
  var btn = document.getElementById('openBtn');
  var details = document.getElementById('details');
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    details.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#details');
    setTimeout(function () { details.focus({ preventScroll: true }); }, 700);
  });

  /* ---- countdown ---- */
  var box = document.getElementById('countdown');
  var el = {};
  ['d', 'h', 'm', 's'].forEach(function (k) { el[k] = box.querySelector('[data-u="' + k + '"]'); });
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function tick() {
    var diff = WEDDING - Date.now();
    if (diff <= 0) {
      box.innerHTML = '<div class="countdown-done">Today is the day! ♥</div>';
      return false;
    }
    var s = Math.floor(diff / 1000);
    el.d.textContent = Math.floor(s / 86400);
    el.h.textContent = pad(Math.floor(s % 86400 / 3600));
    el.m.textContent = pad(Math.floor(s % 3600 / 60));
    el.s.textContent = pad(s % 60);
    return true;
  }
  if (tick()) { var iv = setInterval(function () { if (!tick()) clearInterval(iv); }, 1000); }
})();
