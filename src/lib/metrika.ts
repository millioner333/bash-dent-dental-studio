// Runs directly in the head, after Consent Mode defaults and before hydration.
export const METRIKA_BOOTSTRAP = String.raw`
(function () {
  if (window.__setMetrikaConsent) return;
  var id = 115854449;
  var allowed = false;
  var active = false;
  var lastUrl = null;
  var loaded = false;
  var loading = false;
  function pageUrl() { return location.origin + location.pathname; }
  function start() {
    if (!allowed || !loaded || active) return;
    active = true;
    window.ym(id, 'init', {ssr:true, defer:true, webvisor:true, clickmap:true,
      ecommerce:'dataLayer', accurateTrackBounce:true, trackLinks:true});
    window.__metrikaPageView();
  }
  window.__metrikaPageView = function () {
    var url = pageUrl();
    if (!allowed || !active || lastUrl === url) return;
    var previous = lastUrl;
    lastUrl = url;
    window.ym(id, 'hit', url, {referer: previous || document.referrer.split('?')[0].split('#')[0], title: document.title});
  };
  window.__setMetrikaConsent = function (grant) {
    allowed = grant === true && navigator.globalPrivacyControl !== true;
    if (!allowed) {
      if (active) window.ym(id, 'destruct');
      active = false;
      lastUrl = null;
      return;
    }
    if (loaded) { start(); return; }
    if (loading) return;
    loading = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    script.onload = function () { loading = false; loaded = true; start(); };
    script.onerror = function () { loading = false; script.remove(); };
    document.head.appendChild(script);
  };
  var choice = false;
  (window.dataLayer || []).forEach(function (entry) {
    if (entry[0] === 'consent' && entry[1] === 'update' && entry[2].analytics_storage) {
      choice = entry[2].analytics_storage === 'granted';
    }
  });
  window.__setMetrikaConsent(choice);
})();
`;

export type MetrikaWindow = Window & {
  __setMetrikaConsent?: (allowed: boolean) => void;
  __metrikaPageView?: () => void;
};