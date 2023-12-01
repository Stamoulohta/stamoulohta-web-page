/*eslint no-use-before-define: "error"*/
/*eslint-env es6*/
"use strict";

const Mutagen = function () {

    document.querySelectorAll(".no-js")
        .forEach(e => e.className = e.className.replace(/\bno-js\b/g, ""));

    const projects = Array.from(document.querySelectorAll(".mdl-project"), n => {
        n.active = true;
        n.tags = n.firstElementChild.getAttribute('data-tags').split(' ');
        return n
    });

    const shrug = document.querySelector(".null");
    shrug.style.display = "none";

    let currModal = null;
    let prevModal = null;
    let inside = false;

    /**
     * Animates Modals and Content.
     */
    const animator = function () {

        const timeStep = 1;     // milliseconds
        const frameStep = 20;   // pixels

        const CssModalMaxHeight = getComputedStyle(document.body).getPropertyValue('--modal-max-height').trim();
        const CssModalWidth = getComputedStyle(document.body).getPropertyValue('--modal-width').trim();
        const CssModalMobileWidth = getComputedStyle(document.body).getPropertyValue('--modal-mobile-width').trim();
        const CssProjHeight = getComputedStyle(document.body).getPropertyValue('--proj-page-list-height').trim();
        let clientWidth = document.body.clientWidth;
        let mobile = false;
        let CssStartLeft = null;
        let CssStartTop = null;

        let documentHeight = null;
        let modalMaxHeight = null;
        let modalWidth = null;

        const setLimits = function () {
            documentHeight = document.body.clientHeight;
            modalMaxHeight = documentHeight * (parseInt(CssModalMaxHeight) / 100);
            modalWidth = mobile ? clientWidth * (parseInt(CssModalMobileWidth) / 100) : clientWidth * (parseInt(CssModalWidth) / 100);
        };

        const setAnchor = function (id) {
            const navItemRect = document.getElementById(`menu${id}`).getBoundingClientRect();
            CssStartLeft = mobile ? (clientWidth - modalWidth) / 2 : navItemRect.right;
            CssStartTop = navItemRect.top + 1;
        };

        const markMenu = function (mID, current) {
            const navItem = document.querySelector(`#menu${mID}`);
            if (current) navItem.className += " current";
            else navItem.className = navItem.className.replace(/\bcurrent\b/g, "");
        };

        const show = function (modal, target) {
            if (modal !== target) this.spot(target, false);
            markMenu(modal.id, true);
            setLimits();
            setAnchor(modal.id);
            modal.style.left = `${CssStartLeft}px`;
            modal.style.top = `${CssStartTop}px`;
            modal.style.borderTop = "solid white 1px";
            let currWidth = 0;
            let currHeight = 0;
            let currTop = CssStartTop;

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
                    } else {
                        modal.style.top = `${targetTop}px`;
                        modal.style.overflowY = "auto";
                    }
                })();
            };

            (function width() {
                currWidth += frameStep;
                if (currWidth < modalWidth) {
                    setTimeout(width, timeStep);
                    modal.style.width = `${currWidth}px`;
                } else {
                    modal.style.width = mobile ? CssModalMobileWidth : CssModalWidth;
                    modal.style.border = "solid white 1px";
                    height();
                }
            })();
        };

        const hide = function (modal) {
            setAnchor(modal.id);
            let currWidth = modal.offsetWidth;
            let currHeight = modal.offsetHeight;
            let currTop = modal.offsetTop;
            modal.style.overflowY = "hidden";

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
            };

            (function move() {
                currTop += frameStep;
                if (currTop + (currHeight / 2) <= CssStartTop) {
                    setTimeout(move, timeStep);
                    modal.style.top = `${currTop}px`;
                } else {
                    modal.style.top = `${CssStartTop - (modal.offsetHeight / 2)}px`;
                    shrink();
                }
            })()
        };

        const btnSet = function (modal = null) {
            const element = modal ? modal : document;
            const id = modal ? modal.id : "";
            element.querySelectorAll(".mdl-x").forEach(function (e) {
                e.href = `#${id}`;
                const sp = e.querySelector("span");
                if (mobile) sp.innerText = modal ? "<" : "x";
                else sp.innerText = modal ? "Back [ < ]" : "Close [ x ]";
            })
        };

        const adapt = function (modal, targetHeight) {
            let currHeight = modal.offsetHeight;
            let currTop = modal.offsetTop;
            const adjStep = targetHeight > currHeight ? frameStep : -frameStep;

            (function adjust() {
                currHeight += adjStep;
                currTop -= adjStep / 2;
                if (0 < adjStep && currHeight <= targetHeight || 0 > adjStep && currHeight >= targetHeight) {
                    setTimeout(adjust, timeStep);
                    modal.style.height = `${currHeight}px`;
                    modal.style.top = `${currTop}px`
                } else {
                    modal.style.height = `${targetHeight}px`;
                    modal.style.top = `${(documentHeight - targetHeight) / 2}px`;
                    modal.style.overflowY = "auto";
                }
            })();
        };

        const swap = function (flip, flop) {
            markMenu(flip.id, false);
            markMenu(flop.id, true);
            setLimits();
            flip.style.overflowY = "hidden";
            flop.style.left = flip.style.left;
            flop.style.top = flip.style.top;
            flop.style.width = flip.style.width;
            const targetHeight = flop.scrollHeight <= modalMaxHeight ? flop.scrollHeight : modalMaxHeight;
            flop.style.height = flip.style.height;
            flop.style.border = flip.style.border;

            flip.style.width = "0px";
            flip.style.height = "0px";
            flip.style.border = "none";

            adapt(flop, targetHeight);
        };

        const spot = function (target, animate = true) {
            if (target && !target.matches(".modal")) {
                const project = target.closest(".mdl-project");
                project.style.border = "none";
                document.querySelectorAll(".list-ctl").forEach(e => e.style.display = "none");
                projects.forEach(function (e) {
                    if (e !== project) e.style.display = 'none';
                    else {
                        e.querySelector(".proj-page").style.height = "auto";
                    }
                });
                const modal = project.closest(".modal");
                btnSet(modal);
                if (!animate) return;
                setLimits();
                modal.scrollTop = 0;
                const scrollHeight = project.scrollHeight + modal.querySelector(".mdl-head").scrollHeight;
                const targetHeight = scrollHeight <= modalMaxHeight ? scrollHeight : modalMaxHeight;
                adapt(modal, targetHeight);
            } else if (target) {
                setLimits();
                const targetHeight = target.scrollHeight <= modalMaxHeight ? target.scrollHeight : modalMaxHeight;
                adapt(target, targetHeight);
            }
        };

        const hasActiveNext = function (e) {
            return e.nextElementSibling ? e.nextElementSibling.active ? true : hasActiveNext(e.nextElementSibling) : false;
        };

        const list = function () {
            document.querySelectorAll(".list-ctl").forEach(e => e.style.display = "");
            projects.forEach(function (e) {
                e.style.display = e.active ? "" : "none";
                e.style.borderBottom = hasActiveNext(e) ? "1px solid white" : "none";
                if (mobile) e.querySelector(".proj-page").style.height = CssProjHeight; //TODO: e.querySelectorAll(".details").forEach( e => e.style.display = "none");
                else e.querySelector(".proj-page").style.height = CssProjHeight;
            });
            shrug.style.display = projects.some(p => p.active) ? "none" : "";
            btnSet();
            const modal = document.querySelector(':target');
            let targetHeight = Array.from(modal.querySelectorAll('.mdl-flex, .mdl-f')).reduce((acc, currElem) => acc + currElem.offsetHeight, 0) + 21; // .mdl-head -> 1.5rem == 21px
            targetHeight = targetHeight <= modalMaxHeight ? targetHeight : modalMaxHeight;
            adapt(modal, targetHeight);
        };

        const resizeAdjust = function () {
            clientWidth = document.body.clientWidth;
            mobile = clientWidth < 750;
            btnSet();
            if (!currModal) return;
            setLimits();
            setAnchor(currModal.id);
            currModal.style.left = `${CssStartLeft}px`;
            currModal.style.width = mobile ? CssModalMobileWidth : CssModalWidth;
        };
        resizeAdjust();

        let resizeTimer;
        window.onresize = _ => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                resizeAdjust();
            }, 150);
        };

        return {
            show: show,
            hide: hide,
            swap: swap,
            spot: spot,
            list: list,
        }
    }();

    /**
     * Validates Contact Form.
     */
    (function () {
        const regex = /\+?[\d .-]{11,}|(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;
        const textarea = document.getElementById("message");
        const result = document.getElementById("result");
        const address = document.getElementById("sender");
        const submit = document.getElementById("send");
        const span = submit.querySelector("span");
        let send = false;
        let contact = null;
        let current = null;

        const showResult = function () {
            textarea.style.display = "none";
            result.style.display = "block";
            span.innerText = "Reset [ < ]";
            send = true;
        };

        const reset = function () {
            result.style.display = "none";
            textarea.value = "";
            address.textContent = "null";
            textarea.style.display = "block";
            span.innerText = "Send message [ > ]";
            send = false;
        };

        textarea.onkeyup = function () {
            current = textarea.value.match(regex);

            if (current !== contact) {
                contact = current;
                address.textContent = contact ? contact[0] : "null";
            }
        };

        submit.onclick = function (e) {
            e.preventDefault();
            if (send) return reset();
            if (!contact){
                address.innerHTML = "<span class='red' >Please include a way for me to contact you.</span>";
                address.focus();
                if("vibrate" in navigator) window.navigator.vibrate([100, 50, 250]);
            } else fetch(submit.href, {
                method: "POST",
                body: JSON.stringify({message: textarea.value, sender: contact[0]}),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
                .then(response => response.json())
                .then(json => result.innerHTML = json.success ? "<h5 class='yel'>Your message has been send</h5>" : "<h5 class='red'>Message could not be send</h5>")
                .catch(error => result.innerHTML = `<h5 class='red'>${error}</h5>`)
                .finally(showResult);
        }
    })();

    /**
     * Filters Projects.
     */
    const shieve = function () {
        const modernBrowser = !!window.history.replaceState;
        const tglFilter = document.getElementById("tgl-filter");
        const filters = document.getElementById("filters");
        let topBarShowing = false;
        const currURL = modernBrowser ? new URL(window.location.href) : null;
        const or = document.getElementById('|');
        const and = document.getElementById('&');
        const not = document.getElementById('!');
        const clsActive = "active";

        let selectors = modernBrowser && currURL.hash === "#_projects" ? currURL.searchParams.getAll("selectors[]") : Array.from(document.querySelectorAll("menu#porglang > li.active, menu#platform > li.active"));
        let operators = {
            rel: modernBrowser && currURL.hash === "#_projects" ? currURL.searchParams.get('rel') ? currURL.searchParams.get('rel') : "or" : and.className === clsActive ? "and" : "or",
            not: modernBrowser && currURL.hash === "#_projects" ? currURL.searchParams.get('not') === "true" : not.className === clsActive
        };

        const setQuery = function () {
            if (!modernBrowser) {
                return;
            }
            currURL.href = window.location.href;
            ["rel", "not", "selectors[]"].forEach(arg => currURL.searchParams.delete(arg));
            if (operators.not) currURL.searchParams.set("not", "true");
            if (operators.rel === "and") currURL.searchParams.set("rel", "and");
            selectors.forEach(selector => currURL.searchParams.append("selectors[]", selector));
            window.history.replaceState(null, document.title, currURL);
        };

        const filter = function () {
            if (selectors.length !== 0) {
                projects.forEach(function (project) {
                    selectors.some(selector => {
                        project.active = project.tags.includes(selector) ^ operators.not;
                        return project.active ^ operators.rel === "and";
                    })
                });
            } else {
                projects.forEach(p => p.active = true);
            }
            animator.list();
        };

        const toggleOperator = function (selector) {
            switch (selector) {
                case not:
                    operators.not = !operators.not;
                    selector.className = operators.not ? clsActive : "";
                    return true;
                case and:
                    operators.rel = "and";
                    or.className = "";
                    selector.className = clsActive;
                    return true;
                case or :
                    operators.rel = "or";
                    and.className = "";
                    selector.className = clsActive;
                    return true;
            }
            return false;
        };

        const activate = function (selector) {
            selector.className = clsActive;
            selectors.push(selector.innerText);
        };

        const deactivate = function (selector) {
            selector.className = "";
            const i = selectors.indexOf(selector.innerText);
            if (i !== -1) selectors.splice(i, 1);
        };

        const toggle = function (selector) {
            selectors.includes(selector.innerText) ? deactivate(selector) : activate(selector)
        };

        const select = function (tag) {
            if (inside) {
                window.location.hash = "#_projects";
            }
            filtersBar(true, inside);
            const selector = document.getElementById(tag.target.innerText);
            if (!toggleOperator(selector)) toggle(selector);
            setQuery();
            filter();
        };

        const reset = function () {
            selectors.forEach((selector) => document.getElementById(selector).className = "");
            or.className = clsActive;
            and.className = not.className = "";
            selectors = [];
            operators.not = false;
            operators.rel = "or";
            setQuery();
            filter();
        };

        /** Removes ugly separators when filters span more than one line. */
        const separate = function () {
            document.querySelectorAll(".filter-div").forEach(e => {
                // FIXME: offsetTop breaks during width animations. Only occurs when filters are triggered by url query.
                e.style.display = e.previousElementSibling.offsetTop === e.nextElementSibling.offsetTop ? "inline" : "none";
            });
        };

        const filtersBar = function (show = !topBarShowing, immediate = false) {
            if (show) {
                separate();
                tglFilter.className = "blk active";
                filters.style.height = immediate ? "auto" : `${filters.scrollHeight}px`;
            } else {
                reset();
                setTimeout(() => {
                    tglFilter.className = "blk"
                }, filters.style.height === "auto" ? 0 : 500);
                filters.style.height = "0";
            }
            topBarShowing = show;
        };

        if (window.location.hash === "#_projects") {
            (function () {
                selectors.forEach(selector => document.getElementById(selector).className = clsActive);
                or.className = operators.rel === "or" ? clsActive : "";
                and.className = operators.rel === "and" ? clsActive : "";
                not.className = operators.not ? clsActive : "";
                setQuery();
                if (selectors.length === 0) {
                    return;
                }
                filtersBar(true, true);
                filter();
            })();
        }

        document.querySelectorAll(".tag-menu > li, .mdl-f li").forEach(e => {
            e.addEventListener('mousedown', e => e.preventDefault(), false);
            e.onclick = select;
        });
        tglFilter.onclick = () => filtersBar();

    };

    /* Listeners */

    /**
     * Mutate
     */
    window.onhashchange = () => {
        const target = document.querySelector(":target");
        if (inside) animator.list();
        inside = target && target.matches(".proj-page");
        //TODO: setMeta(target);
        currModal = target ? target.closest(".modal") : null;
        if (!currModal && prevModal) animator.hide(prevModal);
        else if (currModal && !prevModal) animator.show(currModal, target);
        else if (currModal !== prevModal) animator.swap(prevModal, currModal);
        else animator.spot(target);
        prevModal = currModal;
    };

    window.onkeyup = e => {
        if (e.key === "Escape") {
            if (inside) window.history.back();
            else window.location.hash = '#'
        }
    };

    shieve();
    /* Triggers */
    if (window.location.hash) window.onhashchange(null);
    else window.location.hash = "#_about";
};

window.onload = Mutagen;
