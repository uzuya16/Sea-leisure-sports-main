


$('header').load('include/header.html');
$('footer').load('include/footer.html');

// 포스터 클릭 시 모달 열기
$('.schedule .poster').click(function() {
    // 숨겨둔 상세 정보 (merong)의 내용 전체를 가져옵니다.
    let detailHtml = $(this).find('.merong').html();

    // modal의 내용 영역(.info_box)을 교체합니다.
    $('.modal .info_box').html(detailHtml);

    // modal을 보여줍니다.
    $('.modal').show();
});

// [수정된 부분] 이벤트 위임을 사용하여 닫기 버튼 클릭 이벤트 처리
// .modal은 항상 떠 있으므로, .modal에 이벤트를 걸어두고
// 그 안의 .btn_close가 클릭될 때를 감지합니다.
$('.modal').on('click', '.btn_close', function() {
    $('.modal').hide();
});


// TS태그 누르면 고정
$('.ts li').click(function(e) {
    e.preventDefault(); // a 태그 기본 이동 방지

    // 모든 li에서 active 제거
    $('.ts li').removeClass('active');

    // 현재 클릭한 li에 active 추가
    $(this).addClass('active');
});


// 지역 탭 전환
$('.ts li').click(function() {
  let region = $(this).data('region');

  $('.ts li').removeClass('active');
  $(this).addClass('active');

  $('.region-box').removeClass('active');
  $('.' + region).addClass('active');
});

