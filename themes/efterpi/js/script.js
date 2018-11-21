// jQuery.noConflict();


var prevModal = null;
var currModal = null;
var modalWidth, modalMaxHeight;

//TODO: mutate meta!

let mutagen = function ($) {

};

let old = function () {
    $('.no-js').removeClass('no-js');
    modalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width').trim();
    maxPix();
    $('.modal').each(function () {

        let li = $(`#li${this.id}`);
        if (li.length) {
            let y = li.position().top + (li.outerHeight(true) / 2);
            let x = li.position().left + li.width();
            $(this).css({
                top: y,
                left: x
            });
        }
    });

    $(window).on('hashchange', show);
    $(window).trigger('hashchange');
    $(window).on('resize', maxPix);

    //TODO: Add vim shortcuts. ;]
    $(document).on('keyup', function (e) {
        if (e.key === 'Escape') window.location.hash = '';
        else if (e.key === ':') vim();
    });
};

function maxPix() {
    let mmp = getComputedStyle(document.body).getPropertyValue('--modal-max-height').trim();
    let wh = $(window).height();
    let mm = parseFloat(mmp.substr(0, mmp.length - 1));
    modalMaxHeight = wh * (mm / 100);
}

function show() {
    // TODO: Clean up this mess!
    prevModal = currModal ? currModal : prevModal;
    let e = $(':target');
    currModal = e.hasClass('modal') ? e : e.closest('.modal');
    let change = !currModal.is(prevModal);
    currModal = currModal.length !== 0 && change ? currModal : null;
    change && hide();
    if (currModal) {
        let id = currModal.attr('id');
        $('title').text((id ? id + ' | ' : '') + 'Stamoulohta');
        $('.current').removeClass('current');
        $(`#li${id}`).addClass('current');
        currModal.t = currModal.position().top;
        currModal.stop(true, true).delay(prevModal ? 400 : 0)
            .animate({borderWidth: 1}, 1)
            .animate({width: modalWidth}, 200, 'linear', function () {
                let wh = window.innerHeight;
                let timeStep = 200 / $(this).width();
                let h = this.scrollHeight < modalMaxHeight ? this.scrollHeight + 1 : modalMaxHeight;
                let of = wh - (currModal.t + h); // overflow
                let hh = of < 0 ? h + of : h / 2;// half height
                let ht = currModal.t - (h / 2);   // half top
                let ft = (wh - h) / 2;           // final top
                ft = ft + h > currModal.t ? ft : currModal.t - h + 10;

                let timeA = timeStep * hh;
                let timeB = timeStep * (h - hh);
                let timeC = timeStep * (ht - ft);

                $(this).animate({height: hh}, timeA, 'linear')
                    .animate({height: h, top: ht}, timeB, 'linear')
                    .animate({top: ft}, timeC, 'linear', expand(e))
                    .queue(function (next) {
                        $(this).css({overflowY: 'auto'});
                        next();
                    });
            });
    } else {
        // TODO: Implement in project.
        if (e.length === 0 && window.location.hash) window.location.hash = '';
        else expand(e);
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

function expand(e) {
    if (e.hasClass('expanded')) return;
    e.closest('.mdl-project').siblings();
}

function vim() {
}


$('document').ready(old);