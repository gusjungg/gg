/* โรงละคร case competition — CCD 2027 member quiz, built on CCD's own artwork: the host opens the night on the little stage,
   the grand curtain opens on the ballerina and the pianist, ten acts play out beneath the stage, a round spotlight
   searches the closed curtain, and your member steps into the light with their own ticket. */
(function () {
  'use strict';

  var ART = /*ART*/null;
  var C = { n1: '#141236', n2: '#151249', n3: '#373B7C', n4: '#607BB2', p1: '#4C366D', p2: '#994B70', r1: '#670516', r2: '#980B27', r3: '#B35655', r4: '#D83D46', g1: '#B89350', g2: '#E3B57F', g3: '#DAB787', g4: '#F8E5C2' };
  var IG = 'https://www.instagram.com/cu.case.discovery/';
  // Result counter (optional, free, no cookies): make a GoatCounter site at goatcounter.com and put its code here,
  // e.g. 'ccd2027' for ccd2027.goatcounter.com. Left empty, nothing is counted and nothing is loaded.
  var COUNTER = 'gusjung';
  var REPLAY_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';
  // the stage artwork is 1672 × 941; its floor runs from y≈745 to the gold edge at y≈828
  var SW = 1672, SH = 941;
  // the dancers stand at 85% of their size in the artwork, at the same spots, so the act fits between them
  var BAL = { x: 105, y: 553, w: 214, h: 266 }, PIA = { x: 1225, y: 563, w: 274, h: 233 }, COU = { x: 699, y: 527, w: 230, h: 288 };
  var STAR = { x: 814, y: 803, h: 520 };          // the member stands in the pool of light
  var CUR = { w: 837, h: 800 };                     // each half of the front curtain

  /*CONTENT*/

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function pct(v, of) { return (v / of * 100).toFixed(3) + '%'; }
  function box(b) { return 'left:' + pct(b.x, SW) + ';top:' + pct(b.y, SH) + ';width:' + pct(b.w, SW) + ';height:' + pct(b.h, SH); }
  function rand(seed) { var h = seed >>> 0; return function () { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return (h >>> 8) / 16777216; }; }
  function star(cx, cy, r) {
    var d = '';
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); }
    return d + 'Z';
  }
  function starSvg(cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + star(12, 12.5, 10.5) + '"/></svg>'; }
  var IG_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>';
  function charImg(key, cls) { return '<img class="' + (cls || 'op-char') + '" src="' + ART.chars[key] + '" alt="' + TYPES[key].en + ' · ' + TYPES[key].th + '">'; }

  /* twinkling sky and drifting gold dust, generated once */
  function skyHTML(n, seed) {
    var r = rand(seed), s = '';
    for (var i = 0; i < n; i++) {
      s += '<i style="left:' + (r() * 100).toFixed(2) + '%;top:' + (r() * 100).toFixed(2) + '%;--s:' + (1 + r() * 2.2).toFixed(1) + 'px;--d:' + (2 + r() * 4).toFixed(2) + 's;--o:' + (-r() * 6).toFixed(2) + 's"></i>';
    }
    return '<div class="op-sky" aria-hidden="true">' + s + '</div>';
  }
  function dustHTML(n, seed, cls) {
    var r = rand(seed), s = '';
    for (var i = 0; i < n; i++) {
      s += '<i style="left:' + (5 + r() * 90).toFixed(1) + '%;--s:' + (2 + r() * 3).toFixed(1) + 'px;--d:' + (6 + r() * 8).toFixed(1) + 's;--o:' + (-r() * 14).toFixed(1) + 's;--x:' + ((r() - 0.5) * 60).toFixed(0) + 'px"></i>';
    }
    return '<div class="op-dust' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + s + '</div>';
  }

  /* ---------- ticket, cast and promo ---------- */
  function ticketHTML(key, res) {
    var t = TYPES[key], mate = TYPES[t.pair], mine = res && res.key === key;
    return '<article class="tk" style="--acc:' + t.color + '">' +
      '<div class="tk-art"><img src="' + ART.tickets[key] + '" alt="ตั๋ว ' + t.en + '"><span class="tk-shine" aria-hidden="true"></span></div>' +
      '<div class="tk-card">' +
      '<div class="tk-head"><div><p class="tk-eyebrow">' + t.persona + '</p><h3 class="tk-en">' + t.en + '</h3>' +
      '<p class="tk-th">' + t.th + ' <span>· ' + t.nick + '</span></p></div>' +
      (mine ? '<p class="tk-score"><span class="tk-score-n"><b>' + res.counts[key] + '</b>/10</span><span>' + (res.pure ? 'สายแท้ 100%' : 'องก์ที่เป็นคุณ') + '</span></p>' : '') + '</div>' +
      '<p class="tk-look">' + t.look + '</p>' +
      '<p class="tk-label">บทในโรงละคร</p><p class="tk-text">' + t.opera + '</p>' +
      '<blockquote class="tk-quote">“' + t.quote + '”</blockquote>' +
      '<ul class="tk-list">' + t.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
      '<p class="tk-label">สกิลเด่นบนเวที case competition</p>' +
      '<div class="tk-chips">' + t.skills.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<p class="tk-note"><b>ระวัง</b> ' + t.caution + '</p>' +
      '<p class="tk-note"><b>คู่หูที่เข้ากันที่สุด</b> ' + mate.th + ' (' + mate.en + ')</p></div></article>';
  }

  function castHTML(mine) {
    return '<section class="op-cast" id="op-cast"><p class="op-eyebrow">The Company · CCD 2027</p><h3 class="op-h3">สมาชิกทั้งสี่ในโรงละครนี้</h3>' +
      '<p class="op-cast-sub">แตะที่ตัวละครเพื่อดูตั๋วของแต่ละบท</p><div class="op-cast-grid">' +
      CAST_ORDER.map(function (k, i) {
        var t = TYPES[k];
        return '<button type="button" class="op-castcard' + (mine === k ? ' is-me' : '') + '" data-act="peek" data-k="' + k + '" style="--acc:' + t.color + ';--d:' + (i * 0.4) + 's">' +
          (mine === k ? '<span class="op-castme">บทของคุณ</span>' : '') +
          '<span class="op-castart"><span class="op-castbeam"></span>' + charImg(k) + '</span>' +
          '<span class="op-cast-en">' + t.en + '</span><strong>' + t.th + '</strong><span class="op-cast-p">' + t.persona + '</span></button>';
      }).join('') + '</div></section>';
  }

  function promoHTML() {
    return '<section class="op-promo">' + dustHTML(14, 7) +
      '<div class="op-promo-body"><p class="op-eyebrow">Chulalongkorn Case Discovery 2027</p>' +
      '<h3>อยากรู้จักโลกของ case competition ให้มากกว่านี้?</h3>' +
      '<p>มาร่วมเปิดม่านไปกับ CCD 2027 เวทีที่ทุกบทบาทได้ลองเล่นจริง ตั้งแต่ Situation Analysis จนถึงการ pitch ต่อหน้ากรรมการ</p>' +
      '<a class="op-btn op-btn-gold op-glow" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + ' ติดตาม @cu.case.discovery</a></div></section>';
  }

  /* ---------- views ---------- */
  function shellHTML() {
    return '<div class="op" data-view="intro">' + skyHTML(70, 11) +
      '<header class="op-top"><div class="op-brand"><b>CCD 2027</b><span>Chulalongkorn Case Discovery</span></div>' +
      '<div class="op-topr"><button type="button" class="op-music" data-act="music" aria-pressed="false" aria-label="เปิดเพลงประกอบ" title="เปิดเพลงประกอบ"><span aria-hidden="true">♪</span></button>' +
      '<a class="op-ig" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + '<span>@cu.case.discovery</span></a></div></header>' +
      '<main class="op-main"><section class="op-show" data-mode="welcome"><div class="op-box">' +
      // one stage for the whole night, sized to fill the screen; everything else stands on it
      '<div class="op-win">' +
      '<img class="op-layer op-open" src="' + ART.stage.open + '" alt="เวทีโรงละคร CCD">' +
      '<span class="op-cone" aria-hidden="true"></span><span class="op-lamp" aria-hidden="true"></span>' + dustHTML(16, 5, 'op-cone-dust') +
      '<div class="op-actor" style="left:' + pct(STAR.x, SW) + ';bottom:' + pct(SH - STAR.y, SH) + ';height:' + pct(STAR.h, SH) + '"></div>' +
      '<div class="op-curtain l" aria-hidden="true" style="width:' + pct(CUR.w, SW) + ';height:' + pct(CUR.h, SH) + '"><img src="' + ART.stage.curtainL + '" alt=""></div>' +
      '<div class="op-curtain r" aria-hidden="true" style="width:' + pct(CUR.w, SW) + ';height:' + pct(CUR.h, SH) + '"><img src="' + ART.stage.curtainR + '" alt=""></div>' +
      // the showman in front of the closed curtain, in his own round spotlight
      '<span class="op-hostlight" aria-hidden="true"></span><span class="op-hostpool" aria-hidden="true"></span>' +
      '<img class="op-host" src="' + ART.host + '" alt="พิธีกรในชุดสูทสีครีม กางแขนต้อนรับหน้าม่านที่ยังปิดอยู่">' +
      '<img class="op-layer op-frame" src="' + ART.stage.frame + '" alt="" aria-hidden="true">' +
      '<span class="op-twinkle t1" aria-hidden="true"></span><span class="op-twinkle t2" aria-hidden="true"></span>' +
      '<div class="op-dancer op-bal" style="' + box(BAL) + '"><div class="op-mv"><img src="' + ART.dancers.ballerina + '" alt="นักบัลเลต์กำลังร่ายรำ"></div></div>' +
      '<div class="op-dancer op-cou" style="' + box(COU) + '"><div class="op-mv"><img src="' + ART.dancers.couple + '" alt="คู่เต้นรำกำลังหมุนตัวกลางเวที"></div></div>' +
      '<div class="op-dancer op-pia" style="' + box(PIA) + '"><div class="op-mv"><img src="' + ART.dancers.pianist + '" alt="นักเปียโนกำลังบรรเลง"></div><span class="op-notes" aria-hidden="true"></span></div>' +
      '<div class="op-searcher" aria-hidden="true"></div><div class="op-fall" aria-hidden="true"></div>' +
      '<div class="op-slot op-welcome"></div>' +
      '<div class="op-slot op-panel" aria-live="polite"></div>' +
      '<div class="op-slot op-msg" aria-live="polite"></div>' +
      '</div></div></section></main>' +
      '<div class="op-after"></div>' +
      '<div class="op-swoosh" aria-hidden="true"></div>' +
      '<div class="op-modal" hidden role="dialog" aria-modal="true" aria-label="ตั๋วของคุณ"></div>' +
      '<div class="op-pop" hidden role="status"></div>' +
      '<div class="op-toast" role="status" hidden></div></div>';
  }

  function welcomeHTML() {
    return '<div class="op-intro-text">' +
      '<p class="op-w-kicker">ยินดีต้อนรับสู่</p>' +
      '<h1 class="op-w-title">CCD Case Competition <em>2027</em></h1>' +
      '<p class="op-w-sub">คืนนี้ม่านกำลังจะเปิด มาดูกันว่าในทีม case competition <span class="op-nw">คุณคือสมาชิกแบบไหน?</span></p>' +
      '<button type="button" class="op-btn op-btn-primary op-cta" data-act="start">เปิดม่าน · เริ่มการแสดง</button>' +
      '</div>';
  }

  function questionHTML(i, sel, dir) {
    var q = QUESTIONS[i], stars = '';
    for (var k = 0; k < 10; k++) stars += starSvg(k < i ? 'on' : k === i ? 'on now' : '');
    return '<article class="op-qcard ' + (dir < 0 ? 'op-in-back' : 'op-in') + '">' +
      '<div class="op-qhead"><span class="op-act">Act ' + ROMAN[i] + '</span><span class="op-scene-chip">' + q.scene + '</span>' +
      '<span class="op-progress"><span class="op-stars" aria-hidden="true">' + stars + '</span><span class="op-count">' + (i + 1) + '/10</span></span></div>' +
      '<div class="op-story"><p class="op-setup">' + (q.role ? '<span class="op-role">บทของคุณ · ' + esc(q.role) + '</span> ' : '') + q.setup + '</p><h2 class="op-q" id="op-q">' + esc(q.q) + '</h2></div>' +
      '<div class="op-opts" role="group" aria-labelledby="op-q">' + q.opts.map(function (o, j) {
        return '<button type="button" class="op-opt" style="--i:' + j + '" aria-pressed="' + (sel === o[0]) + '" data-act="pick" data-v="' + o[0] + '"><span class="op-seat">' + (j + 1) + '</span><span>' + esc(o[1]) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="op-qfoot"><p class="op-term"><b>ศัพท์หลังเวที · ' + esc(q.term[0]) + '</b> ' + esc(q.term[1]) + '</p>' +
      '<div class="op-nav"><button type="button" class="op-btn op-btn-ghost" data-act="back"' + (i === 0 ? ' disabled' : '') + '>← ย้อน</button>' +
      '<button type="button" class="op-btn op-btn-primary" data-act="next"' + (sel == null ? ' disabled' : '') + '>' + (i === 9 ? 'ส่งคำตอบ ✦' : 'องก์ถัดไป →') + '</button></div></div>' +
      '</article>';
  }

  function loadingHTML() {
    return '<div class="op-wait"><p class="op-wait-t">กำลังวิเคราะห์บทของคุณ<span class="op-dots"><i>.</i><i>.</i><i>.</i></span></p>' +
      '<p class="op-wait-s">ม่านปิดลงแล้ว สปอตไลต์กำลังตามหาตัวละครที่ใช่ที่สุด</p></div>';
  }

  function revealHTML(res) {
    var t = TYPES[res.key];
    return '<div class="op-reveal"><div class="op-plaque"><p>บทของคุณคืนนี้</p><h2>' + t.en + '</h2><span>' + t.th + ' · “' + t.persona + '”</span></div>' +
      '<div class="op-reveal-btns"><button type="button" class="op-btn op-btn-primary op-seeticket op-glow" data-act="ticket">ดูตั๋วของฉัน</button>' +
      '<button type="button" class="op-btn op-btn-replay" data-act="restart">' + REPLAY_ICON + ' เล่นอีกครั้ง</button>' +
      '<button type="button" class="op-btn op-btn-ghost-light" data-act="cast">ดูตัวละครอื่น ↓</button></div></div>';
  }

  // pops up with the ticket: two pictures to keep, each saved with one tap
  function saveBarHTML(key) {
    var touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
    return '<div class="op-savebar" role="group" aria-label="บันทึกรูป">' +
      '<button type="button" class="op-savebar-x" data-act="savebar-close" aria-label="ปิดหน้าต่างบันทึกรูป"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg></button>' +
      '<p class="op-savebar-t">เก็บรูปไว้ได้ 2 แบบ <span>เลือกแบบที่ชอบ</span></p>' +
      '<div class="op-savebar-row">' +
      '<button type="button" class="op-savepick" data-act="save" data-kind="ticket"><span class="op-thumb op-thumb-tk"><img src="' + ART.tickets[key] + '" alt=""></span>' +
      '<span class="op-savepick-l"><b>ตั๋ว</b><small>แค่ตั๋ว</small></span><span class="op-savepick-go">บันทึก</span></button>' +
      '<button type="button" class="op-savepick" data-act="save" data-kind="card"><span class="op-thumb op-thumb-pc"><img src="' + ART.chars[key] + '" alt=""></span>' +
      '<span class="op-savepick-l"><b>โปสการ์ด</b><small>มีรายละเอียดบท</small></span><span class="op-savepick-go">บันทึก</span></button>' +
      '</div><p class="op-savebar-h">' + (touch ? 'กดแล้วเลือก “บันทึกรูปภาพ” รูปจะเข้าอัลบั้มรูปทันที' : 'กดแล้วไฟล์ PNG จะดาวน์โหลดลงเครื่อง') + '</p></div>';
  }

  function modalHTML(key, res) {
    var mine = res && res.key === key;
    return '<div class="op-modal-inner">' +
      '<button type="button" class="op-x" data-act="close" aria-label="ปิด">×</button>' +
      '<p class="op-kicker">' + (mine ? 'ตั๋วของคุณมาแล้ว!' : 'ตั๋วของ ' + TYPES[key].en) + '</p>' + ticketHTML(key, res) +
      (mine ? '<div class="op-actions">' +
        '<button type="button" class="op-btn op-btn-primary op-savebar-open" data-act="savebar-open" hidden>บันทึกรูป</button>' +
        (navigator.share ? '<button type="button" class="op-btn op-btn-light" data-act="share">แชร์</button>' : '<button type="button" class="op-btn op-btn-light" data-act="copy">คัดลอกลิงก์</button>') +
        '<a class="op-btn op-btn-gold" href="' + IG + '" target="_blank" rel="noopener">' + IG_ICON + ' @cu.case.discovery</a>' +
        '<button type="button" class="op-btn op-btn-replay" data-act="restart">' + REPLAY_ICON + ' เล่นอีกครั้ง</button></div>' +
        '<div class="op-saved" hidden></div>' + saveBarHTML(key) : '<div class="op-actions"><button type="button" class="op-btn op-btn-light" data-act="close">กลับ</button></div>') +
      '</div>';
  }

  /* rose petals from CCD's petal artwork, falling over the stage during the reveal */
  function petals(boxEl, n, from, to) {
    var r = rand((Date.now() & 0xffff) + n), s = '';
    for (var i = 0; i < n; i++) {
      s += '<img class="fall" src="' + ART.petals[i % ART.petals.length] + '" alt="" style="left:' + (from + r() * (to - from)).toFixed(1) + '%;--w:' + (14 + r() * 22).toFixed(0) + 'px;--dur:' + (3 + r() * 2.5).toFixed(2) +
        's;--del:' + (r() * 1.6).toFixed(2) + 's;--x:' + ((r() - 0.5) * 120).toFixed(0) + 'px;--rot:' + (r() * 900 - 450).toFixed(0) + 'deg">';
    }
    boxEl.innerHTML = s;
  }
  /* halfway: one sweeping stream of petals, like a gust carrying them across the theatre */
  function petalStream(boxEl, W, H) {
    var r = rand((Date.now() & 0xffff) + 9), s = '';
    function curve(dy) {
      return "path('M " + (-0.18 * W).toFixed(0) + ' ' + (0.94 * H + dy).toFixed(0) + ' C ' + (0.22 * W).toFixed(0) + ' ' + (0.42 * H + dy).toFixed(0) + ', ' +
        (0.56 * W).toFixed(0) + ' ' + (0.9 * H + dy).toFixed(0) + ', ' + (1.18 * W).toFixed(0) + ' ' + (0.06 * H + dy).toFixed(0) + "')";
    }
    for (var i = 0; i < 46; i++) {
      var lane = (r() - 0.5) * Math.min(H, W) * 0.16;
      s += '<span class="sw" style="offset-path:' + curve(lane) + ';--del:' + (i * 0.038 + r() * 0.05).toFixed(3) + 's;--w:' + (28 + r() * 30).toFixed(0) + 'px">' +
        '<img src="' + ART.petals[i % ART.petals.length] + '" alt="" style="--rot:' + (r() * 900 - 450).toFixed(0) + 'deg;--sp:' + (0.6 + r() * 0.8).toFixed(2) + 's"></span>';
    }
    boxEl.innerHTML = s + '<p class="op-sw-text"><b>ครึ่งทางแล้ว!</b><span>อีก 5 องก์ ม่านจะเปิดเผยว่าคุณคือใคร</span></p>';
  }
  function notes(n, burst) {
    var r = rand((Date.now() & 0xfff) + 3), s = '', glyph = ['♪', '♫', '♩', '♬'];
    for (var i = 0; i < n; i++) {
      s += '<i class="' + (burst ? 'b' : '') + '" style="left:' + (20 + r() * 60).toFixed(0) + '%;--d:' + (2.6 + r() * 2).toFixed(2) + 's;--o:' + (burst ? (r() * 0.4).toFixed(2) : (-r() * 4).toFixed(2)) + 's;--x:' + ((r() - 0.3) * 80).toFixed(0) + 'px;--s:' + (0.8 + r() * 0.7).toFixed(2) + '">' + glyph[i % 4] + '</i>';
    }
    return s;
  }

  /* ---------- the shareable image (1080 × 1920, story size) ---------- */
  function loadImg(src) { return new Promise(function (ok, no) { var img = new Image(); img.onload = function () { ok(img); }; img.onerror = no; img.src = src; }); }
  function fitFont(g, text, font, size, maxW) { while (size > 18) { g.font = font.replace('{s}', size); if (g.measureText(text).width <= maxW) break; size -= 2; } }
  function wrapThai(g, text, x, y, maxW, lh) {
    // Thai has no spaces between words: break between words where the browser can find them, else between letters
    var parts = window.Intl && Intl.Segmenter ? Array.from(new Intl.Segmenter('th', { granularity: 'word' }).segment(text), function (p) { return p.segment; }) : text.match(/.[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]*/g) || [];
    var line = '', out = y;
    parts.forEach(function (w) {
      var test = line + w;
      if (g.measureText(test).width > maxW && line.trim()) { g.fillText(line, x, out); out += lh; line = w.trim() ? w : ''; } else line = test;
    });
    if (line) g.fillText(line, x, out);
    return out;
  }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  var TH = '"Sukhumvit Set", "Noto Sans Thai", sans-serif', PO = 'Poppins, "Sukhumvit Set", "Noto Sans Thai", sans-serif';
  // the night sky both pictures share
  function paintSky(g, W, H) {
    var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, C.n2); bg.addColorStop(1, C.n1);
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var sr = rand(42); g.fillStyle = C.g4;
    for (var i = 0; i < 90; i++) { g.globalAlpha = 0.25 + sr() * 0.6; g.beginPath(); g.arc(sr() * W, sr() * H, 0.8 + sr() * 2, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  // two centred lines with wide margins, so no phone's font can push the IG handle off the edge
  function paintFooter(g, W, H) {
    g.textAlign = 'center'; g.fillStyle = C.g3; fitFont(g, 'มาดูกันว่าคุณเป็นสายไหน', '500 {s}px ' + TH, 28, W - 240);
    g.fillText('มาดูกันว่าคุณเป็นสายไหน', W / 2, H - 96);
    var ig = '@cu.case.discovery', is = 34, gap = 14;
    fitFont(g, ig, '700 {s}px ' + PO, 36, W - 300);
    var iw = g.measureText(ig).width, ix = (W - (is + gap + iw)) / 2, iy = H - 70;
    g.strokeStyle = C.g2; g.lineWidth = 3.2;
    rrect(g, ix, iy, is, is, 10); g.stroke();
    g.beginPath(); g.arc(ix + is / 2, iy + is / 2, is * 0.24, 0, 7); g.stroke();
    g.fillStyle = C.g2; g.beginPath(); g.arc(ix + is * 0.76, iy + is * 0.24, 2.4, 0, 7); g.fill();
    g.textAlign = 'left'; g.fillText(ig, ix + is + gap, iy + is - 6);
  }
  function fontsReady() {
    var fonts = ['italic 700 64px Poppins', '700 46px Poppins', '600 40px Poppins', '700 52px "Noto Sans Thai"', '500 32px "Noto Sans Thai"'];
    return document.fonts ? Promise.all(fonts.map(function (f) { return document.fonts.load(f, 'Aกข'); })).catch(function () {}) : Promise.resolve();
  }
  function toPng(cv) { return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, 'image/png'); }); }

  // picture 1 of 2: just the ticket, big, under a soft spotlight (story size)
  function makeTicketImage(res) {
    var W = 1080, H = 1920;
    return fontsReady().then(function () {
      return Promise.all([loadImg(ART.tickets[res.key]), loadImg(ART.petals[0]), loadImg(ART.petals[3]), loadImg(ART.petals[6])]);
    }).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
      paintSky(g, W, H);
      var glow = g.createRadialGradient(W / 2, 960, 40, W / 2, 960, 720);
      glow.addColorStop(0, 'rgba(255,214,140,.38)'); glow.addColorStop(1, 'rgba(255,214,140,0)');
      g.fillStyle = glow; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.fillStyle = C.g2; g.font = 'italic 700 50px ' + PO; g.fillText('CCD Case Competition 2027', W / 2, 118);
      g.fillStyle = C.g4; g.font = '600 40px ' + TH; g.fillText('ตั๋วของฉันในทีม case competition', W / 2, 180);
      var tH = 1360, tW = tH * im[0].width / im[0].height;
      g.save(); g.translate(W / 2, 1000); g.rotate(-2.5 * Math.PI / 180);
      g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 50; g.shadowOffsetY = 20;
      g.drawImage(im[0], -tW / 2, -tH / 2, tW, tH); g.restore();
      [[150, 420, 80, -20], [940, 330, 64, 30], [960, 1560, 56, 60], [110, 1500, 48, 10], [1000, 900, 40, -40]].forEach(function (p, j) {
        var pi = im[1 + (j % 3)]; g.save(); g.translate(p[0], p[1]); g.rotate(p[3] * Math.PI / 180); g.drawImage(pi, -p[2] / 2, -p[2] * pi.height / pi.width / 2, p[2], p[2] * pi.height / pi.width); g.restore();
      });
      paintFooter(g, W, H);
      return toPng(cv);
    });
  }

  // picture 2 of 2: the postcard, with the stage and every detail of the role
  function makeImage(res) {
    var t = TYPES[res.key], W = 1080, H = 1920;
    return fontsReady().then(function () {
      return Promise.all([loadImg(ART.stage.open), loadImg(ART.stage.frame), loadImg(ART.chars[res.key]), loadImg(ART.tickets[res.key]), loadImg(ART.petals[0]), loadImg(ART.petals[3]), loadImg(ART.petals[6])]);
    }).then(function (im) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var g = cv.getContext('2d');
      paintSky(g, W, H);
      // titles
      g.textAlign = 'center'; g.fillStyle = C.g2; g.font = 'italic 700 46px ' + PO; g.fillText('CCD Case Competition 2027', W / 2, 92);
      g.fillStyle = C.g4; g.font = '600 40px ' + TH; g.fillText('บทของฉันในทีม case competition คือ…', W / 2, 150);
      // the stage, cropped around the pool of light, with the member in it
      var cx0 = 286, cw0 = 1100, k = W / cw0, top = 176, srcH = 826, sh = srcH * k;   // trim the back rows of seats to make room for the text
      g.save(); rrect(g, 0, top, W, sh, 0); g.clip();
      g.drawImage(im[0], cx0, 0, cw0, srcH, 0, top, W, sh);
      var X = function (x) { return (x - cx0) * k; }, Y = function (y) { return top + y * k; };
      var ch = STAR.h * k, cw = ch * im[2].width / im[2].height, fx = X(STAR.x), fy = Y(STAR.y);
      g.fillStyle = 'rgba(20,18,54,.45)'; g.beginPath(); g.ellipse(fx, fy - 4, Math.min(cw * 0.45, 150), 16, 0, 0, 7); g.fill();
      g.drawImage(im[2], fx - cw / 2, fy - ch, cw, ch);
      g.drawImage(im[1], cx0, 0, cw0, srcH, 0, top, W, sh);
      g.restore();
      // petals
      [[90, 1020, 70, -20], [960, 260, 60, 30], [1010, 1090, 46, 60], [40, 300, 40, 10]].forEach(function (p, j) {
        var pi = im[4 + (j % 3)]; g.save(); g.translate(p[0], p[1]); g.rotate(p[3] * Math.PI / 180); g.drawImage(pi, -p[2] / 2, -p[2] * pi.height / pi.width / 2, p[2], p[2] * pi.height / pi.width); g.restore();
      });
      // the member's own ticket, beside their name
      var ty = top + sh + 24, tH = 520, tW = tH * im[3].width / im[3].height, tx = 64;
      g.save(); g.translate(tx + tW / 2, ty + tH / 2); g.rotate(-3 * Math.PI / 180); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; g.shadowOffsetY = 12;
      g.drawImage(im[3], -tW / 2, -tH / 2, tW, tH); g.restore();
      var bx = tx + tW + 46, bw = W - bx - 56, y = ty + 34;
      g.textAlign = 'left'; g.fillStyle = C.g2; g.font = '600 26px ' + PO; g.fillText(t.persona.toUpperCase(), bx, y);
      y += 62; g.fillStyle = C.g4; fitFont(g, t.en, '700 {s}px ' + PO, 52, bw); g.fillText(t.en, bx, y);
      y += 60; g.font = '700 46px ' + TH; g.fillText(t.th, bx, y);
      y += 48; g.fillStyle = C.g3; g.font = '500 30px ' + TH; y = wrapThai(g, t.nick, bx, y, bw, 40);
      y += 50; g.fillStyle = C.g4; g.font = '500 28px ' + TH; y = wrapThai(g, '“' + t.quote + '”', bx, y, bw, 38);
      y += 50; g.font = '600 24px ' + PO;
      t.skills.slice(0, 4).forEach(function (s) {
        var w = g.measureText(s).width + 36;
        rrect(g, bx, y - 30, Math.min(w, bw), 44, 22); g.fillStyle = 'rgba(227,181,127,.16)'; g.fill(); g.strokeStyle = C.g1; g.lineWidth = 2; g.stroke();
        g.fillStyle = C.g4; g.fillText(s, bx + 18, y); y += 56;
      });
      // their part in the opera, on a card across the page
      var ox = 56, ow = W - 112, oy = Math.max(ty + tH, y - 20) + 26, pad = 28;
      g.font = '500 30px ' + TH;
      var probe = document.createElement('canvas').getContext('2d'); probe.font = g.font;
      var lines = wrapThai(probe, t.opera, 0, 0, ow - pad * 2, 1) + 1;            // count the lines before drawing the card
      var oh = pad + 34 + 14 + lines * 42 + pad - 14;
      rrect(g, ox, oy, ow, oh, 22); g.fillStyle = 'rgba(255,246,224,.07)'; g.fill(); g.strokeStyle = 'rgba(227,181,127,.55)'; g.lineWidth = 2; g.stroke();
      var dx = ox + pad + 9, dy = oy + pad + 16;
      g.fillStyle = C.g2; g.beginPath(); g.moveTo(dx, dy - 10); g.lineTo(dx + 9, dy); g.lineTo(dx, dy + 10); g.lineTo(dx - 9, dy); g.closePath(); g.fill();
      g.font = '700 28px ' + TH; g.fillText('บทในโรงละคร', ox + pad + 30, oy + pad + 26);
      g.fillStyle = C.g4; g.font = '500 30px ' + TH; wrapThai(g, t.opera, ox + pad, oy + pad + 34 + 14 + 30, ow - pad * 2, 42);
      paintFooter(g, W, H);
      return toPng(cv);
    });
  }

  /* ---------- soft piano waltz, made in the browser (off until someone taps ♪) ---------- */
  function createMusic() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    var ctx = null, out, wet, fx, nbuf, timer = null, cueT = null, next = 0, step = 0, on = false, BEAT = 0.62;
    // eight bars in F: chord voicing, bass root, and a melody note on each of the three beats
    var BARS = [
      [[57, 60, 65], 41, [72, 77, 81]], [[57, 62, 65], 38, [81, 79, 77]], [[58, 62, 65], 46, [74, 77, 82]], [[55, 60, 64], 48, [79, 76, 72]],
      [[57, 60, 65], 41, [77, 81, 84]], [[57, 60, 64], 45, [84, 81, 76]], [[58, 62, 65], 46, [77, 74, 70]], [[55, 58, 64], 48, [79, 76, 72]]];
    function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
    function setup() {
      ctx = new AC(); out = ctx.createGain(); out.gain.value = 0.16;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; out.connect(lp); lp.connect(ctx.destination);
      var len = Math.floor(ctx.sampleRate * 2.2), ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      var rev = ctx.createConvolver(); rev.buffer = ir; wet = ctx.createGain(); wet.gain.value = 0.32; wet.connect(rev); rev.connect(lp);
      fx = ctx.createGain(); fx.gain.value = 0.38; fx.connect(ctx.destination);   // drums and brass skip the soft piano filter
      nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      var nd = nbuf.getChannelData(0); for (var j = 0; j < nd.length; j++) nd[j] = Math.random() * 2 - 1;
    }
    // a burst of noise: snare taps and the cymbal
    function noise(t, vol, dur, type, freq) {
      var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = nbuf; f.type = type; f.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f); f.connect(g); g.connect(fx); g.connect(wet); src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.05);
    }
    // the timpani: a low drum that drops in pitch
    function boom(t, vol, dur) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(96, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.4);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(fx); g.connect(wet); o.start(t); o.stop(t + dur + 0.05);
    }
    // a brass note for the fanfare
    function horn(m, t, dur, vol) {
      [0, 4].forEach(function (cents) {
        var o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = cents;
        f.type = 'lowpass'; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.08); f.frequency.exponentialRampToValueAtTime(1100, t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.04); g.gain.setValueAtTime(vol, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(f); f.connect(g); g.connect(fx); g.connect(wet); o.start(t); o.stop(t + dur + 0.05);
      });
    }
    // the reveal: the waltz rests, a snare roll builds, then cymbal, timpani and a ta-da on the brass; the waltz comes back after
    function cue(rollAt, hitAt, backAt) {
      if (!on || !ctx || ctx.state !== 'running') return;
      clearInterval(timer); timer = null; clearTimeout(cueT);
      var t0 = ctx.currentTime, a = t0 + rollAt, b = t0 + hitAt;
      for (var t = a; t < b - 0.02; t += 0.045) {
        var p = (t - a) / (b - a);
        noise(t + (Math.random() - 0.5) * 0.006, 0.03 + 0.42 * p * p, 0.07 + 0.05 * p, 'highpass', 1400);
        if (p > 0.55 && Math.random() < 0.25) boom(t, 0.08 + 0.2 * p, 0.35);
      }
      noise(b, 0.75, 2.8, 'highpass', 5200); noise(b, 0.35, 1.1, 'bandpass', 1800);
      boom(b, 0.85, 1.8);
      horn(72, b - 0.26, 0.12, 0.13); horn(72, b - 0.13, 0.12, 0.13);
      [65, 69, 72, 77].forEach(function (m) { horn(m, b, 1.9, 0.09); });
      cueT = setTimeout(function () { cueT = null; if (on && !timer) start(); }, backAt * 1000);
    }
    function key(m, t, dur, vol) {
      [[1, 'sine', 1], [2, 'triangle', 0.22], [3, 'sine', 0.06]].forEach(function (p) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = p[1]; o.frequency.value = hz(m) * p[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * p[2], t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(out); g.connect(wet); o.start(t); o.stop(t + dur + 0.05);
      });
    }
    function tick() {
      while (next < ctx.currentTime + 0.5) {
        var bar = BARS[Math.floor(step / 3) % BARS.length], beat = step % 3;
        if (beat === 0) key(bar[1], next, 1.6, 0.42); else bar[0].forEach(function (m) { key(m, next, 0.9, 0.12); });
        key(bar[2][beat], next, beat === 0 ? 1.5 : 1.0, 0.3);
        next += BEAT; step++;
      }
    }
    function start() {
      if (!ctx) setup();
      ctx.resume(); on = true; next = ctx.currentTime + 0.12;
      if (!timer) timer = setInterval(tick, 120); tick();
    }
    function stop() { on = false; clearTimeout(cueT); cueT = null; if (timer) { clearInterval(timer); timer = null; } if (ctx) ctx.suspend(); }
    // browsers keep sound silent until the visitor taps or clicks; this wakes it on that first touch
    function unlock() { if (on && ctx && ctx.state !== 'running') { ctx.resume(); next = ctx.currentTime + 0.12; } }
    document.addEventListener('visibilitychange', function () {
      if (!ctx || !on) return;
      if (document.hidden) { clearInterval(timer); timer = null; ctx.suspend(); } else start();
    });
    return { toggle: function () { if (on) stop(); else start(); return on; }, start: start, unlock: unlock, cue: cue, isOn: function () { return on; } };
  }

  /* ---------- the counter (only when COUNTER is set) ---------- */
  var counted = [];
  function loadCounter() {
    var host = location.hostname || '';
    if (!/^https?:$/.test(location.protocol) || host === 'localhost' || /claude/i.test(host)) COUNTER = ''; // only the real website counts
    if (!COUNTER || document.querySelector('script[data-goatcounter]')) return;
    var s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter', 'https://' + COUNTER + '.goatcounter.com/count');
    s.onload = function () { counted.splice(0).forEach(track); };
    document.head.appendChild(s);
  }
  function track(name) {
    if (!COUNTER) return;
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'quiz-' + name, title: name, event: true });
    else counted.push(name);
  }

  /* ---------- the app ---------- */
  function mountQuiz(root) {
    root.innerHTML = shellHTML();
    var op = root.querySelector('.op'), ui = root.querySelector('.op-welcome'), msg = root.querySelector('.op-msg'),
      show = root.querySelector('.op-show'), boxEl = root.querySelector('.op-box'), panel = root.querySelector('.op-panel'),
      actor = root.querySelector('.op-actor'), after = root.querySelector('.op-after'), modal = root.querySelector('.op-modal'),
      pop = root.querySelector('.op-pop'), toast = root.querySelector('.op-toast'), swoosh = root.querySelector('.op-swoosh'),
      fall = root.querySelector('.op-fall'), bal = root.querySelector('.op-bal'), cou = root.querySelector('.op-cou'), pia = root.querySelector('.op-pia'),
      noteBox = root.querySelector('.op-notes');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var T = function (ms) { return reduce ? Math.min(ms, 250) : ms; };
    var st, timers = [];
    function later(fn, ms) { timers.push(setTimeout(fn, T(ms))); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function say(text) { toast.textContent = text; toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(function () { toast.hidden = true; }, 2600); }
    function view(v) { op.dataset.view = v; }
    function mode(m) { show.dataset.mode = m; }
    function closeModal() { modal.hidden = true; modal.innerHTML = ''; var b = msg.querySelector('.op-seeticket'); if (b) b.focus({ preventScroll: true }); }
    function openModal(key) {
      modal.innerHTML = modalHTML(key || st.res.key, st.res); modal.hidden = false; modal.scrollTop = 0;
      var f = modal.querySelector('.op-x'); if (f) f.focus({ preventScroll: true });
      if (st.pics && st.pics.card) { var th = modal.querySelector('.op-thumb-pc img'); if (th) { th.src = URL.createObjectURL(st.pics.card); th.parentNode.classList.add('real'); } }
      if (st.res && (!key || key === st.res.key)) setTimeout(prepare, 700);   // draw both pictures while the ticket pops in
    }
    function dance() {
      if (reduce) return;
      var m = ['pirouette', 'leap', 'bow'][st.i % 3];
      var c = ['spin', 'dip', 'twirl'][st.i % 3];
      bal.classList.remove('pirouette', 'leap', 'bow'); cou.classList.remove('spin', 'twirl', 'dip'); pia.classList.remove('burst'); void bal.offsetWidth;
      bal.classList.add(m); cou.classList.add(c); pia.classList.add('burst');
      var b = document.createElement('span'); b.className = 'op-burst'; b.innerHTML = notes(6, true); noteBox.appendChild(b);
      later(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 3600);
    }
    function halfway() {
      if (reduce) { say('ครึ่งทางแล้ว! อีก 5 องก์'); return; }
      petalStream(swoosh, window.innerWidth, window.innerHeight);
      later(function () { swoosh.innerHTML = ''; }, 4600);
    }

    function showStart() {
      clearTimers(); closeModal(); pop.hidden = true; swoosh.innerHTML = ''; fall.innerHTML = '';
      st = { i: 0, answers: new Array(10).fill(null), res: null, pics: null };
      view('intro'); mode('welcome'); actor.innerHTML = ''; after.innerHTML = ''; panel.innerHTML = ''; msg.innerHTML = '';
      ui.innerHTML = welcomeHTML();
      window.scrollTo(0, 0);
    }
    function startShow() {
      track('start');
      mode('bow');                                                   // the showman bows in his spotlight…
      later(function () { mode('walk'); }, 1000);                    // …and walks off into the wings
      later(function () { view('show'); mode('open'); ui.innerHTML = ''; }, 2400); // the curtain opens…
      later(function () { mode('quiz'); st.i = 0; showQ(1); }, 3800); // …the dancers take their places and Act I appears centre stage
    }
    function showQ(dir) {
      panel.innerHTML = questionHTML(st.i, st.answers[st.i], dir || 1);
      panel.scrollTop = 0; fitCard();
      var b = panel.querySelector('.op-opt'); if (b) b.focus({ preventScroll: true });
    }
    // when a question is too tall for the screen, tighten the spacing, then the type, a step at a time
    function fitCard() {
      var c = panel.querySelector('.op-qcard'); if (!c) return;
      c.classList.remove('fit1', 'fit2', 'fit3', 'fit4');
      ['fit1', 'fit2', 'fit3', 'fit4'].some(function (f) {
        if (c.scrollHeight <= c.clientHeight + 1) return true;
        c.classList.add(f); return false;
      });
    }
    window.addEventListener('resize', fitCard);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitCard);
    function next() {
      if (st.i === 4) halfway();
      if (st.i < 9) { st.i++; showQ(1); dance(); } else submit();
    }
    function submit() {
      st.res = analyze(st.answers); st.pics = null; track('result-' + st.res.key);
      if (music) music.cue(3.3, 7.75, 11.6);                        // drumroll while the spotlight searches, crash as the curtain opens
      mode('exit');                                                // the act and the dancers leave the stage
      later(function () { mode('search'); panel.innerHTML = ''; msg.innerHTML = loadingHTML(); }, 900); // the curtain closes; a round spotlight searches it
      later(function () { mode('found'); }, 6300);                 // …and settles at centre stage
      later(function () {
        actor.innerHTML = '<span class="op-actor-shadow"></span>' + charImg(st.res.key, 'op-actor-img');
        mode('reveal'); msg.innerHTML = '';                        // the curtain opens on your member, alone in the light
        if (!reduce) { var f = Math.min(1, boxEl.clientWidth / fall.clientWidth) * 50; petals(fall, 34, 50 - f, 50 + f); }
      }, 7500);
      later(function () {
        view('result'); msg.innerHTML = revealHTML(st.res);
        after.innerHTML = castHTML(st.res.key) + promoHTML();
      }, 9700);
      later(function () { openModal(); }, 10900);
    }
    function pick(v) {
      st.answers[st.i] = v;
      [].forEach.call(panel.querySelectorAll('.op-opt'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === v)); });
      panel.querySelector('[data-act="next"]').disabled = false;
    }
    var MAKERS = { ticket: makeTicketImage, card: makeImage };
    function prepare() {
      if (st.pics || !st.res) return;
      var res = st.res, pics = st.pics = { ticket: null, card: null, wait: {} };
      Object.keys(MAKERS).forEach(function (k) {
        pics.wait[k] = MAKERS[k](res).then(function (b) {
          pics[k] = b;
          if (k === 'card') { var th = modal.querySelector('.op-thumb-pc img'); if (th && st.pics === pics) { th.src = URL.createObjectURL(b); th.parentNode.classList.add('real'); } }
          return b;
        });
      });
    }
    function getPic(kind) { prepare(); return st.pics[kind] ? Promise.resolve(st.pics[kind]) : st.pics.wait[kind]; }
    function fileName(kind) { return 'ccd2027-' + TYPES[st.res.key].en.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '') + (kind === 'ticket' ? '-ticket' : '-postcard') + '.png'; }
    function showSaved(kind, blob) {
      var url = URL.createObjectURL(blob), sbox = modal.querySelector('.op-saved');
      sbox.innerHTML = '<p>กดค้างที่รูปแล้วเลือก "บันทึกรูปภาพ" ได้เลย</p><img src="' + url + '" alt="รูปของคุณ">' +
        '<a class="op-btn op-btn-primary" href="' + url + '" download="' + fileName(kind) + '">ดาวน์โหลดไฟล์ PNG</a>';
      sbox.hidden = false; sbox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
    }
    function save(btn) {
      var kind = btn.dataset.kind || 'card', blob = st.pics && st.pics[kind];
      var go = btn.querySelector('.op-savepick-go');
      if (!blob) {                                     // not drawn yet: draw it, then ask for one more tap
        go.textContent = 'กำลังทำรูป…'; btn.disabled = true;
        getPic(kind).then(function () { go.textContent = 'บันทึก'; btn.disabled = false; say('รูปพร้อมแล้ว กดอีกครั้งเพื่อบันทึก'); })
          .catch(function () { go.textContent = 'บันทึก'; btn.disabled = false; say('ทำรูปไม่สำเร็จ ลองแคปหน้าจอแทนนะ'); });
        return;
      }
      var file = new File([blob], fileName(kind), { type: 'image/png' });
      var touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
      if (touch && navigator.canShare && navigator.canShare({ files: [file] })) {
        // phones: the share sheet's "Save Image" puts it straight into Photos
        navigator.share({ files: [file] }).catch(function (e) { if (!e || e.name !== 'AbortError') showSaved(kind, blob); });
        return;
      }
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fileName(kind);
      document.body.appendChild(a); a.click(); a.remove();
      if (touch) showSaved(kind, blob); else say('ดาวน์โหลดรูปแล้ว');
    }
    function share() {
      var t = TYPES[st.res.key], text = 'ในทีม case competition ฉันคือ ' + t.en + ' (' + t.th + ') มาดูกันว่าคุณเป็นสายไหน! #CCD2027 @cu.case.discovery';
      var blob = st.pics && st.pics.card;
      var file = blob && new File([blob], fileName('card'), { type: 'image/png' });
      var go = file && navigator.canShare && navigator.canShare({ files: [file] }) ? navigator.share({ files: [file], title: 'CCD 2027', text: text }) : navigator.share({ title: 'CCD 2027', text: text, url: location.href });
      go.catch(function (e) { if (!e || e.name !== 'AbortError') say('แชร์ไม่สำเร็จ ลองบันทึกรูปแล้วแชร์จากอัลบั้มแทนนะ'); });
    }
    function copy() {
      try { navigator.clipboard.writeText(location.href).then(function () { say('คัดลอกลิงก์แล้ว'); }, function () { say('คัดลอกไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่แทนนะ'); }); }
      catch (e) { say('คัดลอกไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่แทนนะ'); }
    }

    // music is on by default; it starts sounding on the visitor's first tap (browsers allow nothing sooner)
    var music = createMusic(), musicPref = 'on';
    try { musicPref = localStorage.getItem('ccd-music') || 'on'; } catch (err) {}
    function musicBtn(on) {
      var mb = root.querySelector('.op-music'); if (!mb) return;
      mb.setAttribute('aria-pressed', String(on));
      mb.setAttribute('aria-label', on ? 'ปิดเพลงประกอบ' : 'เปิดเพลงประกอบ'); mb.title = mb.getAttribute('aria-label');
    }
    if (music && musicPref !== 'off') {
      music.start(); musicBtn(true);
      var wake = function () { music.unlock(); ['pointerdown', 'keydown', 'touchend'].forEach(function (ev) { document.removeEventListener(ev, wake, true); }); };
      ['pointerdown', 'keydown', 'touchend'].forEach(function (ev) { document.addEventListener(ev, wake, true); });
    }
    loadCounter();
    noteBox.innerHTML = notes(5, false);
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
      else if (a === 'peek') openModal(b.dataset.k);
      else if (a === 'cast') { var c = root.querySelector('#op-cast'); if (c) c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
      else if (a === 'close') closeModal();
      else if (a === 'save') { save(b); track('save-' + (b.dataset.kind === 'ticket' ? 'ticket' : 'postcard')); }
      else if (a === 'share') { share(); track('share'); }
      else if (a === 'music') {
        if (!music) { say('เบราว์เซอร์นี้เล่นเพลงไม่ได้'); return; }
        var playing = music.toggle(); musicBtn(playing);
        try { localStorage.setItem('ccd-music', playing ? 'on' : 'off'); } catch (err) {}
      }
      else if (a === 'savebar-close' || a === 'savebar-open') {
        var bar = modal.querySelector('.op-savebar'), reopen = modal.querySelector('.op-savebar-open'), shut = a === 'savebar-close';
        if (bar) bar.hidden = shut; if (reopen) reopen.hidden = !shut;
        if (!shut && bar) { bar.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); var first = bar.querySelector('.op-savepick'); if (first) first.focus({ preventScroll: true }); }
        else if (reopen) reopen.focus({ preventScroll: true });
      }
      else if (a === 'copy') copy();
      else if (a === 'restart') showStart();
    });
    op.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) { closeModal(); return; }
      if (show.dataset.mode !== 'quiz' || e.altKey || e.ctrlKey || e.metaKey || !modal.hidden) return;
      var idx = '1234'.indexOf(e.key);
      if (idx > -1) pick(QUESTIONS[st.i].opts[idx][0]);
    });
    showStart();
    return { restart: showStart };
  }

  window.CCDOpera = {
    mountQuiz: mountQuiz, ticketHTML: ticketHTML, castHTML: castHTML, promoHTML: promoHTML,
    questionHTML: questionHTML, analyze: analyze, makeImage: makeImage, TYPES: TYPES, QUESTIONS: QUESTIONS, ART: ART, COLORS: C
  };
})();
