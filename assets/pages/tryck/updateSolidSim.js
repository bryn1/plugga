/* page:tryck fn:updateSolidSim deps:- src:tryck/index.html:app-block L852-L937 MC 13056 */
        function updateSolidSim() {
            const F = parseFloat(document.getElementById('solid-force').value);
            const A = parseFloat(document.getElementById('solid-area').value);
            const P = Math.round(F / A);

            document.getElementById('solid-force-val').innerText = F;
            document.getElementById('solid-area-val').innerText = A.toFixed(2);
            document.getElementById('solid-pressure-val').innerText = P.toLocaleString('sv-SE');

            const feedback = document.getElementById('solid-feedback');
            if (P > 3000) {
                feedback.innerText = "Mycket högt tryck! Föremålet sjunker djupt ner i underlaget.";
                feedback.className = "text-xs font-bold text-red-600";
            } else if (P > 800) {
                feedback.innerText = "Medelhögt tryck. Underlaget trycks ihop en bit.";
                feedback.className = "text-xs font-bold text-orange-600";
            } else {
                feedback.innerText = "Lågt tryck! Den stora ytan fördelar tyngden väl.";
                feedback.className = "text-xs font-bold text-emerald-600";
            }

            // Rita Canvas
            const canvas = document.getElementById('canvas-solid');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            canvas.width = canvas.clientWidth;
            canvas.height = canvas.clientHeight;

            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            // Beräkna hur djupt den sjunker (max 65px)
            const sink = Math.min(65, (P / 5000) * 65);
            const blockWidth = Math.max(24, (A / 0.20) * (w * 0.55));
            const blockHeight = 45 + (F / 100) * 35;
            const foamTop = h * 0.62;
            const blockX = (w - blockWidth) / 2;
            const blockY = foamTop - blockHeight + sink;

            // Rita skumgummi/snö med intryckning
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.moveTo(0, foamTop);
            ctx.lineTo(blockX - 15, foamTop);
            ctx.quadraticCurveTo(blockX, foamTop + sink, blockX + 5, foamTop + sink);
            ctx.lineTo(blockX + blockWidth - 5, foamTop + sink);
            ctx.quadraticCurveTo(blockX + blockWidth, foamTop + sink, blockX + blockWidth + 15, foamTop);
            ctx.lineTo(w, foamTop);
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.closePath();
            ctx.fill();

            // Rita klossen
            ctx.fillStyle = '#f97316';
            ctx.strokeStyle = '#c2410c';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(blockX, blockY, blockWidth, blockHeight, 6);
            ctx.fill();
            ctx.stroke();

            // Text på kloss
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 13px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(`${F} N`, w / 2, blockY + blockHeight / 2 + 5);

            // Kraftpil uppifrån
            const arrowTop = Math.max(15, blockY - 45);
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(w / 2, arrowTop);
            ctx.lineTo(w / 2, blockY - 6);
            ctx.stroke();

            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.moveTo(w / 2, blockY - 2);
            ctx.lineTo(w / 2 - 7, blockY - 12);
            ctx.lineTo(w / 2 + 7, blockY - 12);
            ctx.closePath();
            ctx.fill();
        }
