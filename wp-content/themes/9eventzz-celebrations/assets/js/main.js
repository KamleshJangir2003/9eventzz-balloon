/* 9eventzz Celebrations front-end: menu, design lightbox, gallery filters, contact tracking. ~3 KB, no libraries. */
(function () {
  'use strict';
  var d = document, w = window;
  d.documentElement.classList.add('js');
  w.dataLayer = w.dataLayer || [];
  var pageService = (d.body && d.body.getAttribute('data-service')) || '';

  /* Mobile menu */
  var toggle = d.querySelector('.nav-toggle'), nav = d.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  /* Contact click tracking: one dataLayer event per tap. GTM turns these into GA4 events and Google Ads conversions. */
  d.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var isTel = href.indexOf('tel:') === 0;
    var isWa = /(^https?:\/\/)?(wa\.me|api\.whatsapp\.com)/.test(href);
    if (!isTel && !isWa) return;
    var designId = a.getAttribute('data-design-id') || '';
    var designSvc = a.getAttribute('data-design-service') || '';
    w.dataLayer.push({
      event: isTel ? 'click_to_call' : 'whatsapp_click',
      link_placement: a.getAttribute('data-placement') || 'body',
      service_name: designSvc || pageService || 'General',
      design_id: designId,
      link_url: isTel ? 'tel' : 'whatsapp'
    });
  }, true);

  /* Design lightbox */
  var dlg = d.getElementById('9eventzz-lightbox');
  var list = [], idx = 0;
  function visibleDesigns(group) {
    return Array.prototype.filter.call(d.querySelectorAll('.design-grid[data-group="' + group + '"] .design'), function (f) { return !f.hidden; });
  }
  function show(i) {
    var f = list[i]; if (!f) return;
    idx = i;
    var img = dlg.querySelector('.lb-img');
    img.src = f.getAttribute('data-full');
    img.alt = f.getAttribute('data-alt') || '';
    dlg.querySelector('.lb-id').textContent = f.getAttribute('data-id');
    dlg.querySelector('.lb-title').textContent = f.getAttribute('data-title');
    var enq = dlg.querySelector('.lb-enquire');
    enq.href = f.getAttribute('data-wa');
    enq.setAttribute('data-design-id', f.getAttribute('data-id'));
    enq.setAttribute('data-design-service', f.getAttribute('data-service') || '');
    var many = list.length > 1;
    dlg.querySelector('.lb-prev').hidden = !many; dlg.querySelector('.lb-next').hidden = !many;
  }
  function openDesign(fig) {
    if (!dlg || typeof dlg.showModal !== 'function') { // very old browsers: open the image itself
      w.open(fig.getAttribute('data-full'), '_blank'); return;
    }
    var grid = fig.closest('.design-grid');
    list = visibleDesigns(grid.getAttribute('data-group'));
    show(Math.max(0, list.indexOf(fig)));
    dlg.showModal();
    w.dataLayer.push({ event: 'design_view', design_id: fig.getAttribute('data-id'), service_name: fig.getAttribute('data-service') || pageService });
  }
  if (dlg) {
    d.addEventListener('click', function (e) {
      var z = e.target.closest ? e.target.closest('.design-zoom') : null;
      if (z) { openDesign(z.closest('.design')); }
    });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('.lb-prev').addEventListener('click', function () { show((idx - 1 + list.length) % list.length); });
    dlg.querySelector('.lb-next').addEventListener('click', function () { show((idx + 1) % list.length); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show((idx - 1 + list.length) % list.length);
      if (e.key === 'ArrowRight') show((idx + 1) % list.length);
    });
    /* Swipe on phones */
    var sx = null;
    dlg.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener('touchend', function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50 && list.length > 1) show(dx > 0 ? (idx - 1 + list.length) % list.length : (idx + 1) % list.length);
    });
    /* Open a design shared by link, e.g. /birthday-decoration-ahmedabad/#BD-001 */
    if (location.hash) {
      var target = d.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target && target.classList.contains('design')) { setTimeout(function () { openDesign(target); }, 400); }
    }
  }

  /* Gallery filters */
  var filters = d.querySelectorAll('.filter');
  Array.prototype.forEach.call(filters, function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.getAttribute('data-filter');
      Array.prototype.forEach.call(filters, function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      Array.prototype.forEach.call(d.querySelectorAll('.design-grid[data-group="all"] .design'), function (f) {
        f.hidden = code !== 'all' && f.getAttribute('data-id').indexOf(code + '-') !== 0;
      });
    });
  });

  /* Gentle reveal on scroll */
  if ('IntersectionObserver' in w && !w.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(d.querySelectorAll('.shead, .card, .why, .idea, .step, .cta'), function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();
