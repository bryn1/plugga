/* page:skala fn:calculateTabB deps:formatBestLength,formatNum src:skala/index.html:app-block L801-L837 MC 13056 */
function calculateTabB() {
            const sLeft = parseFloat(document.getElementById('calcB_scaleLeft').value);
            const sRight = parseFloat(document.getElementById('calcB_scaleRight').value);
            const realVal = parseFloat(document.getElementById('calcB_realVal').value);
            const realUnit = document.getElementById('calcB_realUnit').value;

            const stepsEl = document.getElementById('calcB_steps');
            const resEl = document.getElementById('calcB_result');

            if (!sLeft || !sRight || !realVal || sLeft <= 0 || sRight <= 0 || realVal <= 0) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Fyll i positiva tal i alla fält.</p>`;
                resEl.textContent = "-";
                return;
            }

            // Bild = Verklighet * (sLeft / sRight)
            const imgInSameUnit = realVal * (sLeft / sRight);
            const imgMm = imgInSameUnit * unitToMm[realUnit];

            let html = `
                <div class="bg-white/80 p-3 rounded-lg border border-blue-100">
                    <span class="font-bold text-blue-900">Steg 1: Tolka skalan (${formatNum(sLeft)} : ${formatNum(sRight)})</span><br>
                    ${sLeft < sRight ? `Skalan är en <strong>förminskning</strong>. Vi dividerar verkligheten med ${formatNum(sRight / sLeft)}.` : `Skalan är en <strong>förstoring</strong>. Vi multiplicerar verkligheten med ${formatNum(sLeft / sRight)}.`}
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-blue-100">
                    <span class="font-bold text-blue-900">Steg 2: Beräkna längden på bilden</span><br>
                    ${formatNum(realVal)} ${realUnit} × (${formatNum(sLeft)} / ${formatNum(sRight)}) = <strong>${formatNum(imgInSameUnit)} ${realUnit}</strong>
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-blue-100">
                    <span class="font-bold text-blue-900">Steg 3: Omvandla till lämplig bild-enhet</span><br>
                    ${formatNum(imgInSameUnit)} ${realUnit} = <strong>${formatBestLength(imgMm)}</strong>
                </div>
            `;

            stepsEl.innerHTML = html;
            resEl.textContent = formatBestLength(imgMm);
        }
