/* page:brak1 fn:drawPieSVG deps:- src:brak1/index.html:app-block L472-L500 MC 13056 */
        function drawPieSVG(svgId, num, den, fillColor, strokeColor) {
            const svg = document.getElementById(svgId);
            const r = 95;
            let content = '';

            // Rita varje tårtbit
            for (let i = 0; i < den; i++) {
                const startAngle = (i * 360) / den - 90;
                const endAngle = ((i + 1) * 360) / den - 90;

                const startRad = (startAngle * Math.PI) / 180;
                const endRad = (endAngle * Math.PI) / 180;

                const x1 = r * Math.cos(startRad);
                const y1 = r * Math.sin(startRad);
                const x2 = r * Math.cos(endRad);
                const y2 = r * Math.sin(endRad);

                const largeArc = (360 / den) > 180 ? 1 : 0;
                const isFilled = i < num;
                const sliceFill = isFilled ? fillColor : '#f1f5f9';

                content += `<path d="M 0 0 L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${sliceFill}" stroke="${strokeColor}" stroke-width="2" stroke-linejoin="round" />`;
            }

            // Yttre cirkelram
            content += `<circle cx="0" cy="0" r="${r}" fill="none" stroke="#1e293b" stroke-width="2.5" />`;
            svg.innerHTML = content;
        }
