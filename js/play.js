/* ==========================================================
   Site-wide playful anti-UI interactions
   Adds tactile, slightly mischievous life to existing page
   elements (mascot antics, dodgy footer jump button, loose
   letterpress headings, pokeable portraits, and a stubborn
   "Coming Soon" card) without touching copy or blocking real
   navigation on keyboard or touch devices.
   ========================================================== */
(function () {
    'use strict';

    var reducedMotion = window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

    function canAnimate() {
        return !reducedMotion.matches;
    }

    /* ----------------------------------------------------------
       1. Lively Gadfly mascot (hero, coming-soon, and footer)
       Subtly dodges lingering cursors and performs escalating
       buzz-spins / flight loops when clicked.
       ---------------------------------------------------------- */
    var mascots = document.querySelectorAll('.hero-mascot, .error-page .error-image, .footer-mascot');
    mascots.forEach(function (mascot) {
        var clicks = 0;
        var dodgeTimer = 0;

        mascot.classList.add('is-playful');

        mascot.addEventListener('mouseenter', function () {
            if (!canAnimate()) return;
            window.clearTimeout(dodgeTimer);
            /* Scoot slightly left or right like a skittish bug. */
            var shift = (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 18);
            var tilt = (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 9);
            mascot.style.setProperty('--bug-x', shift.toFixed(1) + 'px');
            mascot.style.setProperty('--bug-rot', tilt.toFixed(1) + 'deg');
            mascot.classList.add('is-skittish');
        });

        mascot.addEventListener('mouseleave', function () {
            window.clearTimeout(dodgeTimer);
            dodgeTimer = window.setTimeout(function () {
                mascot.classList.remove('is-skittish');
                mascot.style.removeProperty('--bug-x');
                mascot.style.removeProperty('--bug-rot');
            }, 350);
        });

        mascot.addEventListener('click', function () {
            if (!canAnimate()) return;
            clicks += 1;
            mascot.classList.remove('is-buzzing', 'is-looping');
            /* Force reflow so repeated clicks retrigger the animation cleanly. */
            void mascot.offsetWidth;
            if (clicks % 3 === 0) {
                mascot.classList.add('is-looping');
            } else {
                mascot.classList.add('is-buzzing');
            }
        });

        mascot.addEventListener('animationend', function () {
            mascot.classList.remove('is-buzzing', 'is-looping');
        });
    });

    /* ----------------------------------------------------------
       2. Anti-UI "Jump To Top" button (desktop pointer only)
       Plays hard-to-get by scooting sideways the first two times
       a mouse approaches it, then surrenders cleanly on try #3.
       Keyboard focus and touch taps always work on the first try.
       ---------------------------------------------------------- */
    var jumpBtn = document.querySelector('.footer-jump');
    if (jumpBtn && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        var dodges = 0;
        var offsets = ['-72px', '58px', '0px'];

        jumpBtn.addEventListener('mouseenter', function () {
            if (!canAnimate() || dodges >= 2) return;
            jumpBtn.style.setProperty('--jump-dodge', offsets[dodges]);
            dodges += 1;
        });

        jumpBtn.addEventListener('click', function () {
            dodges = 0;
            jumpBtn.style.setProperty('--jump-dodge', '0px');
        });
    }

    /* ----------------------------------------------------------
       3. Loose metal letterpress headings
       Clicking a page's main heading jumbles its letters slightly
       at mismatched angles (like unlocked lead type); every 4th
       click snaps them neatly back into line.
       ---------------------------------------------------------- */
    var mainHeading = document.querySelector('.hero-section h1, .error-page .error-code');
    if (mainHeading && !mainHeading.querySelector('a')) {
        var rawText = mainHeading.textContent;
        var jumbleCount = 0;
        var letters = [];

        mainHeading.textContent = '';
        for (var i = 0; i < rawText.length; i++) {
            var ch = rawText[i];
            if (ch === ' ') {
                mainHeading.appendChild(document.createTextNode(' '));
            } else {
                var span = document.createElement('span');
                span.className = 'play-letter';
                span.textContent = ch;
                mainHeading.appendChild(span);
                letters.push(span);
            }
        }

        mainHeading.classList.add('is-playful');
        mainHeading.addEventListener('click', function () {
            if (!canAnimate()) return;
            jumbleCount += 1;
            var reset = jumbleCount % 4 === 0;
            letters.forEach(function (el) {
                if (reset) {
                    el.style.removeProperty('--ch-rot');
                    el.style.removeProperty('--ch-y');
                } else {
                    var rot = ((Math.random() - 0.5) * 18).toFixed(1) + 'deg';
                    var dy = ((Math.random() - 0.5) * 7).toFixed(1) + 'px';
                    el.style.setProperty('--ch-rot', rot);
                    el.style.setProperty('--ch-y', dy);
                }
            });
        });
    }

    /* ----------------------------------------------------------
       4. Stubborn "Coming Soon" issue card
       Clicking it triggers a cheeky refusal wobble.
       ---------------------------------------------------------- */
    var comingSoonCards = document.querySelectorAll('.issue-card.coming-soon');
    comingSoonCards.forEach(function (card) {
        card.addEventListener('click', function () {
            if (!canAnimate()) return;
            card.classList.remove('is-shaking');
            void card.offsetWidth;
            card.classList.add('is-shaking');
        });
        card.addEventListener('animationend', function () {
            card.classList.remove('is-shaking');
        });
    });

    /* ----------------------------------------------------------
       5. Pokeable author portraits
       Clicking an author's square portrait gives it a playful
       barrel-spin / wobble without affecting their name link.
       ---------------------------------------------------------- */
    var portraits = document.querySelectorAll('.author-image');
    portraits.forEach(function (img) {
        img.classList.add('is-playful');
        img.addEventListener('click', function () {
            if (!canAnimate()) return;
            img.classList.remove('is-spinning');
            void img.offsetWidth;
            img.classList.add('is-spinning');
        });
        img.addEventListener('animationend', function () {
            img.classList.remove('is-spinning');
        });
    });
})();

