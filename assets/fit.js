/* Fit the 1920x1080 .stage.
   - Embedded (inside an iframe, e.g. homepage thumbnails / preview drawer):
     do NOT scale here. Force the document to exactly 1920x1080 and pin the
     stage to the top-left. The parent page scales the iframe itself.
   - Top-level (opened in its own tab): scale + center the stage in the window. */
(function () {
  function isEmbedded() {
    try {
      if (window.frameElement) return true;
    } catch (e) {
      return true; // cross-origin parent -> we are embedded
    }
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }

  var embedded = isEmbedded();

  function set(el, props) {
    if (!el) return;
    for (var k in props) el.style.setProperty(k, props[k], 'important');
  }

  function fitEmbedded() {
    var stage = document.getElementById('stage');
    var wrap = document.querySelector('.stage-wrap');
    var fixed = { width: '1920px', height: '1080px', overflow: 'hidden', margin: '0', padding: '0' };
    set(document.documentElement, fixed);
    set(document.body, fixed);
    set(wrap, { width: '1920px', height: '1080px', overflow: 'hidden', position: 'relative' });
    set(stage, {
      position: 'absolute',
      left: '0px',
      top: '0px',
      right: 'auto',
      bottom: 'auto',
      margin: '0',
      width: '1920px',
      height: '1080px',
      transform: 'none',
      'transform-origin': 'top left'
    });
  }

  function fitTopLevel() {
    var stage = document.getElementById('stage');
    if (!stage) return;
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.left = '50%';
    stage.style.top = '50%';
    stage.style.transformOrigin = 'center center';
    stage.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
  }

  function fit() {
    if (embedded) fitEmbedded();
    else fitTopLevel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fit);
  }
  fit();
  window.addEventListener('resize', fit);
})();
