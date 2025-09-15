$('header').load('include/header.html')
$('footer').load('include/footer.html')


// $('.schedule .poster').click(function(){/* 
//     let text = $(this).children('h3').text() */
//     let merongText = $(this).children('.merong').text()
//         $('.modal .title').text(merongText)
//         $('.modal').show()
// });

// $('.btn_close').click(function(){
//     $('.modal').hide()
// });

$('.schedule .poster').click(function(){
    // 리스트에서 제목
    let titleText  = $(this).find('h3').text();

    // 숨겨둔 상세 정보 (merong)
    let detailHtml = $(this).find('.merong').html();

    // modal 채우기
    $('.modal .title').text(titleText);
    $('.modal .info_box').html(detailHtml);

    // modal 열기
    $('.modal').show();
});

$('.btn_close').click(function(){
    $('.modal').hide();
});


 


// TS태그 누르면 고정
$('.ts li').click(function(e){
    e.preventDefault(); // a 태그 기본 이동 방지

    // 모든 li에서 active 제거
    $('.ts li').removeClass('active');

    // 현재 클릭한 li에 active 추가
    $(this).addClass('active');
});