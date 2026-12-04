/* page:tryck fn:animateGas deps:- src:tryck/index.html:app-block L1106-L1164 MC 13056 */
        function animateGas() {
            const canvas = document.getElementById('canvas-gas');
            if (!canvas || document.getElementById('tab-labb').classList.contains('hidden')) {
                gasAnimId = null;
                return;
            }
            const ctx = canvas.getContext('2d');
            if (canvas.width !== canvas.clientWidth) {
                canvas.width = canvas.clientWidth;
                canvas.height = canvas.clientHeight;
            }

            const w = canvas.width;
            const h = canvas.height;
            const temp = parseInt(document.getElementById('gas-temp').value);
            const vol = parseInt(document.getElementById('gas-vol').value);

            // Behållarens gränser (kolven flyttar höger vägg)
            const pad = 20;
            const maxBoxW = w - pad * 2;
            const boxW = maxBoxW * (vol / 100);
            const boxH = h - pad * 2;

            ctx.clearRect(0, 0, w, h);

            // Rita behållare
            ctx.strokeStyle = '#6366f1';
            ctx.lineWidth = 4;
            ctx.strokeRect(pad, pad, boxW, boxH);

            // Rita kolv på höger sida
            ctx.fillStyle = '#475569';
            ctx.fillRect(pad + boxW, pad, 12, boxH);
            ctx.fillRect(pad + boxW + 12, h / 2 - 8, w - (pad + boxW + 12), 16);

            // Hastighet baserad på temperatur
            const speedMult = Math.max(0.4, (temp + 60) / 45);

            // Färg beroende på temp
            const pColor = temp > 50 ? '#f87171' : (temp < 5 ? '#38bdf8' : '#a5b4fc');

            gasParticles.forEach(p => {
                p.x += p.vx * speedMult;
                p.y += p.vy * speedMult;

                // Studsa mot väggar
                if (p.x < pad + 6) { p.x = pad + 6; p.vx *= -1; }
                if (p.x > pad + boxW - 6) { p.x = pad + boxW - 6; p.vx *= -1; }
                if (p.y < pad + 6) { p.y = pad + 6; p.vy *= -1; }
                if (p.y > pad + boxH - 6) { p.y = pad + boxH - 6; p.vy *= -1; }

                ctx.fillStyle = pColor;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
                ctx.fill();
            });

            gasAnimId = requestAnimationFrame(animateGas);
        }
