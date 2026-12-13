/* Loading screen: a fine-line architectural elevation drawn from the ground up
   (ground → foundation → structure → complete), about 2 s.
   Loaded as the FIRST element inside <body>, so it covers the page before any content paints.
   - Home page: shown on every load and reload. Other pages: only when the visit starts there
     (sessionStorage "fdr_pl"); add ?loader=1 to any URL to force it.
   - Skipped for prefers-reduced-motion and Save-Data.
   - Lifts when the drawing has finished AND the page has loaded (at most 3.2 s); a click, tap or Esc skips it.
   - Removes itself from the DOM afterwards, so it can never block clicks. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var force = /[?&]loader=1\b/.test(location.search);
  var home = d.body.getAttribute('data-page') === 'home';
  var seen = false;
  try { seen = sessionStorage.getItem('fdr_pl') === '1'; } catch (e) { /* storage blocked: show it */ }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  if (!force && (reduce || saveData)) return;      // respect the visitor's motion / data settings, even on the home page
  if (!force && !home && seen) return;             // other pages: only when the visit starts there
  try { sessionStorage.setItem('fdr_pl', '1'); } catch (e) { /* ignore */ }

  var SPEED = 1.4;   // stretches the whole drawing: every delay below is multiplied by this (1.4 → about 2 s)
  /* Elevation, viewBox 0 0 240 180. Ground at y=150; building 80–160 wide, six floors of 18, grid A–D.
     Every stroke uses pathLength="1", so CSS draws it with one dash animation. Line weights:
     pl-ln (ink: ground, columns) · pl-md (floors, footing, parapet) · pl-fn (fine: windows, hatch, axes, trees, dimensions). */
  var G = 150, L = 80, R = 160, FL = 18, N = 6, TOP = G - FL * N, COLS = [L, 107, 133, R];
  var s = '';
  var ln = function (cls, x1, y1, x2, y2, t) { s += '<line class="' + cls + '" pathLength="1" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" style="--d:' + (t * SPEED).toFixed(3) + 's"/>'; };
  var box = function (cls, x, y, w, h, t) { s += '<rect class="' + cls + '" pathLength="1" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="--d:' + (t * SPEED).toFixed(3) + 's"/>'; };
  var ring = function (cls, cx, cy, r, t) { s += '<circle class="' + cls + '" pathLength="1" cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="--d:' + (t * SPEED).toFixed(3) + 's"/>'; };

  // façade tone (rises behind the frame at the end)
  s += '<rect class="pl-fill" x="' + L + '" y="' + TOP + '" width="' + (R - L) + '" height="' + (G - TOP) + '"/>';

  // 1 · ground: ground line, then earth hatching either side of the footing
  ln('pl-ln pl-ground', 8, G, 232, G, 0);
  var k = 0;
  for (var hx = 14; hx <= 62; hx += 8) ln('pl-fn', hx, G + 2, hx - 6, G + 8, 0.08 + (k++) * 0.02);
  for (hx = 184; hx <= 232; hx += 8) ln('pl-fn', hx, G + 2, hx - 6, G + 8, 0.08 + (k++) * 0.02);

  // 2 · foundation: footing, then piles
  box('pl-md pl-footing', L - 10, G, R - L + 20, 10, 0.2);
  COLS.forEach(function (x, i) { ln('pl-fn pl-pile', x, G + 10, x, G + 26, 0.3 + i * 0.03); });

  // 3 · structure: grid axes with lettered bubbles, columns rise, slabs (projecting past the façade) bottom → top
  COLS.forEach(function (x, i) {
    ln('pl-fn pl-blue', x, 15, x, TOP, 0.38 + i * 0.03);
    ring('pl-fn pl-blue pl-bubble', x, 10, 4.2, 0.4 + i * 0.03);
    s += '<text class="pl-txt" x="' + x + '" y="11.8" style="--d:' + ((0.5 + i * 0.03) * SPEED).toFixed(3) + 's">' + 'ABCD'[i] + '</text>';
    ln('pl-ln pl-col', x, G, x, TOP, 0.42 + i * 0.035);
  });
  for (var f = 1; f <= N; f++) ln('pl-md pl-floor', L - 4, G - FL * f, R + 4, G - FL * f, 0.52 + f * 0.045);

  // 4 · complete: windows in every bay (door in the middle bay at ground level), parapet, roof core
  for (f = 0; f < N; f++) {
    for (var b = 0; b < 3; b++) {
      var x0 = COLS[b], bw = COLS[b + 1] - x0, y0 = G - FL * (f + 1), t = 0.82 + f * 0.03 + b * 0.015;
      if (f === 0 && b === 1) box('pl-fn', x0 + 8, G - 14, bw - 16, 14, t);           // entrance door
      else box('pl-fn pl-glass', x0 + 5, y0 + 4, bw - 10, FL - 8, t);                  // window (blue glass tint)
    }
  }
  box('pl-md', L - 2, TOP - 5, R - L + 4, 5, 1.0);                                       // parapet
  box('pl-md', 108, TOP - 19, 24, 14, 1.05);                                              // stair / lift core on the roof (centred)

  // dimension line with a tick at every floor (architectural slash ticks)
  ln('pl-fn pl-dim', 60, G, 60, TOP, 0.95);
  for (f = 0; f <= N; f++) ln('pl-fn pl-dim', 57, G - FL * f + 3, 63, G - FL * f - 3, 1.0 + f * 0.02);

  // landscape in green: two trees and low shrubs, outlined then tinted
  ln('pl-fn pl-green', 34, G, 34, G - 16, 1.0); ring('pl-fn pl-green pl-canopy', 34, G - 25, 9, 1.05);
  ln('pl-fn pl-green', 204, G, 204, G - 20, 1.02); ring('pl-fn pl-green pl-canopy', 204, G - 32, 12, 1.07);
  [[47, 3.5], [72, 3], [170, 3.5], [178, 3]].forEach(function (b, i) { ring('pl-fn pl-green pl-canopy', b[0], G - b[1], b[1], 0.98 + i * 0.02); });

  var STAGES = [[0, 'Ground'], [0.2, 'Foundation'], [0.38, 'Structure'], [0.82, 'Complete']];
  var el = d.createElement('div');
  el.className = 'pl';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  el.innerHTML =
    '<div class="pl__in">' +
      '<svg class="pl__svg" viewBox="0 0 240 180" aria-hidden="true">' + s + '</svg>' +
      '<div class="pl__meta"><span class="pl__brand">FOUNDRIO</span>' +
        '<span class="pl__stage"><span class="sr-only">Loading. </span><b data-pl-stage>Ground</b></span></div>' +
    '</div>';
  d.body.insertBefore(el, d.body.firstChild);
  root.classList.add('pl-on');

  var stageEl = el.querySelector('[data-pl-stage]');
  var timers = STAGES.map(function (st) { return setTimeout(function () { stageEl.textContent = st[1]; }, st[0] * SPEED * 1000); });

  var ANIM = 2000, CAP = 3200, start = Date.now(), done = false, loaded = d.readyState === 'complete';
  function finish() {
    if (done) return; done = true;
    timers.forEach(clearTimeout);
    el.classList.add('is-out');
    root.classList.remove('pl-on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 600);
    d.removeEventListener('keydown', onKey);
  }
  function maybeFinish() { if (loaded && Date.now() - start >= ANIM) finish(); }
  function onKey(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish(); }
  window.addEventListener('load', function () { loaded = true; setTimeout(maybeFinish, Math.max(0, ANIM - (Date.now() - start))); });
  setTimeout(maybeFinish, ANIM);
  setTimeout(finish, CAP);                 // never hold the page longer than this
  el.addEventListener('click', finish);    // click / tap to skip
  d.addEventListener('keydown', onKey);
})();
