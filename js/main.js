(function () {
  'use strict';
  var root = document.documentElement;
  window.__motion = true;                                   /* tells the page in <head> that scripting works (it keeps content hidden for reveals only when this is true) */
  var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  /* ---- ONE scale for the whole page, taken from the hero frame (1440 x 960): see the layout notes in style.css ---- */
  var MOBILE = window.matchMedia('(max-width:899px), (orientation:portrait) and (max-width:1100px)');
  function fitMobile(W) {
    var wide = W >= 600, pad = wide ? 48 : 20, inner = W - 2 * pad;
    function k(name, v) { root.style.setProperty(name, v.toFixed(4)); }
    k('--u', 1);
    k('--k-team', (inner - (wide ? 36 : 12)) / (wide ? 4 : 2) / 221 - .002);
    k('--k-cfe', Math.min(inner, 400) / 380);
    k('--k-prog', Math.min(inner, 480) / 524);
    k('--k-news', Math.min(W * .84, 400) / 397);
    banner1.style.setProperty('--u', (W / 900).toFixed(4));    /* crop to the lettering */
    banner2.style.setProperty('--u', (W / 1230).toFixed(4));
    banner1.style.setProperty('--f', 1); banner2.style.setProperty('--f', 1);
  }
  var MIN_H = 640; /* on very short windows a screen may be taller than the window rather than get unreadably small */
  function fit() {
    if (MOBILE.matches) { fitMobile(root.clientWidth); return; }
    document.body.classList.remove('menu');
    banner1.style.removeProperty('--u'); banner2.style.removeProperty('--u');
    var W = root.clientWidth, H = hero.clientHeight || Math.max(window.innerHeight, MIN_H);
    var u = Math.min(W / 1440, H / 960);
    root.style.setProperty('--u', u.toFixed(4));
    fitHero();
    fitBanners(W, u);
  }

  /* ---- banners 1 and 2: the photo keeps its design position in the stage; on wide windows it is enlarged (max 1.15)
         around an anchor point (the figure / the horse) so the faded side edges reach past the screen edges; on ultra-wide
         screens the rest is filled with the band colour. AX = anchor x in the stage; L0 / R0 = photo edges without the 8% fade,
         all in design px ---- */
  var banner1 = document.getElementById('banner1');
  var banner2 = document.getElementById('banner2');
  var DRIFT = 40;                                          /* the banner photos drift sideways by up to 36 design px; keep that margin covered */
  function fitBanner(el, W, S, AX, L0, R0) {
    var left = (W - 1440 * S) / 2;                         /* stage left edge in px */
    var fl = (AX + left / S + DRIFT) / (AX - L0);
    var fr = ((W - left) / S - AX + DRIFT) / (R0 - AX);
    el.style.setProperty('--f', Math.min(1.15, Math.max(1, fl, fr)).toFixed(4));
  }
  function fitBanners(W, S) {
    fitBanner(banner1, W, S, 319, -464 + 171, 1680 - 171);   /* photo -464 .. 1680 (2144 wide), fade 171 */
    fitBanner(banner2, W, S, 720, -616 + 213.5, 2053 - 213.5); /* photo -616 .. 2053 (2669 wide), fade 213.5 */
  }

  /* ---- hero: scale the 1440x960 design to the screen, photo covers the whole hero ---- */
  var hero = document.getElementById('hero');
  var heroPhoto = document.getElementById('hero-photo');
  var heroSlack = 0;
  var FOCUS_Y = 0.2; /* 0 = keep the top of the design, 1 = keep the bottom, when the screen is wider than 3:2 */
  function fitHero() {
    var W = hero.clientWidth, H = hero.clientHeight;
    var c = Math.max(W / 1440, H / 960);         /* photo: covers the design window */
    var extra = Math.max(0, 960 * c - H);
    heroSlack = extra * FOCUS_Y + 118 * c;       /* how far the photo can move down before its top edge shows */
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
  /* l = the two headline lines as in the design, w = their widths in the frame (design px), fs = font size.
     For a real headline with other text, replace l/w with t: 'text' and it wraps on its own. */
  var PH = ['News headline placeholder', 'goes here, up to three lines'], PW = [329, 322];
  var NEWS = [ /* order = left to right in the design, starting at x = -310 */
    { d: '00 Mon 2026', l: PH, w: PW, fs: 21.5, img: 'news-5.jpg', alt: 'Video installation: two large screens showing a bearded man in profile' },
    { d: '12 Mon 2026', l: ['Exploring the boundaries between', 'sound, image and perception'], w: [352.5, 305], fs: 20, img: 'news-1.jpg', alt: 'A vintage film projector with two reels' },
    { d: '06 Mon 2026', l: ['New perspectives emerge through', 'experimental moving images'], w: [348, 293], fs: 20, img: 'news-2.jpg', alt: 'Film still: an eye among layered lights' },
    { d: '23 Mon 2026', l: PH, w: PW, fs: 21.5, img: 'news-3.jpg', alt: 'Stage light play: a silhouette, a shadow hand and discs of light' },
    { d: '18 Mon 2026', l: PH, w: PW, fs: 21.5, img: 'news-4.jpg', alt: 'An audience watching a performer and a projected haiku' }
  ];
  var PITCH = 415.5, SET = PITCH * NEWS.length, START = -310;
  var track = document.getElementById('track');
  var cards = [];
  for (var s = 0; s < 3; s++) {
    NEWS.forEach(function (n, i) {
      var c = document.createElement('a');
      c.className = 'ncard'; c.href = '#news'; c.style.setProperty('--k', i);
      c.style.left = (START - SET + s * SET + i * PITCH) + 'px';
      var head = n.t || n.l.map(function (line) { return '<span>' + line + '</span>'; }).join('');
      c.innerHTML = '<div class="ph"><div class="slot" data-label="' + n.img + '"><img data-sc=".05" src="assets/' + n.img + '" alt="' + n.alt + '"></div></div>' +
        '<div class="dt">' + n.d + '</div><div class="hd"' + (n.fs ? ' style="font-size:' + n.fs + 'px"' : '') + '>' + head + '</div>';
      if (s !== 1) { c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); }   /* the two copies are only for the loop */
      track.appendChild(c); cards.push(c);
      var img = c.querySelector('img'), box = img.parentElement;
      img.addEventListener('load', function () { box.classList.add('ok'); });
      img.addEventListener('error', function () { img.style.display = 'none'; });
    });
  }
  /* headline lines: adjust the letter spacing so each line is as wide as in the design, with Mont or with the fallback font */
  function fitHeadlines() {
    cards.forEach(function (c, i) {
      var w = NEWS[i % NEWS.length].w;
      if (!w) return;
      c.querySelectorAll('.hd span').forEach(function (sp, k) {
        sp.style.letterSpacing = '0px';
        var natural = sp.offsetWidth;                        /* layout width, not affected by the page scale */
        sp.style.letterSpacing = clamp((w[k] - natural) / sp.textContent.length, -1.2, .4).toFixed(3) + 'px';
      });
    });
  }
  fitHeadlines();
  if (document.fonts) document.fonts.ready.then(fitHeadlines);
  window.addEventListener('load', fitHeadlines);

  /* news arrows: slide one card at a time; the row is repeated three times, so after each slide it is moved back
     to the middle copy without any visible jump */
  var newsBoost = 0;
  function wrap(v) { return ((v + SET / 2) % SET + SET) % SET - SET / 2; }
  function render(animate) {
    track.style.transition = animate && !REDUCE ? 'transform .7s var(--ease)' : 'none';
    track.style.transform = 'translate3d(' + newsBoost.toFixed(1) + 'px,0,0)';
  }
  function settle() { newsBoost = wrap(newsBoost); render(false); }
  function step(dir) {
    if (Math.abs(newsBoost + dir * PITCH) > 3 * PITCH) return;   /* ignore a burst of clicks beyond three cards */
    newsBoost += dir * PITCH; render(true);
    if (REDUCE) settle();
  }
  track.addEventListener('transitionend', function (e) { if (e.target === track && e.propertyName === 'transform') settle(); });
  document.getElementById('nnext').addEventListener('click', function (e) { e.preventDefault(); step(-1); });
  document.getElementById('nprev').addEventListener('click', function (e) { e.preventDefault(); step(1); });
  render(false);

  /* ---- mobile menu: the hamburger opens the nav full screen ---- */
  var burger = document.querySelector('.hburger');
  function menu(open) { document.body.classList.toggle('menu', open); burger.setAttribute('aria-expanded', String(open)); }
  burger.addEventListener('click', function (e) {
    if (!MOBILE.matches) return;
    e.preventDefault(); e.stopImmediatePropagation();
    menu(!document.body.classList.contains('menu'));
  }, true);
  document.querySelectorAll('.hnav a, .hlogo').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });

  /* ---- anchor links (account for the page scale) ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var t = id && document.getElementById(id);
      if (!t || a.id === 'nprev' || a.id === 'nnext') { if (a.getAttribute('href') === '#') e.preventDefault(); return; }
      e.preventDefault();
      var extra = MOBILE.matches ? 0 : Math.max(0, t.offsetHeight - window.innerHeight) / 2;   /* a section taller than the screen is centred */
      window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset + extra, behavior: REDUCE ? 'auto' : 'smooth' });
    });
  });

  /* ---- motion ----
     1) Reveals: [data-r] elements get the class "in" while they are on screen and lose it once they are well off screen
        (two observers with different margins, so nothing flickers at the edge). They play again every time they come back,
        from either direction.
     2) Scroll-linked: data-px / data-py (drift in design px) and data-sc (settling zoom) are computed from where the section sits
        in the window, on every scroll frame, so they simply run backwards when you scroll back.
     3) Hero: the photo and the text move at different speeds and the text fades out as you leave the hero. */
  var revealEls = [].slice.call(document.querySelectorAll('[data-r]'));
  revealEls.forEach(function (el) { var d = el.getAttribute('data-d'); if (d) el.style.setProperty('--d', d); });
  if ('IntersectionObserver' in window && !REDUCE) {
    var seeIn = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); }); }, { rootMargin: '0px 0px -24px 0px' });
    var seeOut = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) e.target.classList.remove('in'); }); }, { rootMargin: '30% 0px 30% 0px' });
    revealEls.forEach(function (el) { seeIn.observe(el); seeOut.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  var driftItems = [];
  document.querySelectorAll('[data-px],[data-py],[data-sc]').forEach(function (el) {
    driftItems.push({ el: el, sec: el.closest('.fl, .hero'), px: parseFloat(el.getAttribute('data-px')) || 0, py: parseFloat(el.getAttribute('data-py')) || 0, sc: parseFloat(el.getAttribute('data-sc')) || 0 });
  });
  var cue = document.querySelector('.cue-link'), heroStage = hero.querySelector('.stage');
  var ticking = false;
  function paint() {
    ticking = false;
    if (MOBILE.matches) {                                     /* no scroll drift on small screens; clear any desktop values */
      driftItems.forEach(function (it) { it.el.style.translate = ''; it.el.style.scale = ''; });
      return;
    }
    var vh = window.innerHeight, y = window.pageYOffset, H = hero.clientHeight;
    /* hero */
    var t = clamp(y / H, 0, 1);
    heroStage.style.translate = '0 ' + (-y * 0.1).toFixed(1) + 'px';
    heroStage.style.opacity = (1 - clamp(t * 1.15, 0, 1)).toFixed(3);
    heroPhoto.style.translate = '0 ' + Math.min(y * 0.16, heroSlack).toFixed(1) + 'px';
    if (cue) cue.style.opacity = (1 - clamp(t * 5, 0, 1)).toFixed(3);
    /* sections: drift and zoom */
    var rects = [];                                          /* one measurement per section per frame */
    driftItems.forEach(function (it) {
      var i = rects.findIndex(function (r) { return r.sec === it.sec; });
      if (i < 0) { rects.push({ sec: it.sec, box: it.sec.getBoundingClientRect() }); i = rects.length - 1; }
      var r = rects[i].box;
      if (r.bottom < -vh * 0.3 || r.top > vh * 1.3) return;  /* far away: keep the last value */
      var p = clamp((vh - r.top) / (vh + r.height), 0, 1);   /* 0 = section just below the screen, 1 = just above it */
      if (it.px || it.py) it.el.style.translate = (it.px * (2 * p - 1)).toFixed(1) + 'px ' + (it.py * (2 * p - 1)).toFixed(1) + 'px';
      if (it.sc) it.el.style.scale = (1 + it.sc * (1 - clamp(p * 2, 0, 1))).toFixed(4);
    });
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(paint); } }
  if (!REDUCE) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', onScroll);
    onScroll();
  }

  /* press D to outline the asset slots that are still missing */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'd' || e.key === 'D') document.body.classList.toggle('debug');
    if (e.key === 'g' || e.key === 'G') document.body.classList.toggle('grid');   /* layout guides */
  });

  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  fit();
})();
