/* page:vinklar1 fn:calculateAngleTabD deps:- src:vinklar1/index.html:app-block L753-L780 MC 13056 */
        function calculateAngleTabD() {
            const known = parseFloat(document.getElementById('calcD_angle').value);
            const stepsEl = document.getElementById('calcD_angleSteps');
            const resEl = document.getElementById('calcD_angleResult');

            if (isNaN(known) || known <= 0 || known >= 180) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Ange en vinkel mellan 1° och 179°.</p>`;
                resEl.textContent = "-";
                return;
            }

            const v = known; // Vertikalvinklar är lika stora
            const y = 180 - known; // Sidovinkel

            document.getElementById('calcD_svgKnown').textContent = `${known}°`;

            stepsEl.innerHTML = `
                <div class="bg-white/80 p-3 rounded-lg border border-emerald-100">
                    <span class="font-bold text-emerald-900">Steg 1: Hitta vertikalvinkeln (v)</span><br>
                    Vinklar som står mitt emot varandra vid korsande linjer kallas <strong>vertikalvinklar</strong> och är alltid lika stora: <strong>v = ${v}°</strong>.
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-emerald-100">
                    <span class="font-bold text-emerald-900">Steg 2: Hitta sidovinklarna (y och z)</span><br>
                    y är sidovinkel till ${known}°: y = 180° − ${known}° = <strong>${y}°</strong>. Då är även z = <strong>${y}°</strong>.
                </div>
            `;
            resEl.textContent = `v = ${v}° • y = ${y}° • z = ${y}°`;
        }
