(function () {
  'use strict';

  var PHONE = '01023241190';
  var root = document.documentElement;
  var motion = root.classList.contains('motion');
  var $ = function (sel, r) { return (r || document).querySelector(sel); };
  var $$ = function (sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var easeOutCubic = function (t) { return 1 - Math.pow(1 - t, 3); };
  var easeInOutCubic = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var easeInOutQuad = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
  var hex = function (h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  };
  var mix = function (a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  };
  var rgba = function (c, a) {
    var r = Math.round(clamp(c[0], 0, 255)), g = Math.round(clamp(c[1], 0, 255)), b = Math.round(clamp(c[2], 0, 255));
    return a === undefined ? 'rgb(' + r + ',' + g + ',' + b + ')' : 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  };
  var mixHex = function (h0, h1, t) { return rgba(mix(hex(h0), hex(h1), t)); };

  var tickHandlers = [];
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      for (var i = 0; i < tickHandlers.length; i++) {
        try { tickHandlers[i](y); } catch (e) { /* 한 모션이 실패해도 나머지는 계속 */ }
      }
    });
  }
  function addTick(fn) { tickHandlers.push(fn); }

  /* ---------- 헤더 (#075 Sticky header / #065 Hamburger menu) ---------- */
  function initHeader() {
    var head = $('.site-head');
    if (!head) return;
    function setH() {
      root.style.setProperty('--head-h', head.offsetHeight + 'px');
    }
    setH();
    window.addEventListener('resize', setH);
    if (window.ResizeObserver) { new ResizeObserver(setH).observe(head); }

    var btn = $('#menuBtn');
    var nav = $('#mobileNav');
    function setOpen(open) {
      head.classList.toggle('menu-open', open);
      if (nav) { nav.classList.toggle('open', open); nav.inert = !open; }
      if (btn) {
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      }
    }
    if (btn && nav) {
      if ('inert' in nav) nav.inert = true;
      btn.addEventListener('click', function () { setOpen(!head.classList.contains('menu-open')); });
      nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && head.classList.contains('menu-open')) { setOpen(false); btn.focus(); }
      });
      document.addEventListener('click', function (e) {
        if (head.classList.contains('menu-open') && !head.contains(e.target)) setOpen(false);
      });
    }
    addTick(function (y) { head.classList.toggle('scrolled', y > 24); });
  }

  /* ---------- 사진·인증서 크게 보기 (라이트박스) ---------- */
  function initLightbox() {
    var lightbox = $('#lightbox');
    var lbImg = $('#lightboxImg');
    var lbCap = $('#lightboxCap');
    var lbClose = $('#lightboxClose');
    if (!lightbox || !lbImg || !lbClose) return;
    var lastFocus = null;
    function openLightbox(src, alt, cap) {
      lastFocus = document.activeElement;
      lbImg.src = src;
      lbImg.alt = alt || '';
      lbCap.textContent = cap || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    }
    function closeLightbox() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      lbImg.src = '';
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }
    $$('.zoom').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var img = $('img', btn);
        openLightbox(btn.getAttribute('data-zoom'), img ? img.alt : '', btn.getAttribute('data-cap'));
      });
    });
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  /* ---------- 유튜브 영상: 탭했을 때만 임베드 재생 ---------- */
  function initVideo() {
    var videoFrame = $('#videoFrame');
    var videoPlay = $('#videoPlay');
    if (videoFrame && videoPlay) {
      videoPlay.addEventListener('click', function () {
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/vwyiPTERrwY?autoplay=1&playsinline=1&rel=0';
        iframe.title = '농장 HACCP 현장 영상';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.setAttribute('loading', 'eager');
        videoFrame.innerHTML = '';
        videoFrame.appendChild(iframe);
      });
    }
    /* 농장 유튜브 영상 갤러리: 썸네일을 누르면 그 자리에서 16:9 임베드로 교체 */
    $$('.video-thumb[data-video]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-video');
        if (!/^[A-Za-z0-9_-]{11}$/.test(id || '')) return;
        var box = document.createElement('div');
        box.className = 'video-embed';
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
        iframe.title = btn.getAttribute('data-title') || '농장 영상';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.setAttribute('loading', 'eager');
        box.appendChild(iframe);
        btn.parentNode.replaceChild(box, btn);
      });
    });
  }

  /* ---------- 주문서 (어르신 간편 주문) ---------- */
  function initOrder() {
    var form = $('#orderForm');
    if (!form) return;
    var result = $('#orderResult');
    var preview = $('#orderPreview');
    var smsBtn = $('#smsBtn');
    var copyBtn = $('#copyBtn');
    var copyTip = $('#copyTip');
    var formError = $('#formError');
    var nameEl = $('#name');
    var phoneEl = $('#phone');
    var addressEl = $('#address');
    var memoEl = $('#memo');
    var giftPack = $('#giftPack');
    var qtyEl = $('#qty');
    var purposeNote = $('#purposeNote');
    var qtyMinus = $('#qtyMinus');
    var qtyPlus = $('#qtyPlus');
    var giftFields = $('#giftFields');
    var rcvName = $('#rcvName');
    var rcvPhone = $('#rcvPhone');
    var rcvAddress = $('#rcvAddress');
    var noPrice = $('#noPrice');
    var cardMsg = $('#cardMsg');
    var currentMessage = '';

    var purposeInputs = $$('input[name="purpose"]', form);

    function formatPhone(value) {
      var d = value.replace(/\D/g, '').slice(0, 11);
      if (d.length < 4) return d;
      if (d.indexOf('02') === 0) {
        if (d.length <= 9) return d.replace(/(\d{2})(\d{3,4})(\d{0,4})/, function (m, a, b, c) { return c ? a + '-' + b + '-' + c : b ? a + '-' + b : a; });
        return d.replace(/(\d{2})(\d{4})(\d{4})/, '$1-$2-$3');
      }
      if (d.length <= 10) return d.replace(/(\d{3})(\d{3,4})(\d{0,4})/, function (m, a, b, c) { return c ? a + '-' + b + '-' + c : b ? a + '-' + b : a; });
      return d.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    }
    phoneEl.addEventListener('input', function () { phoneEl.value = formatPhone(phoneEl.value); });
    if (rcvPhone) rcvPhone.addEventListener('input', function () { rcvPhone.value = formatPhone(rcvPhone.value); });

    function getQty() {
      var n = parseInt(qtyEl.value, 10);
      if (isNaN(n) || n < 1) n = 1;
      if (n > 99) n = 99;
      return n;
    }
    qtyEl.addEventListener('change', function () { qtyEl.value = getQty(); });
    qtyMinus.addEventListener('click', function () { qtyEl.value = Math.max(1, getQty() - 1); });
    qtyPlus.addEventListener('click', function () { qtyEl.value = Math.min(99, getQty() + 1); });

    function getPurpose() {
      var p = form.querySelector('input[name="purpose"]:checked');
      return p ? p.value : '선물용';
    }
    function updatePurpose() {
      var v = getPurpose();
      if (v === '선물용') {
        purposeNote.innerHTML = '선물용으로 주문하시면 아래 <b>받는 분 정보</b>에서 <b>선물 포장</b>을 함께 요청하실 수 있습니다.';
      } else {
        purposeNote.innerHTML = '본인용은 매일 한 포씩 챙겨 드시기 좋습니다. <b>선물용</b>으로 바꾸시려면 위에서 선택해 주세요.';
      }
      if (giftFields) giftFields.hidden = (v !== '선물용');
    }
    purposeInputs.forEach(function (r) { r.addEventListener('change', updatePurpose); });
    updatePurpose();

    function setInvalid(el, on) { el.classList.toggle('invalid', !!on); }

    function validate() {
      var errors = [];
      setInvalid(nameEl, false); setInvalid(phoneEl, false); setInvalid(addressEl, false);
      if (!nameEl.value.trim()) { setInvalid(nameEl, true); errors.push('이름'); }
      var digits = phoneEl.value.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 11) { setInvalid(phoneEl, true); errors.push('연락처'); }
      if (addressEl.value.trim().length < 5) { setInvalid(addressEl, true); errors.push('받으실 주소'); }
      if (errors.length) {
        formError.hidden = false;
        formError.textContent = errors.join(', ') + ' 항목을 다시 확인해 주세요.';
        var first = $('.invalid', form);
        if (first) first.focus();
        return false;
      }
      formError.hidden = true;
      formError.textContent = '';
      return true;
    }

    function line(v) { return v.replace(/\s*\n\s*/g, ' ').trim(); }

    function buildMessage() {
      var purpose = getPurpose();
      var optEl = form.querySelector('input[name="option"]:checked');
      var option = optEl ? optEl.value : '';
      var qty = getQty();
      var lines = [
        '[천년고집 흑염소 주문서]',
        '· 용도: ' + purpose,
        '· 옵션: ' + option + ' × ' + qty + '개'
      ];
      if (purpose === '선물용') {
        lines.push('· 선물 포장: ' + (giftPack && giftPack.checked ? '요청' : '해당 없음'));
        if (rcvName && rcvName.value.trim()) lines.push('· 받는 분 이름: ' + rcvName.value.trim());
        if (rcvPhone && rcvPhone.value.trim()) lines.push('· 받는 분 연락처: ' + rcvPhone.value.trim());
        if (rcvAddress && rcvAddress.value.trim()) lines.push('· 받는 분 주소: ' + line(rcvAddress.value));
        if (noPrice) lines.push('· 가격 없는 명세서: ' + (noPrice.checked ? '요청' : '해당 없음'));
        if (cardMsg && cardMsg.value.trim()) lines.push('· 카드 문구: ' + line(cardMsg.value));
      }
      lines.push('· 이름: ' + nameEl.value.trim());
      lines.push('· 연락처: ' + phoneEl.value.trim());
      lines.push('· 받으실 주소: ' + line(addressEl.value));
      var memo = memoEl.value.trim();
      if (memo) lines.push('· 요청사항: ' + line(memo).replace(/ \/ /g, ' / '));
      lines.push('');
      lines.push('안녕하세요, 위 내용으로 주문하고 싶습니다.');
      return lines.join('\n');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      currentMessage = buildMessage();
      preview.textContent = currentMessage;
      var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (smsBtn) smsBtn.href = 'sms:' + PHONE + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(currentMessage);
      if (copyTip) copyTip.textContent = '';
      if (result) {
        result.hidden = false;
        result.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'center' });
      }
    });

    if (copyBtn) copyBtn.addEventListener('click', function () {
      var text = currentMessage || preview.textContent;
      function fallbackCopy() {
        try {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, text.length);
          var ok = document.execCommand('copy');
          document.body.removeChild(ta);
          return ok;
        } catch (err) { return false; }
      }
      function done(ok) {
        copyTip.textContent = ok
          ? '주문서가 복사되었습니다. 문자나 카카오톡 대화창에 붙여넣어 보내주세요.'
          : '복사가 어려우면 위 주문서 내용을 길게 눌러 직접 복사해 주세요.';
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy()); });
      } else {
        done(fallbackCopy());
      }
    });

    [nameEl, phoneEl, addressEl].forEach(function (el) {
      el.addEventListener('input', function () { setInvalid(el, false); });
    });
  }

  /* ---------- 스크롤 등장 (.reveal, 1회) ---------- */
  function initReveal() {
    var reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---------- 신뢰 배지 stagger (#002) ---------- */
  function initStagger() {
    var list = $('.badge-list');
    if (!list) return;
    var lis = $$(':scope > li', list);
    if (!lis.length) lis = [].slice.call(list.children);
    lis.forEach(function (li, i) { li.style.setProperty('--i', i); });
    if (!('IntersectionObserver' in window)) { list.classList.add('in'); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { list.classList.add('in'); io.disconnect(); }
      });
    }, { threshold: 0.12 });
    io.observe(list);
  }

  /* ---------- 히어로 SCROLL 큐 (#167) ---------- */
  function initHeroCue() {
    var cue = $('#scrollCue');
    if (!cue) return;
    addTick(function (y) { cue.classList.toggle('is-hidden', y > 16); });
  }

  /* ---------- 01 섹션 형광펜 (#080) ---------- */
  function initHighlighter() {
    var marks = $$('.hl-mark');
    if (!marks.length) return;
    addTick(function () {
      var vh = window.innerHeight;
      marks.forEach(function (el) {
        if (el.classList.contains('in')) return;
        if (el.getBoundingClientRect().top <= vh * 0.8) el.classList.add('in');
      });
    });
  }

  /* ---------- 흑염소 이야기 타임라인 (#145) ---------- */
  function initTimeline() {
    var tl = $('#timeline');
    if (!tl) return;
    var fill = $('.tl-fill', tl);
    var track = fill ? fill.parentNode : null;
    var items = $$('.tl-item', tl).map(function (item) {
      return {
        item: item,
        dot: $('.tl-dot', item),
        dotIn: $('.tl-dot-in', item),
        body: $('.tl-body', item)
      };
    });
    addTick(function () {
      if (!fill || !track) return;
      /* fill은 scaleY로 변형되므로 변형되지 않는 트랙(.tl-track)을 기준으로 측정 */
      var r = track.getBoundingClientRect();
      if (!r.height) return;
      var tipY = window.innerHeight * 0.72;
      var p = clamp((tipY - r.top) / r.height, 0, 1);
      fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
      items.forEach(function (o) {
        var dr = o.dot.getBoundingClientRect();
        var cy = dr.top + dr.height / 2;
        var g = clamp((tipY - cy) / 22, 0, 1);
        var e = easeOutCubic(g);
        o.dot.style.borderColor = mixHex('#B5AB9B', '#C59B4E', e);
        o.dotIn.style.transform = 'scale(' + e.toFixed(3) + ')';
        o.dotIn.style.opacity = e.toFixed(3);
        o.body.style.opacity = e.toFixed(3);
        o.body.style.transform = 'translateX(' + (16 * (1 - e)).toFixed(2) + 'px)';
      });
    });
  }

  /* ---------- 방목장 사진 확대 (#152) ---------- */
  function initZoom() {
    var stage = $('#zoomStage');
    if (!stage) return;
    var sticky = $('.zoom-sticky', stage);
    var photo = $('#zoomPhoto');
    var copy = $('.zoom-copy', stage);
    if (!sticky || !photo) return;
    addTick(function () {
      var r = stage.getBoundingClientRect();
      var sh = sticky.offsetHeight;
      var vw = sticky.clientWidth;
      var dist = r.height - sh;
      if (dist <= 0) return;
      var p = clamp(-r.top / dist, 0, 1);
      var startW = Math.min(440, vw * 0.76);
      var startH = startW * 0.66;
      var w = startW + (vw - startW) * p;
      var h = startH + (sh - startH) * p;
      photo.style.width = w.toFixed(1) + 'px';
      photo.style.height = h.toFixed(1) + 'px';
      photo.style.borderRadius = (14 * (1 - p)).toFixed(1) + 'px';
      if (copy) copy.style.opacity = clamp(1 - 2.2 * p, 0, 1).toFixed(3);
    });
  }

  /* ---------- 농장 포인트 4개 고정 스크롤 (#076) ---------- */
  function initPin() {
    var stage = $('#pinStage');
    if (!stage) return;
    var sticky = $('.pin-sticky', stage);
    var track = $('#pinTrack');
    var numTrack = $('#pinNumTrack');
    var texts = $$('.pin-text', stage);
    var lineFill = $('#pinLineFill');
    if (!sticky || !track || !numTrack || !texts.length) return;
    var head = $('.site-head');
    var mq = window.matchMedia ? window.matchMedia('(max-width: 768px)') : null;
    var items = texts.concat($$('.pin-track figure', stage));
    var io = null;

    /* 모바일(768px 이하): 고정을 끄고 사진+번호+제목+설명을 세로로 나열, 각 항목은 아래에서 살짝 올라오며 1회 등장 */
    function setupMobile() {
      stage.classList.add('is-block');
      if (io) { io.disconnect(); io = null; }
      items.forEach(function (el) { el.classList.remove('in'); });
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              io.unobserve(en.target);
            }
          });
        }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
        items.forEach(function (el) { io.observe(el); });
      } else {
        items.forEach(function (el) { el.classList.add('in'); });
      }
    }
    function teardownMobile() {
      stage.classList.remove('is-block');
      if (io) { io.disconnect(); io = null; }
      items.forEach(function (el) {
        el.classList.remove('in');
        if (el.classList.contains('pin-text')) { el.style.opacity = ''; el.style.transform = ''; }
      });
    }
    function applyMode() {
      if (mq && mq.matches) setupMobile(); else teardownMobile();
      onScroll();
    }
    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', applyMode);
      else if (mq.addListener) mq.addListener(applyMode);
    }
    applyMode();

    addTick(function () {
      if (stage.classList.contains('is-block')) return; /* 모바일: 고정 스크롤 없음 */
      var r = stage.getBoundingClientRect();
      var headH = head ? head.offsetHeight : 0;
      var dist = r.height - sticky.offsetHeight;
      if (dist <= 0) return;
      var p = clamp((headH - r.top) / dist, 0, 1);
      var pos = 0;
      [0.25, 0.5, 0.75].forEach(function (k) {
        pos += easeInOutCubic(clamp((p - k + 0.07) / 0.14, 0, 1));
      });
      if (lineFill) lineFill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
      numTrack.style.transform = 'translateY(' + (-pos * 52).toFixed(2) + 'px)';
      track.style.transform = 'translateY(' + (-pos * 25).toFixed(3) + '%)';
      /* 나가는 단계가 완전히 사라진 뒤(0.5~1 구간) 들어오는 단계가 나타나게 해 글자 겹침을 없앤다 */
      texts.forEach(function (el, i) {
        var inT = clamp((pos - (i - 0.5)) / 0.5, 0, 1);
        var outT = clamp(1 - (pos - i) / 0.5, 0, 1);
        var o = Math.min(inT, outT);
        var y = 16 * (1 - easeOutCubic(inT)) - 16 * (1 - easeOutCubic(outT));
        el.style.opacity = o.toFixed(3);
        el.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
      });
    });
  }

  /* ---------- 숫자 카드 count-up (#007) ---------- */
  function initCountUp() {
    var stats = $('.stats');
    if (!stats) return;
    var nums = $$('.stat-num', stats).filter(function (el) { return el.hasAttribute('data-target'); });
    if (!nums.length) return;
    nums.forEach(function (el) {
      var v = $('.num-val', el);
      if (v) v.textContent = '0';
    });
    var started = false;
    function bounce(list) {
      var t0 = null;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var t = (ts - t0) / 1000;
        var s = 1 + 0.07 * Math.exp(-7 * t) * Math.cos(15 * t);
        list.forEach(function (el) { el.style.transform = 'scale(' + s.toFixed(4) + ')'; });
        if (t < 1.1) requestAnimationFrame(frame);
        else list.forEach(function (el) { el.style.transform = ''; });
      }
      requestAnimationFrame(frame);
    }
    function run() {
      if (started) return;
      started = true;
      var t0 = null;
      var DELAY = 450, DUR = 2450;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var t = ts - t0;
        if (t < DELAY) { requestAnimationFrame(frame); return; }
        var p = clamp((t - DELAY) / DUR, 0, 1);
        nums.forEach(function (el) {
          var target = parseFloat(el.getAttribute('data-target'));
          var v = Math.round(target * (1 - Math.pow(1 - p, 4)));
          var val = $('.num-val', el);
          if (val) val.textContent = v.toLocaleString('ko-KR');
        });
        if (p < 1) requestAnimationFrame(frame);
        else {
          nums.forEach(function (el) { el.classList.add('landed'); });
          bounce(nums);
        }
      }
      requestAnimationFrame(frame);
    }
    addTick(function () {
      if (started) return;
      if (stats.getBoundingClientRect().top <= window.innerHeight * 0.8) run();
    });
  }

  /* ---------- 만드는 과정 stacking cards (#147) ---------- */
  function initStack() {
    var stack = $('#stack');
    if (!stack) return;
    var cards = $$('.stack-card', stack);
    if (!cards.length) return;
    addTick(function () {
      cards.forEach(function (card, i) {
        var cr = card.getBoundingClientRect();
        var h = Math.max(1, cr.height);
        var sum = 0;
        for (var j = i + 1; j < cards.length; j++) {
          var jr = cards[j].getBoundingClientRect();
          sum += clamp(1 - (jr.top - cr.top) / h, 0, 1);
        }
        var shrink = 1 - Math.min(0.045 * sum, 0.09);
        var dark = Math.min(0.16, 0.16 * Math.min(sum, 1));
        card.style.setProperty('--shrink', shrink.toFixed(4));
        card.style.setProperty('--dark', dark.toFixed(3));
      });
    });
  }

  /* ---------- 04 인증서 섹션 배경색 전환 (#148) ---------- */
  /* 배경을 스크롤에 따라 보간하면 글자색이 배경의 중간 톤을 지나는 동안 대비가 무너지므로,
     섹션 상단이 화면 중간을 지날 때 is-dark 클래스로 전환하고 색은 CSS 트랜지션으로 짧게 바꾼다. */
  function initCertBg() {
    var sec = $('#cert');
    if (!sec) return;
    addTick(function () {
      var r = sec.getBoundingClientRect();
      var vh = window.innerHeight;
      sec.classList.toggle('is-dark', r.top < vh * 0.5);
    });
  }

  /* ---------- 14일 보장 도장 pop-in (#001) ---------- */
  function initStamp() {
    var stamp = $('#stamp');
    if (!stamp) return;
    var fired = false;
    function run() {
      if (fired) return;
      fired = true;
      var t0 = null;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var t = (ts - t0) / 1000;
        var s = 1 - Math.exp(-6.5 * t) * Math.cos(15 * t);
        var rot = -20 * (1 - (1 - Math.exp(-6 * t) * Math.cos(11 * t)));
        stamp.style.transform = 'rotate(' + rot.toFixed(2) + 'deg) scale(' + s.toFixed(4) + ')';
        if (t < 1.4) requestAnimationFrame(frame);
        else stamp.style.transform = 'rotate(0deg) scale(1)';
      }
      requestAnimationFrame(frame);
    }
    addTick(function () {
      if (fired) return;
      if (stamp.getBoundingClientRect().top <= window.innerHeight * 0.86) run();
    });
  }

  /* ---------- 후기 캐러셀 (#058) ---------- */
  function initCarousel() {
    var car = $('#reviewCarousel');
    if (!car) return;
    var track = $('.car-track', car);
    var slides = $$('.car-slide', car);
    var prev = $('.car-prev', car);
    var next = $('.car-next', car);
    var dotsWrap = $('.car-dots', car);
    if (!track || !slides.length) return;
    var idx = 0;
    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'car-dot';
        b.setAttribute('aria-label', (i + 1) + '번째 후기 보기');
        b.addEventListener('click', function () { go(i); });
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    }
    function go(i) {
      idx = clamp(i, 0, slides.length - 1);
      var x = slides[idx].offsetLeft - slides[0].offsetLeft;
      track.style.transform = 'translateX(' + (-x) + 'px)';
      dots.forEach(function (d, k) {
        d.classList.toggle('is-active', k === idx);
        d.setAttribute('aria-current', k === idx ? 'true' : 'false');
      });
      if (prev) prev.disabled = idx === 0;
      if (next) next.disabled = idx === slides.length - 1;
      slides.forEach(function (s, k) { s.setAttribute('aria-hidden', k === idx ? 'false' : 'true'); });
    }
    if (prev) prev.addEventListener('click', function () { go(idx - 1); });
    if (next) next.addEventListener('click', function () { go(idx + 1); });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(idx - 1); }
      if (e.key === 'ArrowRight') { go(idx + 1); }
    });
    var sx = null;
    car.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 44) go(dx < 0 ? idx + 1 : idx - 1);
      sx = null;
    }, { passive: true });
    window.addEventListener('resize', function () { go(idx); });
    go(0);
  }

  /* ---------- 설 배송 마감 카운트다운 (#164) ---------- */
  function initCountdown() {
    var cd = $('#countdown');
    if (!cd) return;
    var raw = (cd.getAttribute('data-deadline') || '').trim();
    var m = raw.match(/^(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2}))?/);
    if (!m) return; /* [마감 일시] 빈칸이면 자리표시 그대로 */
    var deadline = new Date(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 23, m[5] ? +m[5] : 59, 59).getTime();
    if (isNaN(deadline)) return;
    var tiles = $('#cdTiles');
    var note = $('#cdNote');
    var done = $('#cdDone');
    var units = {
      d: cd.querySelector('[data-unit="d"]'),
      h: cd.querySelector('[data-unit="h"]'),
      m: cd.querySelector('[data-unit="m"]'),
      s: cd.querySelector('[data-unit="s"]')
    };
    Object.keys(units).forEach(function (k) {
      $$('.cd-digit', units[k]).forEach(function (sp) {
        var cur = document.createElement('span');
        cur.className = 'cd-cur';
        cur.textContent = sp.textContent.trim();
        sp.textContent = '';
        sp.appendChild(cur);
        sp.setAttribute('data-v', cur.textContent);
      });
    });
    function setDigit(sp, ch) {
      var cur = $('.cd-cur', sp);
      if (!cur) return;
      if (sp.getAttribute('data-v') === ch) return;
      sp.setAttribute('data-v', ch);
      if (!motion) { cur.textContent = ch; return; }
      var old = document.createElement('span');
      old.className = 'cd-cur cd-roll cd-roll-out';
      old.textContent = cur.textContent;
      sp.appendChild(old);
      cur.textContent = ch;
      cur.classList.remove('cd-roll-in');
      void cur.offsetWidth;
      cur.classList.add('cd-roll', 'cd-roll-in');
      setTimeout(function () {
        if (old.parentNode) old.parentNode.removeChild(old);
        cur.classList.remove('cd-roll-in');
      }, 340);
    }
    function setUnit(el, str) {
      var spans = $$('.cd-digit', el);
      for (var i = 0; i < spans.length; i++) {
        var ch = str.charAt(str.length - spans.length + i) || '0';
        setDigit(spans[i], ch);
      }
    }
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    var timer = null;
    function tick() {
      var left = deadline - Date.now();
      if (left <= 0) {
        if (timer) clearInterval(timer);
        if (tiles) tiles.hidden = true;
        if (note) note.hidden = true;
        if (done) done.hidden = false;
        return;
      }
      var d = Math.floor(left / 86400000);
      var h = Math.floor(left / 3600000) % 24;
      var mi = Math.floor(left / 60000) % 60;
      var s = Math.floor(left / 1000) % 60;
      setUnit(units.d, pad(d));
      setUnit(units.h, pad(h));
      setUnit(units.m, pad(mi));
      setUnit(units.s, pad(s));
      if (note && note.getAttribute('data-set') !== '1') {
        note.textContent = '설 배송 마감 ' + raw;
        note.setAttribute('data-set', '1');
      }
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ---------- 농장주 편지 스크롤 텍스트 리빌 (#146) ---------- */
  function initLetter() {
    var el = $('#letterText');
    if (!el) return;
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    var chars = [];
    for (var i = 0; i < text.length; i++) {
      var s = document.createElement('span');
      s.textContent = text[i];
      s.setAttribute('aria-hidden', 'true');
      if (text[i] === ' ') s.className = 'l-sp';
      el.appendChild(s);
      chars.push(s);
    }
    var N = chars.length;
    var c0 = [190, 182, 168], c1 = [21, 18, 15];
    addTick(function () {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = clamp((vh * 0.86 - r.top) / (r.height + vh * 0.35), 0, 1);
      for (var k = 0; k < N; k++) {
        var t = clamp(p * N - k, 0, 1);
        chars[k].style.color = rgba(mix(c0, c1, t));
      }
    });
  }

  /* ---------- FAQ 아코디언 (#052) ---------- */
  function initAccordion() {
    var faq = $('#faqList');
    if (!faq) return;
    var btns = $$('.faq-q', faq);
    function panelOf(btn) { return document.getElementById(btn.getAttribute('aria-controls')); }
    function setDur(btn, p, v) {
      btn.style.setProperty('--dur', v);
      p.style.setProperty('--dur', v);
    }
    function open(btn) {
      var p = panelOf(btn);
      if (!p) return;
      setDur(btn, p, '.35s');
      btn.setAttribute('aria-expanded', 'true');
      p.classList.add('open');
    }
    function close(btn) {
      var p = panelOf(btn);
      if (!p) return;
      setDur(btn, p, '.32s');
      btn.setAttribute('aria-expanded', 'false');
      p.classList.remove('open');
    }
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        btns.forEach(function (b) { if (b !== btn && b.getAttribute('aria-expanded') === 'true') close(b); });
        if (isOpen) close(btn); else open(btn);
      });
    });
  }

  /* ---------- 전화·문자로 주문하기 접이식 패널 (#052 Accordion 0.35s) ---------- */
  function initOrderFold() {
    var btn = $('#orderFoldBtn');
    var panel = $('#orderFold');
    if (!btn || !panel) return;
    function set(open) {
      btn.style.setProperty('--dur', '.35s');
      panel.style.setProperty('--dur', '.35s');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.classList.toggle('open', open);
    }
    btn.addEventListener('click', function () {
      set(btn.getAttribute('aria-expanded') !== 'true');
    });
    var form = $('#orderForm');
    if (form) form.addEventListener('submit', function () { set(true); });
  }

  /* ---------- 맨 위로 (#151) ---------- */
  function initBackToTop() {
    var btn = $('#toTop');
    if (!btn) return;
    addTick(function (y) {
      var t = motion ? clamp((y - 80) / 60, 0, 1) : (y > 80 ? 1 : 0);
      btn.style.opacity = t.toFixed(3);
      btn.style.transform = 'translateY(' + (10 * (1 - t)).toFixed(1) + 'px)';
      btn.style.pointerEvents = t > 0.05 ? 'auto' : 'none';
    });
    btn.addEventListener('click', function () {
      if (motion && 'scrollTo' in window) window.scrollTo({ top: 0, behavior: 'smooth' });
      else window.scrollTo(0, 0);
    });
  }

  /* ---------- 구매 버튼 리플 (#085) ---------- */
  function initRipple() {
    $$('.ripple').forEach(function (btn) {
      btn.addEventListener('pointerdown', function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        var far = Math.max(
          Math.hypot(x, y), Math.hypot(r.width - x, y),
          Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y)
        );
        var ink = document.createElement('span');
        ink.className = 'ripple-ink';
        ink.style.width = (far * 2) + 'px';
        ink.style.height = (far * 2) + 'px';
        ink.style.left = (x - far) + 'px';
        ink.style.top = (y - far) + 'px';
        btn.appendChild(ink);
        setTimeout(function () { if (ink.parentNode) ink.parentNode.removeChild(ink); }, 640);
      });
    });
  }

  /* ---------- 시작 ---------- */
  try {
    initHeader();
    initLightbox();
    initVideo();
    initOrder();
    initReveal();
    initCarousel();
    initCountdown();
    initAccordion();
    initOrderFold();
    initBackToTop();

    if (motion) {
      initStagger();
      initHeroCue();
      initHighlighter();
      initTimeline();
      initZoom();
      initPin();
      initCountUp();
      initStack();
      initCertBg();
      initStamp();
      initLetter();
      initRipple();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('load', function () {
      root.style.setProperty('--head-h', (($('.site-head') || {}).offsetHeight || 64) + 'px');
      onScroll();
    });
    document.addEventListener('visibilitychange', onScroll);
    onScroll();
    window.__motionOK = true;
    if (window.__motionTimer) clearTimeout(window.__motionTimer);
  } catch (err) {
    /* JS 오류 시에도 모든 내용이 보이도록 모션 숨김 상태를 해제 */
    root.classList.remove('motion');
    if (window.__motionTimer) clearTimeout(window.__motionTimer);
  }
})();
