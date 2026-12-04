/* page:ljus fn:drawRefractionScene deps:drawArrowLine src:ljus/index.html:app-block L1186-L1311 MC 13056 */
        function drawRefractionScene() {
            const w = refCanvas.width;
            const h = refCanvas.height;
            const incDeg = parseInt(angleSlider.value);
            document.getElementById('incidence-angle-val').textContent = incDeg + '°';
            document.getElementById('stat-inc').textContent = incDeg + '°';

            const midX = w / 2;
            const midY = h / 2;

            refCtx.clearRect(0, 0, w, h);

            // Bakgrund: Luft (överst) och Vatten (nederst)
            refCtx.fillStyle = '#f0f9ff'; // Luft
            refCtx.fillRect(0, 0, w, midY);

            refCtx.fillStyle = '#bae6fd'; // Vatten
            refCtx.fillRect(0, midY, w, midY);

            // Vattenyta
            refCtx.strokeStyle = '#0284c7';
            refCtx.lineWidth = 2.5;
            refCtx.beginPath();
            refCtx.moveTo(0, midY);
            refCtx.lineTo(w, midY);
            refCtx.stroke();

            // Etiketter för medier
            refCtx.fillStyle = '#0369a1';
            refCtx.font = 'bold 13px Inter, sans-serif';
            refCtx.textAlign = 'left';
            refCtx.fillText('LUFT (Tunnare ämne, n = 1,00)', 14, 24);
            refCtx.fillText('VATTEN (Tätare ämne, n = 1,33)', 14, midY + 24);

            // Normalen (vinkelrät linje genom träffpunkten)
            refCtx.strokeStyle = '#475569';
            refCtx.setLineDash([6, 5]);
            refCtx.lineWidth = 1.5;
            refCtx.beginPath();
            refCtx.moveTo(midX, 15);
            refCtx.lineTo(midX, h - 15);
            refCtx.stroke();
            refCtx.setLineDash([]);

            refCtx.fillStyle = '#475569';
            refCtx.font = '11px Inter, sans-serif';
            refCtx.fillText('Normal', midX + 6, 24);

            // Snells lag: n1 * sin(theta1) = n2 * sin(theta2)
            const nAir = 1.00;
            const nWater = 1.333;
            const incRad = (incDeg * Math.PI) / 180;
            const rayLen = Math.min(w, h) * 0.45;

            const expBox = document.getElementById('refraction-explanation');
            const statRef = document.getElementById('stat-ref');

            if (refractionMode === 'air-to-water') {
                // Inkommande från övre vänstra kvadranten (Luft)
                const startX = midX - Math.sin(incRad) * rayLen;
                const startY = midY - Math.cos(incRad) * rayLen;

                // Rita inkommande stråle
                drawArrowLine(refCtx, startX, startY, midX, midY, '#e11d48', 3.5);

                // Beräkna bruten stråle i vatten
                const sinRef = (nAir / nWater) * Math.sin(incRad);
                const refRad = Math.asin(sinRef);
                const refDeg = (refRad * 180) / Math.PI;

                const endX = midX + Math.sin(refRad) * rayLen;
                const endY = midY + Math.cos(refRad) * rayLen;

                // Rita bruten stråle
                drawArrowLine(refCtx, midX, midY, endX, endY, '#2563eb', 3.5);

                // Svag reflektion vid ytan
                const reflX = midX + Math.sin(incRad) * (rayLen * 0.7);
                const reflY = midY - Math.cos(incRad) * (rayLen * 0.7);
                refCtx.strokeStyle = 'rgba(225, 29, 72, 0.25)';
                refCtx.lineWidth = 2;
                refCtx.beginPath();
                refCtx.moveTo(midX, midY);
                refCtx.lineTo(reflX, reflY);
                refCtx.stroke();

                statRef.textContent = refDeg.toFixed(1) + '°';
                statRef.className = 'font-bold text-lg text-blue-600';
                expBox.innerHTML = `Ljuset går från ett <strong>tunnare ämne (luft)</strong> till ett <strong>tätare ämne (vatten)</strong>. Ljuset saktar ner och bryts <strong>mot normalen</strong> (${incDeg}° → ${refDeg.toFixed(1)}°).`;

            } else {
                // Vatten -> Luft (Inkommande från nedre vänstra kvadranten)
                const startX = midX - Math.sin(incRad) * rayLen;
                const startY = midY + Math.cos(incRad) * rayLen;

                // Rita inkommande stråle i vatten
                drawArrowLine(refCtx, startX, startY, midX, midY, '#e11d48', 3.5);

                const sinRef = (nWater / nAir) * Math.sin(incRad);

                if (sinRef <= 1.0) {
                    // Vanlig brytning ut i luften (från normalen)
                    const refRad = Math.asin(sinRef);
                    const refDeg = (refRad * 180) / Math.PI;

                    const endX = midX + Math.sin(refRad) * rayLen;
                    const endY = midY - Math.cos(refRad) * rayLen;

                    drawArrowLine(refCtx, midX, midY, endX, endY, '#2563eb', 3.5);

                    statRef.textContent = refDeg.toFixed(1) + '°';
                    statRef.className = 'font-bold text-lg text-blue-600';
                    expBox.innerHTML = `Ljuset går från <strong>tätare (vatten)</strong> till <strong>tunnare (luft)</strong> och bryts <strong>från normalen</strong> (${incDeg}° → ${refDeg.toFixed(1)}°). Öka vinkeln över 48,6° för att se totalreflektion!`;
                } else {
                    // TOTALREFLEKTION! (Infallsvinkel > 48.6 grader)
                    const endX = midX + Math.sin(incRad) * rayLen;
                    const endY = midY + Math.cos(incRad) * rayLen;

                    drawArrowLine(refCtx, midX, midY, endX, endY, '#dc2626', 4);

                    statRef.textContent = 'Totalreflektion!';
                    statRef.className = 'font-bold text-sm text-rose-600 pt-1';
                    expBox.innerHTML = `<span class="text-rose-700 font-bold">TOTALREFLEKTION!</span> Infallsvinkeln (${incDeg}°) är större än gränsvinkeln (48,6°). Inget ljus kommer ut i luften – allt studsar tillbaka ner i vattnet (reflektionsvinkel = ${incDeg}°).`;
                }
            }
        }
