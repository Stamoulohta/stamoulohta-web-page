let Animator = function () {

    const timeStep = 1;     // milliseconds
    const frameStep = 20;   // pixels

    const CssModalMaxHeight = getComputedStyle(document.body).getPropertyValue('--modal-max-height').trim().slice(0, -1);
    const CssModalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width').trim().slice(0, -1);
    const CssStartLeft = 300;
    const CssStartTop = 500;

    let documentHeight = null;
    let modalMaxHeight = null;
    let modalWidth = null;

    function setLimits() {
        documentHeight = document.body.clientHeight;
        modalMaxHeight = documentHeight * (CssModalMaxHeight / 100);
        const documentWidth = document.body.clientWidth;
        modalWidth = documentWidth * (CssModalWidth / 100);
    }

    function show(modal) {
        setLimits();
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
            })()
        }
    }

    function hide(modal) {
        if (!modal) return;
    }

    function swap(flip, flop) {
    }

    return {
        show: show,
        hide: hide,
        swap: swap,
    }
};

let Mutagen = function () {

    let currModal = null;
    let prevModal = null;
    let animator = Animator();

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
        let target = document.querySelector(":target");
        //TODO: setMeta(target);
        setState(target);
        if (!currModal) animator.hide(prevModal);
        else if (!prevModal) animator.show(currModal);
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

