/* page:ljud fn:drawWave deps:- src:ljud/index.html:app-block L849-L945 MC 13056 */
        function drawWave() {
            if (!ctx) return;
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            // Bakgrundsrutnät och jämviktslinje (mitten)
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();
            ctx.setLineDash([]);

            const hz = parseInt(freqSlider.value);   // 150 till 1200 Hz
            const db = parseInt(ampSlider.value);    // 10 till 110 dB
            
            // Beräkna visuell våghöjd (amplitud) och vågtäthet (k)
            const amplitude = (db / 115) * (h * 0.40);
            const k = hz * 0.00014; // Vågtal som styr våglängden
            const wavelengthPx = (2 * Math.PI) / k;

            // Uppdatera textvärden i panelen
            freqVal.textContent = hz + ' Hz';
            ampVal.textContent = db + ' dB';

            let pitchText = hz <= 320 ? 'Mörk ton (Låg frekvens)' : hz >= 750 ? 'Ljus ton (Hög frekvens)' : 'Mellanton';
            let volText = db <= 35 ? 'Svagt ljud' : db >= 85 ? 'Starkt ljud (Bullerrisk!)' : 'Normal styrka';
            waveDesc.textContent = `${pitchText} • ${volText}`;

            // Rita själva ljudvågen
            ctx.beginPath();
            ctx.lineWidth = 3.5;
            ctx.strokeStyle = db >= 85 ? '#f43f5e' : '#38bdf8';

            for (let x = 0; x < w; x++) {
                const y = (h / 2) - Math.sin(x * k - phase) * amplitude;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Hitta första vågtoppen för att rita pedagogiska pilar för Amplitud & Våglängd
            let firstPeakX = ((Math.PI / 2) + phase) / k;
            while (firstPeakX < 25) firstPeakX += wavelengthPx;
            while (firstPeakX > 25 + wavelengthPx) firstPeakX -= wavelengthPx;

            const peakY = (h / 2) - amplitude;

            // 1. Rita Amplitud-markör (från mittlinjen upp till vågtoppen)
            if (firstPeakX < w - 20 && amplitude > 12) {
                ctx.strokeStyle = '#34d399'; // Smaragdgrön
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(firstPeakX, h / 2);
                ctx.lineTo(firstPeakX, peakY);
                ctx.stroke();

                // Liten punkt på toppen
                ctx.fillStyle = '#34d399';
                ctx.beginPath();
                ctx.arc(firstPeakX, peakY, 4, 0, Math.PI * 2);
                ctx.fill();

                ctx.font = 'bold 11px Inter, sans-serif';
                ctx.fillText('Amplitud', firstPeakX + 6, (h / 2) - (amplitude / 2) + 4);
            }

            // 2. Rita Våglängd-markör (mellan två vågtoppar)
            const secondPeakX = firstPeakX + wavelengthPx;
            if (secondPeakX < w - 15) {
                const arrowY = Math.max(16, peakY - 12);
                ctx.strokeStyle = '#fcd34d'; // Gul/amber
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(firstPeakX, arrowY);
                ctx.lineTo(secondPeakX, arrowY);
                // Ändstopp
                ctx.moveTo(firstPeakX, arrowY - 4);
                ctx.lineTo(firstPeakX, arrowY + 4);
                ctx.moveTo(secondPeakX, arrowY - 4);
                ctx.lineTo(secondPeakX, arrowY + 4);
                ctx.stroke();

                ctx.fillStyle = '#fcd34d';
                ctx.font = 'bold 11px Inter, sans-serif';
                const labelX = firstPeakX + (wavelengthPx / 2) - 24;
                if (wavelengthPx > 52) {
                    ctx.fillText('Våglängd', labelX, arrowY - 5);
                }
            }

            phase += 0.03 + (hz * 0.00009);
            requestAnimationFrame(drawWave);
        }
