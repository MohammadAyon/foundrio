/* Page renderers. In production these become Astro pages fed by GROQ queries
   (plan phase 4); here they read window.FDATA. */
(function () {
  'use strict';
  const FD = window.FD, D = FD.data, A = window.FArt;
  const { $, $$, esc, icon, arrow } = FD;
  const slugify = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const lineBy = slug => D.lines.find(l => l.slug === slug);
  const personBy = slug => D.team.find(t => t.slug === slug);
  const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const fmt = n => (n == null ? null : Number(n).toLocaleString('en-US'));
  const KATHA_SQFT = 720;

  const badge = p => `<span class="card__badge is-${p.status.toLowerCase()}"><i></i>${p.status}${p.status === 'Ongoing' && p.progress != null ? ` · ${p.progress}%` : ''}</span>`;
  function card(p) {
    return `<a class="card" href="project.html?slug=${p.slug}" data-reveal>
      <div class="card__media">${A.facade(p, { w: 800, h: 600, mode: p.status === 'Concept' ? 'dusk' : 'day' })}${badge(p)}${p.status === 'Ongoing' ? `<div class="mini-progress" role="img" aria-label="${p.progress}% built"><span style="width:${p.progress}%"></span></div>` : ''}</div>
      <div class="card__meta"><span class="cat">${p.category}</span><span>${p.year}</span></div>
      <h3 class="card__title">${esc(p.title)}${icon('arrowUR')}</h3>
      <p class="card__loc">${icon('pin')}${esc(p.location)}</p></a>`;
  }
  function prow(p) {
    return `<a class="prow" href="project.html?slug=${p.slug}"><div class="prow__thumb">${A.facade(p, { w: 400, h: 300 })}</div>
      <div><h3>${esc(p.title)}</h3><p class="small muted">${esc(p.location)}</p></div>
      <span class="hide-sm small">${p.category}</span><span class="hide-sm small">${p.status}${p.status === 'Ongoing' ? ` · ${p.progress}%` : ''}</span><span class="hide-sm small">${p.year}</span>${icon('arrow', 'arrow')}</a>`;
  }
  const personCard = t => `<article class="person" id="${t.slug}" data-reveal><div class="avatar" role="img" aria-label="${esc(t.name)} (photo to come)">${initials(t.name)}</div><div class="stack-sm"><h3>${esc(t.name)}</h3><p>${esc(t.role)}</p></div></article>`;

  /* Leaflet map helpers (free OpenStreetMap tiles, per plan) */
  function makeMap(el, items, zoom) {
    if (!window.L) { el.innerHTML = '<div class="empty" style="height:100%;display:grid;place-items:center">The map needs an internet connection (Leaflet + OpenStreetMap).</div>'; return null; }
    const m = window.L.map(el, { scrollWheelZoom: false });
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' }).addTo(m);
    m._layer = window.L.layerGroup().addTo(m);
    setPins(m, items, zoom);
    return m;
  }
  function setPins(m, items, zoom) {
    if (!m) return;
    m._layer.clearLayers();
    items.forEach(p => {
      const ic = window.L.divIcon({ className: '', html: `<div class="pin ${p.status === 'Ongoing' ? 'is-ongoing' : ''}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9] });
      window.L.marker([p.lat, p.lng], { icon: ic, title: p.title, alt: p.title }).bindPopup(`<div class="map-popup"><strong>${esc(p.title)}</strong>${esc(p.location)} · ${p.status}<br><a href="project.html?slug=${p.slug}">View project →</a></div>`).addTo(m._layer);
    });
    if (items.length === 1) m.setView([items[0].lat, items[0].lng], zoom || 14);
    else if (items.length) m.fitBounds(window.L.latLngBounds(items.map(p => [p.lat, p.lng])).pad(.25), { maxZoom: 12 });
    else m.setView([23.78, 90.4], 7);
  }

  /* HOME */
  function home() {
    const lines = $('#lines');
    if (lines) lines.innerHTML = D.lines.map((l, i) => `<a class="line-card" href="${l.page}" data-reveal>
      <span class="line-card__num">0${i + 1}</span><h3 class="h2">${l.title}</h3><p class="muted">${esc(l.tagline)}</p>
      <ul>${l.services.slice(0, 4).map(s => `<li>${esc(s.title)}</li>`).join('')}</ul>
      <span class="link">Explore ${l.title.toLowerCase()}${icon('arrow')}</span></a>`).join('');
    const feat = $('#featured'); if (feat) feat.innerHTML = D.projects.filter(p => p.featured).slice(0, 4).map(card).join('');
    const stats = $('#stats'); if (stats) stats.innerHTML = D.settings.stats.map(s => `<div class="stat" data-reveal><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('');
    const proc = $('#process'); if (proc) proc.innerHTML = D.process.map((s, i) => `<div class="step" data-reveal><span class="step__num">0${i + 1}</span><h3 class="h4">${esc(s.title)}</h3><p class="muted small">${esc(s.text)}</p></div>`).join('');
    const tq = $('#testimonials'); if (tq) tq.innerHTML = D.testimonials.map(t => `<figure class="quote" data-reveal style="margin:0"><blockquote>${esc(t.quote)}</blockquote><figcaption><strong class="h4">${esc(t.name)}</strong><p class="small muted">${esc(t.role)}</p></figcaption></figure>`).join('');
  }

  /* ABOUT */
  function about() {
    const el = $('#leaders');
    if (el) el.innerHTML = D.team.filter(t => t.dept === 'Leadership').map(t => `<a class="person" href="team.html#${t.slug}" style="text-decoration:none" data-reveal><div class="avatar" role="img" aria-label="${esc(t.name)}">${initials(t.name)}</div><div class="stack-sm"><h3>${esc(t.name)}</h3><p>${esc(t.role)}</p></div></a>`).join('');
  }

  /* SERVICES (one template, three pages: /services/design, /developments, /engineering) */
  function service() {
    const l = lineBy(document.body.dataset.line); if (!l) return;
    document.title = `${l.title} services — Foundrio`;
    $('#svc-title').textContent = l.title;
    $('#svc-tagline').textContent = l.tagline;
    $('#svc-intro').textContent = l.intro;
    $('#svc-list').innerHTML = l.services.map((s, i) => `<article class="svc" data-reveal><span class="svc__num">0${i + 1}</span>
      <div class="stack"><h3 class="h2">${esc(s.title)}</h3><p class="lead">${esc(s.text)}</p>${s.link && s.link.far ? `<a class="link" href="${D.settings.farUrl}" target="_blank" rel="noopener" data-track="far_calculator" style="align-self:flex-start">${esc(s.link.label)}${icon('arrowUR')}<span class="sr-only"> (opens in a new tab)</span></a>` : ''}</div>
      <ul>${s.items.map(it => `<li>${icon('check')}<span>${esc(it)}</span></li>`).join('')}</ul></article>`).join('');
    const projects = D.projects.filter(p => p.lines.includes(l.slug)).slice(0, 3);
    $('#svc-projects').innerHTML = projects.map(card).join('');
    $('#svc-all').href = `projects.html?line=${l.slug}`;
    $('#svc-all').innerHTML = `All ${l.title.toLowerCase()} projects${icon('arrow')}`;
    $('#line-nav').innerHTML = D.lines.map(x => `<a href="${x.page}" ${x.slug === l.slug ? 'aria-current="page"' : ''}>${x.title}${icon('arrow')}</a>`).join('');
    const cta = $('#svc-cta');
    if (cta && l.slug === 'developments') { cta.dataset.open = 'landowner'; cta.innerHTML = `Develop my land${arrow()}`; }
  }

  /* PROJECTS: filters in the URL, grid / list / map */
  function projects() {
    const root = $('#projects-app'); if (!root) return;
    const q = new URLSearchParams(location.search);
    const DEF = { category: 'all', line: 'all', status: 'all', year: 'all', q: '', sort: 'latest', view: 'grid' };
    const st = Object.fromEntries(Object.keys(DEF).map(k => [k, q.get(k) || DEF[k]]));
    const years = [...new Set(D.projects.map(p => p.year))].sort((a, b) => b - a);
    const count = c => D.projects.filter(p => slugify(p.category) === c).length;
    const opt = (v, label, cur) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${label}</option>`;
    root.innerHTML = `<div class="filters" role="search">
      <div class="chips" role="group" aria-label="Category">
        <button class="chip" type="button" data-cat="all" aria-pressed="${st.category === 'all'}">All <small>${D.projects.length}</small></button>
        ${D.categories.map(c => `<button class="chip" type="button" data-cat="${slugify(c)}" aria-pressed="${st.category === slugify(c)}">${c} <small>${count(slugify(c))}</small></button>`).join('')}
      </div>
      <div class="filters__row">
        <div class="filters__controls">
          <label class="search">${icon('search')}<span class="sr-only">Search projects</span><input type="search" id="f-q" placeholder="Search by name or area" value="${esc(st.q)}"></label>
          <label class="select"><span class="sr-only">Service line</span><select id="f-line">${opt('all', 'All service lines', st.line)}${D.lines.map(l => opt(l.slug, l.title, st.line)).join('')}</select></label>
          <label class="select"><span class="sr-only">Status</span><select id="f-status">${opt('all', 'Any status', st.status)}${D.statuses.map(s => opt(slugify(s), s, st.status)).join('')}</select></label>
          <label class="select"><span class="sr-only">Year</span><select id="f-year">${opt('all', 'Any year', st.year)}${years.map(y => opt(String(y), String(y), st.year)).join('')}</select></label>
        </div>
        <div class="filters__controls">
          <label class="select"><span class="sr-only">Sort</span><select id="f-sort">${opt('latest', 'Latest first', st.sort)}${opt('az', 'A–Z', st.sort)}</select></label>
          <div class="seg" role="group" aria-label="View">
            <button type="button" data-view="grid" aria-pressed="${st.view === 'grid'}">${icon('grid')}<span>Grid</span></button>
            <button type="button" data-view="list" aria-pressed="${st.view === 'list'}">${icon('list')}<span>List</span></button>
            <button type="button" data-view="map" aria-pressed="${st.view === 'map'}">${icon('map')}<span>Map</span></button>
          </div>
        </div>
      </div>
      <div class="filters__row"><p class="results-meta" id="f-meta" aria-live="polite"></p><button class="link" type="button" id="f-clear" style="background:none;border-top:0;border-left:0;border-right:0;cursor:pointer">Clear filters</button></div>
    </div>
    <h2 class="sr-only">Project results</h2><div id="f-results"></div><div id="f-map" class="map" hidden></div>`;

    let map = null, timer;
    function sync() {
      const p = new URLSearchParams();
      Object.keys(DEF).forEach(k => { if (st[k] && st[k] !== DEF[k]) p.set(k, st[k]); });
      history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname);
    }
    function apply() {
      const needle = st.q.trim().toLowerCase();
      let list = D.projects.filter(p =>
        (st.category === 'all' || slugify(p.category) === st.category) &&
        (st.line === 'all' || p.lines.includes(st.line)) &&
        (st.status === 'all' || slugify(p.status) === st.status) &&
        (st.year === 'all' || String(p.year) === st.year) &&
        (!needle || (p.title + ' ' + p.location + ' ' + p.category).toLowerCase().includes(needle)));
      list = list.slice().sort(st.sort === 'az' ? (a, b) => a.title.localeCompare(b.title) : (a, b) => b.year - a.year || a.title.localeCompare(b.title));
      $('#f-meta').textContent = `Showing ${list.length} of ${D.projects.length} projects`;
      $('#f-clear').hidden = Object.keys(DEF).every(k => k === 'view' || k === 'sort' || st[k] === DEF[k]);
      const res = $('#f-results'), mapEl = $('#f-map');
      $$('[data-view]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === st.view)));
      $$('[data-cat]', root).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === st.category)));
      if (!list.length) { res.innerHTML = '<div class="empty"><p class="h3" style="margin-bottom:.5rem">No projects match these filters.</p><p>Try another category or clear the filters.</p></div>'; mapEl.hidden = true; sync(); return; }
      if (st.view === 'map') {
        res.innerHTML = ''; mapEl.hidden = false;
        if (!map) map = makeMap(mapEl, list); else { map.invalidateSize(); setPins(map, list); }
      } else {
        mapEl.hidden = true;
        res.innerHTML = st.view === 'list' ? `<div class="project-list">${list.map(prow).join('')}</div>` : `<div class="grid grid-3">${list.map(card).join('')}</div>`;
        FD.reveal(res);
      }
      sync();
    }
    root.addEventListener('click', e => {
      const c = e.target.closest('[data-cat]'); if (c) { st.category = c.dataset.cat; apply(); return; }
      const v = e.target.closest('[data-view]'); if (v) { st.view = v.dataset.view; apply(); return; }
      if (e.target.closest('#f-clear')) { Object.assign(st, { category: 'all', line: 'all', status: 'all', year: 'all', q: '' }); $('#f-q').value = ''; ['line', 'status', 'year'].forEach(k => { $('#f-' + k).value = 'all'; }); apply(); }
    });
    [['#f-line', 'line'], ['#f-status', 'status'], ['#f-year', 'year'], ['#f-sort', 'sort']].forEach(([sel, k]) => $(sel).addEventListener('change', e => { st[k] = e.target.value; apply(); }));
    $('#f-q').addEventListener('input', e => { clearTimeout(timer); timer = setTimeout(() => { st.q = e.target.value; apply(); }, 180); });
    apply();
  }

  /* PROJECT DETAIL */
  function project() {
    const root = $('#project-app'); if (!root) return;
    const slug = new URLSearchParams(location.search).get('slug');
    const p = D.projects.find(x => x.slug === slug) || D.projects[0];
    document.title = `${p.title} — Foundrio`;
    FD.track('project_view', { project: p.slug, category: p.category });
    const lines = p.lines.map(lineBy).filter(Boolean);
    const facts = [
      ['Client', p.showClient ? p.client : 'Confidential'],
      ['Location', p.location], ['Year', p.year], ['Status', p.status],
      ['Site area', p.siteAreaKatha ? `${p.siteAreaKatha} katha (${fmt(p.siteAreaKatha * KATHA_SQFT)} sq ft)` : null],
      ['Built-up area', p.builtUp ? `${fmt(p.builtUp)} sq ft` : null],
      ['Floors', p.floors !== '—' ? p.floors : null],
      ['Services used', lines.map(l => `<a href="${l.page}">${l.title}</a>`).join(', ')],
      ['Collaborators', p.collaborators && p.collaborators.length ? p.collaborators.join(', ') : null],
      ['Awards', p.awards && p.awards.length ? p.awards.join(', ') : null]
    ].filter(f => f[1] != null && f[1] !== '');
    const glance = [
      ['area', 'Land area', p.siteAreaKatha ? `${p.siteAreaKatha} katha` : null],
      ['compass', 'Facing', p.facing !== '—' ? p.facing : null],
      ['road', 'Front road', p.roadWidth ? `${p.roadWidth} ft` : null],
      ['units', 'Units', p.units],
      ['layers', 'Basements', p.basements],
      ['car', 'Parking', p.parking != null ? `${p.parking} cars` : null],
      ['file', 'RAJUK approval no.', p.rajuk]
    ].filter(g => g[2] != null && g[2] !== '');
    const gallery = [
      { svg: A.facade(p, { w: 1600, h: 1000, mode: 'day' }), caption: 'Street view, daytime' },
      { svg: A.facade(p, { w: 1200, h: 900, mode: 'dusk', seed: 'b' }), caption: 'At dusk' },
      { svg: A.interior(p, { w: 1200, h: 900, mode: 'day', seed: 'c' }), caption: 'Interior' },
      { svg: A.facade(p, { w: 1200, h: 900, mode: 'night', seed: 'd' }), caption: 'Night view' },
      { svg: A.interior(p, { w: 1200, h: 900, mode: 'dusk', seed: 'e' }), caption: 'Evening interior' }
    ].map(g => Object.assign(g, { credit: 'Illustration: demo placeholder (photo credit field)' }));
    const drawings = [
      { svg: A.plan(p, 'Ground floor plan'), caption: 'Ground floor plan' },
      { svg: A.plan(p, 'Typical floor plan'), caption: 'Typical floor plan' },
      { svg: A.elevation(p), caption: 'Front elevation' }
    ];
    const related = D.projects.filter(x => x.slug !== p.slug && x.category === p.category).concat(D.projects.filter(x => x.slug !== p.slug && x.category !== p.category)).slice(0, 3);
    const csi = [['Challenge', p.challenge], ['Solution', p.solution], ['Impact', p.impact]].filter(x => x[1]);

    root.innerHTML = `
    <section class="page-hero" style="padding-bottom:2.5rem"><div class="container stack-lg">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="projects.html">Projects</a><span>/</span><a href="projects.html?category=${slugify(p.category)}">${p.category}</a></nav>
      <div class="row" style="justify-content:space-between;align-items:flex-end;gap:2rem">
        <div class="stack" style="max-width:52rem"><span class="eyebrow">${p.category} · ${p.status}</span><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p></div>
        <div class="row"><button class="btn btn--ghost" type="button" data-open="brochure" data-project="${p.slug}">${icon('download')}Brochure</button><button class="btn" type="button" data-open="enquiry" data-project="${p.slug}">Enquire about this project${arrow()}</button></div>
      </div></div></section>
    <div class="container" style="margin-top:2.5rem"><button class="gallery-hero" type="button" data-lb="0" aria-label="Open the image gallery" style="all:unset;display:block;cursor:zoom-in;aspect-ratio:16/8;overflow:hidden;width:100%">${A.facade(p, { w: 1600, h: 800, mode: p.status === 'Completed' ? 'dusk' : 'day', seed: 'hero' })}</button></div>

    <section class="section--tight"><div class="container stack-lg">
      <h2 class="h3">Project facts</h2>
      <dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${typeof f[1] === 'string' && f[1].includes('<a ') ? f[1] : esc(f[1])}</dd></div>`).join('')}</dl>
      ${glance.length ? `<h2 class="h3" style="margin-top:1rem">At a glance</h2><div class="glance">${glance.map(g => `<div>${icon(g[0])}<strong>${esc(g[2])}</strong><span>${g[1]}</span></div>`).join('')}</div>` : ''}
    </div></section>

    ${p.status === 'Ongoing' ? `<section class="section--tight" style="padding-top:0"><div class="container"><div class="progress-card on-dark" data-reveal>
      <div class="row" style="justify-content:space-between;align-items:flex-end"><div class="stack-sm"><span class="eyebrow">Construction progress</span><span class="big">${p.progress}%</span></div><div class="stack-sm" style="text-align:right"><span class="label" style="color:#B9BCC2">Expected handover</span><span class="h3">${esc(p.handover)}</span></div></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.progress}" aria-label="Construction progress"><span data-progress="${p.progress}"></span></div>
      ${p.progressNotes ? `<ol class="timeline">${p.progressNotes.map(n => `<li><time>${esc(n[0])}</time><span>${esc(n[1])}</span></li>`).join('')}</ol>` : ''}
    </div></div></section>` : ''}

    ${csi.length ? `<section class="section section--alt"><div class="container stack-lg">
      <div class="section-head" style="margin-bottom:0"><div class="stack"><span class="eyebrow">The story</span><h2>From brief to building</h2></div></div>
      <div class="csi">${csi.map((c, i) => `<div data-reveal><h3><span>0${i + 1}</span>${c[0]}</h3><p class="muted">${esc(c[1])}</p></div>`).join('')}</div>
      ${p.highlights ? `<div class="highlights" style="margin-top:1.5rem">${p.highlights.map(h => `<div class="stat" data-reveal><strong>${esc(h[1])}</strong><span>${esc(h[0])}</span></div>`).join('')}</div>` : ''}
    </div></section>` : (p.highlights ? `<section class="section--tight section--alt"><div class="container"><div class="highlights">${p.highlights.map(h => `<div class="stat" data-reveal><strong>${esc(h[1])}</strong><span>${esc(h[0])}</span></div>`).join('')}</div></div></section>` : '')}

    <section class="section"><div class="container stack-lg">
      <div class="section-head" style="margin-bottom:0"><div class="stack"><span class="eyebrow">Gallery</span><h2>Photographs</h2></div><p class="small muted">Click any image to open the viewer.</p></div>
      <div class="gallery">${gallery.map((g, i) => `<button type="button" data-lb="${i}" aria-label="Open image: ${esc(g.caption)}">${g.svg}<figcaption>${esc(g.caption)}</figcaption></button>`).join('')}</div>
      ${p.video ? `<button class="video" type="button" data-video aria-label="Play walkthrough video">${A.facade(p, { w: 1600, h: 900, mode: 'night', seed: 'v' }).replace('<svg ', '<svg class="poster" ')}<span class="video__play"><span>${icon('play')}</span></span></button>` : ''}
    </div></section>

    <section class="section section--alt"><div class="container stack-lg">
      <div class="section-head" style="margin-bottom:0"><div class="stack"><span class="eyebrow">Drawings</span><h2>Plans and elevations</h2></div>
        <div class="row"><div class="slider__nav"><button class="icon-btn" type="button" data-slide="-1" aria-label="Previous drawing">${icon('chevL')}</button><button class="icon-btn" type="button" data-slide="1" aria-label="Next drawing">${icon('chevR')}</button></div><button class="btn btn--ghost btn--sm" type="button" data-open="brochure" data-project="${p.slug}">${icon('download')}Full drawing set (PDF)</button></div></div>
      <div class="slider"><div class="slider__track" tabindex="0" aria-label="Drawings">${drawings.map(d => `<figure>${d.svg}<figcaption><span>${d.caption}</span><span>Scale 1:100</span></figcaption></figure>`).join('')}</div></div>
    </div></section>

    <section class="section"><div class="container split">
      <div class="stack-lg">
        <div class="stack"><span class="eyebrow">Project credits</span><h2 class="h3">The team</h2></div>
        <div class="credits">${p.team.map(personBy).filter(Boolean).map(t => `<a class="credit" href="team.html#${t.slug}"><span class="avatar avatar--sm">${initials(t.name)}</span><span><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></span></a>`).join('')}</div>
        <div class="stack"><span class="eyebrow">Location</span><div id="p-map" class="map map--sm"></div><p class="small muted">${esc(p.location)}</p></div>
      </div>
      <div class="panel panel--shadow" id="enquire"><div class="stack-sm" style="margin-bottom:1.25rem"><span class="eyebrow">Start a project</span><h2 class="h3">Planning something similar?</h2><p class="muted small">Your enquiry is tagged with this project so the right architect calls you back.</p></div><div id="p-form"></div></div>
    </div></section>

    <section class="section section--alt"><div class="container">
      <div class="section-head"><div class="stack"><span class="eyebrow">Related</span><h2>More ${p.category.toLowerCase()} work</h2></div><a class="link" href="projects.html?category=${slugify(p.category)}">All ${p.category.toLowerCase()} projects${icon('arrow')}</a></div>
      <div class="grid grid-3">${related.map(card).join('')}</div>
    </div></section>`;

    FD.mountForm($('#p-form'), 'enquiry', { project: p, ptype: p.category, topic: 'New project' });
    makeMap($('#p-map'), [p], 13);
    root.addEventListener('click', e => {
      const lb = e.target.closest('[data-lb]'); if (lb) { FD.lightbox(gallery, +lb.dataset.lb); FD.track('gallery_open', { project: p.slug }); return; }
      const sl = e.target.closest('[data-slide]'); if (sl) { const tr = $('.slider__track', root); tr.scrollBy({ left: tr.clientWidth * .8 * +sl.dataset.slide, behavior: FD.reduced ? 'auto' : 'smooth' }); return; }
      if (e.target.closest('[data-video]')) { FD.toast('In production the YouTube walkthrough plays here.'); FD.track('video_play', { project: p.slug }); }
    });
    const bar = $('[data-progress]', root); if (bar) setTimeout(() => { bar.style.width = bar.dataset.progress + '%'; }, 300);
    FD.reveal(root);
  }

  /* TEAM: leadership tier, departments with filter chips */
  function team() {
    const root = $('#team-app'); if (!root) return;
    const leaders = D.team.filter(t => t.dept === 'Leadership');
    const depts = ['All', 'Architecture', 'Engineering', 'Site', 'Admin'];
    root.innerHTML = `
      <section class="section"><div class="container stack-lg">
        <div class="section-head" style="margin-bottom:0"><div class="stack"><span class="eyebrow">Leadership</span><h2>The people accountable for your project</h2></div></div>
        <div class="grid grid-3">${leaders.map(t => `<article class="person" id="${t.slug}" data-reveal><div class="leader" style="grid-template-columns:1fr"><div class="avatar" role="img" aria-label="${esc(t.name)} (photo to come)">${initials(t.name)}</div>
          <div class="stack"><div class="stack-sm"><h3 class="h3">${esc(t.name)}</h3><p style="color:var(--ink);font-weight:500">${esc(t.role)}</p><p>${esc(t.quals)}</p></div><p class="muted" style="font-size:.9375rem">${esc(t.bio)}</p>
          <div class="socials"><a href="${t.linkedin}" aria-label="${esc(t.name)} on LinkedIn">${icon('linkedin')}</a><a href="contact.html" aria-label="Email ${esc(t.name)}">${icon('mail')}</a></div></div></div></article>`).join('')}</div>
      </div></section>
      <section class="section section--alt"><div class="container stack-lg">
        <div class="section-head" style="margin-bottom:0"><div class="stack"><span class="eyebrow">Studio</span><h2>Architects, engineers and site staff</h2></div>
          <div class="chips" role="group" aria-label="Department">${depts.map((d, i) => `<button class="chip" type="button" data-dept="${d}" aria-pressed="${i === 0}">${d}</button>`).join('')}</div></div>
        <div class="grid grid-4" id="team-grid"></div>
      </div></section>`;
    const grid = $('#team-grid');
    const render = d => {
      const list = D.team.filter(t => t.dept !== 'Leadership' && (d === 'All' || t.dept === d));
      grid.innerHTML = list.map(personCard).join(''); FD.reveal(grid);
    };
    root.addEventListener('click', e => { const b = e.target.closest('[data-dept]'); if (!b) return; $$('[data-dept]', root).forEach(x => x.setAttribute('aria-pressed', String(x === b))); render(b.dataset.dept); });
    render('All');
    FD.reveal(root);
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash) { const el = document.getElementById(hash); if (el) { el.classList.add('is-target', 'is-in'); setTimeout(() => el.scrollIntoView({ behavior: FD.reduced ? 'auto' : 'smooth', block: 'center' }), 200); } }
  }

  /* CONTACT */
  function contact() {
    const el = $('#office-map'); if (!el) return;
    const s = D.settings.office;
    if (!window.L) { makeMap(el, []); return; }
    const m = window.L.map(el, { scrollWheelZoom: false }).setView([s.lat, s.lng], 15);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap contributors' }).addTo(m);
    const ic = window.L.divIcon({ className: '', html: '<div class="pin"></div>', iconSize: [18, 18], iconAnchor: [9, 9] });
    window.L.marker([s.lat, s.lng], { icon: ic, alt: 'Foundrio office' }).addTo(m).bindPopup(`<div class="map-popup"><strong>Foundrio office</strong>${esc(D.settings.address)}</div>`);
  }

  /* ADMIN LEADS (production: behind Cloudflare Access, data from D1 + Brevo) */
  function admin() {
    const root = $('#admin-app'); if (!root) return;
    const leads = FD.store.get('fd_leads', []);
    const events = FD.store.get('fd_events', []);
    const views = events.filter(e => e.type === 'project_view');
    const projectTitle = slug => { const p = D.projects.find(x => x.slug === slug); return p ? p.title : slug; };
    const topViewed = Object.entries(views.reduce((o, e) => { o[e.project] = (o[e.project] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const activity = vid => { if (!vid) return '<small>No consent: anonymous only</small>'; const v = views.filter(e => e.vid === vid); if (!v.length) return '<small>No project views yet</small>'; const cats = {}; v.forEach(e => { cats[e.category] = (cats[e.category] || 0) + 1; }); return `<strong>${v.length} project view${v.length > 1 ? 's' : ''}</strong><small>${Object.entries(cats).map(([c, n]) => `${n} ${c.toLowerCase()}`).join(', ')}</small><small>${[...new Set(v.map(e => projectTitle(e.project)))].slice(0, 3).map(esc).join(' · ')}</small>`; };
    root.innerHTML = `
      <div class="admin-banner">${icon('shield')}<span>Demo view. In production this page sits behind <strong>Cloudflare Access</strong> (Google login), reads leads from <strong>D1</strong> and syncs marketing contacts to <strong>Brevo</strong>. Here it reads this browser's localStorage.</span></div>
      <div class="kpis" style="margin-top:1.5rem">
        <div class="kpi"><strong>${leads.length}</strong><span>Leads captured</span></div>
        <div class="kpi"><strong>${leads.filter(l => l.marketing).length}</strong><span>Opted in to marketing</span></div>
        <div class="kpi"><strong>${new Set(events.map(e => e.vid)).size}</strong><span>Consenting visitors tracked</span></div>
        <div class="kpi"><strong>${views.length}</strong><span>Project views</span></div>
      </div>
      <div class="row" style="justify-content:space-between;margin:2.5rem 0 1rem"><h2 class="h3">Leads</h2><div class="row"><button class="btn btn--sm" type="button" id="csv">${icon('download')}Export CSV</button><button class="btn btn--sm btn--ghost" type="button" id="wipe">Clear demo data</button></div></div>
      ${leads.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>Date</th><th>Contact</th><th>Form</th><th>Details</th><th>Source</th><th>Marketing</th><th>Activity</th></tr></thead><tbody>
        ${leads.map(l => `<tr><td>${new Date(l.t).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</td>
          <td><strong>${esc(l.name || '—')}</strong><small>${esc(l.phone || '')}</small><small>${esc(l.email || '')}</small></td>
          <td><span class="tag">${esc(l.form)}</span>${l.topic ? `<small>${esc(l.topic)}</small>` : ''}</td>
          <td>${l.project ? `<small>Project: ${esc(projectTitle(l.project))}</small>` : ''}${l.ptype ? `<small>${esc(l.ptype)}</small>` : ''}${l.location ? `<small>${esc(l.location)}</small>` : ''}${l.budget ? `<small>${esc(l.budget)}</small>` : ''}${l.katha ? `<small>${esc(l.katha)} katha</small>` : ''}${l.time ? `<small>${esc(l.time)}</small>` : ''}</td>
          <td>${l.utm ? `<span class="tag">${esc(l.utm.source || '')}</span><small>${esc(l.utm.campaign || '')}</small>` : '<span class="tag">direct</span>'}<small>${esc(l.page)}</small></td>
          <td>${l.marketing ? '<span class="tag tag--yes">Yes</span>' : '<span class="tag">No</span>'}</td>
          <td>${activity(l.vid)}</td></tr>`).join('')}
      </tbody></table></div>` : `<div class="empty"><p class="h3" style="margin-bottom:.5rem">No leads yet</p><p>Accept cookies, open a few projects, then submit any form on the site (try adding <code>?utm_source=facebook</code> to a URL first).</p></div>`}
      <h2 class="h3" style="margin:2.5rem 0 1rem">Most viewed projects</h2>
      ${topViewed.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>Project</th><th>Views</th></tr></thead><tbody>${topViewed.map(([s, n]) => `<tr><td><a href="project.html?slug=${esc(s)}">${esc(projectTitle(s))}</a></td><td>${n}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">No project views recorded yet (views are only recorded after cookie consent).</p>'}`;
    $('#csv') && $('#csv').addEventListener('click', () => {
      const cols = ['t', 'form', 'topic', 'name', 'phone', 'email', 'ptype', 'location', 'budget', 'project', 'marketing', 'page'];
      const csv = [cols.join(',')].concat(leads.map(l => cols.map(c => `"${String(c === 't' ? new Date(l.t).toISOString() : (l[c] == null ? '' : l[c])).replace(/"/g, '""')}"`).join(','))).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'foundrio-leads.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('#wipe') && $('#wipe').addEventListener('click', () => { ['fd_leads', 'fd_events', 'fd_vid', 'fd_consent', 'fd_utm', 'fd_exit_seen'].forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }); location.reload(); });
  }

  const PAGES = { home, about, service, projects, project, team, contact, admin };
  function run() {
    const key = document.body.dataset.render;
    if (PAGES[key]) PAGES[key]();
    FD.reveal(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
