/* Reveal portfolio content gently as it enters the viewport while scrolling */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) return;

  var items = document.querySelectorAll(
    '#work .project-topline, #work .video-grid .work-item, #work .portfolio-note, #contact > *'
  );

  if (!items.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    root: null,
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.08
  });

  items.forEach(function (item, index) {
    item.classList.add('scroll-reveal-item');
    item.style.transitionDelay = Math.min(index * 0.055, 0.28) + 's';
    observer.observe(item);
  });
})();
