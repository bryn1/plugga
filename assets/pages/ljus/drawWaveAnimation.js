/* page:ljus fn:drawWaveAnimation deps:getSpectrumData src:ljus/index.html:app-block L924-L993 MC 13056 */
        function drawWaveAnimation() {
            if (!document.getElementById('section-labb').classList.contains('hidden')) {
                const w = waveCanvas.width;
                const h = waveCanvas.height;
                const nm = parseInt(wavelengthSlider.value);
                const data = getSpectrumData(nm);

                waveCtx.clearRect(0, 0, w, h);

                // Rita mittlinje (jämviktsläge)
                waveCtx.strokeStyle = 'rgba(255,255,255,0.12)';
                waveCtx.lineWidth = 1;
                waveCtx.beginPath();
                waveCtx.moveTo(0, h / 2);
                waveCtx.lineTo(w, h / 2);
                waveCtx.stroke();

                // Beräkna visuell våglängd på skärmen baserat på nm (250nm -> tätare vågor, 950nm -> glesare vågor)
                const visualWavelength = (nm / 950) * 140 + 25;
                const amplitude = h * 0.32;

                // Rita själva ljuspulsen
                waveCtx.strokeStyle = data.color;
                waveCtx.lineWidth = 4;
                waveCtx.shadowBlur = 15;
                waveCtx.shadowColor = data.glow;
                
                // Streckad linje om osynligt (UV eller IR) för pedagogisk tydlighet
                if (nm < 380 || nm > 750) {
                    waveCtx.setLineDash([8, 6]);
                } else {
                    waveCtx.setLineDash([]);
                }

                waveCtx.beginPath();
                for (let x = 0; x < w; x++) {
                    const y = h / 2 + Math.sin((x / visualWavelength) * Math.PI * 2 - wavePhase) * amplitude;
                    if (x === 0) waveCtx.moveTo(x, y);
                    else waveCtx.lineTo(x, y);
                }
                waveCtx.stroke();
                waveCtx.setLineDash([]);
                waveCtx.shadowBlur = 0;

                // Rita våglängdsmarkering (avstånd mellan två vågberg)
                const peak1X = ((wavePhase / (Math.PI * 2)) % 1) * visualWavelength + visualWavelength * 1.25;
                const peak2X = peak1X + visualWavelength;
                if (peak2X < w - 20) {
                    const yTop = h / 2 - amplitude - 12;
                    waveCtx.strokeStyle = '#94a3b8';
                    waveCtx.lineWidth = 1.5;
                    waveCtx.beginPath();
                    waveCtx.moveTo(peak1X, yTop);
                    waveCtx.lineTo(peak2X, yTop);
                    waveCtx.moveTo(peak1X, yTop - 4);
                    waveCtx.lineTo(peak1X, yTop + 4);
                    waveCtx.moveTo(peak2X, yTop - 4);
                    waveCtx.lineTo(peak2X, yTop + 4);
                    waveCtx.stroke();

                    waveCtx.fillStyle = '#cbd5e1';
                    waveCtx.font = '11px Inter, sans-serif';
                    waveCtx.textAlign = 'center';
                    waveCtx.fillText('Våglängd (λ)', (peak1X + peak2X) / 2, yTop - 6);
                }

                wavePhase += 0.08;
            }
            requestAnimationFrame(drawWaveAnimation);
        }
