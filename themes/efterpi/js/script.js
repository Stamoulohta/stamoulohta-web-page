var prevModal = null;
var currModal = null;
var modalWidth, modalMaxHeight;

//TODO: manage metatags!

$('document').ready(function () {
    $('.no-js').removeClass('no-js');
    modalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width').trim();
    maxPix();
    $('.modal').each(function () {

        let anchor = $('#anchor' + this.id);
        let y = anchor.parent('li').position().top + (anchor.parent('li').outerHeight(true) / 2);
        let x = anchor.parent('li').position().left + anchor.parent('li').width();
        $(this).css({
            top: y,
            left: x
        });
    });

    $(window).on('hashchange', show);
    $(window).trigger('hashchange');
    $(window).on('resize', maxPix);

    //TODO: Add vim shortcuts. ;]
    $(document).on('keyup', function (e) {
        if (e.key === 'Escape') window.location.hash = '';
        else if (e.key === ':') vim();
    });
});

function maxPix() {
    let mmp = getComputedStyle(document.body).getPropertyValue('--modal-max-height').trim();
    let wh = $(window).height();
    let mm = parseFloat(mmp.substr(0, mmp.length - 1));
    modalMaxHeight = wh * (mm / 100);
}

function show() {
    prevModal = currModal;
    currModal = $(':target');
    $('title').text((currModal.attr('id') ? currModal.attr('id') + ' | ' : '') + 'Stamoulohta');
    //document.querySelector('title').textContent = currModal.attr('id').slice(1) + " | Stamoulohta";
    currModal = currModal.length !== 1 ? null : currModal;
    hide();
    if (currModal) {
        currModal.t = currModal.position().top;
        let wh = window.innerHeight;

        currModal.stop(true, true).delay(prevModal ? 400 : 0)
            .animate({borderWidth: 1}, 1)
            .animate({width: modalWidth}, 200, 'linear', function () {
                let h = this.scrollHeight < modalMaxHeight ? this.scrollHeight + 1 : modalMaxHeight;
                let overflow = wh - (currModal.t + h);
                let stepA = overflow < 0 ? h + overflow : h / 2;
                let finTop = (wh - h) / 2;
                finTop = finTop + h > currModal.t ? finTop : currModal.t - h + 10;

                let time = 300;
                let timeA = (time * (2 / 3)) / (h / stepA);
                let timeB = (time * (2 / 3)) - timeA;
                let timeC = time * (1 / 3);

                $(this).animate({height: stepA}, timeA, 'linear')
                    .animate({height: h, top: (currModal.t - (h / 2))}, timeB, 'linear')
                    .animate({top: finTop}, timeC, 'linear')
                    .queue(function (next) {
                        $(this).css({overflowY: 'auto'});
                        next();
                    });
            });
    }
}

function hide() {
    if (!prevModal) return;
    let h = prevModal.height() / 2;
    prevModal.css({overflowY: 'hidden'});
    prevModal.animate({height: h, top: prevModal.t}, 100, 'linear')
        .animate({height: 0}, 100, 'linear')
        .animate({width: 0}, 200, 'linear').queue(function (next) {
        $(this).css({borderWidth: 0});
        next();
    });
}

function vim() {
}