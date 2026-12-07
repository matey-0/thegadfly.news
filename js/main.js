// BurgerJS
(function () {
    'use strict';

    var hamburgerButton = document.querySelector('.hamburger-menu');
    var mainNav = document.querySelector('.main-nav');
    if (!hamburgerButton || !mainNav) return;

    function setOpen(open) {
        mainNav.classList.toggle('active', open);
        hamburgerButton.setAttribute('aria-expanded', String(open));
    }

    hamburgerButton.addEventListener('click', function (event) {
        event.stopPropagation();
        setOpen(!mainNav.classList.contains('active'));
    });

    mainNav.addEventListener('click', function (event) {
        if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('click', function (event) {
        if (!mainNav.classList.contains('active')) return;
        if (mainNav.contains(event.target) || hamburgerButton.contains(event.target)) return;
        setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' || !mainNav.classList.contains('active')) return;
        setOpen(false);
        hamburgerButton.focus();
    });

    // Close the menu when a rotation or resize makes it unnecessary.
    // Keep this in sync with the inline-nav breakpoint in css/style.css.
    var desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    function handleViewportChange(event) {
        if (event.matches) setOpen(false);
    }
    if (desktop.addEventListener) {
        desktop.addEventListener('change', handleViewportChange);
    } else {
        desktop.addListener(handleViewportChange);
    }
})();


// vimJS
(function () {
    'use strict';

    var VERTICAL_STEP = 80;
    var HORIZONTAL_STEP = 60;
    var lastG = 0;

    document.addEventListener('keydown', function (event) {
        if (event.ctrlKey || event.metaKey || event.altKey) return;

        var active = document.activeElement;
        if (!active) return;
        var tag = active.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable) return;

        var halfPage = window.innerHeight / 2;

        switch (event.key) {
            case 'j': window.scrollBy({ top: VERTICAL_STEP }); break;
            case 'k': window.scrollBy({ top: -VERTICAL_STEP }); break;
            case 'h': window.scrollBy({ left: -HORIZONTAL_STEP }); break;
            case 'l': window.scrollBy({ left: HORIZONTAL_STEP }); break;
            case 'd': window.scrollBy({ top: halfPage }); break;
            case 'u': window.scrollBy({ top: -halfPage }); break;
            case 'G': window.scrollTo({ top: document.documentElement.scrollHeight }); break;
            case 'g':
                if (Date.now() - lastG < 600) {
                    window.scrollTo({ top: 0 });
                    lastG = 0;
                } else {
                    lastG = Date.now();
                }
                break;
            default:
                lastG = 0;
        }
    });
})();

