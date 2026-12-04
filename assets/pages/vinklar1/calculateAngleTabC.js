/* page:vinklar1 fn:calculateAngleTabC deps:- src:vinklar1/index.html:app-block L721-L750 MC 13056 */
        function calculateAngleTabC() {
            const a1 = parseFloat(document.getElementById('calcC_angle1').value) || 0;
            const a2 = parseFloat(document.getElementById('calcC_angle2').value) || 0;
            const stepsEl = document.getElementById('calcC_angleSteps');
            const resEl = document.getElementById('calcC_angleResult');

            if (a1 <= 0 || a2 < 0 || (a1 + a2) >= 360) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Summan av de kända vinklarna måste vara mindre än 360°.</p>`;
                resEl.textContent = "-";
                return;
            }

            const sumKnown = a1 + a2;
            const v = 360 - sumKnown;

            document.getElementById('calcC_svgA').textContent = `${a1}°`;
            document.getElementById('calcC_svgB').textContent = `${a2}°`;

            stepsEl.innerHTML = `
                <div class="bg-white/80 p-3 rounded-lg border border-amber-100">
                    <span class="font-bold text-amber-900">Steg 1: Addera de kända vinklarna</span><br>
                    ${a1}° + ${a2}° = <strong>${sumKnown}°</strong>
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-amber-100">
                    <span class="font-bold text-amber-900">Steg 2: Ett helt varv är 360°</span><br>
                    v = 360° − ${sumKnown}° = <strong>${v}°</strong>
                </div>
            `;
            resEl.textContent = `v = ${v}°`;
        }
