/* Fit the 1920x1080 .stage into the viewport, centered */
(function () {
  function fit() {
    var stage = document.getElementById('stage');
    if (!stage) return;
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fit);
  }
  fit();
  window.addEventListener('resize', fit);
})();
