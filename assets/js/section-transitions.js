/* Soft reveal when navigating between portfolio sections */
(function () {
  'use strict';

  var links = document.querySelectorAll('.site-nav a[href^="#"]');
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pendingTarget = null;
  var fallbackTimer = null;

  if (reduceMotion || !links.length) return;

  function revealTarget() {
    if (!pendingTarget) return;

    window.clearTimeout(fallbackTimer);
    pendingTarget.classList.remove('section-navigation-reveal');

    /* Restart the animation even when the same section is visited again. */
    void pendingTarget.offsetWidth;
    pendingTarget.classList.add('section-navigation-reveal');
    pendingTarget = null;
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      var href = link.getAttribute('href');
      var target = href ? document.querySelector(href) : null;
      if (!target) return;

      pendingTarget = target;
      window.clearTimeout(fallbackTimer);

      /* Fallback for browsers that do not emit the scrollend event. */
      fallbackTimer = window.setTimeout(revealTarget, 950);
    });
  });

  document.addEventListener('scrollend', revealTarget);
})();
