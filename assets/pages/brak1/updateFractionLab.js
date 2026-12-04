/* page:brak1 fn:updateFractionLab deps:drawBarHTML,drawPieSVG src:brak1/index.html:app-block L514-L574 MC 13056 */
        function updateFractionLab() {
            const sliderNum = document.getElementById('sliderNum');
            const sliderDen = document.getElementById('sliderDen');
            const sliderFactor = document.getElementById('sliderFactor');

            let den = parseInt(sliderDen.value);
            let num = parseInt(sliderNum.value);
            const factor = parseInt(sliderFactor.value);

            // Se till att täljaren inte blir större än nämnaren (håller oss till <= 1 hel i labbet)
            sliderNum.max = den;
            if (num > den) {
                num = den;
                sliderNum.value = num;
            }

            const newNum = num * factor;
            const newDen = den * factor;

            // Uppdatera reglage-etiketter
            document.getElementById('valNumDisplay').textContent = num;
            document.getElementById('valDenDisplay').textContent = den;
            document.getElementById('valFactorDisplay').textContent = `× ${factor}`;

            // Uppdatera ekvationen
            document.getElementById('eqOrigNum').textContent = num;
            document.getElementById('eqOrigDen').textContent = den;
            document.getElementById('eqMidNum').textContent = num;
            document.getElementById('eqMidDen').textContent = den;
            document.getElementById('eqNewNum').textContent = newNum;
            document.getElementById('eqNewDen').textContent = newDen;

            document.querySelectorAll('.eqFactorText').forEach(el => el.textContent = factor);

            // Procent och decimaltal
            const dec = (num / den);
            const pct = Math.round(dec * 1000) / 10;
            const decStr = dec.toLocaleString('sv-SE', { maximumFractionDigits: 2 });
            document.getElementById('labDecimalBadge').textContent = `${pct}% = ${decStr}`;

            // Förklaringstext
            if (factor === 1) {
                document.getElementById('labExplanationText').textContent = `Dra i reglaget "Förläng med talet" för att dela in varje bit i mindre delar!`;
            } else {
                document.getElementById('labExplanationText').textContent = `Vi förlänger ${num}/${den} med ${factor}. Varje bit delas i ${factor} mindre bitar, så vi får ${newNum}/${newDen} – exakt lika mycket!`;
            }

            // Rita cirklarna
            drawPieSVG('circleBeforeSvg', num, den, '#e11d48', '#1e293b');
            drawPieSVG('circleAfterSvg', newNum, newDen, '#f43f5e', '#1e293b');

            document.getElementById('circleBeforeLabel').textContent = `${num} / ${den}`;
            document.getElementById('circleAfterLabel').textContent = `${newNum} / ${newDen}`;

            // Rita rektangelstaplarna
            drawBarHTML('barBeforeContainer', num, den, 'bg-rose-500');
            drawBarHTML('barAfterContainer', newNum, newDen, 'bg-rose-500');

            document.getElementById('barBeforeText').textContent = `${num} av ${den} delar`;
            document.getElementById('barAfterText').textContent = `${newNum} av ${newDen} delar`;
        }
