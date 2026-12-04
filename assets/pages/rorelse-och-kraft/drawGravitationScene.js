/* page:rorelse-och-kraft fn:drawGravitationScene deps:- src:rorelse-och-kraft/index.html:app-block L1211-L1254 MC 13056 */
        function drawGravitationScene() {
            const w = gCanvas.width;
            const h = gCanvas.height;
            gCtx.fillStyle = gState.bg;
            gCtx.fillRect(0, 0, w, h);

            const isVacuum = document.getElementById('toggle-vakuum').checked;
            if (isVacuum) {
                gCtx.fillStyle = 'rgba(168, 85, 247, 0.12)';
                gCtx.fillRect(w * 0.15, 20, w * 0.7, h - 55);
                gCtx.strokeStyle = 'rgba(192, 132, 252, 0.5)';
                gCtx.strokeRect(w * 0.15, 20, w * 0.7, h - 55);
                gCtx.fillStyle = '#d8b4fe';
                gCtx.font = 'bold 11px Inter, sans-serif';
                gCtx.textAlign = 'center';
                gCtx.fillText('VAKUUMKAMMARE (INGEN LUFT)', w / 2, 38);
            }

            // Markyta
            const floorY = h - 35;
            gCtx.fillStyle = '#475569';
            gCtx.fillRect(0, floorY, w, 35);

            // Bowlingklot (vänster)
            const klotX = w * 0.35;
            gCtx.fillStyle = '#38bdf8';
            gCtx.beginPath();
            gCtx.arc(klotX, gState.ballY, 18, 0, Math.PI * 2);
            gCtx.fill();
            gCtx.fillStyle = '#0f172a';
            gCtx.font = 'bold 10px Inter, sans-serif';
            gCtx.textAlign = 'center';
            gCtx.fillText('10 kg', klotX, gState.ballY + 3);

            // Fjäder (höger)
            const fjaderX = w * 0.65;
            gCtx.fillStyle = '#fde047';
            gCtx.beginPath();
            gCtx.ellipse(fjaderX, gState.featherY, 16, 6, -0.2, 0, Math.PI * 2);
            gCtx.fill();
            gCtx.fillStyle = '#fef08a';
            gCtx.font = '11px Inter, sans-serif';
            gCtx.fillText('Fjäder (10 g)', fjaderX, gState.featherY - 12);
        }
