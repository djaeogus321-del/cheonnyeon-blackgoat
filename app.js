(function () {
  'use strict';

  var PHONE = '01023241190';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 사진·인증서 크게 보기 (라이트박스) ---------- */
  var lightbox = $('#lightbox');
  var lbImg = $('#lightboxImg');
  var lbCap = $('#lightboxCap');
  var lbClose = $('#lightboxClose');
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

  /* ---------- 유튜브 쇼츠: 클릭했을 때만 임베드 재생 ---------- */
  var videoFrame = $('#videoFrame');
  var videoPlay = $('#videoPlay');
  if (videoFrame && videoPlay) {
    videoPlay.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube.com/embed/vwyiPTERrwY?autoplay=1&playsinline=1&rel=0';
      iframe.title = '천년흑염소 농장 농장 HACCP 현장 영상';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.setAttribute('loading', 'eager');
      videoFrame.innerHTML = '';
      videoFrame.appendChild(iframe);
    });
  }

  /* ---------- 주문서 ---------- */
  var form = $('#orderForm');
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
  var currentMessage = '';

  if (form) {
    var purposeInputs = $$('input[name="purpose"]', form);
    var optionInputs = $$('input[name="option"]', form);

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
    phoneEl.addEventListener('input', function () {
      phoneEl.value = formatPhone(phoneEl.value);
    });

    function getQty() {
      var n = parseInt(qtyEl.value, 10);
      if (isNaN(n) || n < 1) n = 1;
      if (n > 99) n = 99;
      return n;
    }
    qtyEl.addEventListener('change', function () { qtyEl.value = getQty(); });
    qtyMinus.addEventListener('click', function () {
      qtyEl.value = Math.max(1, getQty() - 1);
    });
    qtyPlus.addEventListener('click', function () {
      qtyEl.value = Math.min(99, getQty() + 1);
    });

    function updatePurposeNote() {
      var p = form.querySelector('input[name="purpose"]:checked');
      var v = p ? p.value : '선물용';
      if (v === '선물용') {
        purposeNote.innerHTML = '선물용으로 주문하시면 <b>선물 포장 · 감사 카드</b> 요청을 아래에서 함께 접수할 수 있습니다.';
      } else {
        purposeNote.innerHTML = '본인용은 매일 한 포씩 챙겨 드시기 좋습니다. <b>선물용</b>으로 바꾸시려면 위에서 선택해 주세요.';
      }
    }
    purposeInputs.forEach(function (r) { r.addEventListener('change', updatePurposeNote); });
    updatePurposeNote();

    function setInvalid(el, on) {
      if (on) el.classList.add('invalid'); else el.classList.remove('invalid');
    }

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

    function buildMessage() {
      var purpose = form.querySelector('input[name="purpose"]:checked').value;
      var option = form.querySelector('input[name="option"]:checked').value;
      var qty = getQty();
      var lines = [
        '[천년흑염소 주문서]',
        '· 용도: ' + purpose,
        '· 옵션: ' + option + ' × ' + qty + '개'
      ];
      if (purpose === '선물용') {
        lines.push('· 선물 포장·감사 카드: ' + (giftPack.checked ? '요청' : '해당 없음'));
      } else if (giftPack.checked) {
        lines.push('· 선물 포장·감사 카드: 요청');
      }
      lines.push('· 이름: ' + nameEl.value.trim());
      lines.push('· 연락처: ' + phoneEl.value.trim());
      lines.push('· 받으실 주소: ' + addressEl.value.trim().replace(/\s*\n\s*/g, ' '));
      var memo = memoEl.value.trim();
      if (memo) lines.push('· 요청사항: ' + memo.replace(/\s*\n\s*/g, ' / '));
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
      smsBtn.href = 'sms:' + PHONE + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(currentMessage);

      copyTip.textContent = '';
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    copyBtn.addEventListener('click', function () {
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

  /* ---------- 스크롤 등장 효과 ---------- */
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
})();
