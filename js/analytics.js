(function () {
  var ID = 'G-H3R06HJGMB';
  if (location.hostname !== 'anpigon.github.io') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !/^https?:$/.test(a.protocol) || a.hostname === location.hostname) return;
    gtag('event', a.hostname === 'github.com' ? 'github_click' : 'outbound_click', {
      link_url: a.origin + a.pathname,
      link_domain: a.hostname
    });
  });
  function notice() {
    var box = document.querySelector('.footer-inner');
    if (!box) return;
    var p = document.createElement('div');
    p.textContent = '방문 통계에 Google Analytics를 사용합니다.';
    box.appendChild(p);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notice);
  else notice();
})();
