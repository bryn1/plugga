/* page:ljus fn:gradeExam deps:- src:ljus/index.html:app-block L1857-L1966 MC 13056 */
        function gradeExam(event) {
            event.preventDefault();
            let totalScore = 0;

            // Fråga 1 (2p)
            const q1 = document.querySelector('input[name="q1"]:checked')?.value;
            const fb1 = document.getElementById('feedback-q1');
            fb1.classList.remove('hidden');
            if (q1 === 'B') {
                totalScore += 2;
                fb1.className = 'mt-3 p-3 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-900';
                fb1.innerHTML = '<strong>Rätt (2/2 p)!</strong> Ljus rör sig alltid rätlinjigt. Klippan blockerar ljuset för Båt A, medan strålen precis når masttoppen på Båt B och lyser rakt på Båt C.';
            } else {
                fb1.className = 'mt-3 p-3 rounded-xl text-sm bg-rose-50 border border-rose-200 text-rose-900';
                fb1.innerHTML = '<strong>Fel (0/2 p).</strong> Rätt svar är <em>Endast Båt C (och precis i överkant på Båt B)</em>. Följ den streckade siktlinjen från fyren över klippans topp – allt under linjen ligger i skugga.';
            }

            // Fråga 2 (2p)
            const q2 = document.querySelector('input[name="q2"]:checked')?.value;
            const fb2 = document.getElementById('feedback-q2');
            fb2.classList.remove('hidden');
            if (q2 === '60') {
                totalScore += 2;
                fb2.className = 'mt-3 p-3 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-900';
                fb2.innerHTML = '<strong>Rätt (2/2 p)!</strong> Normalen är 90° mot spegeln. Om vinkeln mot ytan är 30°, blir infallsvinkeln mot normalen 90° - 30° = 60°. Då blir reflektionsvinkeln också 60°!';
            } else {
                fb2.className = 'mt-3 p-3 rounded-xl text-sm bg-rose-50 border border-rose-200 text-rose-900';
                fb2.innerHTML = '<strong>Fel (0/2 p).</strong> Rätt svar är <strong>60°</strong>. En vanlig fälla! Vinklar mäts alltid mot normalen (90° - 30° = 60°), inte mot spegelytan.';
            }

            // Fråga 3 (2p)
            const q3 = document.querySelector('input[name="q3"]:checked')?.value;
            const fb3 = document.getElementById('feedback-q3');
            fb3.classList.remove('hidden');
            if (q3 === 'A') {
                totalScore += 2;
                fb3.className = 'mt-3 p-3 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-900';
                fb3.innerHTML = '<strong>Rätt (2/2 p)!</strong> Linsen är tjockast på mitten (konvex samlingslins) och bryter ihop ljuset mot brännpunkten. Den används vid översynthet.';
            } else {
                fb3.className = 'mt-3 p-3 rounded-xl text-sm bg-rose-50 border border-rose-200 text-rose-900';
                fb3.innerHTML = '<strong>Fel (0/2 p).</strong> Rätt svar är <em>Konvex lins (samlingslins) – korrigerar översynthet</em>.';
            }

            // Fråga 4 (4p - 1p per rätt)
            const f4_1 = document.querySelector('select[name="q4_1"]').value;
            const f4_2 = document.querySelector('select[name="q4_2"]').value;
            const f4_3 = document.querySelector('select[name="q4_3"]').value;
            const f4_4 = document.querySelector('select[name="q4_4"]').value;
            let q4Score = 0;
            if (f4_1 === 'uv') q4Score++;
            if (f4_2 === 'pol') q4Score++;
            if (f4_3 === 'tot') q4Score++;
            if (f4_4 === 'ir') q4Score++;
            totalScore += q4Score;

            const fb4 = document.getElementById('feedback-q4');
            fb4.classList.remove('hidden');
            fb4.className = q4Score === 4 
                ? 'mt-3 p-3 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'mt-3 p-3 rounded-xl text-sm bg-amber-50 border border-amber-200 text-amber-900';
            fb4.innerHTML = `<strong>Du fick ${q4Score}/4 poäng på begreppen.</strong> Rätt ordning: 1. Ultraviolett strålning (UV), 2. Polariserat ljus, 3. Totalreflektion, 4. Infraröd strålning (IR).`;

            // Fråga 5 (2p)
            const q5 = document.querySelector('input[name="q5"]:checked')?.value;
            const fb5 = document.getElementById('feedback-q5');
            fb5.classList.remove('hidden');
            if (q5 === 'B') {
                totalScore += 2;
                fb5.className = 'mt-3 p-3 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-900';
                fb5.innerHTML = '<strong>Rätt (2/2 p)!</strong> Ett föremål har den färg som det reflekterar till våra ögon, medan övriga färger absorberas.';
            } else {
                fb5.className = 'mt-3 p-3 rounded-xl text-sm bg-rose-50 border border-rose-200 text-rose-900';
                fb5.innerHTML = '<strong>Fel (0/2 p).</strong> Rätt svar är att citronen <em>reflekterar gult ljus och absorberar övriga färger</em>.';
            }

            // Fråga 6 (4p - Nyckelordskontroll + Mönstersvar)
            const q6Text = document.getElementById('q6-text').value.toLowerCase();
            let q6Score = 0;
            if (q6Text.includes('bryt') || q6Text.includes('riktning')) q6Score++;
            if (q6Text.includes('normalen')) q6Score++;
            if (q6Text.includes('tät') || q6Text.includes('tunn') || q6Text.includes('hastighet') || q6Text.includes('snabb')) q6Score++;
            if (q6Text.includes('hjärna') || q6Text.includes('öga') || q6Text.includes('rakt')) q6Score++;
            totalScore += q6Score;

            const fb6 = document.getElementById('feedback-q6');
            fb6.classList.remove('hidden');
            fb6.innerHTML = `
                <div class="font-bold text-blue-900 mb-1">Automatisk bedömning av nyckelbegrepp: ${q6Score}/4 poäng</div>
                <p class="mb-2">Jämför ditt svar med mönstersvaret nedan:</p>
                <div class="bg-white p-3 rounded-lg border border-blue-200 text-slate-700">
                    <strong>Mönstersvar:</strong> När ljuset från stenen går från vattnet (tätare ämne) ut i luften (tunnare ämne) ökar ljusets hastighet och strålen <strong>bryts från normalen</strong>. Eftersom våra ögon och hjärna alltid utgår från att ljuset har färdats helt rakt fram, luras vi att tro att stenen ligger högre upp och längre bort än den egentligen gör.
                </div>
            `;

            // Visa totalresultat
            const resultBanner = document.getElementById('exam-result-banner');
            resultBanner.classList.remove('hidden');
            document.getElementById('exam-total-score').textContent = `${totalScore} / 16 poäng`;
            
            const gradeText = document.getElementById('exam-grade-feedback');
            if (totalScore >= 14) {
                gradeText.textContent = "Fantastiskt jobbat! Du har superkoll på både begrepp, vinklar och fysikaliska förklaringar inför provet.";
            } else if (totalScore >= 10) {
                gradeText.textContent = "Bra jobbat! Du har koll på grunderna. Läs igenom förklaringarna på de frågor du missade och testa labbet för att finslipa detaljerna.";
            } else {
                gradeText.textContent = "Bra start! Gå tillbaka till Fakta-fliken och Flashcards för att träna in begreppen, och gör sedan om provet.";
            }

            resultBanner.scrollIntoView({ behavior: 'smooth' });
        }
