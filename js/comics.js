(function () {
    'use strict';

    var root = document.getElementById('comics');
    if (!root) return;

    var panels = Array.prototype.slice.call(root.querySelectorAll('.c-panel-link'));
    if (!panels.length) return;

    var lightbox = document.getElementById('c-lightbox');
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

    function render() {
        var panel = panels[current];
        lbImg.src = panel.getAttribute('href');
        lbImg.alt = panel.querySelector('img').alt;

        /* built with textContent, not innerHTML — XSS-safe captions */
        var cap = document.createElement('strong');
        cap.textContent = panel.dataset.issue;
        lbCap.textContent = '';
        lbCap.appendChild(cap);
        if (panel.dataset.title) lbCap.appendChild(document.createTextNode(' — ' + panel.dataset.title));
        if (panel.dataset.artist) lbCap.appendChild(document.createTextNode(' — by ' + panel.dataset.artist));

        if (lbCount) lbCount.textContent = (current + 1) + ' / ' + panels.length;
    }

    function open(index) {
        current = index;
        lastFocus = document.activeElement;
        render();
        lightbox.hidden = false;
        lightbox.classList.add('open');
        document.body.classList.add('is-locked');
        closeBtn.focus();
    }

    function step(direction) {
        current = (current + direction + panels.length) % panels.length;  /* wraps */
        render();
    }

    function close() {
        lightbox.classList.remove('open');
        lightbox.hidden = true;
        lbImg.removeAttribute('src');
        document.body.classList.remove('is-locked');
        if (lastFocus) lastFocus.focus();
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
        if (event.target === lightbox) close();   /* click the fog to close */
    });

    /* Horizontal swipe on touch screens. Vertical movement is left to the
       browser so a swipe can still scroll the caption if it needs to. */
    lightbox.addEventListener('touchstart', function (event) {
        if (event.touches.length !== 1) return;
        touchX = event.touches[0].clientX;
        touchY = event.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (event) {
        if (!event.changedTouches.length) return;
        var dx = event.changedTouches[0].clientX - touchX;
        var dy = event.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            step(dx < 0 ? 1 : -1);
        }
    }, { passive: true });

    document.addEventListener('keydown', function (event) {
        if (lightbox.hidden) return;

        if (event.key === 'Escape') close();
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);

        if (event.key === 'Tab') {
            var focusable = [closeBtn, prevBtn, nextBtn];
            var index = focusable.indexOf(document.activeElement);
            if (index === -1) return;
            event.preventDefault();
            var next = (index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
            focusable[next].focus();
        }
    });
})();
