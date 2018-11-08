var curModal;

$('document').ready(function () {
    $('.no-js').removeClass('no-js');
    modalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width');
    $('.modal').each(function () {

        var anchor = $('#anchor' + this.id);
        var y = anchor.position().top + (anchor.height() / 2);
        var x = anchor.parent('li').position().left + anchor.parent('li').width();
        $(this).css({
            top: y,
            left: x
        });
        console.log('top = ' + y + ', left = ' + x);
    });

    $(window).on('hashchange', function () {
        $(':target').css('color', 'green');
    });

    //$(':target').css('color','yellow');
    $(document).on('keyup', function (e) {
        if (e.key === 'Escape') window.location.hash = ''
    });
});

