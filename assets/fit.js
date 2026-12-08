/* Fit the 1920×1080 #stage into whatever viewport this page has —
   homepage thumbnail iframe, preview drawer iframe, or a top-level tab.
   Always: size html/body/wrap to the viewport, then pixel-translate + scale
   the fixed design stage from top-left so the full frame is visible. */
(function () {
  var W = 1920, H = 1080;

  function set(el, props) {
    if (!el) return;
    for (var k in props) el.style.setProperty(k, props[k], 'important');
  }

  function fit() {
    var stage = document.getElementById('stage');
    if (!stage) return;
    var wrap = document.querySelector('.stage-wrap');
    var ww = window.innerWidth || document.documentElement.clientWidth || W;
    var wh = window.innerHeight || document.documentElement.clientHeight || H;
    if (ww < 2 || wh < 2) return;

    set(document.documentElement, {
      width: '100%', height: '100%', overflow: 'hidden', margin: '0', padding: '0'
    });
    set(document.body, {
      width: '100%', height: '100%', overflow: 'hidden', margin: '0', padding: '0'
    });
    set(wrap, {
      width: '100%', height: '100%', overflow: 'hidden',
      position: 'relative', margin: '0', padding: '0'
    });

    var s = Math.min(ww / W, wh / H);
    var x = (ww - W * s) / 2;
    var y = (wh - H * s) / 2;

    set(stage, {
      position: 'absolute',
      left: '0px',
      top: '0px',
      right: 'auto',
      bottom: 'auto',
      margin: '0',
      width: W + 'px',
      height: H + 'px',
      'transform-origin': '0 0',
      transform: 'translate(' + x + 'px, ' + y + 'px) scale(' + s + ')'
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fit);
  }
  fit();
  window.addEventListener('resize', fit);
  // Re-fit after fonts/layout settle (drawer open, late iframe size)
  window.addEventListener('load', fit);
  setTimeout(fit, 50);
  setTimeout(fit, 250);
})();
