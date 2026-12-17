/* Handwritten Work Services — UI behaviour */
(function () {
  'use strict';

  /* ============ CONFIG ============
   * LAUNCH CHECK: confirm you own this invite link and that it is the intended destination.
   * The same URL is hardcoded in index.html so links work without JavaScript; keep both in sync.
   */
  var TELEGRAM_URL = 'https://t.me/+A_4EDb5TDJY1Y2E1';
  /* ================================ */

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var track = typeof window.HWSTrack === 'function' ? window.HWSTrack : function () {};

  // Telegram links + click tracking
  document.querySelectorAll('.js-telegram').forEach(function (a) {
    a.href = TELEGRAM_URL;
    a.addEventListener('click', function () {
      track('telegram_click', { cta_location: a.getAttribute('data-cta') || 'unknown' });
    });
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // Responsive navigation
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  function setNav(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !e.target.closest('.site-header')) setNav(false);
    });
  }

  // Header shadow on scroll
  var header = document.getElementById('site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Smooth scrolling for in-page links (CSS handles most browsers; this also moves focus for a11y)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.replaceState(null, '', id);
    });
  });

  // FAQ accordion (one open at a time)
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var willOpen = btn.getAttribute('aria-expanded') !== 'true';
      items.forEach(function (other) {
        other.classList.remove('open');
        var b = other.querySelector('.faq-q');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Scroll reveal + ViewContent
  var reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  var projects = document.getElementById('projects');
  if (projects && 'IntersectionObserver' in window) {
    var vc = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        track('view_content', { content_name: 'Project formats' });
        vc.disconnect();
      }
    }, { threshold: 0.3 });
    vc.observe(projects);
  }

  // Lazy loading fallback for browsers without native support
  if (!('loading' in HTMLImageElement.prototype)) {
    document.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; });
  }
})();
