/* โรงละคร เคสคอมพ์ — CCD 2027 member quiz in the CCD CI: navy stage, crimson curtains, gold details, CCD's own people and elements. Plain script. */
(function () {
  'use strict';

  var ART = /*ART*/null;
  var C = { n1: '#141236', n2: '#151249', n3: '#373B7C', n4: '#607BB2', p1: '#4C366D', p2: '#994B70', r1: '#670516', r2: '#980B27', r3: '#B35655', r4: '#D83D46', g1: '#B89350', g2: '#E3B57F', g3: '#DAB787', g4: '#F8E5C2' };
  var IG = 'https://www.instagram.com/cu.case.discovery/';

  /*CONTENT*/

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function star(cx, cy, r) {
    var d = '';
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); }
    return d + 'Z';
  }
  function starSvg(cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + star(12, 12.5, 10.5) + '"/></svg>'; }
  var IG_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>';
  function el(name, cls, alt) { return '<img class="' + cls + '" src="' + ART.el[name] + '" alt="' + (alt || '') + '"' + (alt ? '' : ' aria-hidden="true"') + '>'; }
  function charImg(key, cls) { return '<img class="' + (cls || 'op-char') + '" src="' + ART.chars[key] + '" alt="' + TYPES[key].en + ' · ' + TYPES[key].th + '">'; }
  function rand(seed) { var h = seed >>> 0; return function () { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return (h >>> 8) / 16777216; }; }
  function barcode(seed, n) {
    var r = rand(seed.length * 97 + seed.charCodeAt(0)), out = '';
    for (var j = 0; j < n; j++) out += '<span style="--b:' + (1 + Math.floor(r() * 3)) + 'px"></span>';
    return out;
  }

  /* ---------- ticket ---------- */
  function ticketArtHTML(res) {
    var t = TYPES[res.key], seat = res.key + '-' + ('0' + res.counts[res.key]).slice(-2);
    return '<div class="tkx" style="--acc:' + t.color + '">' +
      '<div class="tkx-main tk-cut"><div class="tkx-info">' +
      '<p class="tkx-event">CCD Case Competition 2027</p>' +
      '<h2 class="tkx-en">' + t.en + '</h2>' +
      '<p class="tkx-th">' + t.th + '</p>' +
      '<p class="tkx-persona">“' + t.persona + '” · ' + t.nick + '</p>' +
      '<p class="tkx-quote">“' + t.quote + '”</p>' + el('glasses', 'tkx-deco') +
      '<p class="tkx-meta"><span>Chulalongkorn Case Discovery</span><span>Admit one</span></p></div>' +
      '<div class="tkx-art"><span class="tkx-glow"></span>' + el('drape', 'tkx-drape l') + el('drape', 'tkx-drape r') + charImg(res.key, 'tkx-char') + '</div>' +
      '<span class="tkx-shine" aria-hidden="true"></span></div>' +
      '<div class="tkx-stub tk-cut"><p><span>Seat</span><b>' + seat + '</b></p><div class="tkx-bars">' + barcode(t.en, 30) + '</div><p class="tkx-vert">' + t.en + '</p></div></div>';
  }
  function ticketHTML(res) {
    var t = TYPES[res.key], c = res.counts, mate = TYPES[t.pair];
    return '<article class="tk">' + ticketArtHTML(res) +
      '<div class="tk-card">' + el('flourish', 'tk-flourish') +
      '<div class="tk-head"><div><p class="tk-eyebrow">' + t.persona + '</p><h3 class="tk-en">' + t.en + '</h3>' +
      '<p class="tk-th">' + t.th + ' <span>· ' + t.nick + '</span></p></div>' +
      '<p class="tk-score"><span class="tk-score-n"><b>' + c[res.key] + '</b>/10</span><span>' + (res.pure ? 'สายแท้ 100%' : 'องก์ที่เป็นคุณ') + '</span></p></div>' +
      '<p class="tk-look">' + t.look + '</p>' +
      '<div class="tk-cols"><div>' +
      '<p class="tk-label">บทในโรงละคร</p><p class="tk-text">' + t.opera + '</p>' +
      '<blockquote class="tk-quote">“' + t.quote + '”</blockquote>' +
      '<ul class="tk-list">' + t.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul></div><div>' +
      '<p class="tk-label">สกิลเด่นบนเวทีเคส</p>' +
      '<div class="tk-chips">' + t.skills.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<p class="tk-note"><b>ระวัง</b> ' + t.caution + '</p>' +
      '<p class="tk-note"><b>คู่หูที่เข้ากันที่สุด</b> ' + mate.th + ' (' + mate.en + ')</p></div></div></div></article>';
  }

  function castHTML(mine) {
    return '<section class="op-cast"><h3 class="op-h3">สมาชิกทั้งสี่ในโรงละครนี้</h3><div class="op-cast-grid">' +
      CAST_ORDER.map(function (k, i) {
        var t = TYPES[k];
        return '<div class="op-castcard' + (mine === k ? ' is-me' : '') + '" style="--acc:' + t.color + ';--d:' + (i * 0.12) + 's">' +
          '<div class="op-castart">' + charImg(k) + '</div>' +
          '<p class="op-cast-en">' + t.en + '</p><strong>' + t.th + '</strong><span>' + t.persona + ' · ' + t.nick + '</span></div>';
      }).join('') + '</div></section>';
  }

  function promoHTML() {
    return '<section class="op-promo">' + el('ribbon', 'op-promo-ribbon') + el('masq', 'op-promo-masq') +
      '<div class="op-promo-body"><p class="op-eyebrow">Chulalongkorn Case Discovery 2027</p>' +
      '<h3>อยากรู้จักโลกของเคสคอมพ์ให้มากกว่านี้?</h3>' +
      '<p>มาร่วมเปิดม่านไปกับ CCD 2027 เวทีที่ทุกบทบาทได้ลองเล่นจริง ตั้งแต่ Situation Analysis จนถึงการพิทช์ต่อหน้ากรรมการ</p>' +
      '<a class="op-btn op-btn-gold" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + ' ติดตาม @cu.case.discovery</a></div></section>';
  }

  /* ---------- views ---------- */
  function starsHTML() {
    var r = rand(2027), s = '';
    for (var i = 0; i < 46; i++) s += '<i style="left:' + (r() * 100).toFixed(1) + '%;top:' + (r() * 62).toFixed(1) + '%;--s:' + (1 + r() * 2.4).toFixed(1) + 'px;--d:' + (r() * 4).toFixed(2) + 's;--t:' + (2.4 + r() * 3).toFixed(2) + 's"></i>';
    return s;
  }
  function shellHTML() {
    return '<div class="op">' +
      '<header class="op-top"><div class="op-brand"><b>CCD 2027</b><span>Chulalongkorn Case Discovery</span></div>' +
      '<a class="op-ig" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + '<span>@cu.case.discovery</span></a></header>' +
      '<div class="op-stage">' +
      '<div class="op-sky" aria-hidden="true">' + starsHTML() + '</div>' +
      el('window', 'op-win l') + el('window', 'op-win r') + el('box', 'op-box l') + el('box', 'op-box r') +
      '<div class="op-floor" aria-hidden="true"></div>' +
      '<div class="op-beams" aria-hidden="true"><i></i><i></i></div>' +
      '<div class="op-pool" aria-hidden="true"></div><div class="op-spot" aria-hidden="true"></div>' +
      '<div class="op-actor"></div>' +
      '<div class="op-dancer" aria-hidden="true"><img src="' + ART.chars.ballerina + '" alt=""></div>' +
      '<div class="op-curtain l" aria-hidden="true"></div><div class="op-curtain r" aria-hidden="true"></div>' +
      el('drape', 'op-drape l') + el('drape', 'op-drape r') +
      '<div class="op-valance" aria-hidden="true"></div>' +
      '<div class="op-chand" aria-hidden="true">' + el('chandelier', '') + '<span class="op-chand-glow"></span></div>' +
      '<div class="op-cdl l" aria-hidden="true">' + el('candelabra', '') + '<span></span></div><div class="op-cdl r" aria-hidden="true">' + el('candelabra', '') + '<span></span></div>' +
      '<div class="op-petals" aria-hidden="true"></div>' +
      '<div class="op-screen" aria-live="polite"></div></div>' +
      '<div class="op-after"></div>' +
      '<div class="op-modal" hidden role="dialog" aria-modal="true" aria-label="ตั๋วของคุณ"></div>' +
      '<div class="op-toast" role="status" hidden></div></div>';
  }

  function welcomeHTML() {
    return '<section class="op-sign op-rise">' + el('mask', 'op-sign-mask') + el('rose', 'op-sign-rose') +
      '<div class="op-ribbon"><span>Welcome to</span></div>' +
      '<h1 class="op-title">CCD Case Competition <em>2027</em></h1>' +
      '<p class="op-lede">ยินดีต้อนรับสู่โรงละครเคสคอมพ์! ตอบ 10 องก์สั้นๆ แล้วมาดูกันว่าในทีมแข่งเคส คุณคือสมาชิกสายไหน</p>' +
      '<div class="op-mystery" aria-hidden="true"><span>?</span><span>?</span><span>?</span><span>?</span></div>' +
      '<p class="op-mystery-cap">สมาชิก 4 แบบกำลังรออยู่หลังม่าน</p>' +
      '<button type="button" class="op-btn op-btn-primary op-glow" data-act="start">เริ่มการแสดง</button>' +
      '<p class="op-fine">10 คำถาม · ประมาณ 2 นาที · ตอบตามใจ ไม่มีถูกผิด</p></section>';
  }

  function questionHTML(i, sel, dir) {
    var q = QUESTIONS[i], stars = '';
    for (var k = 0; k < 10; k++) stars += starSvg(k < i ? 'on' : k === i ? 'on now' : '');
    return '<div class="op-qwrap"><div class="op-progress"><span>องก์ที่ <b>' + (i + 1) + '</b> จาก 10</span><div class="op-stars" aria-hidden="true">' + stars + '</div></div>' +
      '<div class="op-bar" aria-hidden="true"><i style="width:' + ((i + 1) * 10) + '%"></i></div>' +
      '<article class="op-qcard ' + (dir < 0 ? 'op-in-back' : 'op-in') + '">' + el('quill', 'op-qquill') +
      '<div class="op-qhead"><span class="op-act">Act ' + ROMAN[i] + '</span><span class="op-scene-chip">' + q.scene + '</span></div>' +
      '<p class="op-setup">' + q.setup + '</p>' +
      '<h2 class="op-q" id="op-q">' + esc(q.q) + '</h2>' +
      '<div class="op-opts" role="group" aria-labelledby="op-q">' + q.opts.map(function (o, j) {
        return '<button type="button" class="op-opt" style="--i:' + j + '" aria-pressed="' + (sel === o[0]) + '" data-act="pick" data-v="' + o[0] + '"><span class="op-seat">' + (j + 1) + '</span><span>' + esc(o[1]) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="op-term"><b>ศัพท์หลังเวที · ' + esc(q.term[0]) + '</b><span>' + esc(q.term[1]) + '</span></div>' +
      '<div class="op-nav"><button type="button" class="op-btn op-btn-ghost" data-act="back"' + (i === 0 ? ' disabled' : '') + '>← ย้อนกลับ</button>' +
      '<button type="button" class="op-btn op-btn-primary" data-act="next"' + (sel == null ? ' disabled' : '') + '>' + (i === 9 ? 'ส่งคำตอบ' : 'องก์ถัดไป →') + '</button></div>' +
      '</article></div>';
  }

  function loadingHTML() {
    return '<div class="op-loading"><p class="op-loading-t">กรรมการกำลังรวมคะแนน…</p><p class="op-loading-s">ระหว่างนี้ ขอเชิญชมการแสดงคั่นเวที</p><div class="op-dots"><i></i><i></i><i></i></div></div>';
  }

  function revealHTML(res) {
    var t = TYPES[res.key];
    return '<div class="op-reveal"><div class="op-plaque"><p>บทของคุณคืนนี้</p><h2>' + t.en + '</h2><span>' + t.th + ' · ' + t.persona + '</span></div>' +
      '<button type="button" class="op-btn op-btn-primary op-seeticket op-glow" data-act="ticket">ดูตั๋วของฉัน</button></div>';
  }

  function modalHTML(res) {
    return '<div class="op-modal-inner">' +
      '<button type="button" class="op-x" data-act="close" aria-label="ปิด กลับไปดูบนเวที">×</button>' +
      '<p class="op-kicker">ตั๋วของคุณมาแล้ว!</p>' + ticketHTML(res) +
      '<div class="op-actions">' +
      '<button type="button" class="op-btn op-btn-primary" data-act="save">บันทึกรูป</button>' +
      (navigator.share ? '<button type="button" class="op-btn op-btn-light" data-act="share">แชร์</button>' : '<button type="button" class="op-btn op-btn-light" data-act="copy">คัดลอกลิงก์</button>') +
      '<a class="op-btn op-btn-gold" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + ' @cu.case.discovery</a>' +
      '<button type="button" class="op-btn op-btn-ghost-light" data-act="restart">เล่นอีกครั้ง</button></div>' +
      '<div class="op-saved" hidden></div></div>';
  }

  /* falling rose petals in CI reds */
  function petals(box, n, burst) {
    var cols = [C.r2, C.r4, C.r3, C.r1], r = rand(Date.now() & 0xffff), s = '';
    for (var i = 0; i < n; i++) {
      s += '<i class="' + (burst ? 'b' : '') + '" style="left:' + (r() * 100).toFixed(1) + '%;--c:' + cols[i % 4] + ';--w:' + (8 + r() * 10).toFixed(0) + 'px;--dur:' + (burst ? 3 + r() * 2.5 : 7 + r() * 7).toFixed(2) + 's;--del:' + (burst ? r() * 0.8 : r() * 8).toFixed(2) + 's;--x:' + ((r() - 0.5) * 160).toFixed(0) + 'px;--rot:' + (r() * 720 - 360).toFixed(0) + 'deg"></i>';
    }
    box.innerHTML = s;
  }

  /* ---------- the shareable image (1080 × 1920, story size) ---------- */
  function loadImg(src) { return new Promise(function (ok, no) { var img = new Image(); img.onload = function () { ok(img); }; img.onerror = no; img.src = src; }); }
  function notchRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y);
    g.arc(x + w, y, r, Math.PI, Math.PI / 2, true); g.lineTo(x + w, y + h - r);
    g.arc(x + w, y + h, r, 1.5 * Math.PI, Math.PI, true); g.lineTo(x + r, y + h);
    g.arc(x, y + h, r, 0, 1.5 * Math.PI, true); g.lineTo(x, y + r);
    g.arc(x, y, r, Math.PI / 2, 0, true); g.closePath();
  }
  function fitFont(g, text, font, size, maxW) { while (size > 18) { g.font = font.replace('{s}', size); if (g.measureText(text).width <= maxW) break; size -= 2; } }
  function wrap(g, text, x, y, maxW, lh, sep) {
    var parts = text.split(sep), line = '';
    parts.forEach(function (w) { var test = line ? line + sep + w : w; if (g.measureText(test).width > maxW && line) { g.fillText(line, x, y); y += lh; line = w; } else line = test; });
    if (line) g.fillText(line, x, y);
  }
  var TH = '"Sukhumvit Set", "Noto Sans Thai", sans-serif', PO = 'Poppins, "Sukhumvit Set", "Noto Sans Thai", sans-serif';
  function makeImage(res) {
    var t = TYPES[res.key], W = 1080, H = 1920;
    var fonts = ['italic 700 64px Poppins', '700 46px Poppins', '600 40px Poppins', '600 52px "Noto Sans Thai"', '500 32px "Noto Sans Thai"'];
    var ready = document.fonts ? Promise.all(fonts.map(function (f) { return document.fonts.load(f, 'Aกข'); })).catch(function () {}) : Promise.resolve();
    return ready.then(function () {
      return Promise.all([loadImg(ART.chars[res.key]), loadImg(ART.el.drape), loadImg(ART.el.chandelier), loadImg(ART.el.box), loadImg(ART.el.candelabra), loadImg(ART.el.rose)]);
    }).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var g = cv.getContext('2d');
      var sky = g.createRadialGradient(W / 2, 700, 60, W / 2, 700, 1100); sky.addColorStop(0, C.n3); sky.addColorStop(0.55, C.n2); sky.addColorStop(1, C.n1);
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      var r = rand(7);
      for (var i = 0; i < 90; i++) { g.fillStyle = 'rgba(248,229,194,' + (0.3 + r() * 0.6).toFixed(2) + ')'; g.beginPath(); g.arc(r() * W, r() * 1100, 1 + r() * 2.4, 0, 7); g.fill(); }
      // boxes, floor, pool of light
      g.globalAlpha = 0.9; g.drawImage(im[3], -40, 420, 300, 261); g.save(); g.translate(W + 40, 420); g.scale(-1, 1); g.drawImage(im[3], 0, 0, 300, 261); g.restore(); g.globalAlpha = 1;
      var fl = g.createLinearGradient(0, 1080, 0, 1300); fl.addColorStop(0, C.p1); fl.addColorStop(1, C.n2);
      g.fillStyle = fl; g.fillRect(0, 1080, W, 260); g.fillStyle = C.g2; g.fillRect(0, 1076, W, 5);
      var pool = g.createRadialGradient(W / 2, 1100, 20, W / 2, 1100, 460); pool.addColorStop(0, 'rgba(248,229,194,.75)'); pool.addColorStop(1, 'rgba(248,229,194,0)');
      g.fillStyle = pool; g.fillRect(0, 500, W, 820);
      // character
      var ch = 700, cw = ch * im[0].width / im[0].height; if (cw > 640) { cw = 640; ch = cw * im[0].height / im[0].width; }
      g.drawImage(im[0], (W - cw) / 2, 1130 - ch, cw, ch);
      // drapes, valance, chandelier, candelabras
      g.drawImage(im[1], -30, 60, 330, 437 * 2.2); g.save(); g.translate(W + 30, 60); g.scale(-1, 1); g.drawImage(im[1], 0, 0, 330, 437 * 2.2); g.restore();
      g.fillStyle = C.r1; g.fillRect(0, 0, W, 70); g.fillStyle = C.r2;
      for (var x = 0; x < W; x += 120) { g.beginPath(); g.ellipse(x + 60, 70, 62, 34, 0, 0, Math.PI); g.fill(); }
      g.strokeStyle = C.g2; g.lineWidth = 5; for (x = 0; x < W; x += 120) { g.beginPath(); g.ellipse(x + 60, 70, 62, 34, 0, 0, Math.PI); g.stroke(); }
      g.drawImage(im[4], 40, 930, 150, 236); g.drawImage(im[4], W - 190, 930, 150, 236);
      g.drawImage(im[2], W / 2 - 60, 74, 120, 173 * 0.7);
      // titles
      g.textAlign = 'center'; g.fillStyle = C.g4;
      g.font = 'italic 700 46px ' + PO; g.fillText('CCD Case Competition 2027', W / 2, 200);
      g.font = '600 50px ' + TH; g.fillText('บทของฉันในทีมคือ…', W / 2, 272);
      // ticket
      var tx = 60, ty = 1300, tw = 960, th = 520, sw = 190;
      g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 34; g.shadowOffsetY = 14;
      notchRect(g, tx, ty, tw - sw, th, 28); g.fillStyle = C.n2; g.fill();
      notchRect(g, tx + tw - sw, ty, sw, th, 28); g.fillStyle = C.g4; g.fill(); g.restore();
      g.strokeStyle = C.g1; g.lineWidth = 2; g.strokeRect(tx + 22, ty + 22, tw - sw - 44, th - 44);
      g.fillStyle = t.color; g.fillRect(tx + 22, ty + 22, 12, th - 44);
      g.textAlign = 'left'; g.fillStyle = C.g2; g.font = '600 28px ' + PO; g.fillText('CCD CASE COMPETITION 2027', tx + 66, ty + 84);
      g.fillStyle = C.g4; fitFont(g, t.en, 'italic 700 {s}px ' + PO, 66, tw - sw - 130); g.fillText(t.en, tx + 66, ty + 170);
      g.font = '600 50px ' + TH; g.fillText(t.th, tx + 66, ty + 244);
      g.fillStyle = C.g2; g.font = '500 32px ' + PO; g.fillText('“' + t.persona + '” · ', tx + 66, ty + 300);
      var pw = g.measureText('“' + t.persona + '” · ').width; g.font = '500 32px ' + TH; g.fillText(t.nick, tx + 66 + pw, ty + 300);
      g.fillStyle = C.g3; g.font = '500 27px ' + PO; wrap(g, t.skills.slice(0, 4).join(' · '), tx + 66, ty + 362, tw - sw - 130, 40, ' · ');
      g.fillStyle = C.g4; g.font = '600 30px ' + PO; g.fillText('IG  @cu.case.discovery', tx + 66, ty + th - 52);
      g.drawImage(im[5], tx + tw - sw - 170, ty + th - 170, 130, 120);
      g.setLineDash([10, 10]); g.strokeStyle = C.g1; g.beginPath(); g.moveTo(tx + tw - sw, ty + 36); g.lineTo(tx + tw - sw, ty + th - 36); g.stroke(); g.setLineDash([]);
      var bx = tx + tw - sw + 50, by = ty + 70, br = rand(res.key.charCodeAt(0) * 31);
      for (var yy = 0; yy < 300;) { var bw = 2 + Math.floor(br() * 6); g.fillStyle = C.n1; g.fillRect(bx, by + yy, 90, bw); yy += bw + 4 + Math.floor(br() * 6); }
      g.save(); g.translate(tx + tw - sw / 2, ty + th - 70); g.textAlign = 'center'; g.fillStyle = C.n1; g.font = '700 26px ' + PO; g.fillText('ADMIT ONE', 0, 0);
      g.font = '500 24px ' + PO; g.fillText('SEAT ' + res.key + '-' + ('0' + res.counts[res.key]).slice(-2), 0, 36); g.restore();
      g.textAlign = 'center'; g.fillStyle = C.g2; g.font = '500 32px ' + TH; g.fillText('มาดูกันว่าคุณเป็นสายไหน · @cu.case.discovery', W / 2, H - 40);
      return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, 'image/png'); });
    });
  }

  /* ---------- the app ---------- */
  function mountQuiz(root) {
    root.innerHTML = shellHTML();
    var op = root.querySelector('.op'), stage = root.querySelector('.op-stage'), screen = root.querySelector('.op-screen'),
      actor = root.querySelector('.op-actor'), after = root.querySelector('.op-after'), modal = root.querySelector('.op-modal'),
      toast = root.querySelector('.op-toast'), petalBox = root.querySelector('.op-petals');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var T = function (ms) { return reduce ? Math.min(ms, 250) : ms; };
    var st, timers = [];
    function later(fn, ms) { timers.push(setTimeout(fn, T(ms))); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function toTop() {
      var r = stage.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
    function say(msg) { toast.textContent = msg; toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(function () { toast.hidden = true; }, 2600); }
    function mode(m) { stage.dataset.mode = m; }
    function curtains(open) { stage.classList.toggle('is-open', open); }
    function closeModal() { modal.hidden = true; modal.innerHTML = ''; var b = screen.querySelector('.op-seeticket'); if (b) b.focus({ preventScroll: true }); }
    function openModal() {
      modal.innerHTML = modalHTML(st.res); modal.hidden = false; st.blob = null;
      var f = modal.querySelector('[data-act="save"]'); if (f) f.focus({ preventScroll: true });
    }
    function showStart() {
      clearTimers(); closeModal();
      st = { view: 'start', i: 0, answers: new Array(10).fill(null), res: null, blob: null };
      curtains(false); mode('start'); actor.innerHTML = ''; after.innerHTML = ''; petalBox.innerHTML = '';
      screen.innerHTML = '<p class="op-curtain-msg">Tonight’s performance is about to begin</p>';
      later(function () { screen.innerHTML = ''; curtains(true); mode('welcome'); if (!reduce) petals(petalBox, 22, false); }, 1300);
      later(function () { screen.innerHTML = welcomeHTML(); }, 2300);
    }
    function showQ(dir) {
      st.view = 'q'; mode('quiz'); petalBox.innerHTML = '';
      screen.innerHTML = questionHTML(st.i, st.answers[st.i], dir || 1);
      toTop();
      var b = screen.querySelector('.op-opt'); if (b) b.focus({ preventScroll: true });
    }
    function submit() {
      st.view = 'loading'; st.res = analyze(st.answers);
      screen.innerHTML = ''; curtains(false); mode('loading'); toTop();
      later(function () { screen.innerHTML = loadingHTML(); }, 1000);
      later(function () {
        st.view = 'result'; screen.innerHTML = '';
        actor.innerHTML = charImg(st.res.key);
        mode('reveal'); curtains(true);
        if (!reduce) petals(petalBox, 36, true);
      }, 4200);
      later(function () { screen.innerHTML = revealHTML(st.res); after.innerHTML = castHTML(st.res.key) + promoHTML(); }, 5600);
      later(openModal, 7400);
    }
    function pick(v) {
      st.answers[st.i] = v;
      [].forEach.call(screen.querySelectorAll('.op-opt'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
      screen.querySelector('[data-act="next"]').disabled = false;
    }
    function getBlob() { return st.blob ? Promise.resolve(st.blob) : makeImage(st.res).then(function (b) { st.blob = b; return b; }); }
    function fileName() { return 'ccd2027-' + TYPES[st.res.key].en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '') + '.png'; }
    function save(btn) {
      btn.disabled = true; btn.textContent = 'กำลังสร้างรูป…';
      getBlob().then(function (b) {
        var url = URL.createObjectURL(b), box = modal.querySelector('.op-saved');
        box.innerHTML = '<p>รูปพร้อมแล้ว! บนมือถือ กดค้างที่รูปแล้วเลือก "บันทึกรูปภาพ" ได้เลย</p><img src="' + url + '" alt="รูปตั๋วของคุณ สำหรับลงสตอรี่">' +
          '<a class="op-btn op-btn-primary" href="' + url + '" download="' + fileName() + '">ดาวน์โหลดรูป</a>';
        box.hidden = false; box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        btn.textContent = 'บันทึกรูป'; btn.disabled = false;
      }).catch(function () { btn.textContent = 'บันทึกรูป'; btn.disabled = false; say('สร้างรูปไม่สำเร็จ ลองแคปหน้าจอแทนนะ'); });
    }
    function share() {
      var t = TYPES[st.res.key], text = 'ในทีมแข่งเคส ฉันคือ ' + t.en + ' (' + t.th + ') มาดูกันว่าคุณเป็นสายไหน! #CCD2027 @cu.case.discovery';
      getBlob().then(function (b) {
        var file = new File([b], fileName(), { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: 'CCD 2027', text: text });
        return navigator.share({ title: 'CCD 2027', text: text, url: location.href });
      }).catch(function (e) { if (!e || e.name !== 'AbortError') say('แชร์ไม่สำเร็จ ลองกด "บันทึกรูป" แล้วแชร์จากอัลบั้มแทนนะ'); });
    }
    function copy() {
      try { navigator.clipboard.writeText(location.href).then(function () { say('คัดลอกลิงก์แล้ว'); }, function () { say('คัดลอกไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่แทนนะ'); }); }
      catch (e) { say('คัดลอกไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่แทนนะ'); }
    }

    op.addEventListener('click', function (e) {
      if (e.target === modal) { closeModal(); return; }
      var b = e.target.closest('[data-act]');
      if (!b || b.disabled) return;
      var a = b.dataset.act;
      if (a === 'start') { st.i = 0; showQ(1); }
      else if (a === 'pick') pick(b.dataset.v);
      else if (a === 'next') { if (st.i < 9) { st.i++; showQ(1); } else submit(); }
      else if (a === 'back' && st.i > 0) { st.i--; showQ(-1); }
      else if (a === 'ticket') openModal();
      else if (a === 'close') closeModal();
      else if (a === 'save') save(b);
      else if (a === 'share') share();
      else if (a === 'copy') copy();
      else if (a === 'restart') { showStart(); toTop(); }
    });
    op.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) { closeModal(); return; }
      if (st.view !== 'q' || e.altKey || e.ctrlKey || e.metaKey || !modal.hidden) return;
      var idx = '1234'.indexOf(e.key);
      if (idx > -1) pick(QUESTIONS[st.i].opts[idx][0]);
    });
    showStart();
    return { restart: showStart };
  }

  window.CCDOpera = {
    mountQuiz: mountQuiz, ticketHTML: ticketHTML, ticketArtHTML: ticketArtHTML, castHTML: castHTML, promoHTML: promoHTML,
    questionHTML: questionHTML, analyze: analyze, makeImage: makeImage, TYPES: TYPES, QUESTIONS: QUESTIONS, ART: ART, COLORS: C
  };
})();
