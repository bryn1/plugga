/* page:ljus fn:drawOpticsScene deps:drawArrowLine,drawFocusPoint src:ljus/index.html:app-block L1411-L1633 MC 13056 */
        function drawOpticsScene() {
            if (!optCanvas || optCanvas.width === 0) return;
            const w = optCanvas.width;
            const h = optCanvas.height;
            const midY = h / 2;
            const val = parseFloat(optSlider.value);

            optCtx.clearRect(0, 0, w, h);

            // Optisk axel (streckad mittlinje)
            optCtx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
            optCtx.setLineDash([5, 5]);
            optCtx.lineWidth = 1.5;
            optCtx.beginPath();
            optCtx.moveTo(20, midY);
            optCtx.lineTo(w - 20, midY);
            optCtx.stroke();
            optCtx.setLineDash([]);

            const rayOffsets = [-75, -38, 0, 38, 75];

            if (currentOpticsType === 'plane-mirror') {
                const mirrorX = w * 0.72;
                const angleRad = (val * Math.PI) / 180;

                // Rita plan spegel
                optCtx.strokeStyle = '#38bdf8';
                optCtx.lineWidth = 5;
                optCtx.beginPath();
                optCtx.moveTo(mirrorX, 30);
                optCtx.lineTo(mirrorX, h - 30);
                optCtx.stroke();

                // Skraffering bakom spegeln
                optCtx.strokeStyle = '#64748b';
                optCtx.lineWidth = 1.5;
                for (let y = 35; y < h - 30; y += 14) {
                    optCtx.beginPath();
                    optCtx.moveTo(mirrorX, y);
                    optCtx.lineTo(mirrorX + 10, y + 8);
                    optCtx.stroke();
                }

                // Rita 3 parallella strålar som träffar spegeln med vinkeln val
                [-55, 0, 55].forEach(offsetY => {
                    const hitY = midY + offsetY;
                    const len = mirrorX - 40;
                    const startX = 40;
                    const startY = hitY - Math.tan(angleRad) * len;

                    // Inkommande stråle
                    drawArrowLine(optCtx, startX, startY, mirrorX, hitY, '#facc15', 2.5);

                    // Reflekterad stråle
                    const endX = 40;
                    const endY = hitY + Math.tan(angleRad) * len;
                    drawArrowLine(optCtx, mirrorX, hitY, endX, endY, '#38bdf8', 2.5);
                });

                // Rita normalen vid mittstrålen
                optCtx.strokeStyle = '#94a3b8';
                optCtx.setLineDash([4, 4]);
                optCtx.beginPath();
                optCtx.moveTo(mirrorX - 110, midY);
                optCtx.lineTo(mirrorX, midY);
                optCtx.stroke();
                optCtx.setLineDash([]);
                optCtx.fillStyle = '#cbd5e1';
                optCtx.font = '11px Inter, sans-serif';
                optCtx.fillText(`Normal (i = r = ${val}°)`, mirrorX - 125, midY - 8);

            } else if (currentOpticsType === 'concave-mirror') {
                const mirrorX = w * 0.76;
                const focalLen = (val / 220) * (w * 0.45);
                const focusX = mirrorX - focalLen;
                const curveDepth = (240 - val) * 0.16;

                // Rita konkav spegel (buktar inåt åt höger)
                optCtx.strokeStyle = '#38bdf8';
                optCtx.lineWidth = 5;
                optCtx.beginPath();
                optCtx.moveTo(mirrorX - curveDepth, 30);
                optCtx.quadraticCurveTo(mirrorX + curveDepth, midY, mirrorX - curveDepth, h - 30);
                optCtx.stroke();

                // Rita strålar som samlas i brännpunkten
                rayOffsets.forEach(dy => {
                    const hitY = midY + dy;
                    // Approximera träffpunkt på kurvan
                    const t = (hitY - 30) / (h - 60);
                    const hitX = (1 - t) * (1 - t) * (mirrorX - curveDepth) + 2 * (1 - t) * t * (mirrorX + curveDepth) + t * t * (mirrorX - curveDepth);

                    // Inkommande parallell stråle
                    drawArrowLine(optCtx, 30, hitY, hitX, hitY, '#facc15', 2.5);

                    // Reflekterad stråle genom brännpunkten och vidare
                    const dx = focusX - hitX;
                    const slopeY = (midY - hitY) / dx;
                    const endX = 30;
                    const endY = hitY + slopeY * (endX - hitX);
                    drawArrowLine(optCtx, hitX, hitY, endX, endY, '#38bdf8', 2.5);
                });

                drawFocusPoint(optCtx, focusX, midY, 'Brännpunkt (Fokus)');

            } else if (currentOpticsType === 'convex-mirror') {
                const mirrorX = w * 0.65;
                const focalLen = (val / 220) * (w * 0.35);
                const focusX = mirrorX + focalLen;
                const curveDepth = (240 - val) * 0.16;

                // Rita konvex spegel (buktar utåt mot vänster)
                optCtx.strokeStyle = '#38bdf8';
                optCtx.lineWidth = 5;
                optCtx.beginPath();
                optCtx.moveTo(mirrorX + curveDepth, 30);
                optCtx.quadraticCurveTo(mirrorX - curveDepth, midY, mirrorX + curveDepth, h - 30);
                optCtx.stroke();

                rayOffsets.forEach(dy => {
                    const hitY = midY + dy;
                    const t = (hitY - 30) / (h - 60);
                    const hitX = (1 - t) * (1 - t) * (mirrorX + curveDepth) + 2 * (1 - t) * t * (mirrorX - curveDepth) + t * t * (mirrorX + curveDepth);

                    // Inkommande parallell stråle
                    drawArrowLine(optCtx, 30, hitY, hitX, hitY, '#facc15', 2.5);

                    // Streckad förlängning bakom spegeln till virtuella brännpunkten
                    optCtx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
                    optCtx.setLineDash([4, 4]);
                    optCtx.lineWidth = 1.5;
                    optCtx.beginPath();
                    optCtx.moveTo(hitX, hitY);
                    optCtx.lineTo(focusX, midY);
                    optCtx.stroke();
                    optCtx.setLineDash([]);

                    // Reflekterad stråle som sprids utåt
                    const slopeY = (hitY - midY) / (hitX - focusX);
                    const endX = 30;
                    const endY = hitY + slopeY * (endX - hitX);
                    drawArrowLine(optCtx, hitX, hitY, endX, endY, '#38bdf8', 2.5);
                });

                drawFocusPoint(optCtx, focusX, midY, 'Virtuell brännpunkt');

            } else if (currentOpticsType === 'convex-lens') {
                const lensX = w * 0.44;
                const focalLen = (val / 230) * (w * 0.44);
                const focusX = lensX + focalLen;
                const bulge = (250 - val) * 0.15 + 10;

                // Rita konvex lins (tjockast på mitten)
                optCtx.fillStyle = 'rgba(56, 189, 248, 0.28)';
                optCtx.strokeStyle = '#38bdf8';
                optCtx.lineWidth = 2.5;
                optCtx.beginPath();
                optCtx.moveTo(lensX, 25);
                optCtx.quadraticCurveTo(lensX + bulge, midY, lensX, h - 25);
                optCtx.quadraticCurveTo(lensX - bulge, midY, lensX, 25);
                optCtx.fill();
                optCtx.stroke();

                rayOffsets.forEach(dy => {
                    const hitY = midY + dy;
                    // Inkommande parallell stråle
                    drawArrowLine(optCtx, 25, hitY, lensX, hitY, '#facc15', 2.5);

                    // Bruten stråle genom brännpunkten till höger
                    const slopeY = (midY - hitY) / (focusX - lensX);
                    const endX = w - 25;
                    const endY = hitY + slopeY * (endX - lensX);
                    drawArrowLine(optCtx, lensX, hitY, endX, endY, '#38bdf8', 2.5);
                });

                drawFocusPoint(optCtx, focusX, midY, 'Brännpunkt (Fokus)');

            } else if (currentOpticsType === 'concave-lens') {
                const lensX = w * 0.52;
                const focalLen = (val / 230) * (w * 0.38);
                const focusX = lensX - focalLen;
                // Ju kortare brännvidd (lägre val), desto mer inbuktad (tunnare på mitten) är linsen
                const halfEdge = 20;
                const centerHalf = Math.max(3, (val / 230) * 12);

                // Rita konkav lins (alltid tydligt tunnast på mitten)
                optCtx.fillStyle = 'rgba(56, 189, 248, 0.28)';
                optCtx.strokeStyle = '#38bdf8';
                optCtx.lineWidth = 2.5;
                optCtx.beginPath();
                optCtx.moveTo(lensX - halfEdge, 25);
                optCtx.lineTo(lensX + halfEdge, 25);
                optCtx.quadraticCurveTo(lensX + centerHalf, midY, lensX + halfEdge, h - 25);
                optCtx.lineTo(lensX - halfEdge, h - 25);
                optCtx.quadraticCurveTo(lensX - centerHalf, midY, lensX - halfEdge, 25);
                optCtx.fill();
                optCtx.stroke();

                rayOffsets.forEach(dy => {
                    const hitY = midY + dy;
                    // Inkommande parallell stråle från vänster
                    drawArrowLine(optCtx, 25, hitY, lensX, hitY, '#facc15', 2.5);

                    // Streckad förlängning bakåt från linsen till den virtuella brännpunkten framför linsen
                    optCtx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
                    optCtx.setLineDash([4, 4]);
                    optCtx.lineWidth = 1.5;
                    optCtx.beginPath();
                    optCtx.moveTo(focusX, midY);
                    optCtx.lineTo(lensX, hitY);
                    optCtx.stroke();
                    optCtx.setLineDash([]);

                    // Bruten stråle som sprids utåt (uppåt ovanför axeln, nedåt nedanför axeln)
                    const slopeY = (hitY - midY) / (lensX - focusX);
                    const endX = w - 25;
                    const endY = hitY + slopeY * (endX - lensX);
                    drawArrowLine(optCtx, lensX, hitY, endX, endY, '#38bdf8', 2.5);
                });

                drawFocusPoint(optCtx, focusX, midY, 'Virtuell brännpunkt');
            }
        }
