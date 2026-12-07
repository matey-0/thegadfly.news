(function () {
    'use strict';

    var extras = document.getElementById('extras');
    if (!extras) return;

    var bugImgSrc = extras.getAttribute('data-bug-src');
    if (!bugImgSrc) return;

    /* ---- BUG MINIGAME ---- */
    var ERRATIC_AT = 8;      /* flies start darting around */
    var HOSTILE_AT = 10;     /* cap rises, spawn rate rises, flies may dodge */
    var SWAT_RADIUS = 64;    /* a swat catches every fly within this of the tapped fly */

    var fliesKilled = 0;
    var currentFlyCount = 0;

    function maxFlies() {
        return fliesKilled >= HOSTILE_AT ? 4 : 2;
    }

    function isHostile() {
        return fliesKilled >= HOSTILE_AT;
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

    /* Erratic flies dart to a nearby waypoint rather than teleporting
       across the page. scale widens the dart (used by the dodge). */
    function wanderPos(bug, scale) {
        scale = scale || 1;
        var m = pageMetrics();
        var maxX = Math.max(0, m.width - 60);
        var minY = Math.min(m.visibleTop, Math.max(0, m.visibleBottom - 60));
        var maxY = Math.max(minY, m.visibleBottom - 60);

        var nx = parseFloat(bug.style.left) || 0;
        var ny = parseFloat(bug.style.top) || 0;
        nx += (Math.random() - 0.5) * 360 * scale;
        ny += (Math.random() - 0.5) * 240 * scale;

        return {
            x: Math.max(0, Math.min(nx, maxX)),
            y: Math.max(minY, Math.min(ny, maxY))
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

        var isErratic = fliesKilled >= ERRATIC_AT;
        var erraticMove = null;

        if (isErratic) {
            bug.classList.add('x-erratic');
            erraticMove = setInterval(function () {
                if (dragging || bug.classList.contains('x-dead') ||
                    bug.classList.contains('x-dead-prep')) {
                    return;
                }
                var next = wanderPos(bug);
                bug.style.left = next.x + 'px';
                bug.style.top = next.y + 'px';
            }, 650);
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

            /* always hand control back to the stylesheet — leaving inline
               'none' in place makes erratic flies snap instead of glide */
            bug.style.animation = '';
            bug.style.transition = '';

            if (!isDrag) {
                triggerSwat(bug);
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

    /* every splat is its own little accident: an irregular blob
       with a darker core and random satellite droplets */
    function buildSplatSVG() {
        var c = 60;   /* viewBox centre */
        var n = 9 + Math.floor(Math.random() * 3);          /* 9–11 lobes */
        var base = 22 + Math.random() * 8;
        var pts = [];
        for (var i = 0; i < n; i++) {
            var angle = (Math.PI * 2 * i) / n;
            var r = base * (0.72 + Math.random() * 0.55);
            pts.push([c + Math.cos(angle) * r, c + Math.sin(angle) * r]);
        }

        /* smooth closed curve through the lobe points */
        var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
        var start = mid(pts[n - 1], pts[0]);
        var d = 'M ' + start[0].toFixed(1) + ' ' + start[1].toFixed(1);
        for (var j = 0; j < n; j++) {
            var p = pts[j], m = mid(p, pts[(j + 1) % n]);
            d += ' Q ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)
               + ' ' + m[0].toFixed(1) + ' ' + m[1].toFixed(1);
        }
        d += ' Z';

        var parts = ['<path d="' + d + '" fill="rgba(9,70,29,0.75)"/>'];
        parts.push('<circle cx="' + c + '" cy="' + c + '" r="' + (base * 0.45).toFixed(1) +
                   '" fill="rgba(9,70,29,0.5)"/>');

        var drops = 5 + Math.floor(Math.random() * 4);
        for (var k = 0; k < drops; k++) {
            var a = Math.random() * Math.PI * 2;
            var dist = Math.min(base * (0.9 + Math.random() * 1.15), 48);
            var r = 1.2 + Math.random() * 3.4;
            parts.push('<circle cx="' + (c + Math.cos(a) * dist).toFixed(1) +
                       '" cy="' + (c + Math.sin(a) * dist).toFixed(1) +
                       '" r="' + r.toFixed(1) +
                       '" fill="rgba(9,70,29,' + (0.5 + Math.random() * 0.3).toFixed(2) + ')"/>');
        }

        return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
               parts.join('') + '</svg>';
    }

    function leaveSplat(x, y) {
        var page = extras.getBoundingClientRect();
        var size = 56 + Math.random() * 28;   /* 56–84px */
        var cx = x + 23;                      /* centre on the fly, not its corner */
        var cy = y + 23;

        var splat = document.createElement('div');
        splat.className = 'x-splat';
        splat.style.width = size + 'px';
        splat.style.height = size + 'px';
        splat.style.left = Math.max(0, Math.min(cx - size / 2, extras.clientWidth - size)) + 'px';
        splat.style.top = Math.max(0, Math.min(cy - size / 2, page.height - size)) + 'px';
        splat.innerHTML = buildSplatSVG();
        extras.appendChild(splat);

        /* commit the initial style before fading, or the transition has
           no start value and the splat is born already faded */
        void splat.offsetWidth;

        /* fade toward a permanent stain; the element is kept for good */
        requestAnimationFrame(function () {
            splat.classList.add('fading');
        });
    }

    function liveFlies() {
        var flies = extras.querySelectorAll('.x-bug');
        var out = [];
        for (var i = 0; i < flies.length; i++) {
            var f = flies[i];
            if (f.classList.contains('x-dead') ||
                f.classList.contains('x-dead-prep')) {
                continue;
            }
            out.push(f);
        }
        return out;
    }

    /* Bugs are direct children of .extras (position: relative),
       so offsetLeft/offsetTop are already in page coordinates. */
    function centreOf(bug) {
        return {
            x: bug.offsetLeft + bug.offsetWidth / 2,
            y: bug.offsetTop + bug.offsetHeight / 2
        };
    }

    function killFly(bug) {
        var impact = { x: bug.offsetLeft, y: bug.offsetTop };
        bug.classList.add('x-dead-prep');

        setTimeout(function () {
            var page = extras.getBoundingClientRect();
            var floor = Math.max(0, page.height - bug.offsetHeight - 6);

            bug.classList.remove('x-dead-prep');
            bug.classList.remove('x-erratic');

            /* rare: smooshed flat where it died; usually: crumples and falls */
            var smooshed = Math.random() < 0.08;
            var rot = smooshed
                ? (Math.random() * 60 - 30)       /* slight tilt, stepped-on look */
                : (Math.random() * 360 - 180);    /* full random tumble */
            bug.style.setProperty('--dead-rot', rot.toFixed(0) + 'deg');
            bug.style.setProperty('--dead-sx', (1.1 + Math.random() * 0.6).toFixed(2));
            bug.style.setProperty('--dead-sy', (0.2 + Math.random() * 0.25).toFixed(2));

            if (smooshed) {
                bug.classList.add('x-dead', 'x-smooshed');
            } else {
                bug.classList.add('x-dead', 'x-fall');
                bug.style.top = floor + 'px';
            }

            leaveSplat(impact.x, impact.y);

            if (bug._cleanup) bug._cleanup();
            currentFlyCount--;
            fliesKilled++;

            /* pinned corpses stay for good; fallen ones fade away */
            if (!smooshed) {
                setTimeout(function () {
                    bug.classList.add('x-fading');
                    setTimeout(function () {
                        bug.remove();
                    }, 1200);
                }, 7000);
            }
        }, 300);   /* synced to the whack at ~50% of the 0.6s swing */
    }

    function triggerSwat(bug) {
        var origin = centreOf(bug);

        /* the swat covers an area — catch every fly near the tapped one */
        var victims = liveFlies().filter(function (other) {
            var c = centreOf(other);
            var dx = c.x - origin.x;
            var dy = c.y - origin.y;
            return Math.sqrt(dx * dx + dy * dy) <= SWAT_RADIUS;
        });

        /* position the swatter before any fly bolts */
        var dodging = [];
        var caught = [];
        victims.forEach(function (victim) {
            /* hostile flies dodge 35% of swats, each rolling its own */
            if (victim.classList.contains('x-erratic') && Math.random() < 0.35) {
                dodging.push(victim);
            } else {
                caught.push(victim);
            }
        });

        spawnSwatter(bug, caught.length > 0);

        dodging.forEach(function (victim) {
            var escape = wanderPos(victim, 2);   /* fly bolts */
            victim.style.left = escape.x + 'px';
            victim.style.top = escape.y + 'px';
        });

        caught.forEach(killFly);

        if (caught.length > 0) {
            setTimeout(function () {
                extras.classList.add('shaking');
                setTimeout(function () {
                    extras.classList.remove('shaking');
                }, 200);
            }, 300);   /* shake lands with the whack */
        }
    }

    spawnFly();

    /* hostile swarm actually spawns faster now (comparison was inverted) */
    setInterval(function () {
        if (document.hidden) return;
        var spawnChance = isHostile() ? 0.7 : 0.4;
        if (Math.random() < spawnChance) spawnFly();
    }, 2000);
})();
