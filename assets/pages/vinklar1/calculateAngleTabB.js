/* page:vinklar1 fn:calculateAngleTabB deps:- src:vinklar1/index.html:app-block L687-L718 MC 13056 */
        function calculateAngleTabB() {
            const known = parseFloat(document.getElementById('calcB_angle').value);
            const stepsEl = document.getElementById('calcB_angleSteps');
            const resEl = document.getElementById('calcB_angleResult');

            if (isNaN(known) || known <= 0 || known >= 180) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Ange en vinkel mellan 1° och 179°.</p>`;
                resEl.textContent = "-";
                return;
            }

            const v = 180 - known;
            document.getElementById('calcB_svgKnown').textContent = `${known}°`;

            const rad = (-known * Math.PI) / 180;
            const rx = 130 + 75 * Math.cos(rad);
            const ry = 95 + 75 * Math.sin(rad);
            document.getElementById('calcB_ray').setAttribute('x2', rx.toFixed(1));
            document.getElementById('calcB_ray').setAttribute('y2', ry.toFixed(1));

            stepsEl.innerHTML = `
                <div class="bg-white/80 p-3 rounded-lg border border-blue-100">
                    <span class="font-bold text-blue-900">Steg 1: Använd regeln för sidovinklar</span><br>
                    Sidovinklar ligger längs en rak linje (rak vinkel) och är tillsammans alltid <strong>180°</strong>.
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-blue-100">
                    <span class="font-bold text-blue-900">Steg 2: Subtrahera den kända sidovinkeln</span><br>
                    v = 180° − ${known}° = <strong>${v}°</strong>
                </div>
            `;
            resEl.textContent = `v = ${v}°`;
        }
