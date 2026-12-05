// Anti-IA: enlaces de tienda y aparición suave.
// Publicada en App Store y Google Play (dic 2026).
(function () {
  // Cuando el juego esté publicado, pega aquí los enlaces de las tiendas:
  //   ios:     'https://apps.apple.com/app/idXXXXXXXXXX'  (App Store Connect → Información de la app → ID de Apple)
  //   android: 'https://play.google.com/store/apps/details?id=com.luiscaballero.antiia'
  // Mientras estén vacíos, los botones salen desactivados y se ve «Coming soon / Muy pronto».
  var URLS = {
    ios: 'https://apps.apple.com/app/id6842524393',
    android: 'https://play.google.com/store/apps/details?id=com.luiscaballero.antiia'
  };

  var ua = navigator.userAgent || '';
  var isAndroid = /android/i.test(ua);
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var anyLive = false;

  document.querySelectorAll('[data-store]').forEach(function (a) {
    var url = URLS[a.dataset.store];
    if (url) {
      a.href = url; a.target = '_blank'; a.rel = 'noopener'; anyLive = true;
    } else {
      a.setAttribute('aria-disabled', 'true');
      a.removeAttribute('href');
    }
  });
  var soon = document.querySelector('[data-soon]');
  if (soon && anyLive) soon.hidden = true;

  // "Descargar" lleva directo a la tienda del teléfono.
  var mine = isIOS ? URLS.ios : isAndroid ? URLS.android : '';
  document.querySelectorAll('[data-smart-download]').forEach(function (btn) {
    if (mine) { btn.href = mine; btn.target = '_blank'; btn.rel = 'noopener'; }
  });

  // Aparición al entrar en pantalla (el CSS solo anima si no se pidió movimiento reducido).
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
