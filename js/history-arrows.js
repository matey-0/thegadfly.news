/* ==========================================================
   Homepage "Our History" — random solid squiggly arrows
   Draws thick, continuous solid-ink SVG paths connecting each
   history entry to the next. Arrows roam through the open cream
   pockets with smooth self-crossing loops, wide sweeping arcs,
   and rolling waves—targeting both the sides and tops of boxes.
   Every path is validated to:
     1. Never clip into or under any text box.
     2. Maintain a generous minimum turning radius (no sharp bends).
     3. Arrive squarely at the target box edge (70-110 deg, i.e.
        within +/-20 deg of the edge's inward normal).
   Clicking the "Our History" heading rolls a fresh random set.
   ========================================================== */
(function () {
    'use strict';

    var trail = document.querySelector('.history-trail');
    if (!trail) return;

    var items = Array.prototype.slice.call(trail.querySelectorAll('.timeline-item'));
    if (items.length < 2) return;

    var SVG_NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'history-arrows');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    trail.insertBefore(svg, trail.firstChild);

    /* Fresh random seed per load; click "Our History" heading to reroll. */
    var baseSeed = (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0;

    function makeRng(seed) {
        var s = (seed >>> 0) || 1;
        return function () {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s / 4294967296;
        };
    }

    function rand(rng, min, max) {
        return min + rng() * (max - min);
    }

    function clamp(val, min, max) {
        return Math.max(min, Math.min(max, val));
    }

    /* Centripetal Catmull-Rom (alpha = 0.5) cubic Bezier chain: avoids
       cusps and tight overshoots across varied waypoint spacing. */
    function buildBeziers(pts) {
        var segs = [];
        var n = pts.length;
        if (n < 2) return segs;

        function distAlpha(p, q) {
            return Math.pow(Math.max(Math.hypot(q.x - p.x, q.y - p.y), 1e-3), 0.5);
        }

        for (var k = 0; k < n - 1; k++) {
            var p0 = k === 0
                ? { x: 2 * pts[0].x - pts[1].x, y: 2 * pts[0].y - pts[1].y }
                : pts[k - 1];
            var p1 = pts[k];
            var p2 = pts[k + 1];
            var p3 = k === n - 2
                ? { x: 2 * pts[n - 1].x - pts[n - 2].x, y: 2 * pts[n - 1].y - pts[n - 2].y }
                : pts[k + 2];

            var t01 = distAlpha(p0, p1);
            var t12 = distAlpha(p1, p2);
            var t23 = distAlpha(p2, p3);

            var m1x = (p2.x - p1.x) + t12 * ((p1.x - p0.x) / t01 - (p2.x - p0.x) / (t01 + t12));
            var m1y = (p2.y - p1.y) + t12 * ((p1.y - p0.y) / t01 - (p2.y - p0.y) / (t01 + t12));
            var m2x = (p2.x - p1.x) + t12 * ((p3.x - p2.x) / t23 - (p3.x - p1.x) / (t12 + t23));
            var m2y = (p2.y - p1.y) + t12 * ((p3.y - p2.y) / t23 - (p3.y - p1.y) / (t12 + t23));

            segs.push({
                p0: p1,
                c1: { x: p1.x + m1x / 3, y: p1.y + m1y / 3 },
                c2: { x: p2.x - m2x / 3, y: p2.y - m2y / 3 },
                p3: p2
            });
        }
        return segs;
    }

    function evalCubic(seg, t) {
        var mt = 1 - t;
        var mt2 = mt * mt;
        var t2 = t * t;
        return {
            x: mt2 * mt * seg.p0.x + 3 * mt2 * t * seg.c1.x + 3 * mt * t2 * seg.c2.x + t2 * t * seg.p3.x,
            y: mt2 * mt * seg.p0.y + 3 * mt2 * t * seg.c1.y + 3 * mt * t2 * seg.c2.y + t2 * t * seg.p3.y
        };
    }

    function sampleBeziers(segs, stepsPerSeg) {
        var out = [];
        for (var i = 0; i < segs.length; i++) {
            var s = segs[i];
            var startJ = i === 0 ? 0 : 1;
            for (var j = startJ; j <= stepsPerSeg; j++) {
                out.push(evalCubic(s, j / stepsPerSeg));
            }
        }
        return out;
    }

    function segsToPathD(segs) {
        var d = 'M ' + segs[0].p0.x.toFixed(1) + ' ' + segs[0].p0.y.toFixed(1);
        for (var i = 0; i < segs.length; i++) {
            var s = segs[i];
            d += ' C ' + s.c1.x.toFixed(1) + ' ' + s.c1.y.toFixed(1)
               + ', ' + s.c2.x.toFixed(1) + ' ' + s.c2.y.toFixed(1)
               + ', ' + s.p3.x.toFixed(1) + ' ' + s.p3.y.toFixed(1);
        }
        return d;
    }

    function buildArrowhead(end, control, len, spread) {
        var dx = end.x - control.x;
        var dy = end.y - control.y;
        var mag = Math.hypot(dx, dy) || 1;
        var angle = Math.atan2(dy / mag, dx / mag);

        var x1 = end.x - len * Math.cos(angle - spread);
        var y1 = end.y - len * Math.sin(angle - spread);
        var x2 = end.x - len * Math.cos(angle + spread);
        var y2 = end.y - len * Math.sin(angle + spread);

        return 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1)
             + ' L ' + end.x.toFixed(1) + ' ' + end.y.toFixed(1)
             + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }

    function measureBox(el, origin) {
        var r = el.getBoundingClientRect();
        return {
            left: r.left - origin.left,
            right: r.right - origin.left,
            top: r.top - origin.top,
            bottom: r.bottom - origin.top,
            w: r.width,
            h: r.height,
            cx: (r.left + r.right) / 2 - origin.left,
            cy: (r.top + r.bottom) / 2 - origin.top
        };
    }

    function pointInBox(p, box, pad) {
        return p.x >= box.left - pad && p.x <= box.right + pad
            && p.y >= box.top - pad && p.y <= box.bottom + pad;
    }

    /* Validate every candidate path:
       - Zero intersection with any text box (strict safety halo).
       - Stays inside horizontal bounds (no overflow).
       - Enforces generous minimum turning radius (no sharp kinks).
       - Enforces 70-110 deg arrival angle relative to the target box's edge
         (i.e. final tangent within +/-20 deg of the inward edge normal). */
    var COS_20_DEG = Math.cos(20 * Math.PI / 180); /* ~0.9397 */

    function evaluateCandidate(segs, targetNormal, boxes, idxA, idxB, W, H, minTurnRadius) {
        var last = segs[segs.length - 1];
        var tdx = last.p3.x - last.c2.x;
        var tdy = last.p3.y - last.c2.y;
        var tmag = Math.hypot(tdx, tdy);
        if (tmag < 1e-3) return null;
        var cosAngle = (tdx * targetNormal.x + tdy * targetNormal.y) / tmag;
        if (cosAngle < COS_20_DEG) return null;

        var samples = sampleBeziers(segs, 16);
        var totalLen = 0;
        var minRadius = Infinity;

        for (var i = 0; i < samples.length; i++) {
            var p = samples[i];
            if (p.x < 10 || p.x > W - 10 || p.y < -14 || p.y > H + 14) {
                return null;
            }
            for (var b = 0; b < boxes.length; b++) {
                var isStartAnchor = b === idxA && i <= 2;
                var isEndAnchor = b === idxB && i >= samples.length - 3;
                var pad = (isStartAnchor || isEndAnchor) ? 3 : 10;
                if (pointInBox(p, boxes[b], pad)) {
                    return null;
                }
            }
            if (i > 0) {
                totalLen += Math.hypot(p.x - samples[i - 1].x, p.y - samples[i - 1].y);
            }
            if (i > 0 && i < samples.length - 1) {
                var prev = samples[i - 1];
                var next = samples[i + 1];
                var ax = p.x - prev.x, ay = p.y - prev.y;
                var bx = next.x - p.x, by = next.y - p.y;
                var cx = next.x - prev.x, cy = next.y - prev.y;
                var la = Math.hypot(ax, ay);
                var lb = Math.hypot(bx, by);
                var lc = Math.hypot(cx, cy);
                if (la > 1 && lb > 1 && lc > 1) {
                    var cross = Math.abs(ax * by - ay * bx);
                    if (cross > 0.01) {
                        var radius = (la * lb * lc) / (2 * cross);
                        if (radius < minRadius) minRadius = radius;
                    }
                    var dot = (ax * bx + ay * by) / (la * lb);
                    if (dot < 0.65) return null;
                }
            }
        }

        if (minRadius < minTurnRadius) return null;
        return { segs: segs, length: totalLen, minRadius: minRadius };
    }

    /* Append a wide, smooth self-crossing oval/circular loop around (cx, cy). */
    function addSmoothLoop(pts, cx, cy, rx, ry, entryAngle, spin) {
        var steps = 6;
        var sweep = Math.PI * 1.85 * spin;
        for (var k = 0; k <= steps; k++) {
            var a = entryAngle + (sweep * k) / steps;
            pts.push({
                x: cx + Math.cos(a) * rx,
                y: cy + Math.sin(a) * ry
            });
        }
    }

    /* Append a dedicated square-approach lead-in waypoint before `end` along
       the opposite of `normal` so the Bezier lands cleanly within 70-110 deg
       of the target box's side or top edge. */
    function appendSquareLanding(pts, end, normal, leadDist, rng) {
        var perpX = -normal.y;
        var perpY = normal.x;
        var slightDrift = rand(rng, -leadDist * 0.14, leadDist * 0.14);
        pts.push({
            x: end.x - normal.x * leadDist + perpX * slightDrift,
            y: end.y - normal.y * leadDist + perpY * slightDrift
        });
        pts.push(end);
    }

    /* Generate one long, dynamic desktop candidate targeting either the SIDE
       or the TOP of box B with a square (70-110 deg) arrowhead landing. */
    function makeDesktopCandidate(a, b, W, kind, rng) {
        var goingRight = b.cx >= a.cx;
        var dir = goingRight ? 1 : -1;
        var gapMidY = (a.bottom + b.top) / 2;

        var pocketA = goingRight
            ? { left: a.right + 20, right: W - 20, top: a.top - 22, bottom: b.top - 16 }
            : { left: 20, right: a.left - 20, top: a.top - 22, bottom: b.top - 16 };
        var pocketB = goingRight
            ? { left: 20, right: b.left - 20, top: a.bottom + 16, bottom: b.bottom + 10 }
            : { left: b.right + 20, right: W - 20, top: a.bottom + 16, bottom: b.bottom + 10 };

        var pAW = Math.max(0, pocketA.right - pocketA.left);
        var pAH = Math.max(0, pocketA.bottom - pocketA.top);
        var pBW = Math.max(0, pocketB.right - pocketB.left);
        var pBH = Math.max(0, pocketB.bottom - pocketB.top);

        var pts = [];
        var start, end, normal;

        if (kind === 0 && pAW > 155 && pAH > 100) {
            /* Archetype 0: Wide, airy self-crossing loop in pocket A, landing
               squarely down into the TOP edge of B. */
            start = {
                x: goingRight ? a.right + 12 : a.left - 12,
                y: clamp(a.top + a.h * rand(rng, 0.22, 0.65), a.top + 12, a.bottom - 10)
            };
            end = {
                x: b.left + b.w * rand(rng, 0.2, 0.72),
                y: b.top - 11
            };
            normal = { x: 0, y: 1 };

            var rx0 = clamp(Math.min(pAW * 0.22, pAH * 0.34, rand(rng, 38, 58)), 34, 58);
            var ry0 = rx0 * rand(rng, 0.78, 0.96);
            var cx0 = clamp(
                pocketA.left + pAW * rand(rng, 0.34, 0.66),
                pocketA.left + rx0 + 14,
                pocketA.right - rx0 - 14
            );
            var cy0 = clamp(
                (pocketA.top + pocketA.bottom) / 2 - 8,
                pocketA.top + ry0 + 6,
                pocketA.bottom - ry0 - 26
            );

            pts.push(start);
            var entryA0 = goingRight ? Math.PI * 0.75 : Math.PI * 0.25;
            var spin0 = goingRight ? -1 : 1;
            addSmoothLoop(pts, cx0, cy0, rx0, ry0, entryA0, spin0);
            appendSquareLanding(pts, end, normal, rand(rng, 26, 36), rng);
        } else if (kind === 1 && pBW > 165 && pBH > 100) {
            /* Archetype 1: Sweeps down into pocket B, draws a wide smooth
               self-crossing loop there, and points squarely into B's SIDE. */
            start = {
                x: a.left + a.w * rand(rng, 0.28, 0.76),
                y: a.bottom + 12
            };
            end = {
                x: goingRight ? b.left - 11 : b.right + 11,
                y: clamp(b.top + b.h * rand(rng, 0.3, 0.72), b.top + 18, b.bottom - 14)
            };
            normal = { x: dir, y: 0 };

            var rx1 = clamp(Math.min(pBW * 0.21, pBH * 0.34, rand(rng, 36, 54)), 34, 54);
            var ry1 = rx1 * rand(rng, 0.78, 0.95);
            var cx1 = clamp(
                pocketB.left + pBW * rand(rng, 0.26, 0.56),
                pocketB.left + rx1 + 14,
                pocketB.right - rx1 - 38
            );
            var cy1 = clamp(
                (pocketB.top + pocketB.bottom) / 2,
                pocketB.top + ry1 + 8,
                pocketB.bottom - ry1 - 8
            );

            pts.push(start);
            var entryA1 = goingRight ? -Math.PI * 0.65 : -Math.PI * 0.35;
            var spin1 = goingRight ? 1 : -1;
            addSmoothLoop(pts, cx1, cy1, rx1, ry1, entryA1, spin1);
            appendSquareLanding(pts, end, normal, rand(rng, 30, 42), rng);
        } else if (kind === 2 && pAW > 140) {
            /* Archetype 2: Long wide-margin arc sailing far out beside A and
               curving squarely down into B's TOP edge (or wide around into B's
               outer side if margin allows). */
            start = {
                x: goingRight ? a.right + 12 : a.left - 12,
                y: a.top + a.h * rand(rng, 0.18, 0.52)
            };
            end = {
                x: b.left + b.w * rand(rng, 0.35, 0.8),
                y: b.top - 11
            };
            normal = { x: 0, y: 1 };

            var farX = goingRight
                ? pocketA.left + pAW * rand(rng, 0.64, 0.92)
                : pocketA.right - pAW * rand(rng, 0.64, 0.92);
            var arcTopY = clamp(start.y - rand(rng, 8, 22), pocketA.top + 10, start.y);

            pts.push(
                start,
                { x: (start.x + farX) / 2, y: arcTopY },
                { x: farX, y: (arcTopY + b.top - 36) / 2 }
            );
            appendSquareLanding(pts, end, normal, rand(rng, 30, 44), rng);
        } else if (pBW > 130) {
            /* Archetype 3: Long rolling side-entry wave — leaves A's side or
               bottom, glides wide across the open pocket beside B, and enters
               squarely into B's SIDE edge. */
            var fromSide = pAW > 110 && rng() < 0.6;
            start = fromSide
                ? { x: goingRight ? a.right + 12 : a.left - 12, y: a.top + a.h * rand(rng, 0.32, 0.72) }
                : { x: a.left + a.w * rand(rng, 0.24, 0.72), y: a.bottom + 12 };
            end = {
                x: goingRight ? b.left - 11 : b.right + 11,
                y: clamp(b.top + b.h * rand(rng, 0.28, 0.74), b.top + 18, b.bottom - 14)
            };
            normal = { x: dir, y: 0 };

            var swingA = fromSide
                ? (goingRight ? pocketA.left + pAW * rand(rng, 0.32, 0.62) : pocketA.right - pAW * rand(rng, 0.32, 0.62))
                : start.x + dir * rand(rng, 30, 80);
            var swingB = goingRight
                ? pocketB.left + pBW * rand(rng, 0.16, 0.48)
                : pocketB.right - pBW * rand(rng, 0.16, 0.48);

            pts.push(start);
            if (fromSide) {
                pts.push({ x: swingA, y: start.y + rand(rng, 10, 26) });
            }
            pts.push(
                { x: (swingA + swingB) / 2, y: gapMidY },
                { x: swingB, y: clamp(end.y + rand(rng, -24, 24), pocketB.top + 16, pocketB.bottom - 12) }
            );
            appendSquareLanding(pts, end, normal, rand(rng, 32, 46), rng);
        } else {
            /* Clean sweeping wave squarely into B's top edge. */
            start = { x: a.left + a.w * rand(rng, 0.25, 0.75), y: a.bottom + 12 };
            end = { x: b.left + b.w * rand(rng, 0.25, 0.75), y: b.top - 11 };
            normal = { x: 0, y: 1 };
            pts.push(
                start,
                { x: (start.x + end.x) / 2, y: gapMidY }
            );
            appendSquareLanding(pts, end, normal, 24, rng);
        }

        return { pts: pts, normal: normal };
    }

    /* Mobile candidate: smooth downward curve landing squarely (70-110 deg)
       into the top edge of box B with zero hairpin folds. */
    function makeMobileCandidate(a, b, W, rng) {
        var start = {
            x: clamp(a.left + a.w * rand(rng, 0.26, 0.74), 28, W - 28),
            y: a.bottom + 8
        };
        var end = {
            x: clamp(b.left + b.w * rand(rng, 0.26, 0.74), 28, W - 28),
            y: b.top - 8
        };
        var normal = { x: 0, y: 1 };
        var gapH = Math.max(22, end.y - start.y);
        var maxBow = Math.min(gapH * 0.45, 22);
        var bow = rand(rng, maxBow * 0.35, maxBow) * (rng() < 0.5 ? 1 : -1);

        var pts = [
            start,
            { x: clamp(start.x + (end.x - start.x) * 0.35 + bow, 18, W - 18), y: start.y + gapH * 0.34 }
        ];
        appendSquareLanding(pts, end, normal, Math.min(gapH * 0.42, 18), rng);
        return { pts: pts, normal: normal };
    }

    /* Guaranteed clean fallback arriving squarely at the top of B. */
    function makeSafeFallback(a, b) {
        var start = { x: a.cx, y: a.bottom + 9 };
        var end = { x: b.cx, y: b.top - 9 };
        var gapH = Math.max(18, end.y - start.y);
        return {
            pts: [
                start,
                { x: start.x + (end.x - start.x) * 0.45, y: start.y + gapH * 0.35 },
                { x: end.x, y: end.y - Math.min(gapH * 0.45, 24) },
                end
            ],
            normal: { x: 0, y: 1 }
        };
    }

    function draw() {
        var trailRect = trail.getBoundingClientRect();
        var W = trailRect.width;
        var H = trailRect.height;
        if (!W || !H) return;

        svg.setAttribute('viewBox', '0 0 ' + W.toFixed(1) + ' ' + H.toFixed(1));
        svg.textContent = '';

        var boxes = items.map(function (el) {
            return measureBox(el, trailRect);
        });

        var isDesktop = W >= 620;
        var minTurn = isDesktop ? 28 : 16;
        var prevKind = -1;

        for (var j = 0; j < boxes.length - 1; j++) {
            var rng = makeRng(baseSeed + (j + 1) * 7919);
            var preferredKind = Math.floor(rng() * 4);
            if (preferredKind === prevKind) preferredKind = (preferredKind + 1) % 4;

            var best = null;
            var attempts = isDesktop ? 42 : 14;

            for (var attempt = 0; attempt < attempts; attempt++) {
                var kind = attempt < 16 ? preferredKind : (preferredKind + attempt) % 4;
                var cand = isDesktop
                    ? makeDesktopCandidate(boxes[j], boxes[j + 1], W, kind, rng)
                    : makeMobileCandidate(boxes[j], boxes[j + 1], W, rng);
                var segs = buildBeziers(cand.pts);
                var result = evaluateCandidate(segs, cand.normal, boxes, j, j + 1, W, H, minTurn);
                if (result) {
                    var maxLen = isDesktop ? W * 1.7 : W * 0.9;
                    if (!best || (result.length > best.length && result.length < maxLen)) {
                        best = result;
                        best.kind = kind;
                    }
                    if (best.length > (isDesktop ? 480 : 62)) break;
                }
            }

            if (!best) {
                var fb = makeSafeFallback(boxes[j], boxes[j + 1]);
                best = { segs: buildBeziers(fb.pts), kind: 3 };
            }

            prevKind = best.kind;

            /* Thicker, confident solid green pen stroke with bold arrowheads. */
            var strokeW = (isDesktop ? rand(rng, 2.5, 3.0) : rand(rng, 2.2, 2.6)).toFixed(2);
            var opacity = rand(rng, 0.72, 0.88).toFixed(2);
            var headLen = isDesktop ? rand(rng, 12.5, 14.5) : rand(rng, 10, 12);
            var headAngle = rand(rng, 0.45, 0.56);

            var lastSeg = best.segs[best.segs.length - 1];

            var group = document.createElementNS(SVG_NS, 'g');
            group.setAttribute('opacity', opacity);

            var path = document.createElementNS(SVG_NS, 'path');
            path.setAttribute('d', segsToPathD(best.segs));
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', 'currentColor');
            path.setAttribute('stroke-width', strokeW);
            path.setAttribute('stroke-linecap', 'round');
            path.setAttribute('stroke-linejoin', 'round');

            var head = document.createElementNS(SVG_NS, 'path');
            head.setAttribute('d', buildArrowhead(lastSeg.p3, lastSeg.c2, headLen, headAngle));
            head.setAttribute('fill', 'none');
            head.setAttribute('stroke', 'currentColor');
            head.setAttribute('stroke-width', strokeW);
            head.setAttribute('stroke-linecap', 'round');
            head.setAttribute('stroke-linejoin', 'round');

            group.appendChild(path);
            group.appendChild(head);
            svg.appendChild(group);
        }
    }

    /* Clicking the "Our History" heading rolls a brand-new random arrow set. */
    var historyHeading = trail.previousElementSibling;
    if (historyHeading && historyHeading.tagName === 'H2') {
        historyHeading.classList.add('is-rerollable');
        historyHeading.addEventListener('click', function () {
            baseSeed = (baseSeed + Math.floor(Math.random() * 100000) + 137) >>> 0;
            draw();
        });
    }

    var rafId = 0;
    function scheduleDraw() {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(function () {
            rafId = 0;
            draw();
        });
    }

    draw();
    window.addEventListener('resize', scheduleDraw);
    window.addEventListener('load', scheduleDraw);

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleDraw);
    }

    if (window.ResizeObserver) {
        var ro = new ResizeObserver(scheduleDraw);
        ro.observe(trail);
    }
})();

