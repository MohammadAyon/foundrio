/* Home hero: "ground to finished building" scroll sequence (plan: Landing-page hero).
   Production version swaps this SVG for ~150 rendered WebP frames on a canvas.
   The stages, scroll scrubbing (GSAP ScrollTrigger), reduced-motion fallback and
   blueprint intro are the same. */
(function () {
  'use strict';
  const sec = document.querySelector('.build');
  if (!sec) return;
  const art = sec.querySelector('.build__art');
  const W = 900, H = 760, G = 640, N = 10, FH = 44, BX = 300, BW = 300, TOP = G - N * FH;
  const COLS = [300, 373, 447, 520, 593];
  const STAGES = [
    ['Plan', 'We read the plot against DAP 2022–2035 and the 2025 Building Rules before drawing a line.', 0, .18],
    ['Foundation', 'Soil tests set the pile design.', .18, .3],
    ['Structure', 'Our engineers design every slab and column.', .3, .58],
    ['Façade', 'Bronze fins shade the glass from the afternoon sun.', .58, .72],
    ['Glazing', 'Daylight in every room.', .72, .84],
    ['Handover', 'Landscaped, inspected and handed over.', .84, 1.001]
  ];
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated drawing of a building going from blueprint to finished building">
  <defs>
    <pattern id="bpgrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#DCE3EA" stroke-width="1"/></pattern>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F273B"/><stop offset=".6" stop-color="#6F5B58"/><stop offset="1" stop-color="#C99A78"/></linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F2C98C" stop-opacity=".55"/><stop offset="1" stop-color="#F2C98C" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#F9FAFD"/>
  <rect class="h-grid" width="${W}" height="${H}" fill="url(#bpgrid)"/>
  <g class="h-dusk" opacity="0"><rect width="${W}" height="${H}" fill="url(#dusk)"/>`;
  for (let i = 0; i < 26; i++) s += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * 260).toFixed(0)}" r="${(rnd() * 1.3 + .4).toFixed(1)}" fill="#fff" opacity="${(rnd() * .6 + .2).toFixed(2)}"/>`;
  s += `<circle cx="760" cy="120" r="22" fill="#F4E3C8" opacity=".9"/>`;
  let x = -10; while (x < W) { const w = 40 + rnd() * 60, h = 60 + rnd() * 170; if (x + w < BX - 30 || x > BX + BW + 30) s += `<rect x="${x.toFixed(0)}" y="${(G - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#2C2A33"/>`; for (let k = 0; k < 4; k++) { if (rnd() > .5 && (x + w < BX - 30 || x > BX + BW + 30)) s += `<rect x="${(x + 6 + rnd() * (w - 14)).toFixed(0)}" y="${(G - h + 10 + rnd() * (h - 30)).toFixed(0)}" width="5" height="7" fill="#F2C98C" opacity=".8"/>`; } x += w + 6; }
  s += `</g><circle class="h-sun" cx="760" cy="120" r="34" fill="#F1E6D6"/>`;

  // earth, excavation, piles
  s += `<g class="h-earth" opacity="0"><rect y="${G}" width="${W}" height="${H - G}" fill="#E6DDD3"/><line x1="0" y1="${G}" x2="${W}" y2="${G}" stroke="#B9AD9F" stroke-width="2"/></g>`;
  s += `<polygon class="h-dig" opacity="0" points="${BX - 20},${G} ${BX + BW + 20},${G} ${BX + BW},${G + 46} ${BX},${G + 46}" fill="#CDBFAF"/>`;
  for (let i = 0; i < 6; i++) { const px = BX + 12 + i * ((BW - 24) / 5); s += `<rect class="h-pile" opacity="0" x="${(px - 5).toFixed(1)}" y="${G}" width="10" height="${H - G - 18}" fill="#8F8F8F"/>`; }
  s += `<rect class="h-raft" opacity="0" x="${BX - 8}" y="${G - 4}" width="${BW + 16}" height="10" fill="#555"/>`;

  // crane
  s += `<g class="h-crane" opacity="0" stroke="#AF7B5B" stroke-width="2" fill="none">
    <line x1="690" y1="${G}" x2="690" y2="110"/><line x1="706" y1="${G}" x2="706" y2="110"/>`;
  for (let y = G; y > 120; y -= 26) s += `<line x1="690" y1="${y}" x2="706" y2="${y - 26}"/><line x1="706" y1="${y}" x2="690" y2="${y - 26}"/>`;
  s += `<line x1="520" y1="110" x2="880" y2="110"/><line x1="520" y1="122" x2="880" y2="122"/><line x1="698" y1="70" x2="520" y2="110"/><line x1="698" y1="70" x2="880" y2="110"/><line x1="698" y1="70" x2="698" y2="110"/>
    <rect x="820" y="122" width="40" height="22" fill="#AF7B5B"/><line class="h-hook" x1="600" y1="122" x2="600" y2="300" stroke-width="1.5"/></g>`;

  // structure floors
  for (let i = 0; i < N; i++) {
    const y = G - (i + 1) * FH;
    s += `<g class="h-floor" opacity="0"><rect x="${BX - 6}" y="${y}" width="${BW + 12}" height="7" fill="#2E2E2E"/>`;
    COLS.forEach(cx => { s += `<rect x="${cx}" y="${y + 7}" width="7" height="${FH - 7}" fill="#9A9A9A"/>`; });
    s += `</g>`;
  }
  // façade + glazing per floor
  for (let i = 0; i < N; i++) {
    const y = G - (i + 1) * FH + 7, h = FH - 7;
    s += `<g class="h-facade" opacity="0"><rect x="${BX}" y="${y}" width="${BW}" height="${h}" fill="#EEE7E0"/>`;
    for (let b = 0; b < 4; b++) {
      const wx = BX + 10 + b * 73, ww = 56;
      if (i === 0) { s += `<rect class="h-glass" x="${wx}" y="${y + 4}" width="${ww}" height="${h - 4}" fill="#8FA6B8" opacity="0"/><rect class="h-lit" x="${wx}" y="${y + 4}" width="${ww}" height="${h - 4}" fill="#F2C98C" opacity="0"/>`; continue; }
      s += `<rect class="h-glass" x="${wx}" y="${y + 7}" width="${ww}" height="${h - 13}" fill="#9DB2C4" opacity="0"/>`;
      if (rnd() > .42) s += `<rect class="h-lit" x="${wx}" y="${y + 7}" width="${ww}" height="${h - 13}" fill="#F2C98C" opacity="0"/>`;
    }
    [BX - 3, BX + 73 - 3, BX + 146 - 3, BX + 219 - 3, BX + BW - 3].forEach((fx, k) => { if (k % 2 === 0 || i > 0) s += `<rect x="${fx}" y="${y - 7}" width="6" height="${FH}" fill="#B88B6D"/>`; });
    s += `</g>`;
  }
  s += `<g class="h-roof" opacity="0"><rect x="${BX - 8}" y="${TOP - 8}" width="${BW + 16}" height="8" fill="#151515"/><rect x="${BX + 180}" y="${TOP - 34}" width="80" height="26" fill="#EEE7E0"/><circle cx="${BX + 40}" cy="${TOP - 16}" r="12" fill="#6E8B6A"/><circle cx="${BX + 70}" cy="${TOP - 14}" r="9" fill="#6E8B6A"/></g>`;
  s += `<rect class="h-tint" x="${BX - 8}" y="${TOP - 34}" width="${BW + 16}" height="${G - TOP + 34}" fill="#24293A" opacity="0" style="mix-blend-mode:multiply"/>`;
  s += `<circle class="h-glow" cx="${BX + BW / 2}" cy="${G - 60}" r="260" fill="url(#glow)" opacity="0"/>`;

  // landscape
  s += `<g class="h-land" opacity="0"><rect x="0" y="${G + 40}" width="${W}" height="26" fill="#3A3A3A"/><line x1="0" y1="${G + 53}" x2="${W}" y2="${G + 53}" stroke="#F9FAFD" stroke-dasharray="18 14" stroke-width="2"/>`;
  [[90, 22], [150, 16], [220, 26], [650, 24], [720, 18], [800, 28]].forEach(([tx, r]) => { s += `<rect x="${tx - 2}" y="${G - r}" width="4" height="${r}" fill="#5A4A3E"/><circle class="h-tree" cx="${tx}" cy="${G - r - r * .55}" r="${r}" fill="#6E8B6A"/>`; });
  s += `<rect x="${BX + 128}" y="${G - 34}" width="44" height="34" fill="#151515"/></g>`;

  // blueprint linework (drawn first, fades back later)
  s += `<g class="h-bp" fill="none" stroke="#B88B6D" stroke-width="1.4">
    <rect class="bp" x="${BX}" y="${TOP}" width="${BW}" height="${N * FH}"/>`;
  for (let i = 1; i < N; i++) s += `<line class="bp" x1="${BX}" y1="${G - i * FH}" x2="${BX + BW}" y2="${G - i * FH}"/>`;
  COLS.forEach((cx, k) => { s += `<line class="bp" x1="${cx + 3}" y1="${TOP - 60}" x2="${cx + 3}" y2="${G + 40}" stroke-dasharray="6 5" stroke-width="1"/><circle class="bp" cx="${cx + 3}" cy="${TOP - 76}" r="13"/><text x="${cx + 3}" y="${TOP - 71}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="13" fill="#8A5F43" stroke="none" class="bp-t">${'ABCDE'[k]}</text>`; });
  s += `<line class="bp" x1="${BX}" y1="${G + 70}" x2="${BX + BW}" y2="${G + 70}"/><line class="bp" x1="${BX}" y1="${G + 62}" x2="${BX}" y2="${G + 78}"/><line class="bp" x1="${BX + BW}" y1="${G + 62}" x2="${BX + BW}" y2="${G + 78}"/>
    <text class="bp-t" x="${BX + BW / 2}" y="${G + 92}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="13" fill="#8A5F43" stroke="none">18.00 m</text>`;
  for (let i = 0; i <= N; i += 2) s += `<line class="bp" x1="${BX + BW + 24}" y1="${G - i * FH}" x2="${BX + BW + 64}" y2="${G - i * FH}"/><text class="bp-t" x="${BX + BW + 70}" y="${G - i * FH + 4}" font-family="Work Sans, sans-serif" font-size="12" fill="#8A5F43" stroke="none">+${(i * 3.05).toFixed(2)}</text>`;
  s += `</g></svg>`;
  art.insertAdjacentHTML('afterbegin', s);

  const svg = art.querySelector('svg');
  // Phones: fill the available height (crop the sides) instead of letterboxing, so there's no empty band above the drawing.
  const fit = () => svg.setAttribute('preserveAspectRatio', window.matchMedia('(max-width: 900px)').matches ? 'xMidYMax slice' : 'xMidYMax meet');
  fit(); window.addEventListener('resize', fit);
  const q = c => Array.from(svg.querySelectorAll(c));
  const one = c => svg.querySelector(c);
  const bp = q('.bp').map(el => { const L = el.getTotalLength ? el.getTotalLength() : 600; el.style.strokeDasharray = el.getAttribute('stroke-dasharray') ? el.getAttribute('stroke-dasharray') : L; el.dataset.len = L; if (!el.getAttribute('stroke-dasharray')) el.style.strokeDashoffset = L; return el; });
  const bpText = q('.bp-t'), floors = q('.h-floor'), facades = q('.h-facade'), piles = q('.h-pile'), glass = q('.h-glass'), lit = q('.h-lit'), trees = q('.h-tree');
  const E = { grid: one('.h-grid'), dusk: one('.h-dusk'), sun: one('.h-sun'), earth: one('.h-earth'), dig: one('.h-dig'), raft: one('.h-raft'), crane: one('.h-crane'), hook: one('.h-hook'), roof: one('.h-roof'), tint: one('.h-tint'), glow: one('.h-glow'), land: one('.h-land'), bpg: one('.h-bp') };
  const stageEls = Array.from(sec.querySelectorAll('.stages li'));
  const caption = sec.querySelector('[data-stage-caption]');
  const hint = sec.querySelector('.scroll-hint');
  const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  let lastStage = -1;

  function render(p) {
    const draw = seg(p, 0, .17);
    bp.forEach((el, i) => { if (!el.getAttribute('stroke-dasharray')) el.style.strokeDashoffset = el.dataset.len * (1 - seg(draw, i / bp.length * .5, i / bp.length * .5 + .5)); else el.style.opacity = draw; });
    bpText.forEach(t => { t.style.opacity = seg(p, .08, .17); });
    E.bpg.style.opacity = (1 - .8 * seg(p, .5, .7)) * (1 - seg(p, .84, .92));
    E.grid.style.opacity = 1 - seg(p, .55, .78);
    E.earth.style.opacity = seg(p, .15, .2);
    E.dig.style.opacity = seg(p, .18, .22) * (1 - seg(p, .3, .34));
    const buried = 1 - seg(p, .84, .9); // piles sink out of view once the site is landscaped
    piles.forEach((el, i) => { el.style.opacity = seg(p, .2 + i * .012, .23 + i * .012) * buried; });
    E.raft.style.opacity = seg(p, .27, .3);
    E.crane.style.opacity = seg(p, .26, .31) * (1 - seg(p, .8, .86));
    E.hook.setAttribute('y2', String(140 + 400 * (1 - seg(p, .3, .58))));
    floors.forEach((el, i) => { const l = seg(p, .3 + i * .026, .33 + i * .026); el.style.opacity = l; el.setAttribute('transform', `translate(0 ${(-28 * (1 - l)).toFixed(1)})`); });
    facades.forEach((el, i) => { el.style.opacity = seg(p, .58 + i * .012, .6 + i * .012); });
    E.roof.style.opacity = seg(p, .7, .73);
    glass.forEach(el => { el.style.opacity = seg(p, .72, .8); });
    const dusk = seg(p, .84, 1);
    lit.forEach(el => { el.style.opacity = seg(p, .88, 1); });
    E.dusk.style.opacity = dusk; E.sun.style.opacity = 1 - dusk;
    E.tint.style.opacity = .45 * dusk; E.glow.style.opacity = seg(p, .9, 1);
    E.land.style.opacity = seg(p, .84, .9);
    trees.forEach((el, i) => { const k = seg(p, .85 + i * .01, .9 + i * .01); el.style.transformBox = 'fill-box'; el.style.transformOrigin = '50% 100%'; el.style.transform = `scale(${k})`; });
    let idx = 0;
    STAGES.forEach((st, i) => { const f = seg(p, st[2], st[3]); stageEls[i].style.setProperty('--fill', (f * 100).toFixed(1) + '%'); if (p >= st[2]) idx = i; });
    if (idx !== lastStage) { stageEls.forEach((li, i) => li.classList.toggle('is-active', i === idx)); if (caption) caption.textContent = STAGES[idx][1]; lastStage = idx; }
    if (hint) hint.style.opacity = String(1 - seg(p, .02, .08));
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (reduced || saveData) { sec.classList.add('is-static'); render(1); return; }

  // Sticky range: from the section top meeting the header (76px) to its bottom meeting the viewport bottom.
  const progress = () => { const r = sec.getBoundingClientRect(); const dist = sec.offsetHeight - (window.innerHeight - 76); return Math.min(1, Math.max(0, -(r.top - 76) / dist)); };
  render(progress());
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const state = { p: progress() };
    window.gsap.to(state, { p: 1, ease: 'none', onUpdate: () => render(state.p), scrollTrigger: { trigger: sec, start: 'top 76px', end: 'bottom bottom', scrub: .6 } });
  } else {
    let ticking = false;
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { render(progress()); ticking = false; }); } }, { passive: true });
  }
})();
