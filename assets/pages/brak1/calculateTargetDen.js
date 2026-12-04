/* page:brak1 fn:calculateTargetDen deps:- src:brak1/index.html:app-block L757-L799 MC 13056 */
        function calculateTargetDen() {
            const num = parseInt(document.getElementById('targ_num').value);
            const den = parseInt(document.getElementById('targ_den').value);
            const newDen = parseInt(document.getElementById('targ_newDen').value);

            const stepsEl = document.getElementById('targ_steps');
            const resEl = document.getElementById('targ_result');
            const newNumBox = document.getElementById('targ_newNumBox');

            if (!num || !den || !newDen || num <= 0 || den <= 0 || newDen <= 0) {
                stepsEl.innerHTML = `<p class="text-slate-500 italic">Fyll i positiva tal i alla fält.</p>`;
                resEl.textContent = "-";
                newNumBox.textContent = "?";
                return;
            }

            if (newDen % den !== 0 || newDen < den) {
                stepsEl.innerHTML = `
                    <div class="bg-white/80 p-3.5 rounded-lg border border-amber-200 text-amber-900">
                        <span class="font-bold">Obs!</span> Nämnaren <strong>${den}</strong> går inte jämnt upp i <strong>${newDen}</strong> med ett heltal. Välj en ny nämnare som är en multipel av ${den} (t.ex. ${den * 2}, ${den * 3}, ${den * 5}).
                    </div>
                `;
                resEl.textContent = "Välj en multipel av " + den;
                newNumBox.textContent = "?";
                return;
            }

            const factor = newDen / den;
            const newNum = num * factor;
            newNumBox.textContent = newNum;

            stepsEl.innerHTML = `
                <div class="bg-white/80 p-3 rounded-lg border border-amber-100">
                    <span class="font-bold text-amber-900">Steg 1: Ta reda på vad vi förlängt nämnaren med</span><br>
                    ${newDen} ÷ ${den} = <strong>${factor}</strong>. Vi måste alltså förlänga med <strong>${factor}</strong>.
                </div>
                <div class="bg-white/80 p-3 rounded-lg border border-amber-100">
                    <span class="font-bold text-amber-900">Steg 2: Multiplicera även täljaren med ${factor}</span><br>
                    (${num} × ${factor}) / (${den} × ${factor}) = <strong>${newNum} / ${newDen}</strong>
                </div>
            `;
            resEl.textContent = `${newNum} / ${newDen}`;
        }
