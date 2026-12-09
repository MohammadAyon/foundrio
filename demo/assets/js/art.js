/* Procedural SVG illustrations used in place of project photography in the demo.
   Each project gets a deterministic drawing from its slug, so it looks the same
   on every page. Replace with real photos (Sanity images) in production. */
(function () {
  'use strict';
  const C = { bronze: '#B88B6D', accent: '#AF7B5B', ink: '#151515', slate: '#54595F', grey: '#7E7D80', mist: '#CCD8E4', paper: '#F9FAFD' };
  const SKY = { day: ['#DCE6EF', '#F6F2EC'], dusk: ['#28324A', '#C99A78'], night: ['#0E1421', '#2A3550'] };
  let uid = 0;
  const f = n => (+n).toFixed(1);

  function rng(seed) {
    let s = 2166136261;
    for (const ch of String(seed)) { s ^= ch.charCodeAt(0); s = Math.imul(s, 16777619) >>> 0; }
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  function wrap(W, H, label, body, fit) {
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid ${fit || 'slice'}" role="img" aria-label="${label.replace(/"/g, '')}">${body}</svg>`;
  }
  function sky(W, H, mode) {
    const id = 'fsky' + (++uid); const [a, b] = SKY[mode];
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>` +
      (mode === 'day'
        ? `<circle cx="${f(W * .82)}" cy="${f(H * .2)}" r="${f(H * .06)}" fill="#FFF6E8" opacity=".9"/>`
        : `<circle cx="${f(W * .8)}" cy="${f(H * .18)}" r="${f(H * .03)}" fill="#F4E3C8" opacity=".85"/>`);
  }
  function skyline(r, W, ground, mode) {
    const col = mode === 'day' ? '#CBD5DE' : mode === 'dusk' ? '#4A4E5E' : '#1A2234';
    let s = '', x = -20;
    while (x < W) { const w = 40 + r() * 70, h = 40 + r() * 150; s += `<rect x="${f(x)}" y="${f(ground - h)}" width="${f(w)}" height="${f(h)}" fill="${col}"/>`; x += w + r() * 12; }
    return s;
  }
  function groundBand(W, H, ground, mode) {
    return `<rect y="${f(ground)}" width="${W}" height="${f(H - ground)}" fill="${mode === 'day' ? '#D8CFC4' : '#28221F'}"/><rect y="${f(ground)}" width="${W}" height="3" fill="${mode === 'day' ? '#B9AD9F' : '#171311'}"/>`;
  }
  function trees(r, W, ground, mode, n) {
    const leaf = mode === 'day' ? '#6E8B6A' : mode === 'dusk' ? '#3D4A3E' : '#1C251F';
    const trunk = mode === 'day' ? '#6B5A4C' : '#221C19';
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = r() * W, rr = 10 + r() * 18;
      s += `<rect x="${f(x - 1.5)}" y="${f(ground - rr)}" width="3" height="${f(rr)}" fill="${trunk}"/><circle cx="${f(x)}" cy="${f(ground - rr * 1.6)}" r="${f(rr)}" fill="${leaf}"/>`;
    }
    return s;
  }

  function building(p, r, W, H, mode) {
    const ground = H * .84;
    const n = Math.max(2, Math.min(18, p.floorsCount || 6));
    const fh = Math.min((H * .66) / n, H * .08);
    const bw = Math.min(W * .48, Math.max(W * .28, W * (.24 + n * .014)));
    const bx = W * .5 - bw / 2 + (r() - .5) * W * .08;
    const top = ground - fh * n;
    const facade = mode === 'day' ? '#EEE8E2' : mode === 'dusk' ? '#5B4E46' : '#2B2521';
    const frame = mode === 'day' ? '#CFC4BA' : '#3B332E';
    const glass = mode === 'day' ? '#9DB2C4' : mode === 'dusk' ? '#3D4A63' : '#1B2335';
    const lit = '#F2C98C';
    const commercial = p.category === 'Commercial';
    const mixed = p.category === 'Mixed use';
    const cols = Math.max(3, Math.round(bw / (commercial ? 26 : 42)));
    const cw = bw / cols;
    let s = `<rect x="${f(bx)}" y="${f(top)}" width="${f(bw)}" height="${f(ground - top)}" fill="${facade}"/>`;
    for (let fl = 0; fl < n; fl++) {
      const y = ground - fh * (fl + 1);
      const podium = (mixed && fl < 2) || (fl === 0 && n > 3);
      s += `<rect x="${f(bx - 3)}" y="${f(y)}" width="${f(bw + 6)}" height="${f(Math.max(2, fh * .08))}" fill="${frame}"/>`;
      for (let c = 0; c < cols; c++) {
        if (podium) {
          s += `<rect x="${f(bx + c * cw + 2)}" y="${f(y + fh * .14)}" width="${f(cw - 4)}" height="${f(fh * .82)}" fill="${mode === 'day' ? '#7F98AB' : lit}" opacity=".9"/>`;
          continue;
        }
        const on = mode !== 'day' && r() > (commercial ? .35 : .45);
        if (commercial) {
          s += `<rect x="${f(bx + c * cw + 1)}" y="${f(y + fh * .12)}" width="${f(cw - 2)}" height="${f(fh * .84)}" fill="${on ? lit : glass}"/>`;
        } else {
          const wx = bx + c * cw + cw * .14, ww = cw * .72, wy = y + fh * .22, wh = fh * .64;
          s += `<rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" fill="${on ? lit : glass}"/>`;
          if (r() > .55) s += `<rect x="${f(wx - 3)}" y="${f(wy + wh - 3)}" width="${f(ww + 6)}" height="3" fill="${frame}"/>`;
        }
      }
    }
    const step = commercial ? 2 : 3;
    for (let c = 0; c <= cols; c += step) s += `<rect x="${f(bx + c * cw - 2)}" y="${f(top - 4)}" width="4" height="${f(ground - top - fh + 4)}" fill="${C.bronze}" opacity=".92"/>`;
    s += `<rect x="${f(bx - 6)}" y="${f(top - 6)}" width="${f(bw + 12)}" height="6" fill="${mode === 'day' ? '#2B2B2B' : '#0F0F0F'}"/>`;
    if (r() > .4) s += `<rect x="${f(bx + bw * .6)}" y="${f(top - 26)}" width="${f(bw * .24)}" height="20" fill="${facade}"/>`;
    s += `<rect x="${f(bx + bw * .42)}" y="${f(ground - fh * .82)}" width="${f(bw * .16)}" height="${f(fh * .82)}" fill="${C.ink}"/>`;
    return s;
  }

  function facade(p, o) {
    o = o || {};
    if (p.category === 'Interior') return interior(p, o);
    if (p.category === 'Religious') return mosque(p, o);
    if (p.category === 'Infrastructure') return /soil|geotech/.test(p.slug) ? soil(p, o) : bridge(p, o);
    const W = o.w || 800, H = o.h || 600, mode = o.mode || 'day', r = rng(p.slug + (o.seed || ''));
    const ground = H * .84;
    let s = sky(W, H, mode) + skyline(r, W, ground, mode) + groundBand(W, H, ground, mode) + building(p, r, W, H, mode) + trees(r, W, ground, mode, 5);
    return wrap(W, H, 'Illustration of ' + p.title, s);
  }

  function interior(p, o) {
    const W = o.w || 800, H = o.h || 600, mode = o.mode || 'day', r = rng(p.slug + (o.seed || ''));
    const dark = mode !== 'day';
    const wall = dark ? '#3A322D' : '#EFE9E2', side = dark ? '#2F2925' : '#E4DCD3', ceil = dark ? '#2A2420' : '#F5F1EC';
    const bx1 = W * .2, bx2 = W * .8, by1 = H * .15, by2 = H * .66;
    let s = `<rect width="${W}" height="${H}" fill="${wall}"/>`;
    s += `<polygon points="0,0 ${W},0 ${f(bx2)},${f(by1)} ${f(bx1)},${f(by1)}" fill="${ceil}"/>`;
    s += `<polygon points="0,0 ${f(bx1)},${f(by1)} ${f(bx1)},${f(by2)} 0,${H}" fill="${side}"/>`;
    s += `<polygon points="${W},0 ${f(bx2)},${f(by1)} ${f(bx2)},${f(by2)} ${W},${H}" fill="${side}"/>`;
    s += `<polygon points="${f(bx1)},${f(by2)} ${f(bx2)},${f(by2)} ${W},${H} 0,${H}" fill="${dark ? '#6A4E3A' : '#B9946F'}"/>`;
    for (let i = 1; i < 9; i++) { const t = i / 9; s += `<line x1="${f(bx1 + (bx2 - bx1) * t)}" y1="${f(by2)}" x2="${f(W * t)}" y2="${H}" stroke="${dark ? '#5A4232' : '#A7825E'}" stroke-width="1.2"/>`; }
    const wx = W * .5, wy = H * .21, ww = W * .25, wh = H * .33;
    s += `<rect x="${f(wx)}" y="${f(wy)}" width="${f(ww)}" height="${f(wh)}" fill="${dark ? '#C99A78' : '#CFE0EC'}"/>`;
    s += `<rect x="${f(wx + ww / 2 - 2)}" y="${f(wy)}" width="4" height="${f(wh)}" fill="${C.ink}"/><rect x="${f(wx - 4)}" y="${f(wy - 4)}" width="${f(ww + 8)}" height="${f(wh + 8)}" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
    s += `<rect x="${f(W * .23)}" y="${f(H * .22)}" width="${f(W * .19)}" height="${f(H * .44)}" fill="#7E5A42"/>`;
    for (let i = 1; i < 5; i++) s += `<rect x="${f(W * .23)}" y="${f(H * .22 + i * H * .088)}" width="${f(W * .19)}" height="3" fill="${C.bronze}"/>`;
    for (let i = 0; i < 7; i++) { const x = W * .24 + r() * W * .15, y = H * .23 + Math.floor(r() * 4) * H * .088; s += `<rect x="${f(x)}" y="${f(y + H * .03)}" width="${f(6 + r() * 10)}" height="${f(H * .05)}" fill="${['#CCD8E4', '#EFE9E2', '#151515', '#B88B6D'][i % 4]}"/>`; }
    s += `<ellipse cx="${f(W * .52)}" cy="${f(H * .8)}" rx="${f(W * .26)}" ry="${f(H * .07)}" fill="${C.mist}" opacity="${dark ? .35 : .7}"/>`;
    s += `<rect x="${f(W * .36)}" y="${f(H * .58)}" width="${f(W * .32)}" height="${f(H * .1)}" fill="#3B3B3B"/><rect x="${f(W * .36)}" y="${f(H * .53)}" width="${f(W * .32)}" height="${f(H * .06)}" fill="#2F2F2F"/>`;
    s += `<rect x="${f(W * .4)}" y="${f(H * .545)}" width="${f(W * .06)}" height="${f(H * .05)}" fill="${C.bronze}"/><rect x="${f(W * .58)}" y="${f(H * .545)}" width="${f(W * .06)}" height="${f(H * .05)}" fill="${C.accent}"/>`;
    s += `<ellipse cx="${f(W * .5)}" cy="${f(H * .78)}" rx="${f(W * .08)}" ry="${f(H * .025)}" fill="#7E5A42"/>`;
    s += `<line x1="${f(W * .64)}" y1="0" x2="${f(W * .64)}" y2="${f(H * .3)}" stroke="${C.ink}" stroke-width="1.5"/><path d="M${f(W * .6)},${f(H * .34)} a${f(W * .04)},${f(W * .04)} 0 0 1 ${f(W * .08)},0 z" fill="${C.bronze}"/>`;
    if (dark) s += `<circle cx="${f(W * .64)}" cy="${f(H * .35)}" r="${f(W * .09)}" fill="#F2C98C" opacity=".18"/>`;
    // vary the room per project: mirror the layout and swap the sofa colour
    const sofa = ['#3B3B3B', '#54595F', '#6B4B3A', '#2F3B45'][Math.floor(r() * 4)];
    s = s.replace(/#3B3B3B/g, sofa);
    if (r() > .5) s = `<g transform="translate(${W} 0) scale(-1 1)">${s}</g>`;
    return wrap(W, H, 'Interior illustration of ' + p.title, s);
  }

  function mosque(p, o) {
    const W = o.w || 800, H = o.h || 600, mode = o.mode || 'day', r = rng(p.slug + (o.seed || ''));
    const ground = H * .84, wall = mode === 'day' ? '#F1ECE6' : '#4C423C';
    let s = sky(W, H, mode) + skyline(r, W, ground, mode) + groundBand(W, H, ground, mode);
    const hx = W * .3, hw = W * .42, hy = ground - H * .22;
    s += `<rect x="${f(hx)}" y="${f(hy)}" width="${f(hw)}" height="${f(ground - hy)}" fill="${wall}"/>`;
    for (let i = 0; i < 5; i++) { const ax = hx + hw * (.08 + i * .18), aw = hw * .12, ah = H * .12; s += `<path d="M${f(ax)},${f(ground)} v${f(-ah * .6)} a${f(aw / 2)},${f(aw / 2)} 0 0 1 ${f(aw)},0 v${f(ah * .6)} z" fill="${mode === 'day' ? '#8FA6B8' : '#F2C98C'}"/>`; }
    s += `<rect x="${f(hx - 6)}" y="${f(hy - 8)}" width="${f(hw + 12)}" height="8" fill="${C.bronze}"/>`;
    const dx = hx + hw / 2, dr = hw * .26;
    s += `<rect x="${f(dx - dr)}" y="${f(hy - H * .06)}" width="${f(dr * 2)}" height="${f(H * .06)}" fill="${wall}"/>`;
    s += `<path d="M${f(dx - dr)},${f(hy - H * .06)} a${f(dr)},${f(dr * 1.05)} 0 0 1 ${f(dr * 2)},0 z" fill="${C.bronze}"/><rect x="${f(dx - 1.5)}" y="${f(hy - H * .06 - dr * 1.05 - 18)}" width="3" height="18" fill="${C.ink}"/>`;
    const mx = hx + hw + W * .06, mw = W * .035, mh = H * .52;
    s += `<rect x="${f(mx)}" y="${f(ground - mh)}" width="${f(mw)}" height="${f(mh)}" fill="${wall}"/><rect x="${f(mx - 5)}" y="${f(ground - mh * .72)}" width="${f(mw + 10)}" height="6" fill="${C.bronze}"/><rect x="${f(mx - 5)}" y="${f(ground - mh * .4)}" width="${f(mw + 10)}" height="6" fill="${C.bronze}"/>`;
    s += `<path d="M${f(mx)},${f(ground - mh)} a${f(mw / 2)},${f(mw)} 0 0 1 ${f(mw)},0 z" fill="${C.bronze}"/>`;
    s += `<rect x="${f(W * .08)}" y="${f(ground - H * .05)}" width="${f(W * .2)}" height="${f(H * .05)}" fill="${wall}" opacity=".9"/>` + trees(r, W, ground, mode, 4);
    return wrap(W, H, 'Illustration of ' + p.title, s);
  }

  function bridge(p, o) {
    const W = o.w || 800, H = o.h || 600, mode = o.mode || 'day', r = rng(p.slug + (o.seed || ''));
    const ground = H * .84;
    let s = sky(W, H, mode) + skyline(r, W, ground, mode) + groundBand(W, H, ground, mode);
    const deck = H * .52;
    s += `<rect x="0" y="${f(deck)}" width="${W}" height="${f(H * .045)}" fill="${mode === 'day' ? '#D6D0C8' : '#3E3833'}"/><rect x="0" y="${f(deck - 6)}" width="${W}" height="6" fill="${C.bronze}"/>`;
    for (let i = 0; i < 5; i++) { const x = W * (.1 + i * .2); s += `<rect x="${f(x)}" y="${f(deck + H * .045)}" width="${f(W * .03)}" height="${f(ground - deck - H * .045)}" fill="${mode === 'day' ? '#BFB6AC' : '#332D29'}"/>`; }
    for (let i = 0; i < 6; i++) { const x = r() * W, w = 30 + r() * 30; s += `<rect x="${f(x)}" y="${f(deck - 20)}" width="${f(w)}" height="14" fill="${['#151515', '#7E7D80', '#AF7B5B'][i % 3]}"/>`; }
    for (let i = 0; i < 8; i++) { const x = r() * W; s += `<rect x="${f(x)}" y="${f(ground + 14)}" width="${f(26 + r() * 20)}" height="10" fill="${['#54595F', '#151515', '#CCD8E4'][i % 3]}"/>`; }
    s += `<line x1="0" y1="${f(ground + 34)}" x2="${W}" y2="${f(ground + 34)}" stroke="#F9FAFD" stroke-width="2" stroke-dasharray="18 14" opacity=".7"/>`;
    return wrap(W, H, 'Illustration of ' + p.title, s);
  }

  function soil(p, o) {
    const W = o.w || 800, H = o.h || 600, r = rng(p.slug + (o.seed || ''));
    const layers = [['#D8CFC4', 'Fill'], ['#B79E84', 'Silty clay'], ['#9C8268', 'Clay'], ['#C7B28E', 'Fine sand'], ['#A7956F', 'Dense sand']];
    let s = `<rect width="${W}" height="${H}" fill="#F9FAFD"/>`;
    const top = H * .22; let y = top;
    s += `<rect x="0" y="0" width="${W}" height="${f(top)}" fill="#DCE6EF"/>`;
    layers.forEach(([c, label]) => {
      const h = (H - top) / layers.length * (0.7 + r() * .6);
      s += `<rect x="0" y="${f(y)}" width="${W}" height="${f(h + 2)}" fill="${c}"/>`;
      s += `<text x="${f(W - 20)}" y="${f(y + h / 2 + 4)}" text-anchor="end" font-family="Work Sans, sans-serif" font-size="13" letter-spacing="1" fill="${C.ink}">${label.toUpperCase()}</text>`;
      y += h;
    });
    for (let i = 0; i < 4; i++) {
      const x = W * (.14 + i * .17), d = H * (.5 + r() * .25);
      s += `<line x1="${f(x)}" y1="${f(top - 60)}" x2="${f(x)}" y2="${f(top + d)}" stroke="${C.ink}" stroke-width="3"/><rect x="${f(x - 14)}" y="${f(top - 70)}" width="28" height="12" fill="${C.bronze}"/>`;
      for (let k = 1; k < 6; k++) s += `<line x1="${f(x - 8)}" y1="${f(top + d * k / 6)}" x2="${f(x + 8)}" y2="${f(top + d * k / 6)}" stroke="${C.ink}" stroke-width="1.5"/>`;
      s += `<text x="${f(x)}" y="${f(top - 80)}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="12" fill="${C.slate}">BH-${i + 1}</text>`;
    }
    return wrap(W, H, 'Soil section illustration for ' + p.title, s);
  }

  function plan(p, label, o) {
    o = o || {};
    const W = o.w || 900, H = o.h || 620, r = rng(p.slug + label);
    const names = ['LIVING', 'BED 1', 'KITCHEN', 'BED 2', 'DINING', 'BATH', 'BED 3', 'BALCONY', 'STAIR', 'LIFT', 'UTILITY', 'FAMILY'];
    let s = `<rect width="${W}" height="${H}" fill="#F9FAFD"/>`;
    for (let x = 0; x < W; x += 20) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#E7EDF3" stroke-width="1"/>`;
    for (let y = 0; y < H; y += 20) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#E7EDF3" stroke-width="1"/>`;
    const ox = W * .1, oy = H * .14, w = W * .74, h = H * .68, rooms = [];
    (function split(x, y, w, h, d) {
      if (d > 3 || (w < 150 && h < 130)) { rooms.push([x, y, w, h]); return; }
      const vert = w > h * 1.1 ? true : h > w * 1.1 ? false : r() > .5, t = .36 + r() * .28;
      if (vert) { split(x, y, w * t, h, d + 1); split(x + w * t, y, w * (1 - t), h, d + 1); }
      else { split(x, y, w, h * t, d + 1); split(x, y + h * t, w, h * (1 - t), d + 1); }
    })(ox, oy, w, h, 0);
    const scale = 0.055;
    rooms.forEach(([x, y, rw, rh], i) => {
      s += `<rect x="${f(x)}" y="${f(y)}" width="${f(rw)}" height="${f(rh)}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
      const nm = names[i % names.length];
      s += `<text x="${f(x + rw / 2)}" y="${f(y + rh / 2)}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="12" letter-spacing="1.5" fill="${C.ink}">${nm}</text>`;
      s += `<text x="${f(x + rw / 2)}" y="${f(y + rh / 2 + 16)}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="10.5" fill="${C.grey}">${Math.round(rw * scale)}' × ${Math.round(rh * scale)}'</text>`;
      const dr = Math.min(26, rw * .25, rh * .25);
      s += `<path d="M${f(x + 8)},${f(y + rh)} a${f(dr)},${f(dr)} 0 0 1 ${f(dr)},${f(-dr)}" fill="none" stroke="${C.bronze}" stroke-width="1.5"/><line x1="${f(x + 8 + dr)}" y1="${f(y + rh)}" x2="${f(x + 8 + dr)}" y2="${f(y + rh - dr)}" stroke="${C.bronze}" stroke-width="1.5"/>`;
    });
    s += `<rect x="${f(ox)}" y="${f(oy)}" width="${f(w)}" height="${f(h)}" fill="none" stroke="${C.ink}" stroke-width="7"/>`;
    const dy = oy - 26;
    s += `<line x1="${f(ox)}" y1="${f(dy)}" x2="${f(ox + w)}" y2="${f(dy)}" stroke="${C.slate}" stroke-width="1"/><line x1="${f(ox)}" y1="${f(dy - 6)}" x2="${f(ox)}" y2="${f(dy + 6)}" stroke="${C.slate}"/><line x1="${f(ox + w)}" y1="${f(dy - 6)}" x2="${f(ox + w)}" y2="${f(dy + 6)}" stroke="${C.slate}"/>`;
    s += `<text x="${f(ox + w / 2)}" y="${f(dy - 8)}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="12" fill="${C.slate}">${Math.round(w * scale)}'-0"</text>`;
    const nx = ox + w + W * .07, ny = oy + 30;
    s += `<circle cx="${f(nx)}" cy="${f(ny)}" r="20" fill="none" stroke="${C.ink}" stroke-width="1.5"/><path d="M${f(nx)},${f(ny - 16)} l7,22 l-7,-6 l-7,6 z" fill="${C.bronze}"/><text x="${f(nx)}" y="${f(ny - 26)}" text-anchor="middle" font-family="Work Sans, sans-serif" font-size="12" fill="${C.ink}">N</text>`;
    s += `<text x="${f(ox)}" y="${f(H - 22)}" font-family="Didact Gothic, Century Gothic, sans-serif" font-size="18" fill="${C.ink}">${label.toUpperCase()}</text><text x="${f(ox + w)}" y="${f(H - 22)}" text-anchor="end" font-family="Work Sans, sans-serif" font-size="12" fill="${C.grey}">${p.title.toUpperCase()} · SCALE 1:100 · DEMO DRAWING</text>`;
    return wrap(W, H, label + ' for ' + p.title, s, 'meet');
  }

  function elevation(p, o) {
    o = o || {};
    const W = o.w || 900, H = o.h || 620, r = rng(p.slug + 'elev');
    const n = Math.max(2, Math.min(16, p.floorsCount || 6));
    const ground = H * .86, fh = Math.min((H * .68) / n, 44), bw = W * .42, bx = W * .26, top = ground - fh * n;
    let s = `<rect width="${W}" height="${H}" fill="#F9FAFD"/>`;
    s += `<line x1="${f(W * .06)}" y1="${f(ground)}" x2="${f(W * .94)}" y2="${f(ground)}" stroke="${C.ink}" stroke-width="3"/>`;
    for (let x = W * .06; x < W * .94; x += 14) s += `<line x1="${f(x)}" y1="${f(ground + 2)}" x2="${f(x - 10)}" y2="${f(ground + 14)}" stroke="${C.grey}" stroke-width="1"/>`;
    s += `<rect x="${f(bx)}" y="${f(top)}" width="${f(bw)}" height="${f(ground - top)}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
    const cols = Math.max(3, Math.round(bw / 46)), cw = bw / cols;
    for (let i = 0; i < n; i++) {
      const y = ground - fh * (i + 1);
      s += `<line x1="${f(bx)}" y1="${f(y)}" x2="${f(bx + bw)}" y2="${f(y)}" stroke="${C.ink}" stroke-width="1.2"/>`;
      for (let c = 0; c < cols; c++) s += `<rect x="${f(bx + c * cw + cw * .16)}" y="${f(y + fh * .22)}" width="${f(cw * .68)}" height="${f(fh * .6)}" fill="none" stroke="${C.slate}" stroke-width="1"/>`;
      const lvl = (i * 3.05).toFixed(2);
      s += `<line x1="${f(bx + bw + 14)}" y1="${f(ground - fh * i)}" x2="${f(bx + bw + 60)}" y2="${f(ground - fh * i)}" stroke="${C.bronze}" stroke-width="1"/><text x="${f(bx + bw + 66)}" y="${f(ground - fh * i + 4)}" font-family="Work Sans, sans-serif" font-size="11" fill="${C.slate}">+${lvl}</text>`;
    }
    for (let c = 0; c <= cols; c += 3) s += `<line x1="${f(bx + c * cw)}" y1="${f(top)}" x2="${f(bx + c * cw)}" y2="${f(ground)}" stroke="${C.bronze}" stroke-width="3"/>`;
    s += `<text x="${f(W * .06)}" y="${f(H - 18)}" font-family="Didact Gothic, Century Gothic, sans-serif" font-size="18" fill="${C.ink}">FRONT ELEVATION</text><text x="${f(W * .94)}" y="${f(H - 18)}" text-anchor="end" font-family="Work Sans, sans-serif" font-size="12" fill="${C.grey}">${p.title.toUpperCase()} · DEMO DRAWING</text>`;
    void r;
    return wrap(W, H, 'Front elevation of ' + p.title, s, 'meet');
  }

  window.FArt = { facade, interior, plan, elevation };
})();
