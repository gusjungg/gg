/* โรงละคร เคสคอมพ์ — CCD 2027 member quiz in the CCD CI. A host welcomes you in a gold spotlight, the curtain opens on an open stage,
   dancers celebrate every answer, a spotlight searches the closed curtain, and your member is revealed. Plain script. */
(function () {
  'use strict';

  var ART = /*ART*/null;
  var C = { n1: '#141236', n2: '#151249', n3: '#373B7C', n4: '#607BB2', p1: '#4C366D', p2: '#994B70', r1: '#670516', r2: '#980B27', r3: '#B35655', r4: '#D83D46', g1: '#B89350', g2: '#E3B57F', g3: '#DAB787', g4: '#F8E5C2' };
  var IG = 'https://www.instagram.com/cu.case.discovery/';
  // the scene is drawn in a 1200 × 900 space; the stage floor sits at y≈700
  var SW = 1200, SH = 900, FLOOR = 708;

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
  // a figure that stands on the floor: the lit image plus its long shadow
  function figure(src, cls, alt) {
    return '<div class="op-fig ' + (cls || '') + '"><img class="op-fig-shadow" src="' + src + '" alt="" aria-hidden="true"><img class="op-fig-img" src="' + src + '" alt="' + (alt || '') + '"' + (alt ? '' : ' aria-hidden="true"') + '></div>';
  }
  function rand(seed) { var h = seed >>> 0; return function () { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return (h >>> 8) / 16777216; }; }
  function barcode(seed, n) {
    var r = rand(seed.length * 97 + seed.charCodeAt(0)), out = '';
    for (var j = 0; j < n; j++) out += '<span style="--b:' + (1 + Math.floor(r() * 3)) + 'px"></span>';
    return out;
  }

  /* ---------- the open stage, after CCD's backdrop references ---------- */
  function sceneSVG(opts) {
    opts = opts || {};
    var s = '', i, r = rand(11);
    // backdrop: navy curtain folds with a scatter of stars
    for (i = 0; i < 26; i++) s += '<rect x="' + (240 + i * 28) + '" y="150" width="14" height="520" fill="' + C.n1 + '" opacity=".45"/>';
    for (i = 0; i < 30; i++) s += '<path class="sc-star" style="--d:' + (r() * 4).toFixed(2) + 's" d="' + star(260 + r() * 680, 190 + r() * 300, 2 + r() * 4) + '" fill="' + C.g4 + '" opacity=".8"/>';
    // inner red drapes, swept back and tied with gold
    var drape = '<path d="M236 236C330 300 350 520 318 690H236Z" fill="url(#sr)"/><path d="M258 270C320 380 326 540 300 690" stroke="' + C.r1 + '" stroke-width="6" fill="none" opacity=".6"/>' +
      '<path d="M236 500Q290 520 332 486" stroke="' + C.g2 + '" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="334" cy="488" r="10" fill="' + C.g2 + '"/><path d="M328 496l-6 52h24l-6-52z" fill="' + C.g1 + '"/>';
    s += drape + '<g transform="translate(1200 0) scale(-1 1)">' + drape + '</g>';
    // stage floor with planks and a warm pool of light, front edge, steps and footlights
    s += '<path d="M150 690H1050L1200 790H0Z" fill="url(#sf)"/>';
    for (i = -8; i <= 8; i++) s += '<path d="M' + (600 + i * 56) + ' 690L' + (600 + i * 78) + ' 790" stroke="' + C.n1 + '" stroke-width="1.6" opacity=".22"/>';
    s += '<ellipse cx="600" cy="725" rx="360" ry="46" fill="url(#sp)"/>' +
      '<rect x="0" y="790" width="1200" height="46" fill="' + C.n2 + '"/><rect x="0" y="788" width="1200" height="4" fill="' + C.g2 + '"/>' +
      '<path d="M520 790H680L700 836H500Z" fill="' + C.n3 + '"/><path d="M560 790H640L650 836H550Z" fill="' + C.r2 + '"/><path d="M520 812H690" stroke="' + C.g1 + '" stroke-width="2"/>';
    for (i = 0; i < 18; i++) s += '<ellipse cx="' + (40 + i * 66) + '" cy="786" rx="10" ry="4" fill="' + C.g4 + '"/>';
    // proscenium columns in crimson and gold
    var col = '<rect x="150" y="40" width="88" height="650" fill="url(#sr)"/><rect x="150" y="40" width="88" height="650" fill="none" stroke="' + C.g1 + '" stroke-width="4"/>' +
      '<rect x="176" y="120" width="36" height="540" rx="18" fill="none" stroke="' + C.g2 + '" stroke-width="3"/>' +
      '<path d="M194 150V630" stroke="' + C.g2 + '" stroke-width="2" stroke-dasharray="2 14"/>' +
      '<path d="M162 96H226M162 684H226" stroke="' + C.g2 + '" stroke-width="5"/>';
    s += col + '<g transform="translate(1200 0) scale(-1 1)">' + col + '</g>';
    // the pelmet: a crimson valance with an arched opening and gold trim
    s += '<path d="M150 40H1050V262H958C900 236 800 160 600 156C400 160 300 236 242 262H150Z" fill="url(#sr)"/>' +
      '<path d="M242 262C300 236 400 160 600 156C800 160 900 236 958 262" stroke="' + C.g2 + '" stroke-width="7" fill="none"/>' +
      '<path d="M236 248C300 222 400 146 600 142C800 146 900 222 964 248" stroke="' + C.g2 + '" stroke-width="2" fill="none" stroke-dasharray="3 9"/>' +
      '<path d="M150 40H1050" stroke="' + C.g2 + '" stroke-width="6"/>' +
      '<circle cx="600" cy="92" r="34" fill="' + C.n2 + '" stroke="' + C.g2 + '" stroke-width="5"/><path d="' + star(600, 93, 20) + '" fill="' + C.g2 + '"/>' +
      '<path d="M500 92Q540 60 566 92M700 92Q660 60 634 92M258 70Q300 120 360 96M942 70Q900 120 840 96" stroke="' + C.g2 + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    // audience: two rows of crimson seats with a red-carpet aisle
    s += '<rect x="0" y="836" width="1200" height="64" fill="' + C.n1 + '"/><path d="M560 836H640L680 900H520Z" fill="' + C.r1 + '"/>';
    for (var row = 0; row < 2; row++) for (i = 0; i < 16; i++) {
      var x = 10 + i * 76 + row * 38, y = 846 + row * 30; if (x > 470 && x < 690) continue;
      s += '<rect x="' + x + '" y="' + y + '" width="60" height="56" rx="18" fill="' + (row ? C.r2 : C.r1) + '"/><rect x="' + x + '" y="' + y + '" width="60" height="10" rx="5" fill="' + C.g1 + '" opacity=".55"/>';
    }
    var boxes = ART && ART.el && ART.el.box ? '<image href="' + ART.el.box + '" x="-40" y="140" width="210" height="182"/><image href="' + ART.el.box + '" x="-40" y="400" width="210" height="182"/>' +
      '<g transform="translate(1200 0) scale(-1 1)"><image href="' + ART.el.box + '" x="-40" y="140" width="210" height="182"/><image href="' + ART.el.box + '" x="-40" y="400" width="210" height="182"/></g>' : '';
    var size = opts.w ? ' xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + opts.w + '" height="' + opts.h + '"' : '';
    return '<svg class="op-scene"' + size + ' viewBox="0 0 ' + SW + ' ' + SH + '" preserveAspectRatio="' + (opts.par || 'xMidYMax slice') + '" aria-hidden="true"><defs>' +
      '<linearGradient id="sr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + C.r2 + '"/><stop offset="1" stop-color="' + C.r1 + '"/></linearGradient>' +
      '<linearGradient id="sb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + C.n2 + '"/><stop offset=".7" stop-color="' + C.n3 + '"/><stop offset="1" stop-color="' + C.p1 + '"/></linearGradient>' +
      '<linearGradient id="sf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + C.g1 + '"/><stop offset="1" stop-color="' + C.p1 + '"/></linearGradient>' +
      '<radialGradient id="sp"><stop offset="0" stop-color="' + C.g4 + '" stop-opacity=".85"/><stop offset=".55" stop-color="' + C.g2 + '" stop-opacity=".35"/><stop offset="1" stop-color="' + C.g2 + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="sg"><stop offset="0" stop-color="' + C.g2 + '" stop-opacity=".55"/><stop offset="1" stop-color="' + C.g2 + '" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="' + SW + '" height="' + SH + '" fill="' + C.n1 + '"/><rect x="0" y="0" width="1200" height="40" fill="' + C.n2 + '"/>' + boxes +
      '<ellipse cx="80" cy="300" rx="70" ry="50" fill="url(#sg)"/><ellipse cx="1120" cy="300" rx="70" ry="50" fill="url(#sg)"/>' +
      '<rect x="236" y="150" width="728" height="545" fill="url(#sb)"/>' + s + '</svg>';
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
  var DANCERS = ['balletman', 'ballerina', 'couple', 'flapper'];
  function shellHTML() {
    return '<div class="op">' +
      '<header class="op-top"><div class="op-brand"><b>CCD 2027</b><span>Chulalongkorn Case Discovery</span></div>' +
      '<a class="op-ig" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + '<span>@cu.case.discovery</span></a></header>' +
      '<div class="op-stage">' + sceneSVG() +
      '<div class="op-beams" aria-hidden="true"><i></i><i></i><i></i></div>' +
      DANCERS.map(function (d, i) { return '<div class="op-dancer d' + i + '" data-d="' + d + '">' + figure(ART.dancers[d]) + '</div>'; }).join('') +
      '<div class="op-actor"></div>' +
      '<div class="op-curtain l" aria-hidden="true"></div><div class="op-curtain r" aria-hidden="true"></div>' +
      '<div class="op-spot" aria-hidden="true"></div>' +
      '<div class="op-host">' + figure(ART.chars.host, '', 'พิธีกรในชุดสูทสีครีม กางแขนต้อนรับ') + '</div>' +
      '<div class="op-searcher" aria-hidden="true"></div>' +
      '<div class="op-petals" aria-hidden="true"></div>' +
      '<div class="op-screen" aria-live="polite"></div></div>' +
      '<div class="op-after"></div>' +
      '<div class="op-modal" hidden role="dialog" aria-modal="true" aria-label="ตั๋วของคุณ"></div>' +
      '<div class="op-pop" hidden role="status"></div>' +
      '<div class="op-toast" role="status" hidden></div></div>';
  }

  function welcomeHTML() {
    return '<section class="op-welcome">' +
      '<p class="op-w-kicker">ยินดีต้อนรับสู่</p>' +
      '<h1 class="op-w-title">CCD Case Competition <em>2027</em></h1>' +
      '<p class="op-w-sub">คืนนี้ ม่านกำลังจะเปิด… พร้อมหรือยังที่จะค้นหาว่าคุณคือใครในทีมแข่งเคส?</p>' +
      '</section>' +
      '<div class="op-w-cta"><button type="button" class="op-btn op-btn-primary op-glow" data-act="start">เปิดม่าน · เริ่มการแสดง</button>' +
      '<p class="op-fine">10 องก์ · ประมาณ 2 นาที · ตอบตามใจ ไม่มีถูกผิด</p></div>';
  }

  function questionHTML(i, sel, dir) {
    var q = QUESTIONS[i], stars = '';
    for (var k = 0; k < 10; k++) stars += starSvg(k < i ? 'on' : k === i ? 'on now' : '');
    return '<div class="op-qwrap"><div class="op-progress"><div class="op-stars" aria-hidden="true">' + stars + '</div><span>องก์ที่ <b>' + (i + 1) + '</b> จาก 10</span></div>' +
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

  /* rose petals and gold glitter */
  function petals(box, n, burst) {
    var cols = [C.r2, C.r4, C.r3, C.r1], r = rand(Date.now() & 0xffff), s = '';
    for (var i = 0; i < n; i++) {
      var glitter = i % 3 === 0;
      s += '<i class="' + (burst ? 'b ' : '') + (glitter ? 'g' : '') + '" style="left:' + (r() * 100).toFixed(1) + '%;--c:' + (glitter ? C.g2 : cols[i % 4]) + ';--w:' + (glitter ? 4 + r() * 5 : 8 + r() * 10).toFixed(0) + 'px;--dur:' + (burst ? 2.8 + r() * 2.4 : 7 + r() * 7).toFixed(2) + 's;--del:' + (burst ? r() * 0.7 : r() * 8).toFixed(2) + 's;--x:' + ((r() - 0.5) * 180).toFixed(0) + 'px;--rot:' + (r() * 720 - 360).toFixed(0) + 'deg"></i>';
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
    var scene = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sceneSVG({ w: 1440, h: 1080, par: 'xMidYMid meet' }));
    return ready.then(function () {
      return Promise.all([loadImg(ART.chars[res.key]), loadImg(scene), loadImg(ART.el.rose)]);
    }).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var g = cv.getContext('2d');
      g.fillStyle = C.n1; g.fillRect(0, 0, W, H);
      // the open stage, cropped to the proscenium
      var sw = 1440 * 1.12, sh = 1080 * 1.12, top = 150; g.drawImage(im[1], (W - sw) / 2, top, sw, sh);
      var floorY = top + FLOOR / SH * sh;
      // gold spotlight on the member
      g.save(); g.globalCompositeOperation = 'lighter';
      var beam = g.createLinearGradient(0, 100, 0, floorY); beam.addColorStop(0, 'rgba(227,181,127,.0)'); beam.addColorStop(1, 'rgba(227,181,127,.32)');
      g.fillStyle = beam; g.beginPath(); g.moveTo(W / 2 - 50, 100); g.lineTo(W / 2 + 50, 100); g.lineTo(W / 2 + 300, floorY + 40); g.lineTo(W / 2 - 300, floorY + 40); g.closePath(); g.fill(); g.restore();
      var pool = g.createRadialGradient(W / 2, floorY + 10, 10, W / 2, floorY + 10, 340); pool.addColorStop(0, 'rgba(248,229,194,.75)'); pool.addColorStop(1, 'rgba(227,181,127,0)');
      g.save(); g.translate(0, floorY + 10); g.scale(1, 0.22); g.translate(0, -(floorY + 10)); g.fillStyle = pool; g.fillRect(0, floorY - 400, W, 800); g.restore();
      var ch = 600, cw = ch * im[0].width / im[0].height; if (cw > 560) { cw = 560; ch = cw * im[0].height / im[0].width; }
      g.save(); g.globalAlpha = 0.35; g.filter = 'brightness(0) blur(4px)'; g.translate(W / 2, floorY + 6); g.transform(1, 0, -0.55, 0.2, 0, 0); g.drawImage(im[0], -cw / 2, -ch, cw, ch); g.restore();
      g.drawImage(im[0], (W - cw) / 2, floorY + 6 - ch, cw, ch);
      // titles on the pelmet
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
      g.drawImage(im[2], tx + tw - sw2 - 170, ty + th - 170, 130, 120);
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
    var op = root.querySelector('.op'), stage = root.querySelector('.op-stage'), screen = root.querySelector('.op-screen'),
      actor = root.querySelector('.op-actor'), host = root.querySelector('.op-host'), after = root.querySelector('.op-after'),
      modal = root.querySelector('.op-modal'), pop = root.querySelector('.op-pop'), toast = root.querySelector('.op-toast'),
      petalBox = root.querySelector('.op-petals'), dancers = [].slice.call(root.querySelectorAll('.op-dancer'));
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var T = function (ms) { return reduce ? Math.min(ms, 250) : ms; };
    var st, timers = [];
    function later(fn, ms) { timers.push(setTimeout(fn, T(ms))); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    // keep figures standing on the drawn floor whatever the stage size
    function layout() {
      var w = stage.clientWidth, h = stage.clientHeight, s = Math.max(w / SW, h / SH), ox = (w - SW * s) / 2, oy = h - SH * s;
      var floor = oy + FLOOR * s, x0 = Math.max(0, -ox / s), x1 = Math.min(SW, (w - ox) / s), span = x1 - x0;
      stage.style.setProperty('--floor', (h - floor).toFixed(1) + 'px');
      stage.style.setProperty('--figh', Math.min(h * 0.4, 300 * s).toFixed(1) + 'px');
      stage.style.setProperty('--curtain-b', (h - (oy + 690 * s)).toFixed(1) + 'px');
      var spots = [0.1, 0.24, 0.76, 0.9];
      dancers.forEach(function (d, i) { d.style.left = ((ox + (x0 + span * spots[i]) * s) / w * 100).toFixed(2) + '%'; });
    }
    if (window.ResizeObserver) new ResizeObserver(layout).observe(stage); else window.addEventListener('resize', layout);
    layout();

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
    function dance() {
      if (reduce) return;
      var moves = ['spin', 'hop', 'twirl', 'sway'], shift = st.i;
      dancers.forEach(function (d, i) {
        d.classList.remove('spin', 'hop', 'twirl', 'sway'); void d.offsetWidth;
        d.classList.add(moves[(i + shift) % 4]);
      });
    }
    function popup(title, sub, ms) {
      pop.innerHTML = '<div class="op-pop-card">' + el('rose', 'op-pop-rose') + '<p class="op-pop-t">' + title + '</p><p class="op-pop-s">' + sub + '</p></div>';
      pop.hidden = false; later(function () { pop.hidden = true; }, ms);
    }

    function showStart() {
      clearTimers(); closeModal(); pop.hidden = true;
      st = { view: 'start', i: 0, answers: new Array(10).fill(null), res: null, blob: null };
      curtains(false); mode('welcome'); actor.innerHTML = ''; after.innerHTML = ''; petalBox.innerHTML = '';
      host.className = 'op-host'; screen.innerHTML = welcomeHTML();
    }
    function startShow() {
      st.view = 'intro'; mode('intro');
      var w = screen.querySelector('.op-welcome'), cta = screen.querySelector('.op-w-cta');
      if (w) w.classList.add('out'); if (cta) cta.classList.add('out');
      host.classList.add('bow');
      later(function () { host.classList.add('exit'); }, 700);
      later(function () { curtains(true); mode('open'); }, 1700);
      later(function () { st.i = 0; showQ(1); dance(); }, 3100);
    }
    function showQ(dir) {
      st.view = 'q'; mode('quiz');
      screen.innerHTML = questionHTML(st.i, st.answers[st.i], dir || 1);
      toTop();
      var b = screen.querySelector('.op-opt'); if (b) b.focus({ preventScroll: true });
    }
    function next() {
      dance();
      if (st.i === 4) { // halfway: petals, glitter and a cheer
        if (!reduce) petals(petalBox, 40, true);
        popup('ครึ่งทางแล้ว!', 'อีก 5 องก์ ม่านจะเปิดเผยว่าคุณคือใครในทีม', 2400);
      }
      if (st.i < 9) { st.i++; showQ(1); } else submit();
    }
    function submit() {
      st.view = 'loading'; st.res = analyze(st.answers);
      screen.innerHTML = ''; curtains(false); mode('search'); toTop();
      later(function () { screen.innerHTML = '<div class="op-loading"><p class="op-loading-t">กำลังวิเคราะห์บทของคุณ…</p><p class="op-loading-s">สปอตไลต์กำลังตามหาตัวละครที่ใช่ที่สุด</p></div>'; }, 900);
      later(function () { mode('found'); }, 5200);
      later(function () {
        st.view = 'result'; screen.innerHTML = '';
        actor.innerHTML = figure(ART.chars[st.res.key], 'is-star', TYPES[st.res.key].en + ' · ' + TYPES[st.res.key].th);
        mode('reveal'); curtains(true);
        if (!reduce) petals(petalBox, 46, true);
        dancers.forEach(function (d) { d.classList.remove('spin', 'hop', 'twirl', 'sway'); void d.offsetWidth; d.classList.add('cheer'); });
      }, 6400);
      later(function () { screen.innerHTML = revealHTML(st.res); after.innerHTML = castHTML(st.res.key) + promoHTML(); }, 8600);
      later(openModal, 9800);
    }
    function pick(v) {
      st.answers[st.i] = v;
      [].forEach.call(screen.querySelectorAll('.op-opt'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
      screen.querySelector('[data-act="next"]').disabled = false;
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
    questionHTML: questionHTML, sceneSVG: sceneSVG, analyze: analyze, makeImage: makeImage, TYPES: TYPES, QUESTIONS: QUESTIONS, ART: ART, COLORS: C
  };
})();
