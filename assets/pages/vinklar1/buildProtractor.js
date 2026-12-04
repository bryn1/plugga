/* page:vinklar1 fn:buildProtractor deps:- src:vinklar1/index.html:app-block L487-L515 MC 13056 */
        function buildProtractor() {
            const group = document.getElementById('protractorGroup');
            let svgContent = '';

            // Rita gradmarkeringar var 5:e grad och siffror var 30:e grad
            for (let deg = 0; deg < 360; deg += 5) {
                const rad = (-deg * Math.PI) / 180; // Moturs som en klassisk gradskiva
                const isMajor = deg % 30 === 0;
                const isMedium = deg % 10 === 0;
                
                const rOuter = 130;
                const rInner = isMajor ? 116 : (isMedium ? 121 : 125);

                const x1 = rOuter * Math.cos(rad);
                const y1 = rOuter * Math.sin(rad);
                const x2 = rInner * Math.cos(rad);
                const y2 = rInner * Math.sin(rad);

                svgContent += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isMajor ? '#475569' : '#94a3b8'}" stroke-width="${isMajor ? '1.8' : '1'}" />`;

                if (isMajor) {
                    const rText = 143;
                    const tx = rText * Math.cos(rad);
                    const ty = rText * Math.sin(rad) + 3.5;
                    svgContent += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">${deg}°</text>`;
                }
            }
            group.innerHTML = svgContent;
        }
