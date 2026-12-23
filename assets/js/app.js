(function () {
  'use strict';

  var PREVIEW = /[?&]preview=1/.test(location.search);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var noop = function () {};

  function S(p, sw) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.8) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  function F(p) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + p + '</svg>'; }
  var ICONS = {
    ig: S('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>'),
    crown: F('<path d="M3 8l4.2 3.6L12 4.5l4.8 7.1L21 8l-1.9 10H4.9L3 8z"/><rect x="5" y="19.3" width="14" height="1.9" rx=".95"/>'),
    star: F('<path d="M12 1.5c.7 5.6 4.9 9.8 10.5 10.5-5.6.7-9.8 4.9-10.5 10.5-.7-5.6-4.9-9.8-10.5-10.5C7.1 11.3 11.3 7.1 12 1.5z"/>'),
    external: S('<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.500 6H10"/>'),
    search: S('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>', 2),
    play: F('<path d="M8 5.2v13.6a.6.6 0 00.9.5l11-6.8a.6.6 0 000-1l-11-6.8a.6.6 0 00-.9.5z"/>'),
    pause: F('<rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/>'),
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12.500 19V5L7.500 9.500H4z" fill="currentColor" stroke="none"/><path d="M16 9a4.200 4.200 0 010 6M18.600 6.600a7.800 7.800 0 010 10.800"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12.500 19V5L7.500 9.500H4z" fill="currentColor" stroke="none"/><path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/></svg>',
    close: S('<path d="M6 6l12 12M18 6L6 18"/>', 2),
    note: S('<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.800"/><circle cx="17.500" cy="16" r="2.800"/>')
  };
  function ic(n) { return ICONS[n] || ''; }
  function fillIcons(root) {
    (root || document).querySelectorAll('[data-ic]').forEach(function (el) { el.innerHTML = ICONS[el.getAttribute('data-ic')] || ''; });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function igHandle(v) {
    v = String(v || '').trim();
    if (!v) return '';
    v = v.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '');
    v = v.split(/[\/?#]/)[0];
    return v.replace(/[^A-Za-z0-9._]/g, '');
  }
  function firstChar(s) { var a = Array.from(String(s || '?').trim()); return (a[0] || '?').toUpperCase(); }

  var DEF = {
    site: {
      name: 'Westhow.GANG', tagline: 'MEMBER LASTNAME ALL AMMATA', topRight: 'V.2026.1',
      enterTitle: 'MEMBER ENTER', enterSub: 'CLICK CHECK MEMBER', searchPlaceholder: 'SEARCH MEMBER',
      footer: 'Website Westhow.GANG', splash: true, snow: 'medium', bannerDim: 55, videoOnMobile: true, url: ''
    },
    banner: '',
    preview: { image: '', title: 'Westhow.GANG', description: '', favicon: '', imageW: 0, imageH: 0 },
    music: { source: 'none', youtube: '', mp3: '', start: 0, volume: 50, title: '', artist: '', cover: '' },
    roles: [
      { id: 'founder', label: 'FOUNDERS', badge: 'FOUNDER', color: 'gold', crown: true },
      { id: 'leader', label: 'LEADERS', badge: 'LEADER', color: 'red', crown: true },
      { id: 'member', label: 'MEMBERS', badge: 'MEMBER', color: 'silver', crown: false }
    ],
    members: []
  };
  function normalize(d) {
    d = d || {};
    return {
      site: Object.assign({}, DEF.site, d.site || {}),
      banner: d.banner || '',
      bannerType: d.bannerType || '',
      preview: Object.assign({}, DEF.preview, d.preview || {}),
      music: Object.assign({}, DEF.music, d.music || {}),
      roles: (Array.isArray(d.roles) && d.roles.length) ? d.roles : DEF.roles,
      members: Array.isArray(d.members) ? d.members : []
    };
  }

  var state = { d: normalize(), view: 'splash', q: '' };
  var el = {
    bg: $('#bg'), bgImg: $('#bgImg'), bgVid: $('#bgVid'), splash: $('#splash'), list: $('#list'),
    sections: $('#sections'), pop: $('#pop'), backdrop: $('#backdrop'), q: $('#q')
  };

  var Snow = (function () {
    var c = $('#snow'), ctx = c.getContext('2d', { alpha: true });
    var w = 0, h = 0, flakes = [], raf = 0, last = 0, level = 'medium', reduce = false;
    try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    var BASE = { off: 0, low: 26, medium: 52, high: 90 };

    function target() {
      var n = BASE[level] == null ? 52 : BASE[level];
      if (w < 700) n = Math.round(n * 0.6);
      if (reduce) n = Math.round(n * 0.4);
      return n;
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fit();
    }
    function make(anyY) {
      return {
        x: Math.random() * w, y: anyY ? Math.random() * h : -10,
        r: Math.random() * 1.9 + 0.7, vy: Math.random() * 0.45 + 0.25,
        ph: Math.random() * 6.28, sw: Math.random() * 0.5 + 0.15, a: Math.random() * 0.45 + 0.35
      };
    }
    function fit() {
      var n = target();
      while (flakes.length < n) flakes.push(make(true));
      if (flakes.length > n) flakes.length = n;
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      var dt = last ? Math.min((t - last) / 16.67, 3) : 1; last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.ph += 0.012 * dt;
        f.y += f.vy * dt * (0.8 + f.r * 0.3);
        f.x += Math.sin(f.ph) * f.sw * dt;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8; else if (f.x < -8) f.x = w + 8;
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    function run() { if (!raf && target() > 0) { last = 0; raf = requestAnimationFrame(frame); } }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } ctx.clearRect(0, 0, w, h); }
    function set(l) {
      level = l || 'medium';
      fit();
      if (target() === 0) stop(); else run();
    }
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (raf) { cancelAnimationFrame(raf); raf = 0; } } else run();
    });
    resize();
    return { set: set };
  })();

  var Music = (function () {
    var mw = $('#mw'), holder = $('#ytHolder');
    var cfg = null, kind = 'none', audio = null, yt = null, ytReady = false, ytBroken = false, ytTouched = false;
    var playing = false, started = false, wantPlay = false, silent = false, revealed = false, broken = false;
    var startSec = 0, vol = 0.5, muted = false, sig = '', gen = 0, minimized = window.innerWidth < 760, ui = {};

    function parseYT(u) {
      u = String(u || '').trim();
      if (!u) return '';
      var m = u.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
      if (m) return m[1];
      return /^[A-Za-z0-9_-]{11}$/.test(u) ? u : '';
    }
    function volumeSupported() {
      try { var a = new Audio(); a.volume = 0.5; return a.volume === 0.5; } catch (e) { return false; }
    }

    function teardown() {
      gen++;
      try { if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); } } catch (e) {}
      try { if (yt && yt.destroy) yt.destroy(); } catch (e) {}
      audio = null; yt = null; ytReady = false; ytBroken = false; ytTouched = false; broken = false;
      playing = false; started = false; wantPlay = false;
      holder.innerHTML = '<div id="ytPlayer"></div>';
    }

    function init(m, opts) {
      var s = JSON.stringify(m) + '|' + !!(opts && opts.silent);
      if (s === sig) return;
      sig = s;
      teardown();
      cfg = m; silent = !!(opts && opts.silent);
      startSec = Math.max(0, +m.start || 0);
      vol = clamp((m.volume == null ? 50 : +m.volume) / 100, 0, 1);
      muted = false;
      var id = parseYT(m.youtube);
      if (m.source === 'mp3' && m.mp3) kind = 'mp3';
      else if (m.source === 'youtube' && id) kind = 'yt';
      else kind = 'none';
      if (kind === 'none') { mw.hidden = true; return; }
      build(id);
      if (silent) return;
      if (kind === 'mp3') setupAudio(); else setupYT(id);
    }

    function build(id) {
      var coverSrc = cfg.cover || (kind === 'yt' ? 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' : '');
      function disc(cls) {
        return '<span class="cd-w ' + cls + '"><span class="cd' + (coverSrc ? '' : ' noimg') + '">' +
          (coverSrc ? '<img src="' + esc(coverSrc) + '" alt="" referrerpolicy="no-referrer">' : '') + '</span></span>';
      }
      mw.hidden = false;
      mw.className = 'mw' + (minimized ? ' is-min' : '') + (revealed ? ' is-show' : '') + (volumeSupported() ? '' : ' no-vol');
      mw.innerHTML =
        '<div class="mw-card">' +
          '<div class="mw-top">' +
            disc('lg') +
            '<div class="mw-meta"><div class="mw-title">' + esc(cfg.title || (kind === 'yt' ? 'YouTube' : 'Music')) + '</div>' +
            '<div class="mw-artist"><i></i><span>' + esc(cfg.artist || '') + '</span></div></div>' +
          '</div>' +
          '<div class="mw-ctl">' +
            '<button class="mw-b mw-mute" type="button" aria-label="Mute"><span class="ic"></span></button>' +
            '<button class="mw-b mw-play" type="button" aria-label="Play / Pause"><span class="ic"></span></button>' +
            '<span class="mw-state">Paused</span>' +
          '</div>' +
          '<div class="mw-vol"><span class="ic">' + ic('vol') + '</span>' +
            '<input type="range" min="0" max="100" step="1" aria-label="Volume"><output>50%</output></div>' +
        '</div>' +
        '<button class="mw-fab" type="button" aria-label="Music">' + disc('sm') + '</button>';
      ui = {
        imgs: mw.querySelectorAll('.cd img'), mute: mw.querySelector('.mw-mute .ic'), play: mw.querySelector('.mw-play .ic'),
        state: mw.querySelector('.mw-state'), range: mw.querySelector('input[type=range]'), out: mw.querySelector('output')
      };
      Array.prototype.forEach.call(ui.imgs, function (im) {
        im.addEventListener('error', function () { var c = im.parentNode; c.classList.add('noimg'); im.remove(); });
      });
      mw.querySelector('.mw-fab').addEventListener('click', function () {
        minimized = !minimized; mw.classList.toggle('is-min', minimized);
      });
      mw.querySelector('.mw-play').addEventListener('click', toggle);
      mw.querySelector('.mw-mute').addEventListener('click', function () { muted = !muted; applyVol(); render(); });
      ui.range.addEventListener('input', function () {
        vol = clamp(+ui.range.value / 100, 0, 1);
        if (vol > 0) muted = false;
        applyVol(); render();
      });
      render();
    }

    function render() {
      if (!ui.state) return;
      mw.classList.toggle('is-playing', playing);
      ui.play.innerHTML = playing ? ic('pause') : ic('play');
      ui.mute.innerHTML = (muted || vol === 0) ? ic('mute') : ic('vol');
      var st = 'Paused';
      if (broken || ytBroken) st = 'Error';
      else if (playing) st = 'Playing';
      else if (wantPlay && kind === 'yt' && !ytReady) st = 'Loading';
      ui.state.textContent = st;
      var p = Math.round((muted ? 0 : vol) * 100);
      ui.range.value = p; ui.range.style.setProperty('--p', p + '%'); ui.out.textContent = p + '%';
    }

    function applyVol() {
      try { if (audio) { audio.volume = vol; audio.muted = muted; } } catch (e) {}
      try { if (yt && ytReady) { yt.setVolume(Math.round(vol * 100)); if (muted) yt.mute(); else yt.unMute(); } } catch (e) {}
    }

    function seekAudio() {
      try {
        var t = startSec, d = audio.duration;
        if (isFinite(d) && t >= d - 1) t = 0;
        audio.currentTime = t;
      } catch (e) {}
    }
    function setupAudio() {
      var g = gen;
      audio = new Audio();
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      audio.src = cfg.mp3;
      applyVol();
      audio.addEventListener('loadedmetadata', function () { if (g === gen && audio.currentTime < 0.5) seekAudio(); });
      audio.addEventListener('play', function () { playing = true; render(); });
      audio.addEventListener('pause', function () { playing = false; render(); });
      audio.addEventListener('ended', function () { seekAudio(); var p = audio.play(); if (p && p.catch) p.catch(noop); });
      audio.addEventListener('error', function () { broken = true; render(); });
    }

    function loadYT(cb) {
      if (window.YT && window.YT.Player) return cb();
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) try { prev(); } catch (e) {} cb(); };
      if (!document.getElementById('yt-api')) {
        var s = document.createElement('script'); s.id = 'yt-api'; s.async = true;
        s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
      }
    }
    function setupYT(id) {
      var g = gen;
      loadYT(function () {
        if (g !== gen) return;
        var pv = { controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, modestbranding: 1, iv_load_policy: 3, start: Math.floor(startSec) };
        if (/^https?:/.test(location.protocol)) pv.origin = location.origin;
        yt = new window.YT.Player('ytPlayer', {
          width: 200, height: 200, videoId: id, playerVars: pv,
          events: {
            onReady: function () {
              if (g !== gen) return;
              ytReady = true; applyVol();
              if (wantPlay) ytPlay();
              render();
            },
            onStateChange: function (e) {
              if (g !== gen) return;
              if (e.data === 1) playing = true;
              else if (e.data === 2) playing = false;
              else if (e.data === 0) { playing = false; try { yt.seekTo(startSec, true); yt.playVideo(); } catch (x) {} }
              render();
            },
            onError: function () { ytBroken = true; render(); }
          }
        });
      });
    }
    function ytPlay() {
      try {
        if (!ytTouched) { ytTouched = true; yt.seekTo(startSec, true); }
        yt.playVideo();
      } catch (e) {}
    }

    function start() {
      if (silent || kind === 'none' || started) return;
      started = true;
      if (kind === 'mp3') {
        if (audio.readyState >= 1 && audio.currentTime < 0.5) seekAudio();
        var p = audio.play();
        if (p && p.catch) p.catch(function () { started = false; });
      } else {
        wantPlay = true;
        if (ytReady) ytPlay();
        render();
      }
    }
    function toggle() {
      if (silent || kind === 'none') return;
      if (kind === 'mp3') {
        if (audio.paused) { started = true; var p = audio.play(); if (p && p.catch) p.catch(noop); }
        else audio.pause();
      } else {
        if (!ytReady) { wantPlay = true; started = true; render(); return; }
        var s = -1; try { s = yt.getPlayerState(); } catch (e) {}
        if (s === 1) { wantPlay = false; yt.pauseVideo(); } else { wantPlay = true; ytPlay(); }
      }
    }
    function reveal(on) {
      revealed = !!on;
      mw.classList.toggle('is-show', revealed);
    }
    return { init: init, start: start, reveal: reveal };
  })();

  function roleIndex(d, m) {
    for (var i = 0; i < d.roles.length; i++) if (d.roles[i].id === m.role) return i;
    return d.roles.length - 1;
  }
  function avatarHTML(m) {
    if (m.avatar) return '<img src="' + esc(m.avatar) + '" alt="" loading="lazy" decoding="async" data-fb="' + esc(firstChar(m.name)) + '">';
    return '<div class="av-init">' + esc(firstChar(m.name)) + '</div>';
  }

  function renderList(keepAnim) {
    var d = state.d, q = (state.q || '').trim().toLowerCase();
    var groups = d.roles.map(function (r) { return { r: r, items: [] }; });
    d.members.forEach(function (m) {
      var g = groups[roleIndex(d, m)];
      if (!q || String(m.name || '').toLowerCase().indexOf(q) > -1) g.items.push(m);
    });
    var html = '', n = 0, any = false;
    groups.forEach(function (g) {
      if (!g.items.length) return;
      any = true;
      var r = g.r;
      html += '<section class="sec c-' + esc(r.color || 'silver') + '">' +
        '<div class="sec-h"><span class="sec-line"></span><h2>' +
        (r.crown ? '<span class="ic">' + ic('crown') + '</span>' : '') +
        esc(r.label) + ' <small>(' + g.items.length + ')</small></h2><span class="sec-line"></span></div>' +
        '<div class="grid">';
      g.items.forEach(function (m) {
        var ig = igHandle(m.instagram);
        html += '<article class="card' + (r.crown ? ' tint' : '') + '" data-id="' + esc(m.id) + '" tabindex="0" style="--i:' + Math.min(n++, 24) + '">' +
          (r.crown ? '<span class="crown ic">' + ic('crown') + '</span>' : '') +
          '<div class="avatar">' + avatarHTML(m) + '</div>' +
          '<div class="info"><h3 class="name">' + esc(m.name) + '</h3>' +
          '<span class="badge"><span class="ic">' + ic('star') + '</span>' + esc(r.badge) + '</span></div>' +
          (ig ? '<a class="ig" href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><span class="ic">' + ic('ig') + '</span></a>' : '') +
          '</article>';
      });
      html += '</div></section>';
    });
    if (!any) html = '<p class="empty">' + (q ? 'NO MEMBER FOUND' : 'NO MEMBER YET') + '</p>';
    el.sections.classList.toggle('no-anim', !!keepAnim);
    el.sections.innerHTML = html;
    closePop(true);
  }

  var Pop = { cur: null, t: 0, modal: false };
  var canHover = false;
  try { canHover = matchMedia('(hover:hover) and (pointer:fine)').matches; } catch (e) {}

  function findMember(id) {
    for (var i = 0; i < state.d.members.length; i++) if (state.d.members[i].id === id) return state.d.members[i];
    return null;
  }
  function openPop(card, modal) {
    var m = findMember(card.getAttribute('data-id'));
    if (!m) return;
    var d = state.d, r = d.roles[roleIndex(d, m)], ig = igHandle(m.instagram);
    var wasOn = el.pop.classList.contains('is-on');
    if (Pop.cur && Pop.cur !== card) Pop.cur.classList.remove('is-active');
    Pop.cur = card; Pop.modal = !!modal;
    card.classList.add('is-active');
    el.pop.className = 'pop c-' + (r.color || 'silver') + (r.crown ? ' tint' : '') + (modal ? ' is-modal' : '');
    el.pop.innerHTML =
      '<div class="pop-head"><div class="pop-av">' + avatarHTML(m) + '</div>' +
      '<div class="pop-ico">' + (ig ? '<span class="ic">' + ic('ig') + '</span>' : '') +
      '<button class="pop-x" type="button" aria-label="Close"><span class="ic">' + ic('close') + '</span></button></div></div>' +
      '<div class="pop-name">' + esc(m.name) + '</div>' +
      (ig ? '<a class="pop-handle" href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener noreferrer"><span class="ic">' + ic('ig') + '</span><span>instagram.com/' + esc(ig) + '</span></a>' : '') +
      '<span class="badge"><span class="ic">' + ic('star') + '</span>' + esc(r.badge) + '</span>' +
      (ig ? '<a class="pop-btn" href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener noreferrer"><span class="ic">' + ic('external') + '</span>VIEW PROFILE</a>' : '');
    if (modal) {
      el.backdrop.classList.add('is-on');
    } else {
      var rc = card.getBoundingClientRect(), w = el.pop.offsetWidth, h = el.pop.offsetHeight, vw = window.innerWidth, vh = window.innerHeight, gap = 10;
      var left = rc.right + gap;
      if (left + w > vw - 10) left = rc.left - w - gap;
      if (left < 10) left = clamp(rc.left + (rc.width - w) / 2, 10, Math.max(10, vw - w - 10));
      var top = clamp(rc.top + rc.height / 2 - h / 2, 10, Math.max(10, vh - h - 10));
      el.pop.style.left = left + 'px'; el.pop.style.top = top + 'px';
    }
    if (wasOn) el.pop.classList.add('is-on');
    else requestAnimationFrame(function () { el.pop.classList.add('is-on'); });
  }
  function closePop(now) {
    clearTimeout(Pop.t);
    if (Pop.cur) { Pop.cur.classList.remove('is-active'); Pop.cur = null; }
    el.pop.classList.remove('is-on');
    el.backdrop.classList.remove('is-on');
    Pop.modal = false;
  }
  function schedClose() { clearTimeout(Pop.t); Pop.t = setTimeout(closePop, 140); }

  el.sections.addEventListener('mouseover', function (e) {
    if (!canHover) return;
    var c = e.target.closest ? e.target.closest('.card') : null;
    if (!c) return;
    clearTimeout(Pop.t);
    if (c === Pop.cur) return;
    Pop.t = setTimeout(function () { openPop(c, false); }, 70);
  });
  el.sections.addEventListener('mouseout', function (e) {
    if (!canHover) return;
    var c = e.target.closest ? e.target.closest('.card') : null;
    if (!c) return;
    if (e.relatedTarget && (c.contains(e.relatedTarget) || el.pop.contains(e.relatedTarget))) return;
    schedClose();
  });
  el.sections.addEventListener('focusin', function (e) {
    var c = e.target.closest ? e.target.closest('.card') : null;
    if (c && canHover) openPop(c, false);
  });
  el.sections.addEventListener('click', function (e) {
    if (canHover) return;
    if (e.target.closest('.ig')) return;
    var c = e.target.closest('.card');
    if (c) openPop(c, true);
  });
  el.pop.addEventListener('mouseenter', function () { clearTimeout(Pop.t); });
  el.pop.addEventListener('mouseleave', function () { if (!Pop.modal) schedClose(); });
  el.pop.addEventListener('click', function (e) { if (e.target.closest('.pop-x')) closePop(); });
  el.backdrop.addEventListener('click', function () { closePop(); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });
  window.addEventListener('scroll', function () { if (Pop.cur && !Pop.modal) closePop(); }, { passive: true });

  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('data-fb')) {
      var d = document.createElement('div');
      d.className = 'av-init'; d.textContent = t.getAttribute('data-fb');
      t.replaceWith(d);
    }
  }, true);

  var qt;
  el.q.addEventListener('input', function () {
    clearTimeout(qt);
    qt = setTimeout(function () { state.q = el.q.value; renderList(true); }, 90);
  });

  function setView(v) {
    state.view = v;
    document.body.classList.toggle('is-splash', v === 'splash');
    document.body.classList.toggle('is-list', v === 'list');
    if (v === 'list') {
      el.list.hidden = false;
      if (document.documentElement.classList.contains('boot')) el.list.classList.add('is-in');
      else requestAnimationFrame(function () { requestAnimationFrame(function () { el.list.classList.add('is-in'); }); });
      el.splash.classList.add('is-out');
      window.scrollTo(0, 0);
      Music.reveal(true);
    } else {
      el.splash.classList.remove('is-out');
      el.list.classList.remove('is-in');
      el.list.hidden = true;
      closePop(true);
      Music.reveal(false);
    }
  }

  var bgWait = Promise.resolve();
  function waitMedia(src, kind) {
    return new Promise(function (res) {
      if (kind === 'image') {
        var im = new Image();
        im.onload = im.onerror = function () { res(); };
        im.src = src;
      } else {
        var v = el.bgVid, done = function () { res(); };
        if (v.readyState >= 2) return res();
        v.addEventListener('loadeddata', done, { once: true });
        v.addEventListener('error', done, { once: true });
      }
    });
  }
  function setBackground(src, type, videoOnMobile) {
    var v = el.bgVid;
    var kind = !src ? '' : (type || (/\.(mp4|webm|m4v|mov|ogv)(\?|#|$)/i.test(src) ? 'video' : 'image'));
    var small = window.innerWidth < 700 || (window.matchMedia && matchMedia('(pointer:coarse)').matches && window.innerWidth < 900);
    el.bg.classList.remove('has-img', 'has-vid');
    if (kind === 'video' && !(small && !videoOnMobile)) {
      if (v.getAttribute('data-src') !== src) {
        v.setAttribute('data-src', src); v.src = src; v.muted = true; v.defaultMuted = true; v.loop = true;
        bgWait = waitMedia(src, 'video');
      }
      el.bgImg.style.backgroundImage = '';
      el.bg.classList.add('has-vid');
      var pr = v.play(); if (pr && pr.catch) pr.catch(noop);
      return;
    }
    if (v.getAttribute('data-src')) { v.pause(); v.removeAttribute('src'); v.removeAttribute('data-src'); v.load(); }
    if (kind === 'image') {
      bgWait = waitMedia(src, 'image');
      el.bgImg.style.backgroundImage = 'url("' + String(src).replace(/["\\]/g, '') + '")';
      el.bg.classList.add('has-img');
    } else {
      el.bgImg.style.backgroundImage = '';
    }
  }
  function setText(id, t) { var n = document.getElementById(id); if (n) n.textContent = t; }

  function apply(raw) {
    var d = state.d = normalize(raw), s = d.site;
    setText('pillName', s.name); setText('pillRight', s.topRight);
    setText('logoName', s.name); setText('tagline', s.tagline);
    setText('enterTitle', s.enterTitle); setText('enterSub', s.enterSub);
    setText('splashFoot', s.footer); setText('foot', s.footer);
    setText('topName', s.name); setText('heroName', s.name);
    setText('heroSub', d.members.length + ' MEMBERS');
    el.q.placeholder = s.searchPlaceholder || 'SEARCH';
    if (!PREVIEW) {
      document.title = d.preview.title || s.name;
      var fi = document.querySelector('link[rel="icon"]');
      if (fi && d.preview.favicon && fi.getAttribute('href') !== d.preview.favicon) fi.setAttribute('href', d.preview.favicon);
    }

    setBackground(d.banner, d.bannerType, s.videoOnMobile !== false);
    var dim = clamp((+s.bannerDim || 0) / 100, 0, 0.95);
    el.bg.style.setProperty('--dim', dim.toFixed(2));
    el.bg.style.setProperty('--dim-list', Math.min(0.94, dim + 0.26).toFixed(2));

    Snow.set(s.snow);
    Music.init(d.music, { silent: PREVIEW });
    renderList(false);
  }

  $('#enterBtn').addEventListener('click', function () {
    try { var pv = el.bgVid.play(); if (pv && pv.catch) pv.catch(noop); } catch (e) {}
    Music.start();
    setView('list');
  });

  ['touchend', 'click', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () {
      if (!PREVIEW && state.view === 'list' && !state.d.site.splash) Music.start();
    }, { capture: true, passive: true });
  });

  function readInline() {
    var n = document.getElementById('boot-data');
    if (!n) return null;
    try { return JSON.parse(n.textContent); } catch (e) { return null; }
  }
  function whenReady() {
    var jobs = [bgWait];
    if (document.fonts && document.fonts.load) {
      ['600 1em Orbitron', '800 1em Orbitron'].forEach(function (f) { jobs.push(document.fonts.load(f, 'WESTHOW').catch(noop)); });
      ['400 1em Prompt', '500 1em Prompt', '600 1em Prompt'].forEach(function (f) { jobs.push(document.fonts.load(f, 'Aก').catch(noop)); });
    }
    return Promise.race([Promise.all(jobs), new Promise(function (r) { setTimeout(r, 1200); })]);
  }
  function reveal() {
    whenReady().then(function () {
      requestAnimationFrame(function () { document.documentElement.classList.remove('boot'); });
    });
  }
  function enterFirst(data) {
    apply(data);
    var listFirst = state.d.site.splash === false;
    setView(listFirst ? 'list' : 'splash');
    if (listFirst) { try { Music.start(); } catch (e) {} }
    reveal();
  }
  function fetchData() {
    return fetch('data.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function () { return null; });
  }

  function boot() {
    fillIcons();
    if (PREVIEW) {
      document.body.classList.add('is-preview');
      window.addEventListener('message', function (e) {
        if (e.source !== window.parent) return;
        var m = e.data || {};
        if (m.type === 'ammata-data') apply(m.data);
        else if (m.type === 'ammata-view') setView(m.view === 'splash' ? 'splash' : 'list');
      });
      apply(DEF);
      setView('list');
      document.documentElement.classList.remove('boot');
      try { window.parent.postMessage({ type: 'ammata-ready' }, '*'); } catch (e) {}
      return;
    }
    var inline = readInline();
    if (inline) {
      enterFirst(inline);
      var sig = JSON.stringify(normalize(inline));
      fetchData().then(function (fresh) {
        if (fresh && JSON.stringify(normalize(fresh)) !== sig) apply(fresh);
      });
      return;
    }
    fetchData().then(function (data) { enterFirst(data || DEF); });
  }
  window.AmmataApp = { apply: apply, setView: setView };
  boot();
})();
