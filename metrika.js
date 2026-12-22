// Counter for the canonical storefront domain.
(function (window, document) {
  const counterId = 115274880;
  if (location.hostname !== 'vinoteka34.ru') return;
  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + counterId;
  document.head.appendChild(tag);
  window.ym(counterId, 'init', {
    webvisor: false,
    trackLinks: true,
    accurateTrackBounce: true,
    referrer: document.referrer,
    url: location.href
  });
})(window, document);
