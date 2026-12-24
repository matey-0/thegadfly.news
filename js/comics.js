(function () {
    'use strict';

    var root = document.getElementById('comics');
    if (!root) return;

    var reducedMotion = window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

    /* ----------------------------------------------------------
       Jump-nav: smooth in-page scroll and a live "current issue"
       highlight. The nav is one scrollable row on small screens, so
       the active chip is also nudged into view horizontally.
       ---------------------------------------------------------- */
    var nav = root.querySelector('.c-nav');
    var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
    var issues = Array.prototype.slice.call(root.querySelectorAll('.c-issue'));
    var linkByIssue = {};
    var activeLink = null;

    navLinks.forEach(function (link) {
        linkByIssue[link.getAttribute('href').slice(1)] = link;
    });

    function centerNavLink(link) {
        if (!nav || nav.scrollWidth <= nav.clientWidth + 1) return;
        var navRect = nav.getBoundingClientRect();
        var linkRect = link.getBoundingClientRect();
        var left = nav.scrollLeft
            + (linkRect.left - navRect.left)
            - (nav.clientWidth - linkRect.width) / 2;
        nav.scrollTo({
            left: Math.max(0, left),
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    }

    function setActiveLink(link) {
        if (!link || link === activeLink) return;
        activeLink = link;
        navLinks.forEach(function (item) {
            if (item === link) item.setAttribute('aria-current', 'location');
            else item.removeAttribute('aria-current');
        });
        centerNavLink(link);
    }

    /* Programmatic smooth scrolls pass over intermediate issues; keep the
       clicked chip current until the scroll settles instead of letting
       the spy ripple through every issue on the way. Cleared by scrollend
       (with a fallback timer) or as soon as the reader takes over. */
    var navLock = null;

    function releaseNavLock() {
        if (!navLock) return;
        window.clearTimeout(navLock.timer);
        navLock = null;
        updateActiveFromScroll();
    }

    function lockNav() {
        if (reducedMotion.matches) return;
        if (navLock) window.clearTimeout(navLock.timer);
        navLock = { timer: window.setTimeout(releaseNavLock, 800) };
    }

    function scrollToIssue(target) {
        var navHeight = nav ? nav.getBoundingClientRect().height : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 8;
        window.scrollTo({
            top: Math.max(0, top),
            behavior: reducedMotion.matches ? 'auto' : 'smooth'
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            var id = link.getAttribute('href').slice(1);
            var target = document.getElementById(id);
            if (!target) return;
            event.preventDefault();
            setActiveLink(link);
            lockNav();
            scrollToIssue(target);
            if (window.history && window.history.replaceState) {
                window.history.replaceState(null, '', '#' + id);
            }
        });
    });

    function updateActiveFromScroll() {
        if (navLock || !issues.length || !navLinks.length) return;
        var navHeight = nav ? nav.getBoundingClientRect().height : 0;
        var marker = navHeight + 32;
        var currentIssue = issues[0];

        issues.forEach(function (issue) {
            if (issue.getBoundingClientRect().top <= marker) currentIssue = issue;
        });

        /* At the very bottom the last issue may never cross the marker
           on short viewports, so make it current explicitly. */
        var doc = document.documentElement;
        if (window.innerHeight + window.pageYOffset >= doc.scrollHeight - 2) {
            currentIssue = issues[issues.length - 1];
        }

        setActiveLink(linkByIssue[currentIssue.id]);
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
            ticking = false;
            updateActiveFromScroll();
        });
    }, { passive: true });

    window.addEventListener('resize', updateActiveFromScroll);
    window.addEventListener('scrollend', releaseNavLock, { passive: true });
    window.addEventListener('wheel', releaseNavLock, { passive: true });
    window.addEventListener('touchstart', releaseNavLock, { passive: true });
    updateActiveFromScroll();

    /* ----------------------------------------------------------
       Lightbox
       ---------------------------------------------------------- */
    var panels = Array.prototype.slice.call(root.querySelectorAll('.c-panel-link'));
    var lightbox = document.getElementById('c-lightbox');
    if (!panels.length || !lightbox) return;

    var lbImg = document.getElementById('c-lb-img');
    var lbCap = document.getElementById('c-lb-caption');
    var lbCount = document.getElementById('c-lb-count');
    var closeBtn = document.getElementById('c-lb-close');
    var prevBtn = document.getElementById('c-lb-prev');
    var nextBtn = document.getElementById('c-lb-next');
    var current = -1;
    var lastFocus = null;
    var touchX = 0;
    var touchY = 0;
    var preloaded = {};

    /* The lightbox image is built on demand so the closed dialog never
       ships an empty or broken <img> to the page. It sits between the
       close button and the caption, matching the flex column order. */
    if (!lbImg) {
        lbImg = document.createElement('img');
        lbImg.id = 'c-lb-img';
        lbImg.alt = '';
        lightbox.insertBefore(lbImg, lbCap);
    }

    /* Warm the neighbouring full-size files so stepping through comics
       doesn't wait on the network (and the caption never outruns a
       blank frame). The panel images already share these URLs. */
    function preload(index) {
        if (panels.length < 2) return;
        var panel = panels[(index + panels.length) % panels.length];
        var src = panel.getAttribute('href');
        if (!src || preloaded[src]) return;
        var img = new Image();
        img.src = src;
        preloaded[src] = img;
    }

    function render() {
        var panel = panels[current];
        var src = panel.getAttribute('href');
        if (lbImg.getAttribute('src') !== src) lbImg.src = src;
        lbImg.alt = panel.querySelector('img').alt;

        /* built with textContent, not innerHTML — XSS-safe captions */
        var cap = document.createElement('strong');
        cap.textContent = panel.dataset.issue;
        lbCap.textContent = '';
        lbCap.appendChild(cap);
        if (panel.dataset.title) lbCap.appendChild(document.createTextNode(' — ' + panel.dataset.title));
        if (panel.dataset.artist) lbCap.appendChild(document.createTextNode(' — by ' + panel.dataset.artist));

        if (lbCount) lbCount.textContent = (current + 1) + ' / ' + panels.length;

        preload(current + 1);
        preload(current - 1);
    }

    function open(index) {
        current = index;
        lastFocus = panels[index];               /* focus returns to this panel on close */
        render();
        lightbox.removeAttribute('inert');
        lightbox.setAttribute('aria-hidden', 'false');
        lightbox.classList.add('open');
        document.body.classList.add('is-locked');
        closeBtn.focus();
    }

    function step(direction) {
        current = (current + direction + panels.length) % panels.length;  /* wraps */
        render();
    }

    function close() {
        if (!lightbox.classList.contains('open')) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        lightbox.setAttribute('inert', '');
        document.body.classList.remove('is-locked');
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    panels.forEach(function (panel, index) {
        panel.addEventListener('click', function (event) {
            event.preventDefault();               /* href = no-JS fallback */
            open(index);
        });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });

    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) close();   /* click the paper to close */
    });

    /* Horizontal swipe on touch screens. Vertical movement is left to the
       browser so a swipe can still scroll the caption if it needs to; a
       gesture that starts on a control button stays a button press. */
    lightbox.addEventListener('touchstart', function (event) {
        if (event.touches.length !== 1) return;
        if (event.target.closest && event.target.closest('.c-lb-btn')) return;
        touchX = event.touches[0].clientX;
        touchY = event.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (event) {
        if (!event.changedTouches.length) return;
        if (event.target.closest && event.target.closest('.c-lb-btn')) return;
        var dx = event.changedTouches[0].clientX - touchX;
        var dy = event.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            step(dx < 0 ? 1 : -1);
        }
    }, { passive: true });

    document.addEventListener('keydown', function (event) {
        if (!lightbox.classList.contains('open')) return;

        if (event.key === 'Escape') { close(); return; }
        if (event.key === 'ArrowLeft') { step(-1); return; }
        if (event.key === 'ArrowRight') { step(1); return; }

        if (event.key === 'Tab') {
            var focusable = [closeBtn, prevBtn, nextBtn];
            var index = focusable.indexOf(document.activeElement);
            if (index === -1) {
                event.preventDefault();
                focusable[event.shiftKey ? focusable.length - 1 : 0].focus();
                return;
            }
            event.preventDefault();
            var next = (index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
            focusable[next].focus();
        }
    });
})();
