
// jQuery Interactive Projects Gallery
$(function(){
  $('.thumb').on('click', function(){
    const $t = $(this);
    $('.thumb').removeClass('active');
    $t.addClass('active');
    $('#project-title').text($t.data('title'));
    $('#project-desc').text($t.data('desc'));
    $('#project-image').attr('src', $t.data('img'));
    $('#project-link').attr('href', $t.data('link'));
  });
});
