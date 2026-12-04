/* page:ljus fn:drawFilterPlate deps:- src:ljus/index.html:app-block L1120-L1161 MC 13056 */
        function drawFilterPlate(ctx, x, y, angleDeg) {
            ctx.save();
            ctx.translate(x, y);
            // Filterram
            ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-14, -55, 28, 110, 6);
            ctx.fill();
            ctx.stroke();

            // Gallerlinjer som visar vinkeln
            ctx.strokeStyle = angleDeg > 70 ? '#f87171' : '#38bdf8';
            ctx.lineWidth = 1.5;
            if (angleDeg < 30) {
                // Lodräta springor
                for (let dx = -6; dx <= 6; dx += 6) {
                    ctx.beginPath();
                    ctx.moveTo(dx, -45);
                    ctx.lineTo(dx, 45);
                    ctx.stroke();
                }
            } else if (angleDeg < 70) {
                // Sneda springor
                for (let dy = -35; dy <= 35; dy += 14) {
                    ctx.beginPath();
                    ctx.moveTo(-8, dy - 6);
                    ctx.lineTo(8, dy + 6);
                    ctx.stroke();
                }
            } else {
                // Vågräta springor (korsat)
                for (let dy = -40; dy <= 40; dy += 10) {
                    ctx.beginPath();
                    ctx.moveTo(-10, dy);
                    ctx.lineTo(10, dy);
                    ctx.stroke();
                }
            }
            ctx.restore();
        }
