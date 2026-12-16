/* โรงละคร เคสคอมพ์ — CCD 2027 member quiz on CCD's own artwork: the spotlight poster opens the show, the Chulalongkorn Case Discovery
   stage hosts ten acts with dancers beside the question, a round spotlight searches the closed curtain, and your member takes the stage. */
(function () {
  'use strict';

  var ART = /*ART*/null;
  var C = { n1: '#141236', n2: '#151249', n3: '#373B7C', n4: '#607BB2', p1: '#4C366D', p2: '#994B70', r1: '#670516', r2: '#980B27', r3: '#B35655', r4: '#D83D46', g1: '#B89350', g2: '#E3B57F', g3: '#DAB787', g4: '#F8E5C2' };
  var IG = 'https://www.instagram.com/cu.case.discovery/';
  // the stage artwork is 1120 × 812; figures stand on its floor at y≈664
  var SW = 1120, SH = 812;
  var SPOTS = [ // dancers: x of the feet, floor y, height (stage units)
    { d: 'balletman', x: 232, y: 666, h: 206 }, { d: 'ballerina', x: 398, y: 662, h: 206 },
    { d: 'couple', x: 742, y: 664, h: 214 }, { d: 'flapper', x: 912, y: 666, h: 200 }];
  var STAR = { x: 560, y: 672, h: 252 }, PIANO = { x: 235, y: 676, w: 230 }, CANDLE = { x: 886, y: 676, w: 78 };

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
  function figure(src, alt) {
    return '<div class="op-fig"><img class="op-fig-shadow" src="' + src + '" alt="" aria-hidden="true"><img class="op-fig-img" src="' + src + '" alt="' + (alt || '') + '"' + (alt ? '' : ' aria-hidden="true"') + '></div>';
  }
  function pct(v, of) { return (v / of * 100).toFixed(3) + '%'; }
  function place(x, y, h) { return 'left:' + pct(x, SW) + ';bottom:' + pct(SH - y, SH) + ';height:' + pct(h, SH); }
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
      '<div class="tkx-art"><span class="tkx-beam"></span><span class="tkx-glow"></span>' + charImg(res.key, 'tkx-char') + '</div>' +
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
  function shellHTML() {
    var g = ART.geo;
    return '<div class="op">' +
      '<header class="op-top"><div class="op-brand"><b>CCD 2027</b><span>Chulalongkorn Case Discovery</span></div>' +
      '<a class="op-ig" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + '<span>@cu.case.discovery</span></a></header>' +
      '<section class="op-stage">' +
      // the opening: CCD's spotlight poster, with the host as his own layer so he can leave the stage
      '<div class="op-intro"><div class="op-intro-art" style="aspect-ratio:' + g.iw + '/' + g.ih + '">' +
      '<img class="op-intro-full" src="' + ART.intro.full + '" alt="">' +
      '<img class="op-intro-empty" src="' + ART.intro.empty + '" alt="" aria-hidden="true">' +
      '<span class="op-intro-dark"></span>' +
      '<img class="op-intro-host" src="' + ART.intro.host + '" alt="" aria-hidden="true" style="left:' + pct(g.hx, g.iw) + ';top:' + pct(g.hy, g.ih) + ';width:' + pct(g.hw, g.iw) + '">' +
      '</div><div class="op-intro-ui"></div></div>' +
      // the show: the stage window beside the question
      '<div class="op-quiz"><div class="op-win" style="aspect-ratio:' + SW + '/' + SH + '">' +
      '<img class="op-win-bg" src="' + ART.stage + '" alt="เวที Chulalongkorn Case Discovery">' +
      SPOTS.map(function (s, i) { return '<div class="op-dancer d' + i + '" style="' + place(s.x, s.y, s.h) + '">' + figure(ART.dancers[s.d]) + '</div>'; }).join('') +
      '<img class="op-prop op-piano" src="' + ART.el.piano + '" alt="" aria-hidden="true" style="left:' + pct(PIANO.x, SW) + ';bottom:' + pct(SH - PIANO.y, SH) + ';width:' + pct(PIANO.w, SW) + '">' +
      '<img class="op-prop op-candle" src="' + ART.el.candelabra + '" alt="" aria-hidden="true" style="left:' + pct(CANDLE.x, SW) + ';bottom:' + pct(SH - CANDLE.y, SH) + ';width:' + pct(CANDLE.w, SW) + '">' +
      '<div class="op-revlight" aria-hidden="true" style="left:' + pct(STAR.x, SW) + ';bottom:' + pct(SH - STAR.y - 14, SH) + '"></div>' +
      '<div class="op-actor" style="' + place(STAR.x, STAR.y, STAR.h) + '"></div>' +
      '<div class="op-curtain l" aria-hidden="true" style="background-image:url(' + ART.velvet + ')"></div><div class="op-curtain r" aria-hidden="true" style="background-image:url(' + ART.velvet + ')"></div>' +
      '<div class="op-searcher" aria-hidden="true"></div><div class="op-win-msg" aria-live="polite"></div>' +
      '</div><div class="op-panel" aria-live="polite"></div></div>' +
      '</section>' +
      '<div class="op-swoosh" aria-hidden="true"></div>' +
      '<div class="op-after"></div>' +
      '<div class="op-modal" hidden role="dialog" aria-modal="true" aria-label="ตั๋วของคุณ"></div>' +
      '<div class="op-pop" hidden role="status"></div>' +
      '<div class="op-toast" role="status" hidden></div></div>';
  }

  function welcomeHTML() {
    return '<div class="op-intro-text">' +
      '<p class="op-w-kicker">ยินดีต้อนรับสู่</p>' +
      '<h1 class="op-w-title">CCD Case Competition <em>2027</em></h1>' +
      '<p class="op-w-sub">คืนนี้ ม่านกำลังจะเปิด พร้อมหรือยังที่จะค้นหาว่าคุณคือใครในทีมแข่งเคส?</p></div>' +
      '<div class="op-intro-cta"><button type="button" class="op-btn op-btn-primary op-glow" data-act="start">เปิดม่าน · เริ่มการแสดง</button>' +
      '<p class="op-fine">10 องก์ · ประมาณ 2 นาที · ตอบตามใจ ไม่มีถูกผิด</p></div>';
  }

  function questionHTML(i, sel, dir) {
    var q = QUESTIONS[i], stars = '';
    for (var k = 0; k < 10; k++) stars += starSvg(k < i ? 'on' : k === i ? 'on now' : '');
    return '<div class="op-qwrap"><div class="op-progress"><div class="op-stars" aria-hidden="true">' + stars + '</div><span>องก์ที่ <b>' + (i + 1) + '</b> จาก 10</span></div>' +
      '<article class="op-qcard ' + (dir < 0 ? 'op-in-back' : 'op-in') + '">' + el('quill', 'op-qquill') +
      '<div class="op-qhead"><span class="op-act">Act ' + ROMAN[i] + '</span><span class="op-scene-chip">' + q.scene + '</span></div>' +
      '<div class="op-story"><p class="op-setup">' + q.setup + '</p><h2 class="op-q" id="op-q">' + esc(q.q) + '</h2></div>' +
      '<div class="op-opts" role="group" aria-labelledby="op-q">' + q.opts.map(function (o, j) {
        return '<button type="button" class="op-opt" style="--i:' + j + '" aria-pressed="' + (sel === o[0]) + '" data-act="pick" data-v="' + o[0] + '"><span class="op-seat">' + (j + 1) + '</span><span>' + esc(o[1]) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="op-term"><b>ศัพท์หลังเวที · ' + esc(q.term[0]) + '</b><span>' + esc(q.term[1]) + '</span></div>' +
      '<div class="op-nav"><button type="button" class="op-btn op-btn-ghost" data-act="back"' + (i === 0 ? ' disabled' : '') + '>← ย้อนกลับ</button>' +
      '<button type="button" class="op-btn op-btn-primary" data-act="next"' + (sel == null ? ' disabled' : '') + '>' + (i === 9 ? 'ส่งคำตอบ' : 'องก์ถัดไป →') + '</button></div>' +
      '</article></div>';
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
      '<button type="button" class="op-btn op-btn-primary" data-act="save">บันทึกเป็นรูป PNG</button>' +
      (navigator.share ? '<button type="button" class="op-btn op-btn-light" data-act="share">แชร์</button>' : '<button type="button" class="op-btn op-btn-light" data-act="copy">คัดลอกลิงก์</button>') +
      '<a class="op-btn op-btn-gold" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + ' @cu.case.discovery</a>' +
      '<button type="button" class="op-btn op-btn-ghost-light" data-act="restart">เล่นอีกครั้ง</button></div>' +
      '<div class="op-saved" hidden></div></div>';
  }

  /* rose petals: a sideways swoosh across the screen, or a fall over the stage */
  function petals(box, n, kind) {
    var cols = [C.r2, C.r4, C.r3, C.r1], r = rand(Date.now() & 0xffff), s = '';
    for (var i = 0; i < n; i++) {
      s += '<i class="' + kind + '" style="top:' + (kind === 'swoosh' ? 8 + r() * 80 : -4).toFixed(1) + '%;left:' + (kind === 'swoosh' ? -8 : r() * 100).toFixed(1) + '%;--c:' + cols[i % 4] +
        ';--w:' + (10 + r() * 12).toFixed(0) + 'px;--dur:' + (kind === 'swoosh' ? 1.6 + r() * 1.2 : 3 + r() * 2.5).toFixed(2) + 's;--del:' + (r() * (kind === 'swoosh' ? 0.9 : 0.8)).toFixed(2) +
        's;--y:' + ((r() - 0.5) * 30).toFixed(1) + 'vh;--x:' + ((r() - 0.5) * 160).toFixed(0) + 'px;--rot:' + (r() * 900 - 450).toFixed(0) + 'deg"></i>';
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
  var TH = '"Sukhumvit Set", "Noto Sans Thai", sans-serif', PO = 'Poppins, "Sukhumvit Set", "Noto Sans Thai", sans-serif';
  function makeImage(res) {
    var t = TYPES[res.key], W = 1080, H = 1920;
    var fonts = ['italic 700 64px Poppins', '700 46px Poppins', '600 40px Poppins', '600 52px "Noto Sans Thai"', '500 32px "Noto Sans Thai"'];
    var ready = document.fonts ? Promise.all(fonts.map(function (f) { return document.fonts.load(f, 'Aกข'); })).catch(function () {}) : Promise.resolve();
    return ready.then(function () {
      return Promise.all([loadImg(ART.chars[res.key]), loadImg(ART.stage), loadImg(ART.el.piano), loadImg(ART.el.candelabra), loadImg(ART.el.rose)]);
    }).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var g = cv.getContext('2d');
      g.fillStyle = C.n1; g.fillRect(0, 0, W, H);
      // the stage, cropped to the proscenium
      var k = 1.25, sw = SW * k, top = 170, ox = (W - sw) / 2;
      g.drawImage(im[1], ox, top, sw, SH * k);
      var X = function (x) { return ox + x * k; }, Y = function (y) { return top + y * k; };
      g.drawImage(im[2], X(PIANO.x - PIANO.w / 2), Y(PIANO.y) - PIANO.w * k * im[2].height / im[2].width, PIANO.w * k, PIANO.w * k * im[2].height / im[2].width);
      g.drawImage(im[3], X(CANDLE.x - CANDLE.w / 2), Y(CANDLE.y) - CANDLE.w * k * im[3].height / im[3].width, CANDLE.w * k, CANDLE.w * k * im[3].height / im[3].width);
      // an even, round-edged spotlight on the member
      var cx = X(STAR.x), fy = Y(STAR.y);
      g.fillStyle = 'rgba(255,226,150,.28)'; g.beginPath(); g.moveTo(cx - 60, top); g.lineTo(cx + 60, top); g.lineTo(cx + 230, fy + 10); g.lineTo(cx - 230, fy + 10); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,226,150,.5)'; g.beginPath(); g.ellipse(cx, fy + 6, 240, 40, 0, 0, 7); g.fill();
      var ch = STAR.h * k, cw = ch * im[0].width / im[0].height;
      g.save(); g.globalAlpha = 0.35; g.filter = 'brightness(0) blur(4px)'; g.translate(cx, fy + 6); g.transform(1, 0, -0.55, 0.2, 0, 0); g.drawImage(im[0], -cw / 2, -ch, cw, ch); g.restore();
      g.drawImage(im[0], cx - cw / 2, fy + 6 - ch, cw, ch);
      // titles
      g.textAlign = 'center'; g.fillStyle = C.g4;
      g.font = 'italic 700 46px ' + PO; g.fillText('CCD Case Competition 2027', W / 2, 78);
      g.fillStyle = C.g2; g.font = '600 44px ' + TH; g.fillText('บทของฉันในทีมคือ…', W / 2, 136);
      // ticket
      var tx = 60, ty = 1290, tw = 960, th = 520, sw2 = 190;
      g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 34; g.shadowOffsetY = 14;
      notchRect(g, tx, ty, tw - sw2, th, 28); g.fillStyle = C.n2; g.fill();
      notchRect(g, tx + tw - sw2, ty, sw2, th, 28); g.fillStyle = C.g4; g.fill(); g.restore();
      g.strokeStyle = C.g1; g.lineWidth = 2; g.strokeRect(tx + 22, ty + 22, tw - sw2 - 44, th - 44);
      g.fillStyle = t.color; g.fillRect(tx + 22, ty + 22, 12, th - 44);
      g.textAlign = 'left'; g.fillStyle = C.g2; g.font = '600 28px ' + PO; g.fillText('CCD CASE COMPETITION 2027', tx + 66, ty + 84);
      g.fillStyle = C.g4; fitFont(g, t.en, 'italic 700 {s}px ' + PO, 66, tw - sw2 - 130); g.fillText(t.en, tx + 66, ty + 170);
      g.font = '600 50px ' + TH; g.fillText(t.th, tx + 66, ty + 244);
      g.fillStyle = C.g2; g.font = '500 32px ' + PO; g.fillText('“' + t.persona + '” · ', tx + 66, ty + 300);
      var pw = g.measureText('“' + t.persona + '” · ').width; g.font = '500 32px ' + TH; g.fillText(t.nick, tx + 66 + pw, ty + 300);
      g.fillStyle = C.g3; g.font = '500 27px ' + PO; wrap(g, t.skills.slice(0, 4).join(' · '), tx + 66, ty + 362, tw - sw2 - 130, 40, ' · ');
      g.fillStyle = C.g4; g.font = '600 30px ' + PO; g.fillText('IG  @cu.case.discovery', tx + 66, ty + th - 52);
      g.drawImage(im[4], tx + tw - sw2 - 170, ty + th - 170, 130, 120);
      g.setLineDash([10, 10]); g.strokeStyle = C.g1; g.beginPath(); g.moveTo(tx + tw - sw2, ty + 36); g.lineTo(tx + tw - sw2, ty + th - 36); g.stroke(); g.setLineDash([]);
      var bx = tx + tw - sw2 + 50, by = ty + 70, br = rand(res.key.charCodeAt(0) * 31);
      for (var yy = 0; yy < 300;) { var bw = 2 + Math.floor(br() * 6); g.fillStyle = C.n1; g.fillRect(bx, by + yy, 90, bw); yy += bw + 4 + Math.floor(br() * 6); }
      g.save(); g.translate(tx + tw - sw2 / 2, ty + th - 70); g.textAlign = 'center'; g.fillStyle = C.n1; g.font = '700 26px ' + PO; g.fillText('ADMIT ONE', 0, 0);
      g.font = '500 24px ' + PO; g.fillText('SEAT ' + res.key + '-' + ('0' + res.counts[res.key]).slice(-2), 0, 36); g.restore();
      g.textAlign = 'center'; g.fillStyle = C.g2; g.font = '500 32px ' + TH; g.fillText('มาดูกันว่าคุณเป็นสายไหน · @cu.case.discovery', W / 2, H - 60);
      return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, 'image/png'); });
    });
  }

  /* ---------- the app ---------- */
  function mountQuiz(root) {
    root.innerHTML = shellHTML();
    var op = root.querySelector('.op'), stage = root.querySelector('.op-stage'), ui = root.querySelector('.op-intro-ui'),
      win = root.querySelector('.op-win'), panel = root.querySelector('.op-panel'), msg = root.querySelector('.op-win-msg'),
      actor = root.querySelector('.op-actor'), after = root.querySelector('.op-after'), modal = root.querySelector('.op-modal'),
      pop = root.querySelector('.op-pop'), toast = root.querySelector('.op-toast'), swoosh = root.querySelector('.op-swoosh'),
      dancers = [].slice.call(root.querySelectorAll('.op-dancer'));
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var T = function (ms) { return reduce ? Math.min(ms, 250) : ms; };
    var st, timers = [];
    function later(fn, ms) { timers.push(setTimeout(fn, T(ms))); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function toTop() {
      var r = stage.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.5) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
    function say(text) { toast.textContent = text; toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(function () { toast.hidden = true; }, 2600); }
    function mode(m) { stage.dataset.mode = m; }
    function curtains(open) { win.classList.toggle('is-open', open); }
    function closeModal() { modal.hidden = true; modal.innerHTML = ''; var b = panel.querySelector('.op-seeticket'); if (b) b.focus({ preventScroll: true }); }
    function openModal() {
      modal.innerHTML = modalHTML(st.res); modal.hidden = false; st.blob = null;
      var f = modal.querySelector('[data-act="save"]'); if (f) f.focus({ preventScroll: true });
    }
    function dance() {
      if (reduce) return;
      var moves = ['spin', 'hop', 'twirl', 'sway'];
      dancers.forEach(function (d, i) { d.classList.remove('spin', 'hop', 'twirl', 'sway'); void d.offsetWidth; d.classList.add(moves[(i + st.i) % 4]); });
    }
    function halfway() {
      if (!reduce) { petals(swoosh, 46, 'swoosh'); later(function () { swoosh.innerHTML = ''; }, 3800); }
      pop.innerHTML = '<div class="op-paper"><img src="' + ART.el.banner + '" alt=""><div class="op-paper-text"><b>ครึ่งทางแล้ว!</b><span>อีก 5 องก์ ม่านจะเปิดเผยว่าคุณคือใคร</span></div></div>';
      pop.hidden = false; later(function () { pop.hidden = true; pop.innerHTML = ''; }, 3200);
    }

    function showStart() {
      clearTimers(); closeModal(); pop.hidden = true; swoosh.innerHTML = '';
      st = { view: 'start', i: 0, answers: new Array(10).fill(null), res: null, blob: null };
      curtains(false); mode('welcome'); actor.innerHTML = ''; after.innerHTML = ''; panel.innerHTML = ''; msg.innerHTML = '';
      ui.innerHTML = welcomeHTML();
    }
    function startShow() {
      st.view = 'intro'; mode('bow');
      later(function () { mode('exit'); }, 700);           // the host bows, the house darkens and he slides off
      later(function () { mode('quiz'); toTop(); }, 2300);  // the show's stage appears with its curtain closed
      later(function () { curtains(true); }, 2700);         // the curtain opens…
      later(function () { st.i = 0; showQ(1); dance(); }, 3700); // …on the first act
    }
    function showQ(dir) {
      st.view = 'q';
      panel.innerHTML = questionHTML(st.i, st.answers[st.i], dir || 1);
      var b = panel.querySelector('.op-opt'); if (b) b.focus({ preventScroll: true });
    }
    function next() {
      if (st.i === 4) halfway();
      if (st.i < 9) { st.i++; showQ(1); dance(); toTop(); } else submit();
    }
    function submit() {
      st.view = 'loading'; st.res = analyze(st.answers);
      mode('search'); panel.innerHTML = ''; curtains(false); toTop();
      later(function () { msg.innerHTML = '<p class="op-loading-t">กำลังวิเคราะห์บทของคุณ…</p><p class="op-loading-s">สปอตไลต์กำลังตามหาตัวละครที่ใช่ที่สุด</p>'; }, 1500);
      later(function () { mode('found'); msg.innerHTML = ''; }, 6000);
      later(function () {
        st.view = 'result';
        actor.innerHTML = figure(ART.chars[st.res.key], TYPES[st.res.key].en + ' · ' + TYPES[st.res.key].th);
        mode('reveal'); curtains(true);
        if (!reduce) petals(swoosh, 40, 'fall');
      }, 7000);
      later(function () { panel.innerHTML = revealHTML(st.res); after.innerHTML = castHTML(st.res.key) + promoHTML(); }, 9400);
      later(openModal, 10400);
    }
    function pick(v) {
      st.answers[st.i] = v;
      [].forEach.call(panel.querySelectorAll('.op-opt'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
      panel.querySelector('[data-act="next"]').disabled = false;
    }
    function getBlob() { return st.blob ? Promise.resolve(st.blob) : makeImage(st.res).then(function (b) { st.blob = b; return b; }); }
    function fileName() { return 'ccd2027-' + TYPES[st.res.key].en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '') + '.png'; }
    function save(btn) {
      var label = btn.textContent; btn.disabled = true; btn.textContent = 'กำลังสร้างรูป…';
      getBlob().then(function (b) {
        var url = URL.createObjectURL(b), box = modal.querySelector('.op-saved');
        box.innerHTML = '<p>รูปพร้อมแล้ว! บนมือถือ กดค้างที่รูปแล้วเลือก "บันทึกรูปภาพ" ได้เลย</p><img src="' + url + '" alt="รูปตั๋วของคุณ สำหรับลงสตอรี่">' +
          '<a class="op-btn op-btn-primary" href="' + url + '" download="' + fileName() + '">ดาวน์โหลดไฟล์ PNG</a>';
        box.hidden = false; box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
        btn.textContent = label; btn.disabled = false;
      }).catch(function () { btn.textContent = label; btn.disabled = false; say('สร้างรูปไม่สำเร็จ ลองแคปหน้าจอแทนนะ'); });
    }
    function share() {
      var t = TYPES[st.res.key], text = 'ในทีมแข่งเคส ฉันคือ ' + t.en + ' (' + t.th + ') มาดูกันว่าคุณเป็นสายไหน! #CCD2027 @cu.case.discovery';
      getBlob().then(function (b) {
        var file = new File([b], fileName(), { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: 'CCD 2027', text: text });
        return navigator.share({ title: 'CCD 2027', text: text, url: location.href });
      }).catch(function (e) { if (!e || e.name !== 'AbortError') say('แชร์ไม่สำเร็จ ลองกด "บันทึกเป็นรูป PNG" แล้วแชร์จากอัลบั้มแทนนะ'); });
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
      if (a === 'start') startShow();
      else if (a === 'pick') pick(b.dataset.v);
      else if (a === 'next') next();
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
