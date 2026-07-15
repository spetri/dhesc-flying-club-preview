// Header interactions — the site works fully without JavaScript.
(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('.nav-toggle');
  if (header && btn) {
    btn.addEventListener('click', function () {
      var open = header.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Touch support for dropdown group buttons (hover has no meaning on touch)
  document.querySelectorAll('.nav-item > button.nav-link').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.parentElement;
      var wasOpen = item.classList.contains('touch-open');
      document.querySelectorAll('.nav-item.touch-open').forEach(function (i) {
        i.classList.remove('touch-open');
      });
      if (!wasOpen) item.classList.add('touch-open');
    });
  });
})();
