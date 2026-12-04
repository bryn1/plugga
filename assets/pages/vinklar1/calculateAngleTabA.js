/* page:vinklar1 fn:calculateAngleTabA deps:- src:vinklar1/index.html:app-block L652-L684 MC 13056 */
        function calculateAngleTabA() {
            const known = parseFloat(document.getElementById('calcA_angle').value);
            const stepsEl = document.getElementById('calcA_angleSteps');
            const resEl = document.getElementById('calcA_angleResult');

            if (isNaN(known) || known <= 0 || known >= 90) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Ange en vinkel mellan 1° och 89°.</p>`;
                resEl.textContent = "-";
                return;
            }

            const v = 90 - known;
            document.getElementById('calcA_svgKnown').textContent = `${known}°`;

            // Uppdatera linjen i den lilla illustrationen
            const rad = (-known * Math.PI) / 180;
            const rx = 40 + 105 * Math.cos(rad);
            const ry = 110 + 105 * Math.sin(rad);
            document.getElementById('calcA_ray').setAttribute('x2', rx.toFixed(1));
            document.getElementById('calcA_ray').setAttribute('y2', ry.toFixed(1));

            stepsEl.innerHTML = `
                <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                    <span class="font-bold text-indigo-900">Steg 1: Använd regeln för rät vinkel</span><br>
                    En rät vinkel är alltid <strong>90°</strong>. Tillsammans blir vinklarna 90°.
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                    <span class="font-bold text-indigo-900">Steg 2: Subtrahera den kända vinkeln</span><br>
                    v = 90° − ${known}° = <strong>${v}°</strong>
                </div>
            `;
            resEl.textContent = `v = ${v}°`;
        }
