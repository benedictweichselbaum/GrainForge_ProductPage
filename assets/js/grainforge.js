/* Interactive parts of the landing page: develop slider, negative-to-positive steps,
   tabs of the app window and presentation sections. */
(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero: negative / developed slider. --pct is how much of the negative is visible.
  var develop = document.querySelector('[data-develop]');
  if (develop) {
    var range = develop.querySelector('input');
    var touched = false;
    var show = function (pct) { develop.style.setProperty('--pct', pct + '%'); };
    range.addEventListener('input', function () { touched = true; show(range.value); });
    show(range.value);

    if (!reducedMotion) {
      var end = Number(range.value);
      var start = null;
      var step = function (t) {
        if (touched) return;
        if (start === null) start = t;
        var p = Math.min(1, Math.max(0, (t - start - 500) / 2200));
        var pct = 100 - (100 - end) * (1 - Math.pow(1 - p, 3));
        range.value = pct;
        show(pct);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  // Buttons of which exactly one is pressed.
  function choice(buttons, onPick) {
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
        onPick(button);
      });
    });
  }

  // Negative to positive: plays once when it scrolls into view. Picking a step stops it.
  var process = document.querySelector('[data-process]');
  if (process) {
    var stepButtons = process.querySelectorAll('[data-step-button]');
    var play = process.querySelector('[data-process-play]');
    var durations = [1800, 2000, 2800, 2400]; // how long steps 1 to 4 stay, in ms
    var timer = null;

    var showStep = function (n) {
      process.dataset.step = n;
      stepButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.stepButton === String(n))); });
    };
    var stop = function () {
      clearTimeout(timer);
      timer = null;
      play.textContent = process.dataset.step === '5' ? 'Play again' : 'Play';
    };
    var run = function (n) {
      showStep(n);
      if (n === 5) { stop(); return; }
      play.textContent = 'Pause';
      timer = setTimeout(function () { run(n + 1); }, durations[n - 1]);
    };

    choice(stepButtons, function (button) { showStep(button.dataset.stepButton); stop(); });
    play.hidden = false;
    play.addEventListener('click', function () {
      if (timer) { stop(); return; }
      var current = Number(process.dataset.step);
      run(current === 5 ? 1 : current + 1);
    });

    if (!reducedMotion && 'IntersectionObserver' in window) {
      showStep(1);
      stop();
      var observer = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        if (process.dataset.step === '1' && !timer) run(1);
      }, { threshold: 0.6 });
      observer.observe(process.querySelector('.process__stage'));
    }
  }

  // Tabs: each [data-tabs] block switches its own panels.
  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var panels = group.querySelectorAll('[data-panel]');
    choice(group.querySelectorAll('[data-tab]'), function (button) {
      panels.forEach(function (p) { p.hidden = p.dataset.panel !== button.dataset.tab; });
    });
  });
})();
