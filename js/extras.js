(function () {
    'use strict';

    var extras = document.getElementById('extras');
    if (!extras) return;

    var bugImgSrc = extras.getAttribute('data-bug-src');
    if (!bugImgSrc) return;

    /* ---- BUG MINIGAME ---- */
    var fliesKilled = 0;
    var currentFlyCount = 0;

    function maxFlies() {
        return fliesKilled >= 10 ? 4 : 2;
    }

    function isHostile() {
        return fliesKilled >= 10;
    }

    function pageMetrics() {
        var rect = extras.getBoundingClientRect();
        return {
            width: extras.clientWidth,
            height: rect.height,
            visibleTop: Math.max(0, -rect.top),
            visibleBottom: Math.min(rect.height, -rect.top + window.innerHeight)
        };
    }

    /* Spawn inside the part of the page the reader can actually see,
       not somewhere in the middle of a very tall mobile page. */
    function randomPos(padX, padY) {
        var m = pageMetrics();
        var maxX = Math.max(0, m.width - padX);
        var top = Math.min(m.visibleTop, Math.max(0, m.visibleBottom - padY));
        var bottom = Math.max(top, m.visibleBottom - padY);
        return {
            x: Math.random() * maxX,
            y: top + Math.random() * (bottom - top)
        };
    }

    function spawnFly() {
        if (currentFlyCount >= maxFlies()) return;
        currentFlyCount++;

        var bug = document.createElement('img');
        bug.className = 'x-bug';
        bug.src = bugImgSrc;
        bug.alt = 'A loose gadfly.';
        bug.draggable = false;

        var pos = randomPos(60, 60);
        bug.style.left = pos.x + 'px';
        bug.style.top = pos.y + 'px';

        var isErratic = fliesKilled >= 8;
        var erraticMove = null;

        if (isErratic) {
            bug.classList.add('x-erratic');
            erraticMove = setInterval(function () {
                if (dragging || bug.classList.contains('x-dead') ||
                    bug.classList.contains('x-dead-prep')) {
                    return;
                }
                var next = randomPos(60, 60);
                bug.style.left = next.x + 'px';
                bug.style.top = next.y + 'px';
            }, 800);
        }

        extras.appendChild(bug);

        /* Drag & tap logic. Pointer events cover mouse, touch, and pen. */
        var dragging = false;
        var isDrag = false;
        var pointerId = null;
        var startX = 0;
        var startY = 0;
        var offX = 0;
        var offY = 0;

        function start(event) {
            if (bug.classList.contains('x-dead')) return;
            if (event.button !== undefined && event.button !== 0) return;

            dragging = true;
            isDrag = false;
            pointerId = event.pointerId;

            var box = bug.getBoundingClientRect();
            startX = event.clientX;
            startY = event.clientY;
            offX = event.clientX - box.left;
            offY = event.clientY - box.top;

            bug.style.animation = 'none';
            if (isErratic) bug.style.transition = 'none';

            if (bug.setPointerCapture) {
                bug.setPointerCapture(event.pointerId);
            }
            event.preventDefault();
        }

        function move(event) {
            if (!dragging || event.pointerId !== pointerId ||
                bug.classList.contains('x-dead')) {
                return;
            }

            if (Math.abs(event.clientX - startX) > 5 ||
                Math.abs(event.clientY - startY) > 5) {
                isDrag = true;
            }

            var bounds = extras.getBoundingClientRect();
            var maxX = Math.max(0, extras.clientWidth - bug.offsetWidth);
            var maxY = Math.max(0, bounds.height - bug.offsetHeight);
            var x = Math.max(0, Math.min(event.clientX - bounds.left - offX, maxX));
            var y = Math.max(0, Math.min(event.clientY - bounds.top - offY, maxY));

            bug.style.left = x + 'px';
            bug.style.top = y + 'px';
        }

        function end(event) {
            if (!dragging || event.pointerId !== pointerId ||
                bug.classList.contains('x-dead')) {
                return;
            }

            dragging = false;
            pointerId = null;

            if (bug.releasePointerCapture) {
                try {
                    bug.releasePointerCapture(event.pointerId);
                } catch (error) {
                    /* the pointer may already be gone */
                }
            }

            if (!isDrag) {
                triggerSwat(bug);
            } else {
                bug.style.animation = '';
                bug.style.transition = '';
            }
        }

        function cancel(event) {
            if (event.pointerId !== pointerId) return;
            dragging = false;
            pointerId = null;
            bug.style.animation = '';
            bug.style.transition = '';
        }

        bug.addEventListener('pointerdown', start);
        bug.addEventListener('pointermove', move);
        bug.addEventListener('pointerup', end);
        bug.addEventListener('pointercancel', cancel);

        /* Remove this fly's timers when it is gone. */
        bug._cleanup = function () {
            if (erraticMove) clearInterval(erraticMove);
            bug.removeEventListener('pointerdown', start);
            bug.removeEventListener('pointermove', move);
            bug.removeEventListener('pointerup', end);
            bug.removeEventListener('pointercancel', cancel);
        };
    }

    function spawnSwatter(bug, hit) {
        var box = bug.getBoundingClientRect();
        var page = extras.getBoundingClientRect();

        var swatter = document.createElement('div');
        swatter.className = 'x-swatter ' + (hit ? 'hit' : 'miss');
        swatter.innerHTML = '<div class="x-swatter-head"></div><div class="x-swatter-handle"></div>';

        var left = Math.max(0, Math.min(box.left - page.left + 8, extras.clientWidth - 64));
        var top = Math.max(0, box.top - page.top - 85);
        swatter.style.left = left + 'px';
        swatter.style.top = top + 'px';
        extras.appendChild(swatter);

        setTimeout(function () {
            swatter.remove();
        }, 750);

        return { x: box.left - page.left, y: box.top - page.top };
    }

    function leaveSplat(x, y) {
        var page = extras.getBoundingClientRect();
        var splat = document.createElement('div');
        splat.className = 'x-splat';
        splat.style.left = Math.max(0, Math.min(x + 4, extras.clientWidth - 36)) + 'px';
        splat.style.top = Math.max(0, Math.min(y + 4, page.height - 36)) + 'px';
        extras.appendChild(splat);

        requestAnimationFrame(function () {
            splat.classList.add('fading');
        });
        setTimeout(function () {
            splat.remove();
        }, 6500);
    }

    function triggerSwat(bug) {
        /* hostile flies dodge 35% of swats */
        if (bug.classList.contains('x-erratic') && Math.random() < 0.35) {
            spawnSwatter(bug, false);
            var escape = randomPos(60, 60);   /* fly bolts */
            bug.style.left = escape.x + 'px';
            bug.style.top = escape.y + 'px';
            return;
        }

        bug.classList.add('x-dead-prep');
        var impact = spawnSwatter(bug, true);

        setTimeout(function () {
            var page = extras.getBoundingClientRect();
            var visibleBottom = Math.min(page.height, -page.top + window.innerHeight);

            bug.classList.remove('x-dead-prep');
            bug.classList.remove('x-erratic');
            bug.classList.add('x-dead');
            bug.style.top = Math.max(0, visibleBottom - bug.offsetHeight - 10) + 'px';

            leaveSplat(impact.x, impact.y);

            /* page shake */
            extras.classList.add('shaking');
            setTimeout(function () {
                extras.classList.remove('shaking');
            }, 200);

            if (bug._cleanup) bug._cleanup();
            currentFlyCount--;
            fliesKilled++;

            /* corpse fades away after lying there a while */
            setTimeout(function () {
                bug.classList.add('x-fading');
                setTimeout(function () {
                    bug.remove();
                }, 1200);
            }, 7000);
        }, 300);   /* synced to the whack at ~50% of the 0.6s swing */
    }

    spawnFly();

    /* hostile swarm actually spawns faster now (comparison was inverted) */
    setInterval(function () {
        if (document.hidden) return;
        var spawnChance = isHostile() ? 0.7 : 0.4;
        if (Math.random() < spawnChance) spawnFly();
    }, 2000);
})();
