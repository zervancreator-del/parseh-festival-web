(function () {
  'use strict';
  var DESIGN_W = 1440;
  var vp = document.getElementById('viewport');
  var page = document.getElementById('page');
  var k = 1;

  /* ---- scale the 1440 px design frame to the viewport width ---- */
  var CAP_W = 1920; /* content sections stop growing here; wider screens get margins in the section colour */
  function fit() {
    var w = document.documentElement.clientWidth;
    k = Math.min(w, CAP_W) / DESIGN_W;
    page.style.transform = 'scale(' + k + ')';
    page.style.left = ((w - DESIGN_W * k) / 2) + 'px';
    vp.style.height = (page.offsetHeight * k) + 'px';
    fitHero();
    fitAbout();
  }

  /* ---- hero: scale the 1440x960 design to the screen, photo covers the whole hero ---- */
  var hero = document.getElementById('hero');
  var heroPhoto = document.getElementById('hero-photo');
  var FOCUS_Y = 0.2; /* 0 = keep the top of the design, 1 = keep the bottom, when the screen is wider than 3:2 */
  function fitHero() {
    var W = hero.clientWidth, H = hero.clientHeight;
    var s = Math.min(W / 1440, H / 960);         /* text, logo, header */
    var c = Math.max(W / 1440, H / 960);         /* photo: covers the design window */
    hero.style.setProperty('--s', s.toFixed(4));
    var extra = Math.max(0, 960 * c - H);
    heroPhoto.style.width = (1932 * c) + 'px';
    heroPhoto.style.height = (1079 * c) + 'px';
    heroPhoto.style.left = ((W - 1440 * c) / 2 - 243 * c) + 'px';
    heroPhoto.style.top = (-extra * FOCUS_Y - 118 * c) + 'px';
  }

  /* ---- about: scale the 1440x1206 frame so it is always fully visible (width or screen height decides) ---- */
  var about = document.getElementById('about');
  var ABOUT_MIN_H = 700; /* on very short windows the section may be taller than the screen rather than get unreadably small */
  function fitAbout() {
    var W = document.documentElement.clientWidth, H = Math.max(window.innerHeight, ABOUT_MIN_H);
    about.style.setProperty('--s', Math.min(W / 1440, H / 1206).toFixed(4));
  }

  document.querySelectorAll('.vslot.fb').forEach(function (el) { el.style.setProperty('--fs', el.getAttribute('data-fs')); });

  /* ---- asset slots: show the placeholder until the real file loads ---- */
  document.querySelectorAll('.slot img, .vslot img').forEach(function (img) {
    var box = img.parentElement;
    function ok() { if (img.naturalWidth) box.classList.add('ok'); else bad(); }
    function bad() { img.style.display = 'none'; }
    if (img.complete) ok(); else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
  });

  /* ---- news cards (looped) ---- */
  var NEWS = [ /* order = left to right in the design, starting at x = -310 */
    { d: '00 Mon 2026', t: 'News headline placeholder goes here, up to three lines', img: 'news-5.jpg', x: 44, y: -15, w: 593, h: 334 },
    { d: '12 Mon 2026', t: 'Exploring the boundaries between sound, image and perception', img: 'news-1.jpg', x: -24, y: -21, w: 587, h: 330 },
    { d: '06 Mon 2026', t: 'New perspectives emerge through experimental moving images', img: 'news-2.jpg', x: -41, y: -27, w: 479, h: 333 },
    { d: '23 Mon 2026', t: 'News headline placeholder goes here, up to three lines', img: 'news-3.jpg', x: -18, y: -10, w: 432, h: 321 },
    { d: '18 Mon 2026', t: 'News headline placeholder goes here, up to three lines', img: 'news-4.jpg', x: -52, y: -1, w: 433, h: 258 }
  ];
  var PITCH = 415.5, SET = PITCH * NEWS.length, START = -310;
  var track = document.getElementById('track');
  var cards = [];
  for (var s = 0; s < 3; s++) {
    NEWS.forEach(function (n, i) {
      var c = document.createElement('a');
      c.className = 'ncard'; c.href = '#news';
      c.style.left = (START - SET + s * SET + i * PITCH) + 'px';
      c.innerHTML = '<div class="ph"><div class="slot" data-label="' + n.img + ' · ' + n.w + '×' + n.h + '" style="left:' + n.x + 'px;top:' + n.y + 'px;width:' + n.w + 'px;height:' + n.h + 'px"><img src="assets/' + n.img + '" alt=""></div></div>' +
        '<div class="dt">' + n.d + '</div><div class="hd">' + n.t + '</div>';
      track.appendChild(c); cards.push(c);
      var img = c.querySelector('img'), box = img.parentElement;
      img.addEventListener('load', function () { box.classList.add('ok'); });
      img.addEventListener('error', function () { img.style.display = 'none'; });
    });
  }
  /* news arrows: step one card at a time, looping (no motion) */
  var newsBoost = 0;
  function wrap(v) { return ((v + SET / 2) % SET + SET) % SET - SET / 2; }
  function render() { track.style.transform = 'translate3d(' + wrap(newsBoost).toFixed(1) + 'px,0,0)'; }
  function step(dir) { newsBoost = wrap(newsBoost + dir * PITCH); render(); }
  document.getElementById('nnext').addEventListener('click', function (e) { e.preventDefault(); step(-1); });
  document.getElementById('nprev').addEventListener('click', function (e) { e.preventDefault(); step(1); });
  render();

  /* ---- anchor links (account for the page scale) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var t = id && document.getElementById(id);
      if (!t || a.id === 'nprev' || a.id === 'nnext') { if (a.getAttribute('href') === '#') e.preventDefault(); return; }
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset, behavior: 'auto' });
    });
  });

  /* press D to outline the asset slots that are still missing */
  document.addEventListener('keydown', function (e) { if (e.key === 'd' || e.key === 'D') document.body.classList.toggle('debug'); });

  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  fit();
})();
