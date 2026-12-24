// Lambri's website: the Auto · Light · Dark switch, the pictures for the theme, and the fade-ins.
// Nothing is sent anywhere; the theme choice stays in this browser (localStorage).
(function () {
  var root = document.documentElement;
  var dark = window.matchMedia('(prefers-color-scheme: dark)');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  function pref() {
    try { return localStorage.getItem('lambri-theme') || 'auto'; } catch (e) { return 'auto'; }
  }

  function art() {
    var theme = root.dataset.theme;
    document.querySelectorAll('img[data-art]').forEach(function (img) {
      var src = img.dataset.art + '-' + theme + (still.matches || 'still' in img.dataset ? '.png' : '.webp');
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });
  }

  function apply(p) {
    root.dataset.pref = p;
    root.dataset.theme = p === 'dark' || (p === 'auto' && dark.matches) ? 'dark' : 'light';
    document.querySelectorAll('[data-set-theme]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.setTheme === p));
    });
    art();
  }

  document.querySelectorAll('[data-set-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('lambri-theme', b.dataset.setTheme); } catch (e) {}
      apply(b.dataset.setTheme);
    });
  });
  dark.addEventListener('change', function () { if (pref() === 'auto') apply('auto'); });
  still.addEventListener('change', art);
  apply(pref());

  // The robot: says hello once, then reacts when clicked with one of its real moods from the app.
  var stage = document.querySelector('.stage');
  var buddy = stage && stage.querySelector('.buddy');
  if (buddy) {
    var robot = buddy.querySelector('img');
    var bee = stage.querySelector('.bee');
    var say = stage.querySelector('.say');
    var hint = stage.querySelector('.hint');
    var touch = window.matchMedia('(hover: none)').matches;
    var clips = [
      ['happy', "Hi! I'm Lambri."],
      ['curious', 'Hmm… what are we learning today?'],
      ['oops', 'Hehe, that tickles!'],
      ['done', 'Yay! Ready when you are.']
    ];
    var next = 0, busy = false, blobs = {}, shown = null, plays = 0, timer;
    var clipUrl = function (name) { return 'assets/img/robot-' + name + '-' + root.dataset.theme + '.webp'; };

    // Fetch the next clip quietly ahead of time, so a click plays at once. Each play gets a fresh address so it starts
    // from its first frame.
    var warm = function () {
      if (still.matches || !window.fetch) return;
      var u = clipUrl(clips[next % clips.length][0]);
      if (u in blobs) return;
      blobs[u] = null;
      fetch(u).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) { blobs[u] = b; }).catch(function () {});
    };
    var play = function (name) {
      var u = clipUrl(name);
      if (shown) URL.revokeObjectURL(shown);
      shown = blobs[u] ? URL.createObjectURL(blobs[u]) : null;
      robot.src = shown || u + '?play=' + (++plays);
    };
    var rest = function () {
      if (shown) { URL.revokeObjectURL(shown); shown = null; }
      robot.src = 'assets/img/robot-' + root.dataset.theme + '.png';
    };

    setTimeout(function () {
      robot.dataset.still = '';
      if (hint) { hint.textContent = touch ? 'Tap the robot to say hi' : 'Click the robot to say hi'; hint.classList.add('on'); }
      warm();
    }, still.matches ? 600 : 4800);
    dark.addEventListener('change', function () { setTimeout(warm, 50); });
    document.querySelectorAll('[data-set-theme]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(warm, 50); }); });

    buddy.addEventListener('click', function () {
      if (busy) return;
      busy = true;
      var c = clips[next++ % clips.length];
      if (hint) hint.classList.remove('on');
      say.textContent = c[1];
      say.classList.add('on');
      if (!still.matches) {
        robot.dataset.still = '';
        play(c[0]);
        bee.classList.remove('loop');
        void bee.offsetWidth;
        bee.classList.add('loop');
      }
      clearTimeout(timer);
      timer = setTimeout(function () { busy = false; rest(); warm(); }, still.matches ? 600 : 2850);
      setTimeout(function () { say.classList.remove('on'); }, 3200);
    });
    bee.addEventListener('animationend', function (e) { if (e.animationName === 'loop') bee.classList.remove('loop'); });

    // Lean a little toward the pointer.
    if (!touch) {
      var frame = 0;
      document.addEventListener('pointermove', function (e) {
        if (still.matches || frame) return;
        frame = requestAnimationFrame(function () {
          frame = 0;
          var r = stage.getBoundingClientRect();
          var x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
          var y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
          stage.style.setProperty('--lx', x.toFixed(3));
          stage.style.setProperty('--ly', y.toFixed(3));
        });
      });
    }
  }

  // Download buttons: a short "starting" moment; the link itself does the download.
  document.querySelectorAll('.btn.dl').forEach(function (a) {
    var label = a.querySelector('.lbl');
    var text = label.textContent;
    a.addEventListener('click', function () {
      a.classList.remove('got');
      void a.offsetWidth;
      a.classList.add('got');
      label.textContent = 'Starting download…';
      setTimeout(function () { label.textContent = text; a.classList.remove('got'); }, 3500);
    });
  });
  // One gentle shine across the main button after the hello.
  var main = document.querySelector('.hero .btn.dl');
  if (main && !still.matches) setTimeout(function () { main.classList.add('shine'); setTimeout(function () { main.classList.remove('shine'); }, 1000); }, 2600);

  // Close the phone menu after a choice.
  document.querySelectorAll('.menu-panel a').forEach(function (a) {
    a.addEventListener('click', function () { a.closest('details').removeAttribute('open'); });
  });

  // Fade sections up once as they come in.
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { seen.observe(el); });
})();
