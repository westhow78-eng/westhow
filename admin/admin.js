(function () {
  'use strict';

  var KEY = 'ammata.admin.v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };

  var P = {
    crown: 'F<path d="M3 8l4.2 3.6L12 4.5l4.8 7.1L21 8l-1.9 10H4.9L3 8z"/><rect x="5" y="19.3" width="14" height="1.9" rx=".95"/>',
    site: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    link: '<path d="M10 13a5 5 0 007.07 0l3-3a5 5 0 00-7.07-7.07l-1.7 1.7"/><path d="M14 11a5 5 0 00-7.07 0l-3 3a5 5 0 007.07 7.07l1.7-1.7"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2M16 7l3 3M14 9l2 2"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    cloud: '<polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a1 1 0 011-1h2a1 1 0 011 1v2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    up: '<polyline points="18 15 12 9 6 15"/>',
    down: '<polyline points="6 9 12 15 18 9"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    upload: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="11" y1="18" x2="13" y2="18"/>',
    play: 'F<path d="M8 5.2v13.6a.6.6 0 00.9.5l11-6.8a.6.6 0 000-1l-11-6.8a.6.6 0 00-.9.5z"/>',
    stop: 'F<rect x="6" y="6" width="12" height="12" rx="2"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="3.5" cy="6" r="1" fill="currentColor"/><circle cx="3.5" cy="12" r="1" fill="currentColor"/><circle cx="3.5" cy="18" r="1" fill="currentColor"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    logout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>'
  };
  function svg(n) {
    var p = P[n] || '';
    if (p.charAt(0) === 'F') return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + p.slice(1) + '</svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  function icon(n) { var s = document.createElement('span'); s.className = 'ic'; s.innerHTML = svg(n); return s; }
  function fillIcons(root) {
    (root || document).querySelectorAll('[data-ic]').forEach(function (e) { e.innerHTML = svg(e.getAttribute('data-ic')); });
  }

  function append(e, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(e, x); }); return; }
    e.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k === 'value' || k === 'checked' || k === 'disabled') e[k] = v;
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function igHandle(v) {
    v = String(v || '').trim();
    if (!v) return '';
    v = v.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '');
    v = v.split(/[\/?#]/)[0];
    return v.replace(/[^A-Za-z0-9._]/g, '');
  }
  function firstChar(s) { var a = Array.from(String(s || '?').trim()); return (a[0] || '?').toUpperCase(); }
  function parseTime(s) {
    s = String(s || '').trim();
    if (!s) return 0;
    if (/^\d+(\.\d+)?$/.test(s)) return Math.round(+s);
    var p = s.split(':').map(Number);
    if (p.some(function (x) { return isNaN(x); }) || p.length > 3) return null;
    var t = 0; p.forEach(function (x) { t = t * 60 + x; });
    return Math.max(0, Math.round(t));
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var hh = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
    return (hh ? hh + ':' + String(mm).padStart(2, '0') : mm) + ':' + String(ss).padStart(2, '0');
  }
  function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function ytId(u) {
    u = String(u || '').trim();
    var m = u.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(u) ? u : '';
  }

  var DEF = {
    site: {
      name: 'Westhow.GANG', tagline: 'MEMBER LASTNAME ALL AMMATA', topRight: 'V.2026.1',
      enterTitle: 'MEMBER ENTER', enterSub: 'CLICK CHECK MEMBER', searchPlaceholder: 'SEARCH MEMBER',
      footer: 'Website Westhow.GANG', splash: true, snow: 'medium', bannerDim: 55, videoOnMobile: true, url: ''
    },
    banner: '',
    bannerType: '',
    preview: { image: '', title: 'Westhow.GANG', description: 'Westhow.GANG Official Member List', favicon: '', imageW: 0, imageH: 0 },
    music: { source: 'none', youtube: '', mp3: '', start: 0, volume: 50, title: '', artist: 'Westhow.GANG', cover: '' },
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
      version: 1,
      site: Object.assign({}, DEF.site, d.site || {}),
      banner: d.banner || '',
      bannerType: d.bannerType || '',
      preview: Object.assign({}, DEF.preview, d.preview || {}),
      music: Object.assign({}, DEF.music, d.music || {}),
      roles: (Array.isArray(d.roles) && d.roles.length) ? d.roles : clone(DEF.roles),
      members: Array.isArray(d.members) ? d.members : []
    };
  }
  var COLORS = [
    ['gold', 'ทอง', '#f2c14e'], ['red', 'แดง', '#ff4655'], ['silver', 'เงิน', '#c9ccd3'], ['blue', 'ฟ้า', '#5aa9ff'],
    ['purple', 'ม่วง', '#a97bff'], ['green', 'เขียว', '#3fe0a0'], ['white', 'ขาว', '#ffffff']
  ];
  function colorHex(c) { for (var i = 0; i < COLORS.length; i++) if (COLORS[i][0] === c) return COLORS[i][2]; return '#c9ccd3'; }

  var S = {
    data: null, savedJson: '', savedData: null,
    pending: new Map(),
    urls: new Map(),
    tab: 'site', demo: false, busy: false, gh: null, repo: '', lastSave: ''
  };

  function toast(msg, kind) {
    var t = h('div', { class: 'toast ' + (kind || '') }, msg);
    $('#toasts').appendChild(t);
    requestAnimationFrame(function () { t.classList.add('on'); });
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 300); }, kind === 'err' ? 7000 : 3600);
  }

  function openModal(o) {
    var m = $('#modal');
    m.innerHTML = '';
    var dlg = h('div', { class: 'dlg' + (o.wide ? ' wide' : ''), role: 'dialog', 'aria-modal': 'true' });
    var head = h('div', { class: 'dlg-h' }, h('h3', null, o.title), h('button', { class: 'ibtn', type: 'button', 'aria-label': 'ปิด', onclick: function () { close(false); } }, icon('x')));
    var foot = h('div', { class: 'dlg-f' });
    dlg.appendChild(head); dlg.appendChild(h('div', { class: 'dlg-b' }, o.body)); dlg.appendChild(foot);
    (o.actions || []).forEach(function (a) {
      foot.appendChild(h('button', { class: 'btn ' + (a.kind || 'ghost'), type: 'button', onclick: function () { a.run ? a.run(close) : close(false); } }, a.icon ? icon(a.icon) : null, a.label));
    });
    m.appendChild(dlg);
    m.hidden = false;
    var done = false;
    function close(v) {
      if (done) return; done = true;
      m.hidden = true; m.innerHTML = '';
      if (o.onClose) o.onClose(v);
    }
    m.onclick = function (e) { if (e.target === m) close(false); };
    return close;
  }
  function confirmBox(text, okLabel, danger) {
    return new Promise(function (res) {
      openModal({
        title: 'ยืนยัน', body: h('p', { class: 'p' }, text),
        actions: [
          { label: 'ยกเลิก', run: function (c) { c(false); } },
          { label: okLabel || 'ตกลง', kind: danger ? 'danger' : 'primary', run: function (c) { c(true); } }
        ],
        onClose: function (v) { res(!!v); }
      });
    });
  }

  function loadStore() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function saveStore(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function clearStore() { try { localStorage.removeItem(KEY); } catch (e) {} }
  var enc = new TextEncoder(), dec = new TextDecoder();
  function b64e(buf) { var s = '', a = new Uint8Array(buf); for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
  function b64d(str) { var s = atob(str), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
  function canCrypto() { return !!(window.crypto && crypto.subtle); }
  async function deriveKey(pw, salt) {
    var km = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 150000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function encryptToken(token, pw) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    var key = await deriveKey(pw, salt);
    var ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, enc.encode(token));
    return { salt: b64e(salt), iv: b64e(iv), ct: b64e(ct) };
  }
  async function decryptToken(o, pw) {
    var key = await deriveKey(pw, b64d(o.salt));
    var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(o.iv) }, key, b64d(o.ct));
    return dec.decode(pt);
  }

  var GH = {
    token: '', repo: '', branch: 'main',
    async api(path, opt) {
      opt = opt || {};
      var headers = Object.assign({
        'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Authorization': 'Bearer ' + GH.token
      }, opt.headers || {});
      if (opt.body) headers['Content-Type'] = 'application/json';
      var r = await fetch('https://api.github.com' + path, { method: opt.method || 'GET', headers: headers, body: opt.body, cache: 'no-store' });
      if (!r.ok) {
        var msg = ''; try { msg = (await r.json()).message; } catch (e) {}
        var err = new Error(msg || r.statusText); err.status = r.status; throw err;
      }
      return r.status === 204 ? null : r.json();
    },
    async init(repo, token) {
      GH.repo = repo; GH.token = token;
      var info = await GH.api('/repos/' + repo);
      if (info.permissions && info.permissions.push === false) { var e = new Error('Token นี้ไม่มีสิทธิ์เขียนไฟล์'); e.status = 403; throw e; }
      GH.branch = info.default_branch || 'main';
      return info;
    },
    async readText(path) {
      var r = await fetch('https://api.github.com/repos/' + GH.repo + '/contents/' + path + '?ref=' + encodeURIComponent(GH.branch), {
        headers: { 'Accept': 'application/vnd.github.raw+json', 'Authorization': 'Bearer ' + GH.token, 'X-GitHub-Api-Version': '2022-11-28' }, cache: 'no-store'
      });
      if (r.status === 404) return null;
      if (!r.ok) { var e = new Error(r.statusText); e.status = r.status; throw e; }
      return r.text();
    },

    async commit(files, message) {
      var R = '/repos/' + GH.repo;
      var ref = await GH.api(R + '/git/ref/heads/' + GH.branch);
      var headSha = ref.object.sha;
      var head = await GH.api(R + '/git/commits/' + headSha);
      var tree = await GH.api(R + '/git/trees/' + head.tree.sha + '?recursive=1');
      var exist = new Set(tree.tree.map(function (t) { return t.path; }));
      var entries = [];
      for (var i = 0; i < files.length; i++) {
        var f = files[i];
        if (f.content === null) {
          if (exist.has(f.path)) entries.push({ path: f.path, mode: '100644', type: 'blob', sha: null });
          continue;
        }
        var b64 = await toBase64(f.content);
        var blob = await GH.api(R + '/git/blobs', { method: 'POST', body: JSON.stringify({ content: b64, encoding: 'base64' }) });
        entries.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
      }
      var nt = await GH.api(R + '/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: head.tree.sha, tree: entries }) });
      var c = await GH.api(R + '/git/commits', { method: 'POST', body: JSON.stringify({ message: message, tree: nt.sha, parents: [headSha] }) });
      await GH.api(R + '/git/refs/heads/' + GH.branch, { method: 'PATCH', body: JSON.stringify({ sha: c.sha }) });
      return c.sha;
    }
  };
  function toBase64(content) {
    if (typeof content === 'string') {
      var bytes = enc.encode(content), s = '';
      for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return Promise.resolve(btoa(s));
    }
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(String(fr.result).split(',')[1] || ''); };
      fr.onerror = function () { rej(fr.error); };
      fr.readAsDataURL(content);
    });
  }
  function ghErrorText(e) {
    if (e && e.status === 401) return 'Token ไม่ถูกต้องหรือหมดอายุ ไปสร้างใหม่ที่ GitHub แล้วเชื่อมต่อใหม่ (เมนู ระบบ)';
    if (e && e.status === 403) return 'Token ไม่มีสิทธิ์ ต้องตั้ง Contents = Read and write ให้ repo นี้ (' + e.message + ')';
    if (e && e.status === 404) return 'ไม่พบ repo นี้ หรือ Token ไม่ได้ถูกอนุญาตให้ใช้กับ repo นี้';
    if (e && e.status === 409) return 'ข้อมูลบน GitHub เปลี่ยนไประหว่างบันทึก ลองกดบันทึกอีกครั้ง';
    if (e && e.status === 422) return 'GitHub ปฏิเสธข้อมูล: ' + e.message;
    if (e && /Failed to fetch|NetworkError/i.test(e.message)) return 'เชื่อมต่อ GitHub ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่';
    return (e && e.message) || 'เกิดข้อผิดพลาด';
  }

  var WEBP_OK = (function () { try { return document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0; } catch (e) { return false; } })();
  function loadImg(file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { URL.revokeObjectURL(u); res(im); };
      im.onerror = function () { URL.revokeObjectURL(u); rej(new Error('อ่านไฟล์รูปนี้ไม่ได้')); };
      im.src = u;
    });
  }
  function toBlob(c, type, q) { return new Promise(function (r) { c.toBlob(r, type, q); }); }
  async function processImage(file, o) {
    var im = await loadImg(file), sw = im.naturalWidth, sh = im.naturalHeight, sx = 0, sy = 0, sW = sw, sH = sh, cw, ch;
    if (o.square) {
      var m = Math.min(sw, sh); sx = (sw - m) / 2; sy = (sh - m) / 2; sW = sH = m; cw = ch = Math.min(o.size, m);
    } else {
      var sc = Math.min(1, o.maxW / sw, o.maxH / sh); cw = Math.max(1, Math.round(sw * sc)); ch = Math.max(1, Math.round(sh * sc));
    }
    var c = document.createElement('canvas'); c.width = cw; c.height = ch;
    var x = c.getContext('2d');
    if (!o.png) { x.fillStyle = '#0b0b0e'; x.fillRect(0, 0, cw, ch); }
    x.imageSmoothingQuality = 'high';
    x.drawImage(im, sx, sy, sW, sH, 0, 0, cw, ch);
    var type = o.png ? 'image/png' : ((o.jpeg || !WEBP_OK) ? 'image/jpeg' : 'image/webp');
    var blob = await toBlob(c, type, o.q || 0.85);
    if (!blob) throw new Error('แปลงรูปไม่สำเร็จ');
    return { blob: blob, ext: blob.type === 'image/png' ? 'png' : (blob.type === 'image/webp' ? 'webp' : 'jpg'), w: cw, h: ch };
  }
  function addPending(path, blob) {
    S.pending.set(path, blob);
    var old = S.urls.get(path); if (old) URL.revokeObjectURL(old);
    S.urls.set(path, URL.createObjectURL(blob));
  }
  function assetSrc(p) {
    if (!p) return '';
    if (S.urls.has(p)) return S.urls.get(p);
    return /^(https?:|data:|blob:)/.test(p) ? p : '../' + p;
  }
  function pickFile(accept, cb) {
    var i = h('input', { type: 'file', accept: accept, style: 'display:none' });
    i.addEventListener('change', function () { if (i.files && i.files[0]) cb(i.files[0]); i.remove(); });
    document.body.appendChild(i); i.click();
  }
  function refs(d) {
    var s = new Set();
    [d.banner, d.preview && d.preview.image, d.preview && d.preview.favicon, d.music && d.music.mp3, d.music && d.music.cover].forEach(function (p) { if (p && /^assets\//.test(p)) s.add(p); });
    (d.members || []).forEach(function (m) { if (m.avatar && /^assets\//.test(m.avatar)) s.add(m.avatar); });
    return s;
  }
  function prunePending() {
    var now = refs(S.data);
    S.pending.forEach(function (b, p) { if (!now.has(p)) S.pending.delete(p); });
  }

  var pvTimer = 0;
  function isDirty() { return JSON.stringify(S.data) !== S.savedJson || S.pending.size > 0; }
  function updateChip() {
    var chip = $('#chip'), d = isDirty();
    if (S.demo) { chip.textContent = 'โหมดตัวอย่าง'; chip.className = 'chip demo'; }
    else if (S.busy) { chip.textContent = 'กำลังบันทึก...'; chip.className = 'chip busy'; }
    else if (d) { chip.textContent = 'ยังไม่ได้บันทึก'; chip.className = 'chip dirty'; }
    else { chip.textContent = 'บันทึกแล้ว'; chip.className = 'chip ok'; }
  }
  function touch() {
    prunePending();
    updateChip();
    clearTimeout(pvTimer);
    pvTimer = setTimeout(pushPreview, 120);
  }
  window.addEventListener('beforeunload', function (e) {
    if (!S.demo && S.data && isDirty()) { e.preventDefault(); e.returnValue = ''; }
  });

  function field(label, input, hint) {
    return h('label', { class: 'f' }, h('span', { class: 'f-l' }, label), input, hint ? h('span', { class: 'f-h' }, hint) : null);
  }
  function textInput(obj, key, ph, after) {
    var i = h('input', { type: 'text', value: obj[key] == null ? '' : obj[key], placeholder: ph || '', autocomplete: 'off', spellcheck: 'false' });
    i.addEventListener('input', function () { obj[key] = i.value; if (after) after(i.value); touch(); });
    return i;
  }
  function areaInput(obj, key, ph) {
    var i = h('textarea', { rows: 3, placeholder: ph || '', value: obj[key] || '' });
    i.addEventListener('input', function () { obj[key] = i.value; touch(); });
    return i;
  }
  function toggle(obj, key, label, hint, after) {
    var i = h('input', { type: 'checkbox', checked: !!obj[key] });
    i.addEventListener('change', function () { obj[key] = i.checked; if (after) after(); touch(); });
    return h('label', { class: 'sw' }, i, h('span', { class: 'sw-t' }), h('span', { class: 'sw-l' }, h('b', null, label), hint ? h('small', null, hint) : null));
  }
  function card(title, sub) {
    var kids = Array.prototype.slice.call(arguments, 2);
    return h('section', { class: 'card' }, h('div', { class: 'card-h' }, h('h2', null, title), sub ? h('p', null, sub) : null), h('div', { class: 'card-b' }, kids));
  }
  function btn(label, ic, kind, fn, extra) {
    return h('button', { class: 'btn ' + (kind || 'ghost') + (extra ? ' ' + extra : ''), type: 'button', onclick: fn }, ic ? icon(ic) : null, h('span', { class: 'bt' }, label));
  }

  var TABS = [
    ['site', 'ตั้งค่าเว็บ', 'site'], ['banner', 'พื้นหลังแบนเนอร์', 'image'], ['share', 'รูปและชื่อตอนส่งลิงก์', 'link'],
    ['music', 'เพลง', 'music'], ['members', 'สมาชิก', 'users'], ['roles', 'ตำแหน่ง', 'crown'], ['system', 'ระบบ / GitHub', 'key']
  ];
  function renderTabs() {
    var nav = $('#tabs'); nav.innerHTML = '';
    TABS.forEach(function (t) {
      var b = h('button', { type: 'button', class: 'tab' + (S.tab === t[0] ? ' on' : ''), onclick: function () { S.tab = t[0]; renderTabs(); renderPanel(); window.scrollTo(0, 0); } }, icon(t[2]), h('span', null, t[1]));
      if (t[0] === 'members') b.appendChild(h('em', null, String(S.data.members.length)));
      nav.appendChild(b);
    });
  }
  function renderPanel() {
    var p = $('#panel'); p.innerHTML = '';
    var fn = { site: panelSite, banner: panelBanner, share: panelShare, music: panelMusic, members: panelMembers, roles: panelRoles, system: panelSystem }[S.tab];
    p.appendChild(fn());
    p.classList.remove('in'); void p.offsetWidth; p.classList.add('in');
  }

  function panelSite() {
    var s = S.data.site, w = h('div', { class: 'stack' });
    w.appendChild(card('ข้อความบนเว็บ', 'แก้แล้วกดดูตัวอย่างได้ทันที ยังไม่ขึ้นเว็บจริงจนกว่าจะกดบันทึก',
      h('div', { class: 'grid2' },
        field('ชื่อแก๊ง', textInput(s, 'name', 'Westhow.GANG')),
        field('ข้อความใต้ชื่อ (หน้า Enter)', textInput(s, 'tagline', 'MEMBER LASTNAME ALL AMMATA')),
        field('ข้อความมุมขวาของแถบบน', textInput(s, 'topRight', 'V.2026.1')),
        field('ข้อความช่องค้นหา', textInput(s, 'searchPlaceholder', 'SEARCH MEMBER')),
        field('หัวข้อบนปุ่มเข้าเว็บ', textInput(s, 'enterTitle', 'MEMBER ENTER')),
        field('ข้อความเล็กในปุ่ม', textInput(s, 'enterSub', 'CLICK CHECK MEMBER'))
      ),
      field('ข้อความท้ายเว็บ', textInput(s, 'footer', 'Website Westhow.GANG'))
    ));
    var snow = h('select', null,
      h('option', { value: 'off' }, 'ปิดหิมะ'), h('option', { value: 'low' }, 'น้อย'),
      h('option', { value: 'medium' }, 'ปานกลาง'), h('option', { value: 'high' }, 'เยอะ'));
    snow.value = s.snow || 'medium';
    snow.addEventListener('change', function () { s.snow = snow.value; touch(); });
    w.appendChild(card('การแสดงผล', null,
      toggle(s, 'splash', 'แสดงหน้า MEMBER ENTER ก่อนเข้ารายชื่อ',
        'แนะนำให้เปิด: มือถือต้องมีการแตะก่อนเพลงถึงจะเล่นได้ ถ้าปิด เพลงจะเริ่มเมื่อแตะหน้าจอครั้งแรก'),
      field('จำนวนหิมะ', snow)
    ));
    return w;
  }

  function isVideoBanner(d) { return !!d.banner && (d.bannerType === 'video' || (!d.bannerType && /\.(mp4|webm|m4v|mov|ogv)(\?|#|$)/i.test(d.banner))); }
  function panelBanner() {
    var d = S.data, w = h('div', { class: 'stack' });
    var box = h('div', { class: 'bnr' + (d.banner ? ' has' : '') });
    if (d.banner && isVideoBanner(d)) {
      var vv = h('video', { src: assetSrc(d.banner), muted: true, loop: true, playsinline: true, autoplay: true });
      vv.muted = true; box.appendChild(vv); setTimeout(function () { try { vv.play(); } catch (e) {} }, 0);
      box.appendChild(h('span', { class: 'bnr-tag' }, 'วิดีโอ'));
    } else if (d.banner) {
      box.appendChild(h('img', { src: assetSrc(d.banner), alt: '' }));
      if (/\.gif(\?|#|$)/i.test(d.banner)) box.appendChild(h('span', { class: 'bnr-tag' }, 'GIF'));
    } else box.appendChild(h('div', { class: 'bnr-empty' }, h('b', null, 'ไม่มีแบนเนอร์'), h('span', null, 'เว็บหลักใช้พื้นหลังดำเทาไล่สี')));
    var dim = h('input', { type: 'range', min: 0, max: 95, step: 1, value: d.site.bannerDim });
    var dimOut = h('output', null, d.site.bannerDim + '%');
    dim.addEventListener('input', function () { d.site.bannerDim = +dim.value; dimOut.textContent = dim.value + '%'; touch(); });
    w.appendChild(card('พื้นหลังเว็บหลัก (รูป, GIF, วิดีโอ)', 'แนบไฟล์ใหม่แล้วระบบจะบันทึกขึ้นเว็บให้ทันที (เว็บจริงอัปเดตภายใน 1-2 นาที)',
      box,
      h('div', { class: 'row' },
        btn('เปลี่ยนพื้นหลังเว็บหลัก', 'upload', 'primary', function () {
          pickFile('image/*,video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov,.m4v,.gif', async function (f) {
            try {
              var isVid = /^video\//.test(f.type) || /\.(mp4|webm|mov|m4v)$/i.test(f.name);
              var isGif = f.type === 'image/gif' || /\.gif$/i.test(f.name);
              var blob, ext, type;
              if (isVid) {
                if (f.size > 40 * 1048576) throw new Error('วิดีโอใหญ่เกิน 40 MB (' + fmtSize(f.size) + ') กรุณาบีบให้เล็กลง เช่น 720p ยาว 5-15 วินาที');
                blob = f; type = 'video'; ext = /\.webm$/i.test(f.name) ? 'webm' : 'mp4';
                if (f.size > 15 * 1048576) toast('วิดีโอค่อนข้างใหญ่ ' + fmtSize(f.size) + ' เว็บอาจโหลดช้าบนมือถือ แนะนำไม่เกิน 15 MB', 'warn');
                if (/\.mov$/i.test(f.name)) toast('ไฟล์ .mov บางเครื่องเปิดไม่ได้ แนะนำแปลงเป็น .mp4 (H.264)', 'warn');
              } else if (isGif) {
                if (f.size > 25 * 1048576) throw new Error('GIF ใหญ่เกิน 25 MB (' + fmtSize(f.size) + ') ลองแปลงเป็นวิดีโอ MP4 จะเล็กกว่ามาก');
                blob = f; type = 'image'; ext = 'gif';
                if (f.size > 8 * 1048576) toast('GIF ค่อนข้างใหญ่ ' + fmtSize(f.size) + ' แปลงเป็น MP4 จะลื่นและเล็กกว่ามาก', 'warn');
              } else {
                var r = await processImage(f, { maxW: 1920, maxH: 1920, q: 0.82 });
                blob = r.blob; ext = r.ext; type = 'image';
              }
              var path = 'assets/banner-' + Date.now().toString(36) + '.' + ext;
              addPending(path, blob); d.banner = path; d.bannerType = type; touch(); renderPanel();
              toast('แนบพื้นหลังแล้ว กำลังบันทึกขึ้นเว็บ...');
              await save('เปลี่ยนพื้นหลัง');
            } catch (e) { toast(e.message, 'err'); }
          });
        }),
        btn('ลบพื้นหลัง', 'trash', 'danger', async function () {
          if (!d.banner) return toast('ตอนนี้ยังไม่มีพื้นหลัง');
          d.banner = ''; d.bannerType = ''; touch(); renderPanel();
          toast('ลบพื้นหลังแล้ว กำลังบันทึกขึ้นเว็บ...');
          await save('ลบพื้นหลัง');
        })
      ),
      h('ul', { class: 'notes' },
        h('li', null, 'รองรับ JPG, PNG, WEBP, GIF และวิดีโอ MP4 / WebM (วิดีโอจะเล่นวนเองและไม่มีเสียง เสียงมาจากเครื่องเล่นเพลง)'),
        h('li', null, 'วิดีโอที่ดี: ความละเอียด 1280x720, ยาว 5-15 วินาที, ไม่เกิน 15 MB (สูงสุด 40 MB) ใช้ H.264 (MP4)'),
        h('li', null, 'ถ้าไม่มีพื้นหลังเลย เว็บจะเป็นสีดำเทาไล่สี')),
      toggle(d.site, 'videoOnMobile', 'แสดงวิดีโอพื้นหลังบนมือถือ', 'ปิดไว้ถ้าอยากให้มือถือลื่นที่สุด จะเห็นพื้นดำเทาแทน (รูปและ GIF ยังแสดงปกติ)'),
      h('div', { class: 'f' }, h('span', { class: 'f-l' }, 'ความมืดที่ทับพื้นหลัง (ให้ตัวหนังสืออ่านง่าย)'), h('div', { class: 'rng' }, dim, dimOut),
        h('span', { class: 'f-h' }, 'ปรับแล้วต้องกด "บันทึกขึ้นเว็บ" ด้านบน หน้ารายชื่อจะมืดกว่าหน้า Enter เล็กน้อยเพื่อให้อ่านง่าย'))
    ));
    return w;
  }

  function panelShare() {
    var d = S.data, p = d.preview, w = h('div', { class: 'stack' });
    var host = '';
    try { host = new URL(siteBase()).host; } catch (e) {}
    var mockImg = h('div', { class: 'og-img' });
    function drawMock() {
      mockImg.innerHTML = '';
      if (p.image) mockImg.appendChild(h('img', { src: assetSrc(p.image), alt: '' }));
      else mockImg.appendChild(h('span', null, 'ยังไม่มีรูป'));
      mT.textContent = p.title || d.site.name; mD.textContent = p.description || ''; mH.textContent = host;
    }
    var mH = h('div', { class: 'og-h' }), mT = h('div', { class: 'og-t' }), mD = h('div', { class: 'og-d' });
    var mock = h('div', { class: 'og' }, h('div', { class: 'og-in' }, mH, mT, mD, mockImg));
    drawMock();
    w.appendChild(card('ตัวอย่างตอนส่งลิงก์ใน Discord / Facebook / LINE', 'รูปและชื่อที่จะขึ้นเมื่อคนอื่นส่งลิงก์เว็บของคุณ', mock,
      h('div', { class: 'row' },
        btn('เปลี่ยนรูปพรีวิว', 'upload', 'primary', function () {
          pickFile('image/*', async function (f) {
            try {
              var r = await processImage(f, { maxW: 1200, maxH: 1200, jpeg: true, q: 0.86 });
              var path = 'assets/preview-' + Date.now().toString(36) + '.' + r.ext;
              addPending(path, r.blob); p.image = path; p.imageW = r.w; p.imageH = r.h; touch(); renderPanel();
              toast('แนบรูปพรีวิวแล้ว กำลังบันทึกขึ้นเว็บ...');
              await save('เปลี่ยนรูปพรีวิวลิงก์');
            } catch (e) { toast(e.message, 'err'); }
          });
        }),
        btn('ลบรูป', 'trash', 'ghost', async function () {
          if (!p.image) return toast('ตอนนี้ยังไม่มีรูปพรีวิว');
          p.image = ''; p.imageW = 0; p.imageH = 0; touch(); renderPanel();
          toast('ลบรูปพรีวิวแล้ว กำลังบันทึกขึ้นเว็บ...');
          await save('ลบรูปพรีวิวลิงก์');
        })
      ),
      p.image ? h('div', { class: 'f' }, h('span', { class: 'f-l' }, 'ที่อยู่รูปที่ Discord / Facebook จะดึงไป'),
        h('a', { class: 'urlbox', href: absUrl(p.image), target: '_blank', rel: 'noopener' }, absUrl(p.image)),
        h('span', { class: 'f-h' }, 'กดเปิดดูได้ ถ้าเห็นรูปแปลว่าลิงก์พรีวิวใช้ได้ ถ้าเปิดแล้ว 404 ให้กดบันทึกขึ้นเว็บอีกครั้งแล้วรอ 1-2 นาที')) : null
    ));
    var fav = p.favicon ? assetSrc(p.favicon) : '';
    var favBox = h('div', { class: 'fav-img' });
    if (fav) favBox.appendChild(h('img', { src: fav, alt: '' })); else favBox.appendChild(icon('crown'));
    var favTitle = h('span', { class: 'fav-t' }, p.title || d.site.name);
    var favTab = h('div', { class: 'fav-tab' }, favBox, favTitle, h('span', { class: 'fav-x' }, icon('x')));
    w.appendChild(card('ไอคอนแท็บเว็บ (รูปเล็กข้างชื่อเว็บบนแท็บ)', 'รูปเล็กๆ ที่โชว์บนแท็บเบราว์เซอร์ตอนเข้าเว็บ ตอนนี้ถ้าไม่ได้ตั้งจะเป็นรูปมงกุฎ', favTab,
      h('div', { class: 'row' },
        btn('เปลี่ยนไอคอนแท็บ', 'upload', 'primary', function () {
          pickFile('image/*', async function (f) {
            try {
              var r = await processImage(f, { square: true, size: 192, png: true });
              var path = 'assets/favicon-' + Date.now().toString(36) + '.' + r.ext;
              addPending(path, r.blob); p.favicon = path; touch(); renderPanel();
              toast('แนบไอคอนแท็บแล้ว กำลังบันทึกขึ้นเว็บ...');
              await save('เปลี่ยนไอคอนแท็บ');
            } catch (e) { toast(e.message, 'err'); }
          });
        }),
        btn('กลับไปใช้มงกุฎ', 'trash', 'ghost', async function () {
          if (!p.favicon) return toast('ตอนนี้ใช้ไอคอนมงกุฎอยู่แล้ว');
          p.favicon = ''; touch(); renderPanel();
          toast('คืนไอคอนมงกุฎแล้ว กำลังบันทึกขึ้นเว็บ...');
          await save('คืนไอคอนแท็บ');
        })
      ),
      h('ul', { class: 'notes' },
        h('li', null, 'ใช้รูปสี่เหลี่ยมจัตุรัสจะสวยที่สุด ระบบตัดกลางรูปและย่อให้อัตโนมัติ รองรับ PNG ที่พื้นโปร่งใส'),
        h('li', null, 'เบราว์เซอร์จำไอคอนแท็บไว้นาน ถ้ายังไม่เปลี่ยนให้รอสักพักหรือกด Ctrl + F5'))
    ));
    w.appendChild(card('ชื่อและคำอธิบาย', null,
      field('ชื่อที่โชว์ (ตอนนี้คือ Westhow.GANG)', textInput(p, 'title', 'Westhow.GANG', drawMock)),
      field('คำอธิบายใต้ชื่อ', areaInput(p, 'description', 'Westhow.GANG Official Member List')),
      field('ลิงก์เว็บหลัก (ไม่บังคับ)', textInput(d.site, 'url', 'https://ชื่อโดเมนของคุณ.xyz', function () { try { host = new URL(siteBase()).host; } catch (e) {} drawMock(); }),
        'เว้นว่างได้ ระบบจะใช้ที่อยู่ที่คุณเปิดหน้าหลังบ้านนี้เอง ถ้าเพิ่งซื้อโดเมนหรือเปลี่ยนโดเมน ให้เปิดหลังบ้านจากโดเมนใหม่แล้วกดบันทึกอีก 1 ครั้ง')
    ));
    w.appendChild(card('ควรรู้', null, h('ul', { class: 'notes' },
      h('li', null, 'Discord และ Facebook จำรูปพรีวิวไว้ในแคช ถ้าเปลี่ยนแล้วลิงก์เก่ายังขึ้นรูปเดิม ให้รอสักพักหรือลองส่งลิงก์ใหม่ที่ต่อท้ายด้วย ?v=2'),
      h('li', null, 'ทุกครั้งที่กดบันทึก ระบบจะเขียนแท็กพรีวิวลงไฟล์ index.html ให้อัตโนมัติ'),
      h('li', null, 'ขนาดรูปที่ดี: แนวนอน 1200 x 630 ระบบย่อรูปให้อัตโนมัติ')
    )));
    return w;
  }
  function absUrl(p) {
    try { return new URL(p, siteBase()).href; } catch (e) { return p; }
  }
  function siteBase() {
    var u = String((S.data && S.data.site.url) || '').trim();
    if (u) {
      if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
      try { return new URL(u.replace(/\/*$/, '/')).href; } catch (e) {}
    }
    return new URL('../', location.href).href;
  }

  var testAudio = null;
  function stopTest() { if (testAudio) { try { testAudio.pause(); } catch (e) {} testAudio = null; } }
  function panelMusic() {
    var d = S.data, m = d.music, w = h('div', { class: 'stack' });
    var src = h('select', null, h('option', { value: 'none' }, 'ไม่ใช้เพลง'), h('option', { value: 'youtube' }, 'ลิงก์ YouTube'), h('option', { value: 'mp3' }, 'ไฟล์ MP3 (อัปโหลด)'));
    src.value = m.source || 'none';
    src.addEventListener('change', function () { m.source = src.value; touch(); renderPanel(); });
    w.appendChild(card('แหล่งเพลง', 'เพลงจะเริ่มทันทีเมื่อผู้เข้าเว็บกดปุ่ม MEMBER ENTER', field('เลือกแหล่งเพลง', src)));

    if (m.source === 'youtube') {
      var hint = h('span', { class: 'f-h' }, '');
      var yi = h('input', { type: 'text', value: m.youtube || '', placeholder: 'https://www.youtube.com/watch?v=...', autocomplete: 'off', spellcheck: 'false' });
      var titleIn = textInput(m, 'title', 'ชื่อเพลงที่โชว์ในเครื่องเล่น');
      async function pull(force) {
        var id = ytId(yi.value);
        hint.textContent = id ? 'พบวิดีโอ: ' + id : (yi.value ? 'ลิงก์นี้ไม่ใช่ลิงก์ YouTube' : '');
        if (!id) return;
        try {
          var r = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id));
          if (!r.ok) return;
          var j = await r.json();
          if (j.title && (force || !m.title)) { m.title = j.title; titleIn.value = j.title; touch(); }
        } catch (e) {}
      }
      yi.addEventListener('input', function () { m.youtube = yi.value.trim(); touch(); });
      yi.addEventListener('change', function () { pull(true); });
      w.appendChild(card('ลิงก์ YouTube', 'วางลิงก์ได้ทุกแบบ (youtu.be, watch, shorts)',
        h('label', { class: 'f' }, h('span', { class: 'f-l' }, 'ลิงก์เพลง'), yi, hint),
        h('div', { class: 'grid2' }, field('ชื่อเพลง', titleIn), field('ชื่อผู้ร้อง / ช่อง', textInput(m, 'artist', 'Westhow.GANG'))),
        btn('ดึงชื่อเพลงจากลิงก์อัตโนมัติ', 'link', 'ghost', function () { pull(true); })
      ));
      if (m.youtube) setTimeout(function () { pull(false); }, 0);
    }

    if (m.source === 'mp3') {
      var info = h('div', { class: 'file' });
      function drawFile() {
        info.innerHTML = '';
        if (m.mp3) {
          var b = S.pending.get(m.mp3);
          info.appendChild(h('div', { class: 'file-i' }, icon('music'), h('div', null, h('b', null, m.mp3.split('/').pop()), h('small', null, b ? 'รออัปโหลด ' + fmtSize(b.size) : 'อยู่บนเว็บแล้ว'))));
        } else info.appendChild(h('div', { class: 'file-i empty' }, 'ยังไม่มีไฟล์เพลง'));
      }
      drawFile();
      var cov = h('div', { class: 'cov' });
      function drawCov() { cov.innerHTML = ''; cov.appendChild(m.cover ? h('img', { src: assetSrc(m.cover), alt: '' }) : icon('image')); }
      drawCov();
      w.appendChild(card('ไฟล์ MP3', 'ไฟล์เล็กกว่า 15 MB จะโหลดไวที่สุด (บีบเป็น 128 kbps ได้) ใช้เฉพาะเพลงที่คุณมีสิทธิ์ใช้',
        info,
        h('div', { class: 'row' },
          btn('แนบไฟล์ MP3', 'upload', 'primary', function () {
            pickFile('audio/mpeg,audio/mp3,.mp3', function (f) {
              if (f.size > 40 * 1048576) return toast('ไฟล์ใหญ่เกิน 40 MB กรุณาบีบไฟล์ให้เล็กลง', 'err');
              var path = 'assets/music/song-' + Date.now().toString(36) + '.mp3';
              addPending(path, f); m.mp3 = path;
              if (!m.title) m.title = f.name.replace(/\.[^.]+$/, '');
              touch(); drawFile(); renderPanel();
              if (f.size > 15 * 1048576) toast('ไฟล์ค่อนข้างใหญ่ ' + fmtSize(f.size) + ' เว็บอาจโหลดเพลงช้าบนมือถือ', 'warn');
            });
          }),
          btn('ลบไฟล์เพลง', 'trash', 'ghost', function () { m.mp3 = ''; touch(); drawFile(); renderPanel(); })
        ),
        h('div', { class: 'grid2' }, field('ชื่อเพลง', textInput(m, 'title', 'ชื่อเพลงที่โชว์ในเครื่องเล่น')), field('ชื่อผู้ร้อง', textInput(m, 'artist', 'Westhow.GANG'))),
        h('div', { class: 'f' }, h('span', { class: 'f-l' }, 'ภาพปกเพลง (ไม่บังคับ)'), h('div', { class: 'row tight' }, cov,
          btn('แนบรูปปก', 'upload', 'ghost', function () {
            pickFile('image/*', async function (f) {
              try {
                var r = await processImage(f, { square: true, size: 256, q: 0.86 });
                var path = 'assets/music/cover-' + Date.now().toString(36) + '.' + r.ext;
                addPending(path, r.blob); m.cover = path; touch(); drawCov();
              } catch (e) { toast(e.message, 'err'); }
            });
          }),
          btn('ลบปก', 'x', 'ghost', function () { m.cover = ''; touch(); drawCov(); })
        ))
      ));
    }

    if (m.source !== 'none') {
      var tIn = h('input', { type: 'text', value: fmtTime(m.start), inputmode: 'text', placeholder: '2:12', autocomplete: 'off' });
      var tOut = h('span', { class: 'f-h' }, '= ' + (m.start || 0) + ' วินาที');
      tIn.addEventListener('input', function () {
        var v = parseTime(tIn.value);
        if (v == null) { tOut.textContent = 'รูปแบบไม่ถูกต้อง ใช้เช่น 2:12 หรือ 132'; return; }
        m.start = v; tOut.textContent = '= ' + v + ' วินาที'; touch();
      });
      tIn.addEventListener('blur', function () { tIn.value = fmtTime(m.start); });
      var vol = h('input', { type: 'range', min: 0, max: 100, step: 1, value: m.volume });
      var volOut = h('output', null, m.volume + '%');
      vol.addEventListener('input', function () { m.volume = +vol.value; volOut.textContent = vol.value + '%'; touch(); });
      var testBtn = btn('ทดสอบเล่นจากนาทีนี้', 'play', 'ghost', function () {
        if (m.source === 'youtube') {
          var id = ytId(m.youtube);
          if (!id) return toast('ยังไม่ได้ใส่ลิงก์ YouTube', 'err');
          window.open('https://www.youtube.com/watch?v=' + id + '&t=' + (m.start || 0) + 's', '_blank', 'noopener');
          return;
        }
        if (testAudio) { stopTest(); testBtn.querySelector('.bt').textContent = 'ทดสอบเล่นจากนาทีนี้'; return; }
        if (!m.mp3) return toast('ยังไม่ได้แนบไฟล์ MP3', 'err');
        testAudio = new Audio(assetSrc(m.mp3));
        testAudio.volume = (m.volume || 50) / 100;
        testAudio.addEventListener('loadedmetadata', function () { try { testAudio.currentTime = m.start || 0; } catch (e) {} });
        testAudio.addEventListener('ended', function () { stopTest(); testBtn.querySelector('.bt').textContent = 'ทดสอบเล่นจากนาทีนี้'; });
        testAudio.play().then(function () { testBtn.querySelector('.bt').textContent = 'หยุดทดสอบ'; }).catch(function () { toast('เล่นไฟล์ไม่ได้ ตรวจสอบว่าเป็น MP3 ที่ถูกต้อง', 'err'); stopTest(); });
      });
      w.appendChild(card('เริ่มเล่นที่นาทีไหน', 'ตั้งเวลาที่อยากให้เพลงเริ่ม เช่น 2:12 เพลงจะเริ่มที่นาที 2 วินาทีที่ 12 ทุกครั้งที่เข้าเว็บ และวนกลับมาจุดนี้เมื่อเพลงจบ',
        h('div', { class: 'grid2' },
          h('label', { class: 'f' }, h('span', { class: 'f-l' }, 'เวลาเริ่ม (นาที:วินาที)'), tIn, tOut),
          h('div', { class: 'f' }, h('span', { class: 'f-l' }, 'ระดับเสียงเริ่มต้น'), h('div', { class: 'rng' }, vol, volOut))
        ),
        testBtn
      ));
    }
    return w;
  }

  var memberQ = '';
  function avatarEl(m, cls) {
    var e = h('div', { class: cls || 'av' });
    if (m.avatar) {
      var im = h('img', { src: assetSrc(m.avatar), alt: '' });
      im.addEventListener('error', function () { e.innerHTML = ''; e.textContent = firstChar(m.name); e.classList.add('init'); });
      e.appendChild(im);
    } else { e.textContent = firstChar(m.name); e.classList.add('init'); }
    return e;
  }
  function roleIdx(m) {
    for (var i = 0; i < S.data.roles.length; i++) if (S.data.roles[i].id === m.role) return i;
    return S.data.roles.length - 1;
  }
  function moveMember(m, dir) {
    var arr = S.data.members, r = roleIdx(m), idx = arr.indexOf(m), j = idx + dir;
    while (j >= 0 && j < arr.length && roleIdx(arr[j]) !== r) j += dir;
    if (j < 0 || j >= arr.length) return;
    var t = arr[idx]; arr[idx] = arr[j]; arr[j] = t;
    touch(); renderPanel();
  }
  function panelMembers() {
    var d = S.data, w = h('div', { class: 'stack' });
    var q = h('input', { type: 'search', placeholder: 'ค้นหาชื่อสมาชิก', value: memberQ });
    var list = h('div', { class: 'groups' });
    function draw() {
      list.innerHTML = '';
      var ql = memberQ.trim().toLowerCase(), any = false;
      d.roles.forEach(function (r, ri) {
        var items = d.members.filter(function (m) { return roleIdx(m) === ri && (!ql || String(m.name).toLowerCase().indexOf(ql) > -1); });
        if (!items.length) return;
        any = true;
        var g = h('div', { class: 'grp' }, h('div', { class: 'grp-h', style: '--ac:' + colorHex(r.color) }, r.crown ? icon('crown') : null, h('b', null, r.label), h('span', null, String(items.length))));
        items.forEach(function (m) {
          var ig = igHandle(m.instagram);
          g.appendChild(h('div', { class: 'mrow' },
            avatarEl(m),
            h('div', { class: 'mi' }, h('b', null, m.name || '(ไม่มีชื่อ)'), h('small', null, ig ? '@' + ig : 'ไม่มี IG')),
            h('div', { class: 'macts' },
              h('button', { class: 'ibtn', type: 'button', title: 'เลื่อนขึ้น', onclick: function () { moveMember(m, -1); } }, icon('up')),
              h('button', { class: 'ibtn', type: 'button', title: 'เลื่อนลง', onclick: function () { moveMember(m, 1); } }, icon('down')),
              h('button', { class: 'ibtn', type: 'button', title: 'แก้ไข', onclick: function () { openMember(m); } }, icon('edit')),
              h('button', { class: 'ibtn danger', type: 'button', title: 'ลบ', onclick: async function () {
                if (await confirmBox('ลบ "' + (m.name || 'สมาชิกคนนี้') + '" ออกจากรายชื่อ?', 'ลบ', true)) {
                  d.members.splice(d.members.indexOf(m), 1); touch(); renderTabs(); renderPanel();
                }
              } }, icon('trash'))
            )
          ));
        });
        list.appendChild(g);
      });
      if (!any) list.appendChild(h('div', { class: 'none' }, ql ? 'ไม่พบสมาชิกที่ค้นหา' : 'ยังไม่มีสมาชิก กดปุ่ม "เพิ่มสมาชิก"'));
    }
    q.addEventListener('input', function () { memberQ = q.value; draw(); });
    w.appendChild(card('สมาชิกทั้งหมด (' + d.members.length + ' คน)', 'แก้ไข เลื่อนลำดับ หรือลบได้ ลำดับจะเรียงตามกลุ่มตำแหน่ง',
      h('div', { class: 'row' },
        btn('เพิ่มสมาชิก', 'plus', 'primary', function () { openMember(null); }),
        btn('เพิ่มหลายคนพร้อมกัน', 'list', 'ghost', openBulk),
        btn('ลบทั้งหมด', 'trash', 'ghost danger-t', async function () {
          if (!d.members.length) return;
          if (await confirmBox('ลบสมาชิกทั้ง ' + d.members.length + ' คนออกจากรายชื่อ? (ยังไม่ขึ้นเว็บจนกว่าจะกดบันทึก)', 'ลบทั้งหมด', true)) {
            d.members = []; touch(); renderTabs(); renderPanel();
          }
        })
      ),
      q, list
    ));
    draw();
    return w;
  }

  function roleSelect(val) {
    var s = h('select', null, S.data.roles.map(function (r) { return h('option', { value: r.id }, r.label + ' (' + r.badge + ')'); }));
    s.value = val; if (!s.value) s.value = S.data.roles[S.data.roles.length - 1].id;
    return s;
  }
  function openMember(existing) {
    var isNew = !existing;
    var m = existing ? clone(existing) : { id: uid('m'), name: '', role: S.data.roles[S.data.roles.length - 1].id, avatar: '', instagram: '' };
    var temp = null;
    var prev = h('div', { class: 'big-av' });
    function drawPrev() {
      prev.innerHTML = ''; prev.classList.remove('init');
      var src = temp ? temp.url : assetSrc(m.avatar);
      if (src) {
        var im = h('img', { src: src, alt: '' });
        im.addEventListener('error', function () { prev.innerHTML = ''; prev.textContent = firstChar(m.name); prev.classList.add('init'); });
        prev.appendChild(im);
      } else { prev.textContent = firstChar(nameIn.value); prev.classList.add('init'); }
    }
    var nameIn = h('input', { type: 'text', value: m.name, placeholder: 'เช่น Nova Ammata', autocomplete: 'off' });
    nameIn.addEventListener('input', function () { if (!temp && !m.avatar) drawPrev(); });
    var igIn = h('input', { type: 'text', value: m.instagram ? 'instagram.com/' + igHandle(m.instagram) : '', placeholder: 'วางลิงก์ IG หรือพิมพ์ @ชื่อ', autocomplete: 'off', spellcheck: 'false' });
    var igHint = h('span', { class: 'f-h' }, '');
    function igShow() { var hnd = igHandle(igIn.value); igHint.textContent = hnd ? 'จะลิงก์ไปที่ instagram.com/' + hnd : 'ไม่ใส่ก็ได้ (จะไม่มีปุ่ม IG)'; }
    igIn.addEventListener('input', igShow); igShow();
    var roleSel = roleSelect(m.role);
    drawPrev();
    var body = h('div', { class: 'mform' },
      h('div', { class: 'mav' }, prev, h('div', { class: 'col' },
        btn('แนบรูปโปรไฟล์', 'upload', 'primary', function () {
          pickFile('image/*', async function (f) {
            try {
              var r = await processImage(f, { square: true, size: 256, q: 0.86 });
              if (temp) URL.revokeObjectURL(temp.url);
              temp = { blob: r.blob, ext: r.ext, url: URL.createObjectURL(r.blob) };
              drawPrev();
            } catch (e) { toast(e.message, 'err'); }
          });
        }),
        btn('ลบรูป', 'x', 'ghost', function () { if (temp) { URL.revokeObjectURL(temp.url); temp = null; } m.avatar = ''; drawPrev(); }),
        h('small', null, 'ระบบครอปเป็นจัตุรัสและย่อให้อัตโนมัติ')
      )),
      field('ชื่อสมาชิก', nameIn),
      h('label', { class: 'f' }, h('span', { class: 'f-l' }, 'ลิงก์ Instagram'), igIn, igHint),
      field('ตำแหน่ง', roleSel)
    );
    openModal({
      title: isNew ? 'เพิ่มสมาชิกใหม่' : 'แก้ไขสมาชิก', body: body,
      onClose: function () { if (temp && !temp.saved) URL.revokeObjectURL(temp.url); },
      actions: [
        { label: 'ยกเลิก', run: function (c) { c(false); } },
        { label: 'บันทึกสมาชิก', icon: 'check', kind: 'primary', run: function (c) {
          var name = nameIn.value.trim();
          if (!name) { toast('กรุณาใส่ชื่อสมาชิก', 'err'); nameIn.focus(); return; }
          m.name = name; m.instagram = igHandle(igIn.value); m.role = roleSel.value;
          if (temp) {
            var path = 'assets/avatars/' + m.id + '-' + Date.now().toString(36) + '.' + temp.ext;
            addPending(path, temp.blob); m.avatar = path; temp.saved = true; URL.revokeObjectURL(temp.url);
          }
          if (isNew) S.data.members.push(m);
          else { var i = S.data.members.indexOf(existing); S.data.members[i] = m; }
          touch(); renderTabs(); renderPanel(); c(true);
        } }
      ]
    });
    setTimeout(function () { nameIn.focus(); }, 50);
  }
  function openBulk() {
    var ta = h('textarea', { rows: 9, placeholder: 'หนึ่งบรรทัดต่อหนึ่งคน รูปแบบ: ชื่อ, ไอจี\nNova Ammata, nova.ig\nKuro Ammata, https://instagram.com/kuro\nRin Ammata' });
    var rs = roleSelect(S.data.roles[S.data.roles.length - 1].id);
    openModal({
      title: 'เพิ่มสมาชิกหลายคนพร้อมกัน',
      body: h('div', { class: 'mform' },
        h('p', { class: 'p' }, 'พิมพ์ทีละบรรทัด คั่นชื่อกับ IG ด้วยเครื่องหมายจุลภาค (,) หรือ | ไอจีไม่ใส่ก็ได้ เพิ่มเสร็จแล้วค่อยเข้าไปแนบรูปโปรไฟล์ของแต่ละคน'),
        field('รายชื่อ', ta), field('ตำแหน่งของทุกคนในกลุ่มนี้', rs)),
      actions: [
        { label: 'ยกเลิก', run: function (c) { c(false); } },
        { label: 'เพิ่มทั้งหมด', icon: 'plus', kind: 'primary', run: function (c) {
          var n = 0;
          ta.value.split(/\r?\n/).forEach(function (line) {
            line = line.trim(); if (!line) return;
            var parts = line.split(/[,|\t]/), name = (parts[0] || '').trim(); if (!name) return;
            S.data.members.push({ id: uid('m') + n, name: name, role: rs.value, avatar: '', instagram: igHandle(parts[1] || '') }); n++;
          });
          if (!n) { toast('ไม่พบรายชื่อ', 'err'); return; }
          touch(); renderTabs(); renderPanel(); toast('เพิ่ม ' + n + ' คนแล้ว'); c(true);
        } }
      ]
    });
  }

  function panelRoles() {
    var d = S.data, w = h('div', { class: 'stack' });
    var wrap = h('div', { class: 'roles' });
    d.roles.forEach(function (r, i) {
      var sw = h('div', { class: 'sws' }, COLORS.map(function (c) {
        return h('button', { type: 'button', class: 'swc' + (r.color === c[0] ? ' on' : ''), title: c[1], style: 'background:' + c[2], onclick: function () { r.color = c[0]; touch(); renderPanel(); } });
      }));
      wrap.appendChild(h('div', { class: 'role', style: '--ac:' + colorHex(r.color) },
        h('div', { class: 'role-h' }, h('b', null, r.badge || 'ตำแหน่ง'), h('span', null, d.members.filter(function (m) { return roleIdx(m) === i; }).length + ' คน'),
          h('div', { class: 'macts' },
            h('button', { class: 'ibtn', type: 'button', onclick: function () { if (i > 0) { var t = d.roles[i]; d.roles[i] = d.roles[i - 1]; d.roles[i - 1] = t; touch(); renderPanel(); } } }, icon('up')),
            h('button', { class: 'ibtn', type: 'button', onclick: function () { if (i < d.roles.length - 1) { var t = d.roles[i]; d.roles[i] = d.roles[i + 1]; d.roles[i + 1] = t; touch(); renderPanel(); } } }, icon('down')),
            h('button', { class: 'ibtn danger', type: 'button', onclick: function () {
              if (d.roles.length <= 1) return toast('ต้องมีอย่างน้อย 1 ตำแหน่ง', 'err');
              if (d.members.some(function (m) { return m.role === r.id; })) return toast('ย้ายสมาชิกออกจากตำแหน่งนี้ก่อนจึงจะลบได้', 'err');
              d.roles.splice(i, 1); touch(); renderPanel();
            } }, icon('trash')))),
        h('div', { class: 'grid2' },
          field('หัวข้อกลุ่ม (เช่น FOUNDERS)', textInput(r, 'label', 'FOUNDERS')),
          field('ป้ายบนการ์ด (เช่น FOUNDER)', textInput(r, 'badge', 'FOUNDER'))),
        h('div', { class: 'f' }, h('span', { class: 'f-l' }, 'สีประจำตำแหน่ง'), sw),
        toggle(r, 'crown', 'แสดงมงกุฎ', 'ใส่มงกุฎที่หัวข้อกลุ่มและมุมการ์ดของตำแหน่งนี้', function () { renderPanel(); })
      ));
    });
    w.appendChild(card('ตำแหน่งและกลุ่ม', 'ตั้งค่า Founder, Leader, Member หรือเพิ่มกลุ่มใหม่ได้เอง กลุ่มที่ไม่มีสมาชิกจะไม่โชว์บนเว็บ', wrap,
      btn('เพิ่มตำแหน่งใหม่', 'plus', 'primary', function () {
        d.roles.push({ id: uid('r'), label: 'NEW GROUP', badge: 'MEMBER', color: 'blue', crown: false }); touch(); renderPanel();
      })));
    return w;
  }

  function panelSystem() {
    var w = h('div', { class: 'stack' });
    w.appendChild(card('การเชื่อมต่อ GitHub', null,
      h('dl', { class: 'kv' },
        h('dt', null, 'สถานะ'), h('dd', null, S.demo ? 'โหมดตัวอย่าง (ยังไม่ได้เชื่อมต่อ บันทึกจริงไม่ได้)' : 'เชื่อมต่อแล้ว'),
        h('dt', null, 'Repo'), h('dd', null, S.demo ? '-' : GH.repo + ' (สาขา ' + GH.branch + ')'),
        h('dt', null, 'บันทึกล่าสุด'), h('dd', null, S.lastSave || '-'),
        h('dt', null, 'ที่อยู่เว็บหลัก'), h('dd', null, h('a', { href: '../', target: '_blank', rel: 'noopener' }, siteBase()))
      ),
      h('div', { class: 'row' },
        btn('บันทึกใหม่เพื่ออัปเดตแท็กลิงก์พรีวิว', 'cloud', 'ghost', function () { save('อัปเดตแท็กพรีวิว', true); }),
        S.demo ? btn('ไปหน้าเชื่อมต่อ', 'key', 'primary', function () { location.reload(); }) :
          btn('ออกจากระบบเครื่องนี้', 'logout', 'danger', async function () {
            if (await confirmBox('ลบ Token ที่จำไว้ในเครื่องนี้ออก? (ต้องใส่ Token ใหม่ตอนเข้าครั้งหน้า)', 'ออกจากระบบ', true)) { clearStore(); location.reload(); }
          })
      )
    ));
    w.appendChild(card('หมาแมว', null, h('ul', { class: 'notes' },
      h('li', null, 'ม้งหมา'),
      h('li', null, 'กระบือ'),
      h('li', null, 'ไก่อ่อน'),
      h('li', null, 'อ่านไม')
    )));
    return w;
  }

  function withUrls() {
    var d = clone(S.data);
    function m(p) { return S.urls.has(p) ? S.urls.get(p) : (p && !/^(https?:|data:|blob:)/.test(p) ? p : p); }
    d.banner = m(d.banner); d.music.mp3 = m(d.music.mp3); d.music.cover = m(d.music.cover);
    d.members.forEach(function (x) { x.avatar = m(x.avatar); });
    return d;
  }
  function pushPreview() {
    var pv = $('#pv'); if (pv.hidden) return;
    var f = $('#pvFrame');
    try { f.contentWindow.postMessage({ type: 'ammata-data', data: withUrls() }, '*'); } catch (e) {}
  }
  function openPreview() {
    var pv = $('#pv'), f = $('#pvFrame');
    pv.hidden = false; document.body.classList.add('noscroll');
    if (!f.getAttribute('src')) f.setAttribute('src', '../index.html?preview=1');
    else pushPreview();
  }
  function closePreview() { $('#pv').hidden = true; document.body.classList.remove('noscroll'); }
  window.addEventListener('message', function (e) {
    if (e.source === $('#pvFrame').contentWindow && e.data && e.data.type === 'ammata-ready') pushPreview();
  });
  $('#pvFrame').addEventListener('load', function () { setTimeout(pushPreview, 80); });
  $('#pvClose').addEventListener('click', closePreview);
  $('#btnPreview').addEventListener('click', openPreview);
  $('#pvView').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    try { $('#pvFrame').contentWindow.postMessage({ type: 'ammata-view', view: b.dataset.v }, '*'); } catch (x) {}
  });
  $('#pvDev').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    $('#pvStage').classList.toggle('phone', b.dataset.d === 'phone');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!$('#pv').hidden) closePreview(); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && S.data) { e.preventDefault(); save(); }
  });

  var DEFAULT_ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='6' fill='%230b0b0e'/%3E%3Cpath fill='%23e9e9ee' d='M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 9H5.6zM5.8 18.6h12.4V20H5.8z'/%3E%3C/svg%3E";
  var MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', svg: 'image/svg+xml', ico: 'image/x-icon' };
  function mimeOf(p) { var m = String(p).match(/\.([a-z0-9]+)(?:[?#].*)?$/i); return (m && MIME[m[1].toLowerCase()]) || ''; }
  function metaBlock(d) {
    var p = d.preview, title = esc(p.title || d.site.name), desc = esc(p.description || '');
    var img = p.image ? absUrl(p.image) : '';
    var L = [
      '<title>' + title + '</title>',
      '<meta name="description" content="' + desc + '">',
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="' + esc(d.site.name) + '">',
      '<meta property="og:title" content="' + title + '">',
      '<meta property="og:description" content="' + desc + '">',
      '<meta property="og:url" content="' + esc(siteBase()) + '">'
    ];
    if (img) {
      L.push('<meta property="og:image" content="' + esc(img) + '">');
      L.push('<meta property="og:image:secure_url" content="' + esc(img) + '">');
      if (mimeOf(img)) L.push('<meta property="og:image:type" content="' + mimeOf(img) + '">');
      if (p.imageW > 0 && p.imageH > 0) {
        L.push('<meta property="og:image:width" content="' + p.imageW + '">');
        L.push('<meta property="og:image:height" content="' + p.imageH + '">');
      }
      L.push('<meta property="og:image:alt" content="' + title + '">');
    }
    L.push('<meta name="twitter:card" content="' + (img ? 'summary_large_image' : 'summary') + '">');
    L.push('<meta name="twitter:title" content="' + title + '">');
    L.push('<meta name="twitter:description" content="' + desc + '">');
    if (img) L.push('<meta name="twitter:image" content="' + esc(img) + '">');
    L.push('<meta name="theme-color" content="#08080a">');
    if (p.favicon) {
      L.push('<link rel="icon" type="' + (mimeOf(p.favicon) || 'image/png') + '" href="' + esc(p.favicon) + '">');
      L.push('<link rel="apple-touch-icon" href="' + esc(p.favicon) + '">');
    } else {
      L.push('<link rel="icon" href="' + DEFAULT_ICON + '">');
    }
    return L.join('\n');
  }
  function bootScript(d) {
    var j = JSON.stringify(d).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
    return '<script id="boot-data" type="application/json">' + j + '</script>';
  }
  function rewriteIndex(html, d) {
    var out = html
      .replace(/<title>[\s\S]*?<\/title>[ \t]*\n?/gi, '')
      .replace(/<meta\s+(?:name|property)="(?:description|theme-color|og:[^"]*|twitter:[^"]*)"[^>]*>[ \t]*\n?/gi, '')
      .replace(/<link\s+rel="(?:icon|shortcut icon|apple-touch-icon)"[^>]*>[ \t]*\n?/gi, '')
      .replace(/<script id="boot-data"[\s\S]*?<\/script>[ \t]*\n?/gi, '');
    var block = metaBlock(d) + '\n';
    if (/<meta\s+name="viewport"[^>]*>/i.test(out)) out = out.replace(/(<meta\s+name="viewport"[^>]*>[ \t]*\n?)/i, function (m) { return m.replace(/\n?$/, '\n') + block; });
    else out = out.replace(/<\/head>/i, function () { return block + '</head>'; });
    var boot = bootScript(d) + '\n';
    if (/<script\s+src="[^"]*app\.js"/i.test(out)) out = out.replace(/(<script\s+src="[^"]*app\.js")/i, function (m) { return boot + m; });
    else out = out.replace(/<\/body>/i, function () { return boot + '</body>'; });
    return out;
  }
  function canon(o) {
    if (Array.isArray(o)) return '[' + o.map(canon).join(',') + ']';
    if (o && typeof o === 'object') return '{' + Object.keys(o).sort().map(function (k) { return JSON.stringify(k) + ':' + canon(o[k]); }).join(',') + '}';
    return JSON.stringify(o);
  }
  function indexNeedsSync(html, d) {
    if (!html) return false;
    var m = html.match(/<script id="boot-data"[^>]*>([\s\S]*?)<\/script>/i);
    if (!m) return true;
    try { if (canon(JSON.parse(m[1])) !== canon(d)) return true; } catch (e) { return true; }
    if (d.preview.image && !/<meta property="og:image" content="https?:\/\//i.test(html)) return true;
    if (d.preview.favicon && html.indexOf('href="' + d.preview.favicon + '"') < 0) return true;
    return false;
  }

  async function save(why, force) {
    if (S.busy) return;
    if (S.demo) { toast('', 'warn'); return; }
    if (!force && !isDirty()) { toast('ไม่มีอะไรเปลี่ยนแปลง'); return; }
    S.busy = true; updateChip();
    var b = $('#btnSave'); b.disabled = true; b.querySelector('.bt').textContent = 'กำลังบันทึก...';
    try {
      prunePending();
      var files = [], now = refs(S.data), old = refs(S.savedData);
      S.pending.forEach(function (blob, path) { files.push({ path: path, content: blob }); });
      old.forEach(function (p) { if (!now.has(p)) files.push({ path: p, content: null }); });
      files.push({ path: 'data.json', content: JSON.stringify(S.data, null, 2) + '\n' });
      var html = await GH.readText('index.html');
      if (html) {
        var nh = rewriteIndex(html, S.data);
        if (nh !== html) files.push({ path: 'index.html', content: nh });
      }
      var attempt = 0;
      for (;;) {
        try { await GH.commit(files, 'Update from admin' + (why ? ': ' + why : '')); break; }
        catch (e) { if (attempt++ < 1 && (e.status === 422 || e.status === 409)) continue; throw e; }
      }
      S.savedData = clone(S.data); S.savedJson = JSON.stringify(S.data); S.pending.clear();
      S.lastSave = new Date().toLocaleString('th-TH');
      toast('บันทึกแล้ว เว็บจริงจะอัปเดตภายใน 1-2 นาที', 'ok');
      if (S.tab === 'share') renderPanel();
    } catch (e) {
      toast('บันทึกไม่สำเร็จ: ' + ghErrorText(e), 'err');
    } finally {
      S.busy = false; b.disabled = false; b.querySelector('.bt').textContent = 'บันทึกขึ้นเว็บ'; updateChip();
    }
  }
  $('#btnSave').addEventListener('click', function () { save(); });

  function guessRepo() {
    var hn = location.hostname, p = location.pathname.split('/').filter(Boolean);
    if (/\.github\.io$/i.test(hn)) {
      var owner = hn.split('.')[0], repo = (p[0] && p[0].toLowerCase() !== 'admin') ? p[0] : owner + '.github.io';
      return owner + '/' + repo;
    }
    return '';
  }
  function gateCard(children) {
    var g = $('#gate'); g.innerHTML = ''; g.hidden = false;
    g.appendChild(h('div', { class: 'gate-c' },
      h('div', { class: 'gate-logo' }, icon('crown')),
      h('h1', null, 'WESTHOW.GANG'),
      h('p', { class: 'gate-s' }, 'หลังบ้านจัดการเว็บรายชื่อ'),
      children
    ));
  }
  function errBox() { return h('div', { class: 'err', hidden: true }); }
  function showErr(box, t) { box.textContent = t; box.hidden = !t; }

  function showConnect() {
    var repoIn = h('input', { type: 'text', placeholder: 'ชื่อบัญชี', value: guessRepo(), autocomplete: 'off', spellcheck: 'false' });
    var tokIn = h('input', { type: 'password', placeholder: 'github_pat_...', autocomplete: 'off', spellcheck: 'false' });
    var pwIn = h('input', { type: 'password', placeholder: 'รหัสผ่าน', autocomplete: 'new-password' });
    var box = errBox(), go = btn('เชื่อมต่อ', 'key', 'primary', onGo, 'wide');
    async function onGo() {
      showErr(box, '');
      var repo = repoIn.value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/, '').replace(/\/+$/, ''), tok = tokIn.value.trim();
      if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return showErr(box, 'ใส่ชื่อ repo ให้ถูกต้อง เช่น ชื่อบัญชี/ชื่อrepo');
      if (!tok) return showErr(box, 'กรุณาวาง Token');
      go.disabled = true; go.querySelector('.bt').textContent = 'กำลังตรวจสอบ...';
      try {
        await GH.init(repo, tok);
        var rec = { repo: repo };
        if (pwIn.value && canCrypto()) rec.enc = await encryptToken(tok, pwIn.value); else rec.token = tok;
        if (!saveStore(rec)) toast('เบราว์เซอร์นี้ไม่ยอมให้จำ Token (โหมดส่วนตัว?) ต้องใส่ใหม่ทุกครั้ง', 'warn');
        await enterApp(false);
      } catch (e) {
        showErr(box, ghErrorText(e));
        go.disabled = false; go.querySelector('.bt').textContent = 'เชื่อมต่อ';
      }
    }
    [repoIn, tokIn, pwIn].forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') onGo(); }); });
    gateCard([
      field('ชื่อผู้ใช้', repoIn),
      field('token', tokIn, ''),
      field('รหัสผ่าน', pwIn, ''),
      box, go,
      h('button', { class: 'lnk', type: 'button', onclick: function () { enterApp(true); } }, 'ชมรม-คนบนดอย'),
      h('details', { class: 'how' }, h('summary', null, 'กดดูก่อนเข้าไอน้อง'),
        h('ol', null,
          h('li', null, 'พี่สกายสุดหล่อ'),
          h('li', null, 'พี่สกายสุดหล่อ'),
          h('li', null, 'กดหาพ่อง'),
          h('li', null, 'ไอโอมหน้า'),
          h('li', null, 'วอดส์')))
    ]);
  }
  function showUnlock(rec) {
    var pwIn = h('input', { type: 'password', placeholder: 'รหัสผ่านของเครื่องนี้', autocomplete: 'current-password' });
    var box = errBox(), go = btn('ปลดล็อก', 'key', 'primary', onGo, 'wide');
    async function onGo() {
      showErr(box, ''); go.disabled = true;
      try {
        var tok = await decryptToken(rec.enc, pwIn.value);
        try { await GH.init(rec.repo, tok); } catch (e) { showErr(box, ghErrorText(e)); go.disabled = false; return; }
        await enterApp(false);
      } catch (e) { showErr(box, 'รหัสผ่านไม่ถูกต้อง'); go.disabled = false; }
    }
    pwIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') onGo(); });
    gateCard([
      h('p', { class: 'gate-r' }, 'เชื่อมต่อกับ ', h('b', null, rec.repo)),
      field('รหัสผ่าน', pwIn), box, go,
      h('button', { class: 'lnk', type: 'button', onclick: async function () {
        if (await confirmBox('ลืมรหัสผ่าน? ต้องลบข้อมูลที่จำไว้แล้วใส่ Token ใหม่ ทำต่อไหม?', 'ลบแล้วใส่ใหม่', true)) { clearStore(); showConnect(); }
      } }, 'ลืมรหัสผ่าน / ใช้ Token ใหม่')
    ]);
    setTimeout(function () { pwIn.focus(); }, 50);
  }

  async function enterApp(demo) {
    S.demo = demo;
    var text = null;
    try {
      if (demo) { var r = await fetch('../data.json?v=' + Date.now(), { cache: 'no-store' }); if (r.ok) text = await r.text(); }
      else text = await GH.readText('data.json');
    } catch (e) { toast('อ่านข้อมูลไม่สำเร็จ: ' + ghErrorText(e), 'err'); }
    var parsed = null; try { parsed = text ? JSON.parse(text) : null; } catch (e) { toast('ไฟล์ data.json อ่านไม่ได้ ใช้ค่าเริ่มต้นแทน', 'warn'); }
    S.data = normalize(parsed);
    S.savedJson = JSON.stringify(S.data); S.savedData = clone(S.data);
    $('#gate').hidden = true; $('#app').hidden = false;
    fillIcons();
    renderTabs(); renderPanel(); updateChip();
    if (demo) { toast('', 'warn'); return; }
    try {
      var cur = await GH.readText('index.html');
      if (indexNeedsSync(cur, S.data)) { toast('กำลังซิงค์แท็กลิงก์พรีวิวให้อัตโนมัติ...'); await save('ซิงค์แท็กพรีวิวและข้อมูลหน้าเว็บ', true); }
    } catch (e) { toast('ซิงค์แท็กพรีวิวไม่สำเร็จ: ' + ghErrorText(e), 'err'); }
  }

  async function boot() {
    fillIcons();
    var rec = loadStore();
    if (rec && rec.repo && rec.token) {
      try { await GH.init(rec.repo, rec.token); await enterApp(false); return; }
      catch (e) { showConnect(); toast(ghErrorText(e), 'err'); return; }
    }
    if (rec && rec.repo && rec.enc) { showUnlock(rec); return; }
    showConnect();
  }
  boot();
})();
