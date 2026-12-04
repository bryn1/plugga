/* page:rorelse-och-kraft fn:drawTroghetScene deps:- src:rorelse-och-kraft/index.html:app-block L1069-L1134 MC 13056 */
        function drawTroghetScene() {
            const w = tCanvas.width;
            const h = tCanvas.height;
            tCtx.clearRect(0, 0, w, h);

            const groundY = h - 45;
            const wallX = w - 65;

            // Väg
            tCtx.fillStyle = '#334155';
            tCtx.fillRect(0, groundY, w, 45);
            tCtx.fillStyle = '#f8fafc';
            for (let x = 10; x < w; x += 50) tCtx.fillRect(x, groundY + 20, 25, 4);

            // Betongvägg (hinder)
            tCtx.fillStyle = '#94a3b8';
            tCtx.fillRect(wallX, groundY - 110, 35, 110);
            tCtx.strokeStyle = '#475569';
            tCtx.lineWidth = 2;
            tCtx.strokeRect(wallX, groundY - 110, 35, 110);

            // Bilkaross
            const carY = groundY - 50;
            tCtx.fillStyle = '#2563eb';
            tCtx.beginPath();
            tCtx.roundRect(tState.carX, carY, 130, 36, 8);
            tCtx.fill();

            // Kupé / Tak
            tCtx.fillStyle = '#93c5fd';
            tCtx.beginPath();
            tCtx.roundRect(tState.carX + 25, carY - 24, 75, 26, 6);
            tCtx.fill();

            // Krockdocka inne i bilen
            const dummyX = tState.carX + 68 + tState.dummyOffset;
            tCtx.fillStyle = '#f59e0b';
            tCtx.beginPath();
            tCtx.arc(dummyX, carY - 11, 7, 0, Math.PI * 2); // huvud
            tCtx.fill();
            tCtx.fillRect(dummyX - 4, carY - 4, 8, 12); // kropp

            // Bilbälte ritas om det är på
            if (document.getElementById('toggle-balte').checked) {
                tCtx.strokeStyle = '#1e293b';
                tCtx.lineWidth = 3;
                tCtx.beginPath();
                tCtx.moveTo(tState.carX + 60, carY - 6);
                tCtx.lineTo(dummyX + 4, carY + 6);
                tCtx.stroke();
            }

            // Hjul
            tCtx.fillStyle = '#0f172a';
            tCtx.beginPath();
            tCtx.arc(tState.carX + 28, groundY - 10, 12, 0, Math.PI * 2);
            tCtx.arc(tState.carX + 102, groundY - 10, 12, 0, Math.PI * 2);
            tCtx.fill();

            // Löst paket på biltaket
            const pkgDrawY = (carY - 42) + tState.pkgY;
            tCtx.fillStyle = '#dc2626';
            tCtx.beginPath();
            tCtx.roundRect(tState.pkgX, pkgDrawY, 26, 18, 4);
            tCtx.fill();
        }
