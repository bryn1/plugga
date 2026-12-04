/* page:rorelse-och-kraft fn:drawGylleneScene deps:drawArrow src:rorelse-och-kraft/index.html:app-block L1274-L1338 MC 13056 */
        function drawGylleneScene(rampLength = 4.0, force = 500) {
            if (!gyCanvas) return;
            const w = gyCanvas.width;
            const h = gyCanvas.height;
            gyCtx.clearRect(0, 0, w, h);

            const groundY = h - 40;
            const platformW = 95;
            const platformH = 85;
            const platformX = w - platformW - 25;

            // Mark
            gyCtx.fillStyle = '#cbd5e1';
            gyCtx.fillRect(0, groundY, w, 40);

            // Lastbilsflak / Avsats
            gyCtx.fillStyle = '#475569';
            gyCtx.fillRect(platformX, groundY - platformH, platformW, platformH);
            gyCtx.fillStyle = '#ffffff';
            gyCtx.font = 'bold 11px Inter, sans-serif';
            gyCtx.textAlign = 'center';
            gyCtx.fillText('Höjd: 2,0 m', platformX + platformW / 2, groundY - platformH / 2);

            // Rampens startpunkt beror på rampLength (2m till 8m)
            const maxRampPx = platformX - 35;
            const rampPx = (rampLength / 8) * maxRampPx;
            const startX = platformX - rampPx;

            // Rita lutande planet
            gyCtx.fillStyle = '#e9d5ff';
            gyCtx.strokeStyle = '#9333ea';
            gyCtx.lineWidth = 3;
            gyCtx.beginPath();
            gyCtx.moveTo(startX, groundY);
            gyCtx.lineTo(platformX, groundY - platformH);
            gyCtx.lineTo(platformX, groundY);
            gyCtx.closePath();
            gyCtx.fill();
            gyCtx.stroke();

            // Rita tunnan mitt på rampen
            const midX = (startX + platformX) / 2;
            const midY = (groundY + (groundY - platformH)) / 2;
            const angle = Math.atan2(-platformH, rampPx);

            gyCtx.save();
            gyCtx.translate(midX, midY);
            gyCtx.rotate(angle);
            gyCtx.fillStyle = '#7e22ce';
            gyCtx.beginPath();
            gyCtx.roundRect(-20, -34, 40, 32, 6);
            gyCtx.fill();
            gyCtx.fillStyle = '#ffffff';
            gyCtx.font = 'bold 10px Inter, sans-serif';
            gyCtx.fillText('100 kg', 0, -14);

            // Dragkraftspil uppför rampen
            drawArrow(gyCtx, 20, -18, 20 + (force / 1000) * 90, -18, '#16a34a', `F = ${force} N`);
            gyCtx.restore();

            // Sträcketikett längs rampen
            gyCtx.fillStyle = '#581c87';
            gyCtx.font = 'bold 12px Inter, sans-serif';
            gyCtx.fillText(`Sträcka s = ${rampLength.toFixed(1)} m`, midX, groundY - 12);
        }
