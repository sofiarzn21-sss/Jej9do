/* Load the compressed, muted background video from repository fragments. */
(function () {
  'use strict';

  var video = document.getElementById('site-background');
  if (!video) return;

  var fragments = [
    'assets/video/site-background-01.txt',
    'assets/video/site-background-02.txt',
    'assets/video/site-background-03.txt',
    'assets/video/site-background-04.txt'
  ];

  Promise.all(fragments.map(function (path) {
    return fetch(path).then(function (response) {
      if (!response.ok) throw new Error('Background video fragment unavailable');
      return response.text();
    });
  })).then(function (parts) {
    var binary = atob(parts.join('').replace(/\s/g, ''));
    var bytes = new Uint8Array(binary.length);

    for (var i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    var source = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
    video.src = source;

    var playback = video.play();
    if (playback && typeof playback.catch === 'function') {
      playback.catch(function () {});
    }
  }).catch(function () {
    /* Keep the solid site background as a graceful fallback. */
  });
})();
