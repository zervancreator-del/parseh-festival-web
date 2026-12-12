(function () {
  'use strict';
  var root = document.documentElement;

  /* ---- one scale for every fluid section: the 1440 px content column fits the width and the screen height ---- */
  var MIN_H = 700; /* on very short windows a section may be taller than the screen rather than get unreadably small */
  function fit() {
    var W = root.clientWidth, H = Math.max(window.innerHeight, MIN_H);
    root.style.setProperty('--c', Math.min(W / 1440, H / 1206).toFixed(4));
    fitHero();
    fitBanners(W, Math.min(W / 1440, H / 1206));
  }

  /* ---- banners 1 and 2: the photo keeps its design position in the stage; on wide windows it is enlarged (max 1.15)
         around an anchor point (the figure / the horse) so the faded side edges reach past the screen edges; on ultra-wide
         screens the rest is filled with the band colour. AX = anchor x in the stage; L0 / R0 = photo edges without the 8% fade,
         all in design px ---- */
  var banner1 = document.getElementById('banner1');
  var banner2 = document.getElementById('banner2');
  function fitBanner(el, W, S, AX, L0, R0) {
    var left = (W - 1440 * S) / 2;                         /* stage left edge in px */
    var fl = (AX + left / S) / (AX - L0);
    var fr = ((W - left) / S - AX) / (R0 - AX);
    el.style.setProperty('--f', Math.min(1.15, Math.max(1, fl, fr)).toFixed(4));
  }
  function fitBanners(W, S) {
    fitBanner(banner1, W, S, 319, -464 + 171, 1680 - 171);   /* photo -464 .. 1680 (2144 wide), fade 171 */
    fitBanner(banner2, W, S, 720, -616 + 213.5, 2053 - 213.5); /* photo -616 .. 2053 (2669 wide), fade 213.5 */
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
