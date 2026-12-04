/* page:rorelse-och-kraft fn:drawFriktionScene deps:drawArrow src:rorelse-och-kraft/index.html:app-block L920-L976 MC 13056 */
        function drawFriktionScene(forces) {
            const w = fCanvas.width;
            const h = fCanvas.height;
            fCtx.clearRect(0, 0, w, h);

            const groundY = h - 55;

            // Rita underlag beroende på val
            if (fState.surfaceName === 'is') {
                fCtx.fillStyle = '#bae6fd';
            } else if (fState.surfaceName === 'tra') {
                fCtx.fillStyle = '#d97706';
            } else {
                fCtx.fillStyle = '#334155';
            }
            fCtx.fillRect(0, groundY, w, 55);

            // Avståndsmarkeringar på marken
            fCtx.fillStyle = 'rgba(255,255,255,0.4)';
            for (let gx = 0; gx < w; gx += 40) {
                fCtx.fillRect(gx, groundY + 6, 15, 3);
            }

            // Rita lådan (storlek anpassas lite efter massa)
            const boxSize = 55 + (fState.massa / 150) * 35;
            const boxY = groundY - boxSize;

            fCtx.fillStyle = '#2563eb';
            fCtx.beginPath();
            fCtx.roundRect(fState.x, boxY, boxSize, boxSize, 10);
            fCtx.fill();
            fCtx.strokeStyle = '#1e3a8a';
            fCtx.lineWidth = 2;
            fCtx.stroke();

            // Text på lådan
            fCtx.fillStyle = '#ffffff';
            fCtx.font = 'bold 13px Inter, sans-serif';
            fCtx.textAlign = 'center';
            fCtx.fillText(fState.massa + ' kg', fState.x + boxSize / 2, boxY + boxSize / 2 + 5);

            // Rita kraftpilar (vektorer)
            const centerX = fState.x + boxSize / 2;
            const centerY = boxY + boxSize / 2;
            const scale = 0.28; // px per Newton

            // Dragkraft (Grön)
            if (fState.fDrag !== 0) {
                const startX = fState.fDrag > 0 ? fState.x + boxSize : fState.x;
                drawArrow(fCtx, startX, centerY, startX + fState.fDrag * scale, centerY, '#16a34a', `F_drag: ${Math.abs(fState.fDrag)} N`);
            }

            // Friktionskraft (Röd) vid markytan
            if (Math.abs(forces.fFriktion) > 1) {
                drawArrow(fCtx, centerX, groundY - 6, centerX + forces.fFriktion * scale, groundY - 6, '#dc2626', `F_friktion: ${Math.round(Math.abs(forces.fFriktion))} N`);
            }
        }
