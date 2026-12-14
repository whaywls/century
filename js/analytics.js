/*
 * 구글 애널리틱스(GA4) — 모든 페이지가 이 파일 하나를 불러온다.
 * 측정 ID만 아래에 넣으면 된다. 비어 있으면 아무것도 하지 않는다.
 * 계산기·자가체크에 입력한 숫자와 답, 상담예약 양식의 이름·연락처는 보내지 않는다(클릭·제출 여부만 센다).
 */
(function () {
  var GA_ID = 'G-H7SBFT92HT';
  if (!GA_ID) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);

  function send(name, params) { gtag('event', name, params || {}); }
  function label(a) { return (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40); }

  // 바깥으로 나가는 상담·구매 버튼
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('pf.kakao.com') > -1) send('kakao_click', { link_text: label(a) });
    else if (h.indexOf('tel:') === 0) send('phone_click', { link_text: label(a) });
    else if (h.indexOf('kmong.com') > -1) send('kmong_click', { link_text: label(a), book: a.getAttribute('data-link') || '' });
    else if (h.indexOf('blog.naver.com') > -1) send('blog_click', { link_text: label(a) });
    else if (h.indexOf('tistory.com') > -1) send('tistory_click', { link_text: label(a) });
  }, true);

  // 계산하기 버튼, 상담예약 양식 제출
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.id === 'reserveForm') send('reserve_submit');
    else if (location.pathname.indexOf('/calculator/') === 0) {
      send('calculate', { calculator: location.pathname.indexOf('gift') > -1 ? 'gift_tax' : 'capital_gains' });
    }
  }, true);

  // 셀프신고 자가체크 결과(상·중·하 단계만)
  var box = document.getElementById('check');
  if (box && window.MutationObserver) {
    new MutationObserver(function () {
      var seal = box.querySelector('.result .seal');
      if (seal && !box.dataset.sent) { box.dataset.sent = '1'; send('selfcheck_result', { level: seal.textContent }); }
      if (!seal) delete box.dataset.sent;
    }).observe(box, { childList: true, subtree: true });
  }
})();
