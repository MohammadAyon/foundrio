/* Shared chrome + motion for the Foundrio redesign prototype.
   Loaded on every page after data.js. Renders header/footer into [data-header]/[data-footer],
   then wires: hide-on-scroll header, mobile sheet, Lenis smooth scroll, scroll reveals,
   and the card→project-hero view transition. */
(function () {
  'use strict';

  // Contact details, taken from the current foundrio-bd.com site (footer and contact block), 2026-12-13.
  // WhatsApp uses the same number: confirm that number is on WhatsApp before launch.
  var S = window.SITE = {
    email: 'foundriodesign@foundrio-bd.com',
    phone: '01813-366009', phoneHref: '+8801813366009',
    whatsapp: '8801813366009',
    address: 'House 21, Road 17, Banani C/A, Dhaka 1213',
    mapUrl: 'https://maps.app.goo.gl/4uxqcrkVVrSUff5f6',
    farUrl: 'https://far-calculator.foundrio-bd.com/',
    loginUrl: 'https://managements.foundrio-bd.com',
    facebook: 'https://www.facebook.com/foundrio.bd',
    /* Client reviews: REAL quotes only, with the client's permission. Empty = the home page shows marked placeholders.
       { quote: '…', name: 'Client name', role: 'Landowner, Aftabnagar', project: 'matuail-residence', video: 'https://…' (optional) } */
    reviews: [],
    rating: null,          // e.g. { score: '4.9', count: 37, source: 'Google', url: 'https://…' }, verified only
    /* Extra numbers for the home strip, verified only. The strip already shows counts worked out from the project data. */
    stats: []              // e.g. { value: '12', label: 'Years in practice' }
  };

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // ---------- helpers ----------
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var P = 'assets/img/p/';
  /* img(['file', w, h], {sizes, eager, cls, alt}) → <img> with 900w/1800w srcset */
  function img(im, o) {
    o = o || {};
    var f = im[0], w = im[1], h = im[2];
    var sw = Math.min(w, 900), sh = Math.round(h * sw / w);
    return '<img src="' + P + f + '-s.webp" srcset="' + P + f + '-s.webp ' + sw + 'w, ' + P + f + '.webp ' + Math.min(w, 1800) + 'w"' +
      ' sizes="' + (o.sizes || '100vw') + '" width="' + sw + '" height="' + sh + '"' +
      ' alt="' + esc(o.alt || '') + '"' + (o.cls ? ' class="' + o.cls + '"' : '') +
      (o.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  var url = function (p) { return 'project.html?p=' + encodeURIComponent(p.slug); };
  var alt = function (p) { return p.name + (p.location ? ', ' + p.location : ''); };
  /* Link into the FAR calculator; it restores ?b= block, a= area, u= unit, r= road ft, o= use from the URL. */
  function farLink(o) {
    var q = new URLSearchParams();
    o = o || {};
    if (o.block) q.set('b', o.block);
    if (o.area) { q.set('a', o.area); q.set('u', o.unit || 'katha'); }
    if (o.road) q.set('r', o.road);
    if (o.use) q.set('o', o.use);
    q.set('utm_source', 'website'); q.set('utm_medium', o.from || 'site');
    return S.farUrl + '?' + q.toString();
  }
  var katha = function (site) { var m = /([\d.]+)\s*katha/i.exec(site || ''); return m ? parseFloat(m[1]) : null; };
  window.F = { esc: esc, img: img, url: url, alt: alt, reduce: reduce, farLink: farLink, katha: katha };

  // ---------- header + footer ----------
  var MARK = '<svg viewBox="0 0 270 271" aria-hidden="true"><g fill="#B88B6D"><rect x="48" y="0" width="222" height="32"/><rect x="247" y="32" width="23" height="16"/><rect x="95" y="48" width="175" height="32"/><rect x="95" y="80" width="34" height="16"/><rect x="95" y="96" width="152" height="31"/><rect x="214" y="127" width="33" height="16"/><rect x="95" y="143" width="152" height="33"/><rect x="0" y="0" width="33" height="238"/><rect x="48" y="32" width="34" height="206"/><rect x="95" y="176" width="34" height="95"/><rect x="0" y="238" width="82" height="33"/></g></svg>';
  var page = document.body.getAttribute('data-page');
  var cur = function (n) { return page === n ? ' aria-current="page"' : ''; };
  var hdEl = document.querySelector('[data-header]');
  if (hdEl) {
    hdEl.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="hd' + (page === 'home' ? ' hd--over' : '') + '" data-hd>' +
        '<a class="brand" href="index.html" aria-label="Foundrio, home">' + MARK +
          '<span class="brand__word"><span class="brand__name">FOUNDRIO</span><span class="brand__sub">DESIGN &amp; CONSULTANT</span></span></a>' +
        '<nav class="nav" aria-label="Main">' +
          '<a href="projects.html"' + cur('projects') + '>Projects</a>' +
          '<a href="services.html"' + cur('services') + '>Services</a>' +
          '<a href="about.html"' + cur('about') + '>About</a>' +
          '<a href="contact.html"' + cur('contact') + '>Contact</a>' +
          '<a href="' + farLink({ from: 'nav' }) + '" target="_blank" rel="noopener">FAR Calculator <span class="arrow arrow--ne" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span></a>' +
          '<a class="nav__cta" href="contact.html" data-enq="design"' + cur('contact') + '>Start a project</a>' +
        '</nav>' +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet" data-menu><span></span><span></span><b class="sr-only">Menu</b></button>' +
      '</header>' +
      '<div class="sheet" id="sheet" data-sheet>' +
        '<a href="projects.html">Projects</a><a href="services.html">Services</a><a href="about.html">About</a><a href="team.html">Team</a><a href="contact.html">Contact</a>' +
        '<a href="' + farLink({ from: 'menu' }) + '" target="_blank" rel="noopener">FAR Calculator ↗</a>' +
        '<div class="sheet__foot"><a href="tel:' + S.phoneHref + '">Call</a><a href="https://wa.me/' + S.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:' + S.email + '">Email</a></div>' +
      '</div>';
  }
  var ftEl = document.querySelector('[data-footer]');
  if (ftEl) {
    ftEl.outerHTML =
      '<footer class="ft" id="contact"><div class="wrap">' +
        '<p class="label rv">Have a plot or a project in mind?</p>' +
        '<a class="ft__big rv" href="contact.html" data-enq="design" style="--d:.08s">Start a project <span class="arrow" aria-hidden="true">→</span></a>' +
        '<div class="ft__grid">' +
          '<div><span class="label">Services</span><a href="services.html#design">Design</a><a href="services.html#engineering">Engineering</a><a href="services.html#developments">Developments</a>' +
            '<a href="' + farLink({ from: 'footer' }) + '" target="_blank" rel="noopener">Free FAR calculator ↗</a></div>' +
          '<div><span class="label">Company</span><a href="projects.html">Projects</a><a href="about.html">About</a><a href="team.html">Team</a><a href="team.html#careers">Careers</a><a href="contact.html">Contact</a></div>' +
          '<div><span class="label">Talk</span><a href="tel:' + S.phoneHref + '">' + S.phone + '</a><a href="https://wa.me/' + S.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:' + S.email + '">' + S.email + '</a></div>' +
          '<div><span class="label">Visit</span><a href="' + S.mapUrl + '" target="_blank" rel="noopener">' + S.address + ' ↗</a><a href="' + S.facebook + '" target="_blank" rel="noopener">Facebook ↗</a></div>' +
        '</div>' +
        '<div class="ft__base"><span>© ' + new Date().getFullYear() + ' Foundrio Design &amp; Consultant</span>' +
          '<nav aria-label="Footer"><a href="privacy.html">Privacy policy</a><a href="' + S.loginUrl + '" target="_blank" rel="noopener">Staff login</a><a href="admin-leads.html">Leads (staff)</a></nav></div>' +
      '</div></footer>';
  }

  // ---------- smooth scroll (Lenis) ----------
  var lenis = null;
  if (!reduce && window.Lenis && window.matchMedia('(pointer: fine)').matches) {
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  }
  window.F.lenis = lenis;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a) return;
    var u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || !u.hash) return;
    var t = document.querySelector(u.hash);
    if (!t) return;
    e.preventDefault();
    closeMenu();
    if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', u.hash);
  });

  // ---------- header behaviour ----------
  var hd = document.querySelector('[data-hd]');
  var hero = document.querySelector('[data-hero]');
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (hd) {
      var over = hero && y < hero.offsetHeight - hd.offsetHeight;
      hd.classList.toggle('hd--over', !!over);
      hd.classList.toggle('is-scrolled', y > 8 && !over);
      var hide = y > lastY && y > 240 && !root.classList.contains('menu-open');
      if (Math.abs(y - lastY) > 4) {
        hd.classList.toggle('is-hidden', hide);
        root.classList.toggle('hd-shown', !hide && y > 8);
      }
    }
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  // ---------- mobile menu ----------
  var btn = document.querySelector('[data-menu]');
  function closeMenu() {
    if (!root.classList.contains('menu-open')) return;
    root.classList.remove('menu-open'); btn && btn.setAttribute('aria-expanded', 'false');
    if (lenis) lenis.start();
  }
  if (btn) {
    btn.addEventListener('click', function () {
      var open = root.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', String(open));
      if (lenis) open ? lenis.stop() : lenis.start();
    });
    document.querySelectorAll('[data-sheet] a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  // ---------- scroll reveals ----------
  var io = ('IntersectionObserver' in window && !reduce) ? new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }) : null;
  window.F.reveal = function (scope) {
    (scope || document).querySelectorAll('.rv:not(.is-in), .rv-img:not(.is-in)').forEach(function (el) {
      if (io) io.observe(el); else el.classList.add('is-in');
    });
  };
  window.F.reveal();

  // ---------- card → project hero morph (cross-document view transitions) ----------
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-vt]');
    if (!a) return;
    document.querySelectorAll('[style*="view-transition-name"]').forEach(function (n) { n.style.viewTransitionName = ''; });
    root.classList.add('vt-out'); // drop the current page's own hero name so only the clicked image morphs
    var im = a.querySelector('img');
    if (im) im.style.viewTransitionName = 'hero-img';
  });
  window.addEventListener('pageshow', function () {
    root.classList.remove('vt-out');
    document.querySelectorAll('a[data-vt] img').forEach(function (n) { n.style.viewTransitionName = ''; });
  });

  // ---------- floating WhatsApp + call ----------
  var ICO_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  var ICO_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  document.body.insertAdjacentHTML('beforeend',
    '<div class="fab" data-fab>' +
      '<a class="fab__wa" href="https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent('Hello Foundrio, I have a question about a plot.') + '" target="_blank" rel="noopener">' + ICO_CHAT + '<span class="fab__t">WhatsApp</span><span class="sr-only"> (opens in a new tab)</span></a>' +
      '<a class="fab__call" href="tel:' + S.phoneHref + '" aria-label="Call Foundrio">' + ICO_PHONE + '</a>' +
    '</div>');

  // ---------- local store: leads, first-touch source, projects viewed ----------
  /* Prototype only: kept in this browser so admin-leads.html works without a server.
     Production (plan): the same fields POST to the leads endpoint (D1), and the dashboard sits behind Cloudflare Access. */
  var store = window.F.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  (function firstTouch() {
    if (store.get('fdr_src', null)) return;
    var q = new URLSearchParams(location.search), ref = '';
    try { ref = document.referrer && new URL(document.referrer).host !== location.host ? new URL(document.referrer).host : ''; } catch (e) { /* ignore */ }
    store.set('fdr_src', { utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '', utm_campaign: q.get('utm_campaign') || '',
      referrer: ref, landing: location.pathname.split('/').pop() + location.search, t: Date.now() });
  })();
  window.F.seen = function (slug) {
    var list = store.get('fdr_seen', []).filter(function (x) { return x !== slug; });
    list.unshift(slug); store.set('fdr_seen', list.slice(0, 12));
  };
  function saveLead(l) {
    var all = store.get('fdr_leads', []);
    all.unshift(l);
    return store.set('fdr_leads', all.slice(0, 500));
  }

  // ---------- enquiry form (dialog) ----------
  /* Prototype: no server yet. The form composes the enquiry and hands it to WhatsApp or the email app.
     Production (plan): POST to the leads endpoint, then email Foundrio. */
  var TOPICS = [['design', 'Design a building'], ['land', 'Develop my land'], ['far', 'Check my FAR result'], ['other', 'Something else']];
  var nForm = 0;
  function formHTML() {
    var n = ++nForm;
    return '<form class="enq__f" novalidate data-enq-form>' +
      '<fieldset class="enq__topics"><legend class="sr-only">What do you need?</legend>' +
        TOPICS.map(function (t) { return '<label><input type="radio" name="topic" value="' + t[0] + '"><span>' + t[1] + '</span></label>'; }).join('') +
      '</fieldset>' +
      '<div class="enq__row">' +
        '<label class="fld"><span>Your name</span><input name="name" autocomplete="name" required></label>' +
        '<label class="fld"><span>Phone / WhatsApp</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="01XXXXXXXXX or +44…" required></label>' +
      '</div>' +
      '<div class="enq__row enq__row--3">' +
        '<label class="fld"><span>Plot location</span><input name="loc" placeholder="e.g. Aftabnagar, Dhaka"></label>' +
        '<label class="fld"><span>Plot size (katha)</span><input name="size" inputmode="decimal" placeholder="e.g. 5"></label>' +
        '<label class="fld"><span>Road width (ft)</span><input name="road" inputmode="decimal" placeholder="e.g. 30"></label>' +
      '</div>' +
      '<label class="fld"><span>Anything else? <i>(optional)</i></span><textarea name="msg" rows="3"></textarea></label>' +
      '<p class="enq__err" role="alert" data-enq-err id="enq-err-' + n + '"></p>' +
      '<p class="enq__ok" role="status" data-enq-ok></p>' +
      '<div class="enq__acts">' +
        '<button class="btn btn--ink" type="submit" value="wa">Send on WhatsApp <span class="arrow" aria-hidden="true">→</span></button>' +
        '<button class="btn btn--line" type="submit" value="mail">Send by email</button>' +
      '</div>' +
      '<p class="enq__note">Prefer to talk? Call <a href="tel:' + S.phoneHref + '">' + S.phone + '</a>.</p>' +
    '</form>';
  }
  // Bangladeshi mobile (01XXXXXXXXX, +8801…) or any international number with 8–15 digits.
  function phoneOk(v) {
    var d = v.replace(/[\s\-().]/g, '');
    return /^(\+?880|0)?1[3-9]\d{8}$/.test(d) || /^(\+|00)\d{8,15}$/.test(d);
  }
  function setTopic(form, topic) {
    var r = form.querySelector('input[name="topic"][value="' + (topic || 'design') + '"]') || form.querySelector('input[name="topic"]');
    r.checked = true;
  }
  /* Validate, save the lead (for admin-leads.html), then hand the message to WhatsApp or the email app.
     getProject() returns the project page the enquiry came from, if any. */
  function wireForm(form, getProject) {
    var errEl = form.querySelector('[data-enq-err]'), okEl = form.querySelector('[data-enq-ok]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var via = (e.submitter && e.submitter.value) || 'wa';
      var v = function (n) { return form.elements[n].value.trim(); };
      var bad = null;
      if (!v('name')) bad = ['name', 'Please add your name.'];
      else if (!phoneOk(v('phone'))) bad = ['phone', 'Please check the phone number, e.g. 01712345678 or +44 7700 900123.'];
      form.querySelectorAll('[aria-invalid]').forEach(function (n) { n.removeAttribute('aria-invalid'); n.removeAttribute('aria-describedby'); });
      okEl.textContent = '';
      if (bad) {
        errEl.textContent = bad[1];
        form.elements[bad[0]].setAttribute('aria-invalid', 'true');
        form.elements[bad[0]].setAttribute('aria-describedby', errEl.id);
        form.elements[bad[0]].focus();
        return;
      }
      errEl.textContent = '';
      var project = getProject() || '';
      var topic = TOPICS.filter(function (t) { return t[0] === form.elements.topic.value; })[0] || TOPICS[0];
      var plot = [v('loc'), v('size') && v('size') + ' katha', v('road') && v('road') + ' ft road'].filter(Boolean).join(', ');
      var lines = ['New enquiry: ' + topic[1], 'Name: ' + v('name'), 'Phone: ' + v('phone')];
      if (plot) lines.push('Plot: ' + plot);
      if (project) lines.push('Seen on the site: ' + project);
      if (v('msg')) lines.push('', v('msg'));
      var text = lines.join('\n');
      var src = store.get('fdr_src', {}) || {};
      saveLead({
        id: 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t: Date.now(),
        topic: topic[0], topicLabel: topic[1], name: v('name'), phone: v('phone'), loc: v('loc'), size: v('size'), road: v('road'), msg: v('msg'),
        project: project, via: via === 'mail' ? 'email' : 'whatsapp', page: location.pathname.split('/').pop() || 'index.html',
        source: src.utm_source || src.referrer || 'direct', medium: src.utm_medium || '', campaign: src.utm_campaign || '', landing: src.landing || '',
        seen: store.get('fdr_seen', []).slice(0, 6), status: 'new', notes: ''
      });
      okEl.textContent = via === 'mail' ? 'Thanks. Your email app should open with the message ready; press send there.' : 'Thanks. WhatsApp should open with the message ready; press send there.';
      if (via === 'mail') location.href = 'mailto:' + S.email + '?subject=' + encodeURIComponent(topic[1] + ' — ' + v('name')) + '&body=' + encodeURIComponent(text);
      else window.open('https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  // dialog version (opened by any [data-enq] button)
  document.body.insertAdjacentHTML('beforeend',
    '<div class="enq" data-enq-dlg role="dialog" aria-modal="true" aria-labelledby="enq-h" hidden>' +
      '<div class="enq__panel">' +
        '<button class="enq__x" type="button" data-enq-x aria-label="Close">✕</button>' +
        '<p class="label">Start a project</p>' +
        '<h2 class="enq__h" id="enq-h">Tell us about your plot</h2>' +
        formHTML() +
      '</div>' +
    '</div>');
  var dlg = document.querySelector('[data-enq-dlg]'), form = dlg.querySelector('form');
  var enqOpener = null, enqProject = '';
  wireForm(form, function () { return enqProject; });
  function openEnq(topic, project, opener) {
    enqOpener = opener || null; enqProject = project || '';
    setTopic(form, topic);
    form.querySelector('[data-enq-err]').textContent = ''; form.querySelector('[data-enq-ok]').textContent = '';
    dlg.hidden = false; root.classList.add('enq-open');
    requestAnimationFrame(function () { dlg.classList.add('is-open'); });
    if (lenis) lenis.stop();
    closeMenu();
    form.querySelector('input[name="name"]').focus();
  }
  function closeEnq() {
    if (dlg.hidden) return;
    dlg.classList.remove('is-open'); root.classList.remove('enq-open');
    setTimeout(function () { dlg.hidden = true; }, reduce ? 0 : 350);
    if (lenis) lenis.start();
    if (enqOpener) enqOpener.focus();
  }
  window.F.enquire = openEnq;
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-enq]');
    if (!t) return;
    // Links like "Start a project" are real links to contact.html: let new-tab / middle clicks through.
    if (t.tagName === 'A' && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button > 0)) return;
    e.preventDefault();
    // On the contact page the form is already there: scroll to it and pick the topic.
    var inline = document.querySelector('[data-enq-inline] form');
    if (inline) {
      setTopic(inline, t.getAttribute('data-enq'));
      closeMenu();
      if (lenis) lenis.scrollTo(inline, { offset: -120 }); else inline.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      inline.querySelector('input[name="name"]').focus({ preventScroll: true });
      return;
    }
    openEnq(t.getAttribute('data-enq'), t.getAttribute('data-project'), t);
  });
  dlg.querySelector('[data-enq-x]').addEventListener('click', closeEnq);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeEnq(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { e.stopPropagation(); closeEnq(); }
    else if (e.key === 'Tab') {
      var f = dlg.querySelectorAll('button, input, textarea, a[href]'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // inline version: <div data-enq-inline data-topic="land"></div> (contact page). ?topic= preselects, ?project= tags it.
  document.querySelectorAll('[data-enq-inline]').forEach(function (box) {
    box.innerHTML = formHTML();
    var f = box.querySelector('form'), q = new URLSearchParams(location.search);
    setTopic(f, q.get('topic') || box.getAttribute('data-topic'));
    wireForm(f, function () { return q.get('project') || box.getAttribute('data-project') || ''; });
  });
})();
