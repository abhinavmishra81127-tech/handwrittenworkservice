/* Handwritten Work Services — Meta Pixel (consent-gated) + UTM attribution
 *
 * Events:
 *   PageView        on load (after consent)
 *   ViewContent     once, when the project formats section is seen
 *   Contact         on Telegram CTA click (user initiated contact; NOT a confirmed lead)
 *   TelegramClick   custom event on Telegram CTA click, with cta_location
 *   Lead            NOT fired here. Fire only after an independently verified lead submission.
 */
(function () {
  'use strict';

  /* ============ CONFIG ============ */
  var META_PIXEL_ID = '';        // digits only, from a verified Meta dataset. '' = tracking + banner disabled.
  /* ================================ */

  var CONSENT_KEY = 'hws_consent';
  var UTM_KEY = 'hws_utm';
  var UTM_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];
  var enabled = /^\d{6,20}$/.test(META_PIXEL_ID);
  var loaded = false;

  // ---- UTM attribution (campaign tags only; never personal data) ----
  function getUtm() {
    var stored = {};
    try { stored = JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}') || {}; } catch (e) { stored = {}; }
    var q = new URLSearchParams(location.search), found = false;
    UTM_FIELDS.forEach(function (k) {
      var v = q.get(k);
      if (v) { stored[k] = v.slice(0, 100); found = true; }
    });
    if (found) { try { sessionStorage.setItem(UTM_KEY, JSON.stringify(stored)); } catch (e) { /* blocked */ } }
    return stored;
  }
  var utm = getUtm();

  // Carry UTMs to internal pages so attribution survives navigation
  if (Object.keys(utm).length) {
    document.addEventListener('DOMContentLoaded', function () {
      document.querySelectorAll('a[href$=".html"]').forEach(function (a) {
        try {
          var u = new URL(a.getAttribute('href'), location.href);
          if (u.origin !== location.origin) return;
          Object.keys(utm).forEach(function (k) { u.searchParams.set(k, utm[k]); });
          a.href = u.pathname + u.search + u.hash;
        } catch (e) { /* ignore */ }
      });
    });
  }

  // ---- Pixel loader ----
  function loadPixel() {
    if (!enabled || loaded) return;
    /* Meta Pixel base code */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('consent', 'grant');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView', utm);
    loaded = true;
    flushQueue();
  }

  var queue = [];
  function flushQueue() { while (queue.length) send.apply(null, queue.shift()); }

  function send(name, data) {
    var payload = Object.assign({}, utm, data || {});
    try {
      if (name === 'view_content') window.fbq('track', 'ViewContent', payload);
      else if (name === 'telegram_click') {
        window.fbq('track', 'Contact', payload);
        window.fbq('trackCustom', 'TelegramClick', payload);
      }
    } catch (e) { /* never break the page because of tracking */ }
  }

  // Public API used by main.js
  window.HWSTrack = function (name, data) {
    if (!enabled) return;
    if (loaded && typeof window.fbq === 'function') send(name, data);
    else if (name === 'view_content') queue.push([name, data]); // replay after consent; clicks are not queued
  };

  // ---- Consent UI ----
  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) { /* ignore */ } }

  document.addEventListener('DOMContentLoaded', function () {
    if (!enabled) return;
    var banner = document.getElementById('consent');
    var accept = document.getElementById('consent-accept');
    var reject = document.getElementById('consent-reject');
    var settings = document.getElementById('cookie-settings');
    if (settings) {
      settings.hidden = false;
      settings.addEventListener('click', function () { if (banner) { banner.hidden = false; accept.focus(); } });
    }
    var c = getConsent();
    if (c === 'granted') loadPixel();
    else if (c !== 'denied' && banner) banner.hidden = false;

    if (accept) accept.addEventListener('click', function () { setConsent('granted'); banner.hidden = true; loadPixel(); });
    if (reject) reject.addEventListener('click', function () {
      setConsent('denied'); banner.hidden = true; queue = [];
      if (loaded && window.fbq) window.fbq('consent', 'revoke');
    });
  });
})();
