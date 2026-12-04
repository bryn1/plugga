/* page:skala fn:calculateTabA deps:formatNum src:skala/index.html:app-block L726-L790 MC 13056 */
function calculateTabA() {
            const imgVal = parseFloat(document.getElementById('calcA_imgVal').value);
            const imgUnit = document.getElementById('calcA_imgUnit').value;
            const realVal = parseFloat(document.getElementById('calcA_realVal').value);
            const realUnit = document.getElementById('calcA_realUnit').value;

            const stepsEl = document.getElementById('calcA_steps');
            const resEl = document.getElementById('calcA_result');

            if (!imgVal || !realVal || imgVal <= 0 || realVal <= 0) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Fyll i positiva tal i båda fälten.</p>`;
                resEl.textContent = "-";
                return;
            }

            // Omvandla båda till mm för exakt jämförelse
            const imgMm = imgVal * unitToMm[imgUnit];
            const realMm = realVal * unitToMm[realUnit];

            // Välj en pedagogisk gemensam enhet (cm om båda >= 1 cm, annars mm)
            let commonUnit = 'cm';
            let imgCommon = imgMm / 10;
            let realCommon = realMm / 10;

            if (imgMm < 10 || realMm < 10) {
                commonUnit = 'mm';
                imgCommon = imgMm;
                realCommon = realMm;
            }

            let html = `
                <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                    <span class="font-bold text-indigo-900">Steg 1: Ställ upp Bild : Verklighet</span><br>
                    ${formatNum(imgVal)} ${imgUnit} : ${formatNum(realVal)} ${realUnit}
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                    <span class="font-bold text-indigo-900">Steg 2: Gör om till samma enhet (${commonUnit})</span><br>
                    ${formatNum(imgCommon)} ${commonUnit} : ${formatNum(realCommon)} ${commonUnit}
                </div>
            `;

            if (imgCommon <= realCommon) {
                // Förminskning: dividera båda sidor med imgCommon
                const ratio = realCommon / imgCommon;
                html += `
                    <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                        <span class="font-bold text-indigo-900">Steg 3: Förkorta så att bilden blir 1 (dela med ${formatNum(imgCommon)})</span><br>
                        (${formatNum(imgCommon)} / ${formatNum(imgCommon)}) : (${formatNum(realCommon)} / ${formatNum(imgCommon)}) = <strong>1 : ${formatNum(ratio)}</strong>
                    </div>
                `;
                resEl.textContent = `1 : ${formatNum(ratio)} (Förminskning)`;
            } else {
                // Förstoring: dividera båda sidor med realCommon
                const ratio = imgCommon / realCommon;
                html += `
                    <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                        <span class="font-bold text-indigo-900">Steg 3: Förkorta så att verkligheten blir 1 (dela med ${formatNum(realCommon)})</span><br>
                        (${formatNum(imgCommon)} / ${formatNum(realCommon)}) : (${formatNum(realCommon)} / ${formatNum(realCommon)}) = <strong>${formatNum(ratio)} : 1</strong>
                    </div>
                `;
                resEl.textContent = `${formatNum(ratio)} : 1 (Förstoring)`;
            }

            stepsEl.innerHTML = html;
        }
