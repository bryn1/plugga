/* page:ljus fn:drawPolarizerAnimation deps:drawFilterPlate src:ljus/index.html:app-block L1025-L1118 MC 13056 */
        function drawPolarizerAnimation() {
            if (!document.getElementById('section-labb').classList.contains('hidden')) {
                const w = polCanvas.width;
                const h = polCanvas.height;
                const angleDeg = parseInt(polSlider.value);
                const angleRad = (angleDeg * Math.PI) / 180;
                // Malus lag: Intensiteten efter filter 2 är cos^2(theta)
                const transmission = Math.pow(Math.cos(angleRad), 2);

                polCtx.clearRect(0, 0, w, h);

                const f1X = w * 0.36;
                const f2X = w * 0.68;
                const centerY = h * 0.52;

                // Etiketter
                polCtx.fillStyle = '#94a3b8';
                polCtx.font = 'bold 11px Inter, sans-serif';
                polCtx.textAlign = 'center';
                polCtx.fillText('Opolariserat ljus', w * 0.18, 22);
                polCtx.fillText('Filter 1 (Lodrätt)', f1X, 22);
                polCtx.fillText('Polariserat', w * 0.52, 22);
                polCtx.fillText(`Filter 2 (${angleDeg}°)`, f2X, 22);
                polCtx.fillText('Resultat', w * 0.85, 22);

                // Central optisk axel
                polCtx.strokeStyle = 'rgba(255,255,255,0.15)';
                polCtx.beginPath();
                polCtx.moveTo(20, centerY);
                polCtx.lineTo(w - 20, centerY);
                polCtx.stroke();

                // 1. Opolariserade vågor (Före Filter 1) - ritar både lodrätt och vågrätt/snett
                // Vågrät/sned komponent (som kommer stoppas)
                polCtx.strokeStyle = 'rgba(56, 189, 248, 0.7)'; // Ljusblå
                polCtx.lineWidth = 2;
                polCtx.beginPath();
                for (let x = 20; x < f1X; x++) {
                    const y = centerY + Math.sin(x * 0.08 - polPhase) * 28 + Math.cos(x * 0.08 - polPhase) * 14;
                    if (x === 20) polCtx.moveTo(x, y);
                    else polCtx.lineTo(x, y);
                }
                polCtx.stroke();

                // Lodrät komponent (gul)
                polCtx.strokeStyle = '#facc15';
                polCtx.lineWidth = 3;
                polCtx.beginPath();
                for (let x = 20; x < f1X; x++) {
                    const y = centerY + Math.sin(x * 0.08 - polPhase) * 36;
                    if (x === 20) polCtx.moveTo(x, y);
                    else polCtx.lineTo(x, y);
                }
                polCtx.stroke();

                // Rita Filter 1 (Lodrätt galler)
                drawFilterPlate(polCtx, f1X, centerY, 0);

                // 2. Polariserat ljus (Mellan Filter 1 och Filter 2) - endast lodrätt!
                polCtx.strokeStyle = '#facc15';
                polCtx.lineWidth = 3;
                polCtx.beginPath();
                for (let x = f1X; x < f2X; x++) {
                    const y = centerY + Math.sin(x * 0.08 - polPhase) * 36;
                    if (x === f1X) polCtx.moveTo(x, y);
                    else polCtx.lineTo(x, y);
                }
                polCtx.stroke();

                // Rita Filter 2 (Vridbart galler)
                drawFilterPlate(polCtx, f2X, centerY, angleDeg);

                // 3. Ljus efter Filter 2 (Amplitud beror på vinkeln)
                if (transmission > 0.02) {
                    polCtx.strokeStyle = `rgba(250, 204, 21, ${Math.max(0.15, transmission)})`;
                    polCtx.lineWidth = 3 * Math.sqrt(transmission) + 0.5;
                    polCtx.beginPath();
                    for (let x = f2X; x < w - 20; x++) {
                        const y = centerY + Math.sin(x * 0.08 - polPhase) * (36 * transmission);
                        if (x === f2X) polCtx.moveTo(x, y);
                        else polCtx.lineTo(x, y);
                    }
                    polCtx.stroke();
                } else {
                    // Visar att ljuset är blockerat
                    polCtx.fillStyle = '#ef4444';
                    polCtx.font = 'bold 12px Inter, sans-serif';
                    polCtx.fillText('Ljus blockerat!', w * 0.84, centerY - 10);
                }

                polPhase += 0.07;
            }
            requestAnimationFrame(drawPolarizerAnimation);
        }
