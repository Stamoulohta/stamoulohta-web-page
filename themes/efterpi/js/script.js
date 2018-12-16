const Animator = function () {

    const timeStep = 1;     // milliseconds
    const frameStep = 20;   // pixels

    const CssModalMaxHeight = getComputedStyle(document.body).getPropertyValue('--modal-max-height').trim().slice(0, -1);
    const CssModalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width').trim().slice(0, -1);
    let CssStartLeft = null;
    let CssStartTop = null;

    let documentHeight = null;
    let modalMaxHeight = null;
    let modalWidth = null;

    const setLimits = function () {
        documentHeight = document.body.clientHeight;
        modalMaxHeight = documentHeight * (CssModalMaxHeight / 100);
        modalWidth = document.body.clientWidth * (CssModalWidth / 100);
    };

    const setAnchor = function (id) {
        const navItemRect = document.getElementById(`menu${id}`).getBoundingClientRect();
        CssStartLeft = navItemRect.right;
        CssStartTop = navItemRect.top + 1;
    };

    const markMenu = function (mID, current) {
        console.log(`#menu${mID}`);
        const navItem = document.querySelector(`#menu${mID}`);
        if (current) navItem.className += " current";
        else navItem.className = navItem.className.replace(/\bcurrent\b/g, "");
    };

    const show = function (modal) {
        markMenu(modal.id, true);
        setLimits();
        setAnchor(modal.id);
        modal.style.left = `${CssStartLeft}px`;
        modal.style.top = `${CssStartTop}px`;
        modal.style.borderTop = "solid white 1px";
        let currWidth = 0;
        let currHeight = 0;
        let currTop = CssStartTop;

        (function width() {
            currWidth += frameStep;
            if (currWidth < modalWidth) {
                setTimeout(width, timeStep);
                modal.style.width = `${currWidth}px`;
            } else {
                modal.style.width = `${modalWidth}px`;
                modal.style.border = "solid white 1px";
                height();
            }
        })();

        const height = function () {
            currHeight += frameStep;
            if (currHeight + CssStartTop >= documentHeight) grow();
            else if (currHeight < modal.scrollHeight && currHeight < modalMaxHeight) {
                setTimeout(height, timeStep);
                modal.style.height = `${currHeight}px`;
            } else {
                modal.style.height = `${modal.scrollHeight <= modalMaxHeight ? modal.scrollHeight : modalMaxHeight}px`;
                move();
            }
        };

        const grow = function () {
            currTop -= frameStep;
            currHeight += frameStep;
            if (currHeight < modal.scrollHeight && currHeight < modalMaxHeight) {
                setTimeout(grow, timeStep);
                modal.style.top = `${currTop}px`;
                modal.style.height = `${currHeight}px`;
            } else {
                modal.style.height = `${modal.scrollHeight <= modalMaxHeight ? modal.scrollHeight : modalMaxHeight}px`;
                move();
            }
        };

        const move = function () {
            currHeight = parseFloat(modal.style.height);
            const targetTop = (documentHeight - currHeight) / 2;
            (function up() {
                currTop -= frameStep;
                if (currTop > targetTop) {
                    setTimeout(up, timeStep);
                    modal.style.top = `${currTop}px`;
                } else modal.style.top = `${targetTop}px`;
            })();
        }
    };

    const hide = function (modal) {
        setAnchor(modal.id);
        let currWidth = modal.offsetWidth;
        let currHeight = modal.offsetHeight;
        let currTop = modal.offsetTop;

        (function move() {
            currTop += frameStep;
            if (currTop + (currHeight / 2) <= CssStartTop) {
                setTimeout(move, timeStep);
                modal.style.top = `${currTop}px`;
            } else {
                modal.style.top = `${CssStartTop - (modal.offsetHeight / 2)}px`;
                shrink();
            }
        })();

        const shrink = function () {
            currHeight -= frameStep;
            currTop += (frameStep / 2);
            if (currHeight >= 0) {
                setTimeout(shrink, timeStep);
                modal.style.height = `${currHeight}px`;
                modal.style.top = `${currTop}px`;
            } else {
                modal.style.height = "0px";
                modal.style.top = `${CssStartTop}px`;
                width();
            }
        };

        const width = function () {
            modal.style.borderBottom = "none";
            (function short() {
                currWidth -= frameStep;
                if (currWidth > 0) {
                    setTimeout(short, timeStep);
                    modal.style.width = `${currWidth}px`;
                } else {
                    modal.style.width = "0px";
                    modal.style.border = "none";
                    markMenu(modal.id, false);
                }
            })();
        }
    };

    const swap = function (flip, flop) {
        markMenu(flip.id, false);
        markMenu(flop.id, true);
        flop.style.left = flip.style.left;
        flop.style.top = flip.style.top;
        flop.style.width = flip.style.width;
        const targetHeight = flop.scrollHeight <= modalMaxHeight ? flop.scrollHeight : modalMaxHeight;
        flop.style.height = flip.style.height;
        flop.style.border = flip.style.border;

        flip.style.width = "0px";
        flip.style.height = "0px";
        flip.style.border = "none";

        setLimits();
        let currHeight = flop.offsetHeight;
        let currTop = flop.offsetTop;
        const adjStep = targetHeight > currHeight ? frameStep : -frameStep;

        (function adjust() {
            currHeight += adjStep;
            currTop -= adjStep / 2;
            if (0 < adjStep && currHeight <= targetHeight || 0 > adjStep && currHeight >= targetHeight) {
                setTimeout(adjust, timeStep);
                flop.style.height = `${currHeight}px`;
                flop.style.top = `${currTop}px`
            } else {
                flop.style.height = `${targetHeight}px`;
                flop.style.top = `${currTop + targetHeight - currHeight}px`;
            }
        })();
    };

    return {
        show: show,
        hide: hide,
        swap: swap,
    }
};

const Mutagen = function () {

    const animator = Animator();
    let currModal = null;
    let prevModal = null;

    document.querySelectorAll(".no-js").forEach(function (e) {
        e.className = e.className.replace(/\bno-js\b/g, "");
    });

    const logger = function (e) {
        if (e.key === "Escape") window.location.hash = '';
        else if (e.key === ":") (function () {
        })(); //TODO: Add vim shortcuts. ;]
    };

    const mutate = function () {
        const target = document.querySelector(":target");
        //TODO: setMeta(target);
        setState(target);
        if (!currModal && prevModal) animator.hide(prevModal);
        else if (currModal && !prevModal) animator.show(currModal);
        else if (currModal !== prevModal) animator.swap(prevModal, currModal);
        prevModal = currModal;
    };

    const setState = function (target) {
        currModal = target ? target.closest(".modal") : null;
        document.querySelectorAll(".focused").forEach(function (e) {
            e.className = e.className.replace(/\bfocused\b/g, "");
        });
        if (target) target.className += (target === currModal) ? '' : "\bfocused";
    };

    // Listeners
    window.onhashchange = mutate;
    window.onkeyup = logger;

    // Triggers
    window.onhashchange(null);
};

window.onload = () => Mutagen();

