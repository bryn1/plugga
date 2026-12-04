/* page:skala fn:calculateTabC deps:formatBestLength,formatNum src:skala/index.html:app-block L848-L884 MC 13056 */
function calculateTabC() {
            const sLeft = parseFloat(document.getElementById('calcC_scaleLeft').value);
            const sRight = parseFloat(document.getElementById('calcC_scaleRight').value);
            const imgVal = parseFloat(document.getElementById('calcC_imgVal').value);
            const imgUnit = document.getElementById('calcC_imgUnit').value;

            const stepsEl = document.getElementById('calcC_steps');
            const resEl = document.getElementById('calcC_result');

            if (!sLeft || !sRight || !imgVal || sLeft <= 0 || sRight <= 0 || imgVal <= 0) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Fyll i positiva tal i alla fält.</p>`;
                resEl.textContent = "-";
                return;
            }

            // Verklighet = Bild * (sRight / sLeft)
            const realInSameUnit = imgVal * (sRight / sLeft);
            const realMm = realInSameUnit * unitToMm[imgUnit];

            let html = `
                <div class="bg-white/80 p-3 rounded-lg border border-emerald-100">
                    <span class="font-bold text-emerald-900">Steg 1: Tolka skalan (${formatNum(sLeft)} : ${formatNum(sRight)})</span><br>
                    ${sLeft < sRight ? `1 ${imgUnit} på bilden är ${formatNum(sRight / sLeft)} ${imgUnit} i verkligheten.` : `${formatNum(sLeft / sRight)} ${imgUnit} på bilden är 1 ${imgUnit} i verkligheten.`}
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-emerald-100">
                    <span class="font-bold text-emerald-900">Steg 2: Beräkna längden i verkligheten</span><br>
                    ${formatNum(imgVal)} ${imgUnit} × (${formatNum(sRight)} / ${formatNum(sLeft)}) = <strong>${formatNum(realInSameUnit)} ${imgUnit}</strong>
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-emerald-100">
                    <span class="font-bold text-emerald-900">Steg 3: Omvandla till lämplig enhet</span><br>
                    ${formatNum(realInSameUnit)} ${imgUnit} = <strong>${formatBestLength(realMm)}</strong>
                </div>
            `;

            stepsEl.innerHTML = html;
            resEl.textContent = formatBestLength(realMm);
        }
