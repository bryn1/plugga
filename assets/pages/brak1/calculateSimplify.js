/* page:brak1 fn:calculateSimplify deps:gcd src:brak1/index.html:app-block L710-L747 MC 13056 */
        function calculateSimplify() {
            const num = parseInt(document.getElementById('simp_num').value);
            const den = parseInt(document.getElementById('simp_den').value);
            const stepsEl = document.getElementById('simp_steps');
            const resEl = document.getElementById('simp_result');

            if (!num || !den || num <= 0 || den <= 0) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Ange positiva heltal i både täljare och nämnare.</p>`;
                resEl.textContent = "-";
                return;
            }

            const divisor = gcd(num, den);
            const simpNum = num / divisor;
            const simpDen = den / divisor;

            if (divisor === 1) {
                stepsEl.innerHTML = `
                    <div class="bg-white/80 p-3.5 rounded-lg border border-indigo-100">
                        <span class="font-bold text-indigo-900">Kan inte förkortas mer!</span><br>
                        Det finns inget tal (större än 1) som går jämnt upp i både <strong>${num}</strong> och <strong>${den}</strong>. Bråket står redan i <strong>enklaste form</strong>.
                    </div>
                `;
                resEl.textContent = `${num} / ${den}`;
            } else {
                stepsEl.innerHTML = `
                    <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                        <span class="font-bold text-indigo-900">Steg 1: Hitta största talet som delar både ${num} och ${den}</span><br>
                        Både ${num} och ${den} finns i <strong>${divisor}:ans tabell</strong> (största gemensamma delare är ${divisor}).
                    </div>
                    <div class="bg-white/80 p-3 rounded-lg border border-indigo-100">
                        <span class="font-bold text-indigo-900">Steg 2: Dividera både täljare och nämnare med ${divisor}</span><br>
                        (${num} ÷ ${divisor}) / (${den} ÷ ${divisor}) = <strong>${simpNum} / ${simpDen}</strong>
                    </div>
                `;
                resEl.textContent = simpDen === 1 ? `${simpNum} (heltal)` : `${simpNum} / ${simpDen}`;
            }
        }
