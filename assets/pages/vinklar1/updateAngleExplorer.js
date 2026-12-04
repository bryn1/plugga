/* page:vinklar1 fn:updateAngleExplorer deps:- src:vinklar1/index.html:app-block L540-L627 MC 13056 */
        function updateAngleExplorer() {
            const angle = parseInt(document.getElementById('sliderAngle').value);
            const baseRot = parseInt(document.getElementById('sliderRotation').value);

            // Uppdatera texter
            document.getElementById('valAngleDisplay').textContent = `${angle}°`;
            document.getElementById('valRotationDisplay').textContent = `${baseRot}°`;
            document.getElementById('svgAngleText').textContent = `${angle}°`;
            document.getElementById('remainingCircleText').textContent = `${360 - angle}°`;

            // Klassificering & Förklaring
            const typeResult = document.getElementById('angleTypeResult');
            const typeExpl = document.getElementById('angleTypeExplanation');
            const fractionBadge = document.getElementById('angleFractionBadge');

            // Beräkna del av ett varv
            const pct = Math.round((angle / 360) * 100);
            fractionBadge.textContent = `${pct}% av ett varv`;

            let colorHex = "#7c3aed"; // Lila standard
            let fillRgba = "rgba(124, 58, 237, 0.18)";

            if (angle < 90) {
                typeResult.textContent = "Spetsig vinkel";
                typeExpl.textContent = `Vinkeln är ${angle}°, vilket är större än 0° men mindre än en rät vinkel (90°).`;
                colorHex = "#0284c7"; // Sky
                fillRgba = "rgba(2, 132, 199, 0.18)";
            } else if (angle === 90) {
                typeResult.textContent = "Rät vinkel (90°)";
                typeExpl.textContent = "Exakt 90° (ett kvarts varv). Markerad med en liten kvadrat i vinkelspetsen!";
                colorHex = "#059669"; // Emerald
                fillRgba = "rgba(5, 150, 105, 0.22)";
            } else if (angle < 180) {
                typeResult.textContent = "Trubbig vinkel";
                typeExpl.textContent = `Vinkeln är ${angle}°, vilket är större än en rät vinkel (90°) men mindre än en rak vinkel (180°).`;
                colorHex = "#d97706"; // Amber
                fillRgba = "rgba(217, 119, 6, 0.18)";
            } else if (angle === 180) {
                typeResult.textContent = "Rak vinkel (180°)";
                typeExpl.textContent = "Exakt 180° (ett halvt varv). Vinkelbenen bildar tillsammans en helt rak linje.";
                colorHex = "#4f46e5"; // Indigo
                fillRgba = "rgba(79, 70, 229, 0.18)";
            } else {
                typeResult.textContent = "Vinkel större än 180° (Konvex)";
                typeExpl.textContent = `Vinkeln är ${angle}°, vilket är större än ett halvt varv (180°) men mindre än ett helt varv (360°).`;
                colorHex = "#e11d48"; // Rose
                fillRgba = "rgba(225, 29, 72, 0.16)";
            }

            // Rita om SVG-vinkeln
            const drawingGroup = document.getElementById('angleDrawingGroup');
            drawingGroup.setAttribute('transform', `rotate(${-baseRot})`);

            const movingRay = document.getElementById('movingRayGroup');
            movingRay.setAttribute('transform', `rotate(${-angle})`);

            const sector = document.getElementById('angleSector');
            const arc = document.getElementById('angleArc');

            sector.setAttribute('fill', fillRgba);
            arc.setAttribute('stroke', colorHex);

            // Beräkna koordinater för vinkelbåge och sektor
            const rSector = 115;
            const rArc = 42;
            const rad = (-angle * Math.PI) / 180;
            const largeArcFlag = angle > 180 ? 1 : 0;

            const sx = rSector * Math.cos(rad);
            const sy = rSector * Math.sin(rad);
            sector.setAttribute('d', `M 0 0 L ${rSector} 0 A ${rSector} ${rSector} 0 ${largeArcFlag} 0 ${sx.toFixed(2)} ${sy.toFixed(2)} Z`);

            if (angle === 90) {
                // Rita rät-vinkel-kvadrat istället för båge
                arc.setAttribute('d', `M 28 0 L 28 -28 L 0 -28`);
            } else {
                const ax = rArc * Math.cos(rad);
                const ay = rArc * Math.sin(rad);
                arc.setAttribute('d', `M ${rArc} 0 A ${rArc} ${rArc} 0 ${largeArcFlag} 0 ${ax.toFixed(2)} ${ay.toFixed(2)}`);
            }

            // Placera grad-etiketten mitt i vinkelns bisektris
            const midRad = (-(angle / 2 + baseRot) * Math.PI) / 180;
            const labelDist = 72;
            const lx = labelDist * Math.cos(midRad);
            const ly = labelDist * Math.sin(midRad);
            document.getElementById('angleLabelGroup').setAttribute('transform', `translate(${lx.toFixed(1)}, ${ly.toFixed(1)})`);
        }
