// 홈 업무분야 구획 높이 계산에 쓰도록 바닥글의 실제 높이를 CSS 변수 --foot-h로 전달함
// 바닥글 높이는 언어, 화면 너비, 글꼴 수신 여부에 따라 변경되므로 크기가 바뀔 때마다 다시 잼
(function () {
  var foot = document.querySelector('.foot');
  if (!foot || !document.querySelector('.home-sec')) return;
  function set() {
    document.documentElement.style.setProperty('--foot-h', foot.getBoundingClientRect().height + 'px');
  }
  set();
  if (window.ResizeObserver) new ResizeObserver(set).observe(foot);
  else window.addEventListener('resize', set);
})();
