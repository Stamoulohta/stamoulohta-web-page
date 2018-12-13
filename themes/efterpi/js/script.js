let Animator = function () {

    const timeStep = 1;     // milliseconds
    const frameStep = 20;   // pixels

    const CssModalMaxHeight = getComputedStyle(document.body).getPropertyValue('--modal-max-height').trim().slice(0, -1);
    const CssModalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width').trim().slice(0, -1);
    let CssStartLeft = null;
    let CssStartTop = null;

    let documentHeight = null;
    let modalMaxHeight = null;
    let modalWidth = null;

    function setLimits() {
        documentHeight = document.body.clientHeight;
        modalMaxHeight = documentHeight * (CssModalMaxHeight / 100);
        modalWidth = document.body.clientWidth * (CssModalWidth / 100);
    }

    function setAnchor(id) {
        const navItemRect = document.getElementById(`menu${id}`).getBoundingClientRect();
        CssStartLeft = navItemRect.right;
        CssStartTop = navItemRect.top + 1;
    }

    function show(modal) {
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

        function height() {
            currHeight += frameStep;
            if (currHeight + CssStartTop >= documentHeight) grow();
            else if (currHeight < modal.scrollHeight && currHeight < modalMaxHeight) {
                setTimeout(height, timeStep);
                modal.style.height = `${currHeight}px`;
            } else {
                modal.style.height = `${modal.scrollHeight <= modalMaxHeight ? modal.scrollHeight : modalMaxHeight}px`;
                move();
            }
        }

        function grow() {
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
        }

        function move() {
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
    }

    function hide(modal) {
        // if(!modal) return;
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

        function shrink() {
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
        }

        function width() {
            modal.style.borderBottom = "none";
            (function short() {
                currWidth -= frameStep;
                if (currWidth > 0) {
                    setTimeout(short, timeStep);
                    modal.style.width = `${currWidth}px`;
                } else {
                    modal.style.width = "0px";
                    modal.style.border = "none";
                }
            })();
        }
    }

    function swap(flip, flop) {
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
        adjust();

        function adjust() {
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
        }
    }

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

    window.onhashchange = mutate;
    window.onkeyup = logger;
    window.onhashchange(null);

    function logger(e) {
        if (e.key === "Escape") window.location.hash = '';
        else if (e.key === ":") (function () {
        })(); //TODO: Add vim shortcuts. ;]
    }

    function mutate() {
        const target = document.querySelector(":target");
        //TODO: setMeta(target);
        setState(target);
        if (!currModal && prevModal) animator.hide(prevModal);
        else if (currModal && !prevModal) animator.show(currModal);
        else if (currModal !== prevModal) animator.swap(prevModal, currModal);
        prevModal = currModal;
    }

    function setState(target) {
        currModal = target ? target.closest(".modal") : null;

        document.querySelectorAll(".focused").forEach(function (e) {
            e.className = e.className.replace(/\bfocused\b/g, "");
        });
        if (target) target.className += (target === currModal) ? '' : "\bfocused";
    }
};

window.onload = () => Mutagen();

