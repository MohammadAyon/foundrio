/* Foundrio demo — shared site chrome and lead capture.
   In production (plan phase 4–5) the header/footer are rendered by Astro and
   forms post to Cloudflare Pages Functions (/api/lead, /api/track). In this demo
   leads and events are kept in localStorage so the admin "Leads" page can show them. */
(function () {
  'use strict';
  const D = window.FDATA;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: demo still works */ } }
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pageFile = () => (location.pathname.split('/').pop() || 'index.html');

  /* Icons (Lucide-style strokes) */
  const I = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowUR: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>', chevL: '<path d="m15 18-6-6 6-6"/>', chevR: '<path d="m9 18 6-6-6-6"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>', close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/>',
    pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 10.5c.4 1.7 2 3.6 4.5 4.5l1.2-1.2 1.8.8-.3 1.4c-2.8.2-6.8-3.2-6.9-6.2l1.3-.4.7 1.7z" fill="currentColor" stroke="none"/>',
    messenger: '<path d="M12 2.5c-5.3 0-9.5 3.9-9.5 8.8 0 2.8 1.4 5.2 3.5 6.8v3.4l3.2-1.8c.9.3 1.8.4 2.8.4 5.3 0 9.5-3.9 9.5-8.8S17.3 2.5 12 2.5z"/><path d="m7 13.5 3.2-3.4 2.3 2.3 4.5-2.4-3.2 3.4-2.3-2.3z" fill="currentColor"/>',
    download: '<path d="M12 15V3"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    map: '<path d="M14.1 5.6a2 2 0 0 0 1.8 0l3.7-1.9A1 1 0 0 1 21 4.6v12.8a1 1 0 0 1-.6.9l-4.5 2.3a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.7 1.9A1 1 0 0 1 3 19.4V6.6a1 1 0 0 1 .6-.9l4.5-2.3a2 2 0 0 1 1.8 0z"/><path d="M15 5.8v15M9 3.2v15"/>',
    play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    youtube: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    area: '<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M9 21V9"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2 6.4-6.4 2 2-6.4z"/>',
    road: '<path d="M4 20 8 4M16 4l4 16M12 5v2M12 11v2M12 17v2"/>',
    floors: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h6M9 13h6M9 17h6"/>',
    units: '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    layers: '<path d="M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8Z"/><path d="m22 17.6-9.2 4.2a2 2 0 0 1-1.6 0L2 17.6"/><path d="m22 12.6-9.2 4.2a2 2 0 0 1-1.6 0L2 12.6"/>',
    car: '<path d="M19 17h2v-5l-2.5-5h-13L3 12v5h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    land: '<path d="M2 20h20"/><path d="m4 20 5-9 4 6 3-4 4 7"/><circle cx="17" cy="6" r="2"/>'
  };
  const icon = (n, cls) => `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  const arrow = () => icon('arrow', 'i-arrow');

  /* Logo mark, rebuilt as vectors from logo/logo.jpg */
  const MARK = '<svg class="brand__mark" viewBox="0 0 270 271" aria-hidden="true"><g fill="currentColor"><rect x="48" y="0" width="222" height="32"/><rect x="247" y="32" width="23" height="16"/><rect x="95" y="48" width="175" height="32"/><rect x="95" y="80" width="34" height="16"/><rect x="95" y="96" width="152" height="31"/><rect x="214" y="127" width="33" height="16"/><rect x="95" y="143" width="152" height="33"/><rect x="0" y="0" width="33" height="238"/><rect x="48" y="32" width="34" height="206"/><rect x="95" y="176" width="34" height="95"/><rect x="0" y="238" width="82" height="33"/></g></svg>';
  // The logo lockup stays in English in both languages (translate="no"); only its accessible name is translated.
  const brand = () => `<a class="brand" href="index.html" aria-label="Foundrio Design &amp; Consultant, home">${MARK}<span translate="no"><span class="brand__name">FOUNDRIO</span><span class="brand__tag">Design &amp; Consultant</span></span></a>`;
  // English / বাংলা switch (see i18n.js). Labels stay as-is in both languages.
  const LANG = (window.FDI18N && window.FDI18N.lang) || 'en';
  const langSwitch = () => `<div class="lang-switch" role="group" aria-label="Language / ভাষা" translate="no">
      <button type="button" data-lang="en" lang="en" aria-pressed="${LANG === 'en'}" aria-label="English">EN</button>
      <button type="button" data-lang="bn" lang="bn" aria-pressed="${LANG === 'bn'}" aria-label="বাংলা">বাং</button></div>`;

  /* Header */
  const NAV = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'about.html', label: 'About', key: 'about' },
    { label: 'Services', key: 'services', menu: D.lines.map(l => ({ href: l.page, label: l.title, text: l.tagline, key: 'services-' + l.slug })) },
    { href: 'projects.html', label: 'Projects', key: 'projects' },
    { href: 'team.html', label: 'Team', key: 'team' },
    { href: D.settings.farUrl, label: 'FAR Calculator', key: 'far', external: true },
    { href: 'contact.html', label: 'Contact', key: 'contact' }
  ];
  const ext = item => item.external ? ` target="_blank" rel="noopener" data-track="far_calculator"` : '';
  function header(active) {
    const isActive = item => item.key === active || (item.menu && item.menu.some(m => m.key === active)) || (active === 'project' && item.key === 'projects');
    const links = NAV.map(item => item.menu
      ? `<li class="has-menu"><button type="button" aria-haspopup="true" ${isActive(item) ? 'aria-current="page"' : ''}>${item.label}${icon('chevDown')}</button><div class="submenu">${item.menu.map(m => `<a href="${m.href}"><strong>${m.label}</strong><span>${esc(m.text)}</span></a>`).join('')}</div></li>`
      : `<li><a href="${item.href}"${ext(item)} ${isActive(item) ? 'aria-current="page"' : ''}>${item.label}${item.external ? icon('arrowUR') + '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a></li>`).join('');
    const drawerLinks = NAV.map(item => item.menu
      ? `<a href="${item.menu[0].href}" ${isActive(item) ? 'aria-current="page"' : ''}>${item.label}</a>` + item.menu.map(m => `<a class="sub" href="${m.href}" ${m.key === active ? 'aria-current="page"' : ''}>${m.label}</a>`).join('')
      : `<a href="${item.href}"${ext(item)} ${isActive(item) ? 'aria-current="page"' : ''}>${item.label}${item.external ? ' ↗' : ''}</a>`).join('');
    return `<header class="site-header"><div class="container nav">${brand()}
      <nav aria-label="Main"><ul class="nav__links">${links}</ul></nav>
      <div class="nav__actions">
        ${langSwitch()}
        <a class="nav__login" href="${D.settings.loginUrl}" target="_blank" rel="noopener">${icon('login')}Login</a>
        <button class="btn btn--sm" type="button" data-open="enquiry">Start a project${arrow()}</button>
        <button class="icon-btn nav__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer" data-drawer-open>${icon('menu')}</button>
      </div></div></header>
      <div class="drawer" id="drawer" aria-hidden="true"><div class="drawer__scrim" data-drawer-close></div>
        <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
          <div class="drawer__top">${brand()}<button class="icon-btn" type="button" aria-label="Close menu" data-drawer-close>${icon('close')}</button></div>
          <nav aria-label="Mobile">${drawerLinks}<a class="sub" href="${D.settings.loginUrl}" target="_blank" rel="noopener">Login (staff)</a></nav>
          <div class="drawer__lang">${langSwitch()}</div>
          <button class="btn btn--block" type="button" data-open="enquiry">Start a project${arrow()}</button>
          <a class="btn btn--ghost btn--block" href="tel:${D.settings.phoneHref}">${icon('phone')}Call ${esc(D.settings.phone)}</a>
        </div></div>`;
  }

  function footer() {
    const s = D.settings;
    return `<footer class="site-footer on-dark"><div class="container">
      <div class="footer-top">
        <div>${brand()}<p style="margin-top:1.25rem;max-width:26rem">Architecture, development and engineering in Bangladesh, from the first plot check to handover.</p>
          <form class="newsletter" data-form-inline="newsletter" novalidate>
            <label class="sr-only" for="nl-email">Email for market updates</label>
            <div class="inline"><input id="nl-email" name="email" type="email" placeholder="Email for market updates" autocomplete="email" required><button class="btn btn--bronze" type="submit">Subscribe</button></div>
            <label class="check"><input type="checkbox" name="marketing" required> I agree to receive project and market updates from Foundrio. Unsubscribe anytime.</label>
          </form></div>
        <div><h2>Services</h2><ul>${D.lines.map(l => `<li><a href="${l.page}">${l.title}</a></li>`).join('')}<li><a href="${s.farUrl}" target="_blank" rel="noopener" data-track="far_calculator">Free FAR calculator ↗</a></li><li><a href="#" data-open="landowner">Develop my land</a></li><li><a href="#" data-open="guide">Construction cost guide</a></li></ul></div>
        <div><h2>Company</h2><ul><li><a href="about.html">About</a></li><li><a href="projects.html">Projects</a></li><li><a href="team.html">Team</a></li><li><a href="contact.html?topic=careers">Careers</a></li><li><a href="${s.loginUrl}" target="_blank" rel="noopener">Staff login</a></li></ul></div>
        <div><h2>Contact</h2><ul>
          <li><a href="tel:${s.phoneHref}">${esc(s.phone)}</a></li>
          <li><a href="mailto:${s.email}">${esc(s.email)}</a></li>
          <li><a href="https://wa.me/${s.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
          <li><p>${esc(s.address)}</p></li></ul>
          <div class="socials" style="margin-top:1.25rem">${[['facebook', 'Facebook'], ['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['youtube', 'YouTube']].map(([n, label]) => `<a href="${s.socials[n]}" aria-label="Foundrio on ${label}" style="border-color:#4A4A4A;color:#fff">${icon(n)}</a>`).join('')}</div></div>
      </div>
      <div class="footer-bottom"><span>© <span data-year></span> ${esc(s.name)}. Demo build: all content is placeholder.</span>
        <span class="footer-links"><a href="privacy.html">Privacy policy</a><a href="#" data-cookie-settings>Cookie settings</a><a href="admin-leads.html">Leads dashboard (demo)</a></span></div>
    </div></footer>`;
  }

  function fab() {
    const s = D.settings;
    return `<div class="fab" aria-label="Quick contact">
      <a class="wa" href="https://wa.me/${s.whatsapp}?text=${encodeURIComponent('Hello Foundrio, I would like to discuss a project.')}" target="_blank" rel="noopener" data-tip="WhatsApp us" aria-label="Chat on WhatsApp" data-track="whatsapp">${icon('whatsapp')}</a>
      <a class="ms" href="https://m.me/${s.messenger}" target="_blank" rel="noopener" data-tip="Messenger" aria-label="Chat on Messenger" data-track="messenger">${icon('messenger')}</a>
      <a class="call" href="tel:${s.phoneHref}" data-tip="Call ${esc(s.phone)}" aria-label="Call Foundrio" data-track="call">${icon('phone')}</a></div>`;
  }

  function cookieBanner() {
    return `<section class="cookie" role="region" aria-label="Cookie consent">
      <h2>Your privacy</h2>
      <p>We use cookie-free analytics for everyone. With your permission we also use cookies for Google Analytics and the Meta Pixel to improve our ads. See our <a href="privacy.html">privacy policy</a>.</p>
      <div class="row"><button class="btn btn--sm" type="button" data-consent="accepted">Accept all</button><button class="btn btn--sm btn--ghost" type="button" data-consent="rejected">Only essential</button></div></section>`;
  }

  /* Toast */
  let toastTimer;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('is-on'), 3800);
  }

  /* Consent, visitor ID, events, UTM (plan: "Visitor tracking and lead capture") */
  const consent = () => store.get('fd_consent', null);
  function visitorId() {
    if (consent() !== 'accepted') return null;
    let id = store.get('fd_vid', null);
    if (!id) { id = 'v_' + Math.random().toString(36).slice(2, 10); store.set('fd_vid', id); }
    return id;
  }
  function track(type, data) {
    if (consent() !== 'accepted') return;
    const ev = store.get('fd_events', []);
    ev.push(Object.assign({ vid: visitorId(), type, page: pageFile(), t: Date.now() }, data || {}));
    store.set('fd_events', ev.slice(-800));
  }
  (function captureUtm() {
    const q = new URLSearchParams(location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign'].reduce((o, k) => { if (q.get(k)) o[k.replace('utm_', '')] = q.get(k); return o; }, {});
    if (Object.keys(utm).length && !store.get('fd_utm', null)) store.set('fd_utm', utm);
  })();
  function setConsent(v) {
    store.set('fd_consent', v);
    $('.cookie') && $('.cookie').classList.remove('is-open');
    document.body.classList.remove('has-cookie');
    if (v === 'accepted') { visitorId(); track('pageview'); toast('Analytics on. In production GTM, GA4 and the Meta Pixel would load now.'); }
    else toast('Only essential, cookie-free analytics will run.');
  }

  /* Forms */
  const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const FORMS = {
    enquiry: {
      title: 'Start a project', intro: 'Tell us about your plot or building. An architect will call you within one working day.', submit: 'Send enquiry',
      success: ['Thank you, we have your enquiry.', 'An architect will call you within one working day. A copy is on its way to your email.'],
      fields: [
        { name: 'topic', label: 'Enquiry about', type: 'select', options: ['New project', 'Careers', 'General question'], required: true, routed: true },
        { row: [{ name: 'name', label: 'Full name', type: 'text', required: true, auto: 'name' }, { name: 'phone', label: 'Phone', type: 'tel', required: true, auto: 'tel', placeholder: '01XXXXXXXXX' }] },
        { row: [{ name: 'email', label: 'Email', type: 'email', auto: 'email' }, { name: 'ptype', label: 'Project type', type: 'select', options: D.categories, required: true }] },
        { row: [{ name: 'location', label: 'Plot location', type: 'text', placeholder: 'Area, block or road' }, { name: 'budget', label: 'Budget range', type: 'select', options: D.budgets }] },
        { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Plot size, road width, number of floors, timeline…' }
      ]
    },
    brochure: {
      title: 'Download the brochure', intro: 'We will email you a private download link. The file is never linked from this page.', submit: 'Email me the link',
      success: ['Check your inbox.', 'We have sent a download link that expires in 7 days.'],
      fields: [{ name: 'name', label: 'Full name', type: 'text', required: true, auto: 'name' }, { row: [{ name: 'email', label: 'Email', type: 'email', required: true, auto: 'email' }, { name: 'phone', label: 'Phone', type: 'tel', required: true, auto: 'tel', placeholder: '01XXXXXXXXX' }] }]
    },
    guide: {
      title: 'Construction cost guide, Dhaka 2026', intro: 'Rates per sq ft by building type, a sample budget and the approval fees to plan for. Free, sent by email.', submit: 'Email me the guide',
      success: ['The guide is on its way.', 'Check your inbox for a download link (valid for 7 days).'],
      fields: [{ name: 'name', label: 'Full name', type: 'text', required: true, auto: 'name' }, { row: [{ name: 'email', label: 'Email', type: 'email', required: true, auto: 'email' }, { name: 'phone', label: 'Phone', type: 'tel', required: true, auto: 'tel', placeholder: '01XXXXXXXXX' }] }]
    },
    landowner: {
      title: 'Develop my land', intro: 'Own land in Dhaka? We assess it for joint-venture development at no cost and show you the buildable area and your share.', submit: 'Request a land assessment',
      success: ['Thank you.', 'Our developments team will call you within two working days to arrange a site visit.'],
      fields: [
        { row: [{ name: 'name', label: 'Full name', type: 'text', required: true, auto: 'name' }, { name: 'phone', label: 'Phone', type: 'tel', required: true, auto: 'tel', placeholder: '01XXXXXXXXX' }] },
        { name: 'location', label: 'Land location', type: 'text', required: true, placeholder: 'Area, block, road' },
        { row: [{ name: 'katha', label: 'Land size (katha)', type: 'number', placeholder: 'e.g. 5' }, { name: 'road', label: 'Front road width (ft)', type: 'number', placeholder: 'e.g. 30' }] },
        { name: 'message', label: 'Anything else?', type: 'textarea', placeholder: 'Ownership, existing building, timing…' }
      ]
    },
    callback: {
      title: 'Request a call-back', intro: 'Leave your number and a good time. We call back the same working day.', submit: 'Call me back',
      success: ['Thanks, we will call you.', 'Expect a call in the time slot you picked.'],
      fields: [{ row: [{ name: 'phone', label: 'Phone', type: 'tel', required: true, auto: 'tel', placeholder: '01XXXXXXXXX' }, { name: 'time', label: 'Best time', type: 'select', options: ['Morning (10–12)', 'Afternoon (12–4)', 'Evening (4–7)'], required: true }] }],
      compact: true
    }
  };
  let fid = 0;
  function fieldHTML(f, ctx) {
    const id = 'f' + (++fid) + '-' + f.name;
    const req = f.required ? 'required' : '';
    const lab = `<label for="${id}">${f.label}${f.required ? '' : ' <span class="opt">(optional)</span>'}</label>`;
    let input;
    if (f.type === 'select') {
      const pre = f.name === 'topic' && ctx.topic ? ctx.topic : (f.name === 'ptype' && ctx.ptype ? ctx.ptype : '');
      input = `<select id="${id}" name="${f.name}" ${req}><option value="">Select…</option>${f.options.map(o => `<option ${o === pre ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    } else if (f.type === 'textarea') {
      input = `<textarea id="${id}" name="${f.name}" placeholder="${esc(f.placeholder || '')}" ${req}></textarea>`;
    } else {
      input = `<input id="${id}" name="${f.name}" type="${f.type}" ${f.type === 'number' ? 'min="0" step="any"' : ''} placeholder="${esc(f.placeholder || '')}" ${f.auto ? `autocomplete="${f.auto}"` : ''} ${req}>`;
    }
    return `<div class="field">${lab}${input}</div>`;
  }
  function formHTML(key, ctx) {
    ctx = ctx || {};
    const F = FORMS[key];
    const body = F.fields.map(f => f.row ? `<div class="form__row">${f.row.map(x => fieldHTML(x, ctx)).join('')}</div>` : fieldHTML(f, ctx)).join('');
    const projectNote = ctx.project ? `<div class="form-context">${icon('file')}<span>About: <strong>${esc(ctx.project.title)}</strong></span></div><input type="hidden" name="project" value="${esc(ctx.project.slug)}">` : '';
    return `<form class="form" data-form-key="${key}" novalidate>${projectNote}${body}
      <label class="check"><input type="checkbox" name="marketing"> I agree to receive project and market updates from Foundrio (optional).</label>
      ${F.compact ? '' : `<div class="turnstile" aria-label="Spam protection">${icon('shield')}<span>Protected by Cloudflare Turnstile (demo placeholder)</span></div>`}
      <div class="form__foot"><button class="btn" type="submit">${F.submit}${arrow()}</button><p class="form__note">We use your details only to reply. <a href="privacy.html">Privacy policy</a>.</p></div></form>`;
  }
  function validate(form) {
    let ok = true;
    const oldSummary = $('.form-errors', form); if (oldSummary) oldSummary.remove();
    $$('.field', form).forEach(fd => {
      fd.classList.remove('has-error'); const old = $('.field__error', fd); if (old) old.remove();
      const el = $('input,select,textarea', fd); if (!el) return;
      el.removeAttribute('aria-invalid');
      const v = el.value.trim(); let msg = '';
      const lab = form.querySelector(`label[for="${el.id}"]`);
      const what = lab ? lab.childNodes[0].textContent.trim().toLowerCase() : 'this field';
      if (el.required && !v) msg = el.tagName === 'SELECT' ? `Choose ${/^(enquiry|best)/.test(what) ? 'an option' : 'a ' + what}.` : `Enter your ${what}.`;
      else if (v && el.type === 'tel' && !BD_PHONE.test(v.replace(/[\s-]/g, ''))) msg = 'Enter a Bangladeshi mobile number, e.g. 01712345678.';
      else if (v && el.type === 'email' && !EMAIL.test(v)) msg = 'Enter a valid email address.';
      if (msg) {
        ok = false; fd.classList.add('has-error'); el.setAttribute('aria-invalid', 'true');
        const e = document.createElement('p'); e.className = 'field__error'; e.id = el.id + '-err'; e.textContent = msg; fd.appendChild(e); el.setAttribute('aria-describedby', e.id);
      }
    });
    if (!ok) {
      const bad = $$('[aria-invalid="true"]', form);
      if (bad.length > 1) {
        // 2+ errors: focusable summary at the top, each item linked to its field; inline errors stay
        const items = bad.map(el => { const lab = form.querySelector(`label[for="${el.id}"]`); const name = lab ? lab.childNodes[0].textContent.trim() : el.name; return `<li><a href="#${el.id}">${esc(name)}: ${esc($('#' + el.id + '-err', form).textContent)}</a></li>`; }).join('');
        form.insertAdjacentHTML('afterbegin', `<div class="form-errors" role="alert" tabindex="-1"><h3>Please fix ${bad.length} problems</h3><ul>${items}</ul></div>`);
        const sum = $('.form-errors', form);
        sum.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const t = form.querySelector(a.getAttribute('href')); t && t.focus(); });
        sum.focus();
      } else bad[0].focus();
    }
    return ok;
  }
  function saveLead(lead) {
    const leads = store.get('fd_leads', []);
    leads.unshift(Object.assign({ id: 'L' + Date.now().toString(36), vid: visitorId(), utm: store.get('fd_utm', null), page: pageFile(), t: Date.now() }, lead));
    store.set('fd_leads', leads.slice(0, 300));
  }
  function successHTML(key) {
    const [h, p] = FORMS[key].success;
    return `<div class="success" role="status">${`<span class="success__icon">${icon('check')}</span>`}<h3>${h}</h3><p class="muted">${p}</p><p class="small muted">Demo: this lead is stored in your browser and appears on the <a href="admin-leads.html">leads dashboard</a>.</p></div>`;
  }
  function bindForm(form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate(form)) return;
      const key = form.dataset.formKey;
      const data = Object.fromEntries(new FormData(form).entries());
      data.marketing = !!form.querySelector('[name="marketing"]:checked');
      const btn = form.querySelector('button[type="submit"]'); btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
      setTimeout(() => {
        saveLead(Object.assign({ form: key }, data));
        track('lead', { form: key, project: data.project || null });
        form.outerHTML = successHTML(key);
      }, 700);
    });
    form.addEventListener('input', e => { const fd = e.target.closest('.field.has-error'); if (fd) { fd.classList.remove('has-error'); const m = $('.field__error', fd); m && m.remove(); e.target.removeAttribute('aria-invalid'); } }, { once: false });
    let started = false;
    form.addEventListener('focusin', () => { if (!started) { started = true; track('form_start', { form: form.dataset.formKey }); } });
  }
  function mountForm(el, key, ctx) { el.innerHTML = formHTML(key, ctx); bindForm($('form', el)); }

  /* Modal */
  let modal;
  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('dialog'); modal.className = 'modal'; modal.setAttribute('aria-labelledby', 'modal-title');
    modal.innerHTML = `<button class="icon-btn modal__close" type="button" aria-label="Close" data-modal-close>${icon('close')}</button><div class="modal__inner"></div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-modal-close]')) modal.close(); });
    return modal;
  }
  function open(key, ctx) {
    const m = ensureModal(), F = FORMS[key]; if (!F) return;
    $('.modal__inner', m).innerHTML = `<div class="stack-sm"><span class="eyebrow">${key === 'brochure' || key === 'guide' ? 'Free download' : key === 'landowner' ? 'Landowners' : 'Contact'}</span><h2 id="modal-title">${F.title}</h2><p class="muted">${F.intro}</p></div><div data-mount></div>`;
    mountForm($('[data-mount]', m), key, ctx || {});
    if (typeof m.showModal === 'function') m.showModal(); else m.setAttribute('open', '');
    const first = $('input,select,textarea', m); first && setTimeout(() => first.focus(), 60);
    track('modal_open', { form: key, project: ctx && ctx.project ? ctx.project.slug : null });
  }

  /* Lightbox */
  function lightbox(items, index) {
    let lb = $('dialog.lightbox');
    if (!lb) {
      lb = document.createElement('dialog'); lb.className = 'lightbox'; lb.setAttribute('aria-label', 'Image viewer');
      lb.innerHTML = `<button class="icon-btn lightbox__close" type="button" aria-label="Close">${icon('close')}</button><button class="icon-btn lightbox__prev" type="button" aria-label="Previous image">${icon('chevL')}</button><button class="icon-btn lightbox__next" type="button" aria-label="Next image">${icon('chevR')}</button><div class="lightbox__stage"></div><p class="lightbox__cap"></p>`;
      document.body.appendChild(lb);
      lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lb._go(1); if (e.key === 'ArrowLeft') lb._go(-1); });
      $('.lightbox__close', lb).onclick = () => lb.close();
      $('.lightbox__prev', lb).onclick = () => lb._go(-1);
      $('.lightbox__next', lb).onclick = () => lb._go(1);
    }
    let i = index;
    lb._go = d => { i = (i + d + lb._items.length) % lb._items.length; render(); };
    lb._items = items;
    function render() { const it = lb._items[i]; $('.lightbox__stage', lb).innerHTML = it.svg; $('.lightbox__cap', lb).innerHTML = `${esc(it.caption)} <small>${esc(it.credit)} · ${i + 1} / ${lb._items.length}</small>`; }
    render();
    lb.showModal ? lb.showModal() : lb.setAttribute('open', '');
  }

  /* Drawer */
  function bindDrawer() {
    const dr = $('#drawer'), openBtn = $('[data-drawer-open]');
    const set = on => { dr.classList.toggle('is-open', on); dr.setAttribute('aria-hidden', String(!on)); openBtn.setAttribute('aria-expanded', String(on)); document.body.style.overflow = on ? 'hidden' : ''; if (on) $('[data-drawer-close].icon-btn', dr).focus(); else openBtn.focus(); };
    openBtn.addEventListener('click', () => set(true));
    $$('[data-drawer-close]', dr).forEach(b => b.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dr.classList.contains('is-open')) set(false); });
    $$('a, [data-open]', dr).forEach(a => a.addEventListener('click', () => { if (dr.classList.contains('is-open')) { dr.classList.remove('is-open'); dr.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; } }));
  }

  /* Reveal */
  function reveal(root) {
    const els = $$('[data-reveal]:not(.is-in)', root);
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(e => io.observe(e));
  }

  /* Exit intent: shown at most once per visitor, desktop only */
  function exitIntent() {
    if (store.get('fd_exit_seen', false) || !window.matchMedia('(pointer: fine)').matches) return;
    const start = Date.now();
    document.addEventListener('mouseout', function h(e) {
      if (e.relatedTarget || e.clientY > 0 || Date.now() - start < 12000) return;
      if ((modal && modal.open) || $('dialog[open]')) return;
      store.set('fd_exit_seen', true); document.removeEventListener('mouseout', h);
      open('guide', {});
    });
  }

  /* Boot */
  function boot() {
    document.documentElement.classList.add('js');
    const page = document.body.dataset.page || '';
    const h = $('#site-header'); if (h) h.outerHTML = header(page);
    const f = $('#site-footer'); if (f) f.outerHTML = footer();
    // Cookie banner goes first in tab order (right after the skip link) so it can't sit on top of a focused control unseen.
    const skip = $('.skip-link');
    if (skip) skip.insertAdjacentHTML('afterend', cookieBanner()); else document.body.insertAdjacentHTML('afterbegin', cookieBanner());
    document.body.insertAdjacentHTML('beforeend', fab());
    $$('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });
    // Every link to the FAR calculator reads its URL from Site Settings and opens in a new tab.
    $$('[data-far]').forEach(a => { a.href = D.settings.farUrl; a.target = '_blank'; a.rel = 'noopener'; a.dataset.track = 'far_calculator'; });
    bindDrawer();

    document.addEventListener('click', e => {
      const o = e.target.closest('[data-open]');
      if (o) { e.preventDefault(); const slug = o.dataset.project; open(o.dataset.open, { project: slug ? D.projects.find(p => p.slug === slug) : null, topic: o.dataset.topic }); return; }
      const lg = e.target.closest('[data-lang]'); if (lg) { if (lg.dataset.lang !== LANG && window.FDI18N) window.FDI18N.set(lg.dataset.lang); return; }
      const c = e.target.closest('[data-consent]'); if (c) { setConsent(c.dataset.consent); return; }
      const cs = e.target.closest('[data-cookie-settings]'); if (cs) { e.preventDefault(); $('.cookie').classList.add('is-open'); document.body.classList.add('has-cookie'); return; }
      const t = e.target.closest('[data-track]'); if (t) track('click_' + t.dataset.track);
    });

    $$('form[data-form-inline="newsletter"]').forEach(form => form.addEventListener('submit', e => {
      e.preventDefault();
      const email = form.email.value.trim(), ok = EMAIL.test(email), agreed = form.marketing.checked;
      if (!ok) { toast('Enter a valid email address.'); form.email.focus(); return; }
      if (!agreed) { toast('Please tick the box to agree to receive updates.'); form.marketing.focus(); return; }
      saveLead({ form: 'newsletter', email, marketing: true }); track('lead', { form: 'newsletter' });
      form.innerHTML = '<p style="color:#E2C7B4">Subscribed. Check your inbox to confirm.</p>';
    }));

    $$('[data-form]').forEach(el => mountForm(el, el.dataset.form, { topic: new URLSearchParams(location.search).get('topic') === 'careers' ? 'Careers' : '' }));

    if (consent() === null) setTimeout(() => { $('.cookie').classList.add('is-open'); document.body.classList.add('has-cookie'); }, 900);
    else track('pageview');

    reveal(document);
    exitIntent();
  }

  window.FD = { $, $$, esc, icon, arrow, store, track, open, toast, lightbox, reveal, mountForm, MARK, reduced, data: D };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
