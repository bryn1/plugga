/* page:tryck fn:updateLiquidSim deps:- src:tryck/index.html:app-block L940-L1043 MC 13056 */
        function updateLiquidSim() {
            const depth = parseInt(document.getElementById('liquid-depth').value);
            const waterP = depth * 100; // 100 hPa per meter
            const totalP = 1013 + waterP;

            document.getElementById('liquid-depth-val').innerText = depth;
            document.getElementById('liquid-water-p').innerText = waterP.toLocaleString('sv-SE');
            document.getElementById('liquid-total-p').innerText = totalP.toLocaleString('sv-SE');

            const earMsg = document.getElementById('liquid-ear-msg');
            if (depth === 0) {
                earMsg.innerText = "Vid vattenytan påverkas du bara av det normala lufttrycket (1 013 hPa).";
            } else if (depth <= 10) {
                earMsg.innerText = `På ${depth} meters djup har trycket ökat rejält. Det trycker mot trumhinnorna!`;
            } else {
                earMsg.innerText = `På ${depth} meters djup är vattentrycket mer än dubbelt så högt som lufttrycket vid ytan!`;
            }

            const canvas = document.getElementById('canvas-liquid');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;

            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            // Rita vattenytan
            const waterTop = 40;
            const gradient = ctx.createLinearGradient(0, waterTop, 0, h);
            gradient.addColorStop(0, '#0ea5e9');
            gradient.addColorStop(1, '#0369a1');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, waterTop, w, h - waterTop);

            // Rita vattentank till vänster med 3 hål (visar att trycket ökar med djupet)
            const tankX = 25;
            const tankW = 70;
            const tankBottom = h - 25;
            ctx.fillStyle = 'rgba(255,255,255,0.15)';
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 2;
            ctx.strokeRect(tankX, waterTop, tankW, tankBottom - waterTop);

            // 3 vattenstrålar från tanken
            const holes = [0.25, 0.55, 0.85];
            holes.forEach((ratio, idx) => {
                const hy = waterTop + (tankBottom - waterTop) * ratio;
                const reach = 40 + idx * 55; // Nedersta strålen sprutar längst!
                ctx.strokeStyle = '#bae6fd';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(tankX + tankW, hy);
                ctx.quadraticCurveTo(tankX + tankW + reach * 0.6, hy, tankX + tankW + reach, tankBottom);
                ctx.stroke();
            });

            ctx.fillStyle = '#ffffff';
            ctx.font = '11px Inter';
            ctx.fillText('Vattenstrålar', tankX + 5, tankBottom + 15);

            // Rita dykaren till höger baserat på djup (0-30m)
            const diverX = w * 0.68;
            const diverY = waterTop + 15 + (depth / 30) * (h - waterTop - 55);

            // Djup-linje
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(diverX, waterTop);
            ctx.lineTo(diverX, diverY);
            ctx.stroke();
            ctx.setLineDash([]);

            // Dykare (enkel ikon/figur)
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(diverX, diverY, 14, 0, Math.PI * 2);
            ctx.fill();
            // Cyklop
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(diverX - 9, diverY - 5, 18, 7);

            // Tryckpilar mot dykaren från alla håll (storlek beror på djup)
            const arrowLen = 10 + (depth / 30) * 25;
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 2.5;
            const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
            dirs.forEach(([dx, dy]) => {
                const startX = diverX + dx * (20 + arrowLen);
                const startY = diverY + dy * (20 + arrowLen);
                const endX = diverX + dx * 18;
                const endY = diverY + dy * 18;
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(endX, endY);
                ctx.stroke();
            });

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 12px Inter';
            ctx.fillText(`${depth} m djup`, diverX + 25, diverY + 4);
        }
