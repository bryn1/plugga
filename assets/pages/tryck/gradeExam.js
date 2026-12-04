/* page:tryck fn:gradeExam deps:- src:tryck/index.html:app-block L1639-L1697 MC 13056 */
        function gradeExam() {
            let totalScore = 0;

            // Rätta Del 1 (5p)
            examPart1Data.forEach(item => {
                const selected = document.querySelector(`input[name="${item.id}"]:checked`);
                const fb = document.getElementById(`fb-${item.id}`);
                fb.classList.remove('hidden');
                if (selected && parseInt(selected.value) === item.correct) {
                    totalScore += 1;
                    fb.innerText = "✓ Rätt (1p)";
                    fb.className = "text-xs font-bold text-emerald-700 pt-1";
                } else {
                    fb.innerText = `✗ Fel. Rätt svar: ${item.opts[item.correct]}`;
                    fb.className = "text-xs font-bold text-red-600 pt-1";
                }
            });

            // Rätta Del 2 (6p)
            examPart2Data.forEach(item => {
                const val = document.getElementById(`sel-${item.id}`).value;
                const fb = document.getElementById(`fb-${item.id}`);
                fb.classList.remove('hidden');
                if (val === item.answer) {
                    totalScore += 1;
                    fb.innerText = "✓ Rätt (1p)";
                    fb.className = "text-xs font-bold text-emerald-700";
                } else {
                    fb.innerText = `✗ Fel. Rätt begrepp: ${item.answer}`;
                    fb.className = "text-xs font-bold text-red-600";
                }
            });

            // Summera Del 3 från självrättnings-checkboxar (9p)
            examPart3Data.forEach(item => {
                const checks = document.querySelectorAll(`.self-check-${item.id}`);
                let checkedCount = 0;
                checks.forEach(c => { if (c.checked) checkedCount++; });
                const earned = (checkedCount / checks.length) * item.maxPts;
                totalScore += earned;
            });

            // Avrunda snyggt (t.ex. 16.5)
            const finalScore = Math.round(totalScore * 10) / 10;
            document.getElementById('exam-total-score').innerText = finalScore;

            const banner = document.getElementById('exam-result-banner');
            banner.classList.remove('hidden');
            document.getElementById('exam-grade-title').innerText = `Ditt resultat: ${finalScore} av 20 poäng!`;

            const msg = document.getElementById('exam-grade-msg');
            if (finalScore >= 17) {
                msg.innerText = "Fantastiskt! Du behärskar både begreppen och de fysikaliska resonemangen på en mycket hög nivå.";
            } else if (finalScore >= 12) {
                msg.innerText = "Bra jobbat! Du har god koll på grunderna. Se till att du även öppnar och självrättar alla frågor i Del 3.";
            } else {
                msg.innerText = "Bra början! Gå igenom felen ovan, öppna checklistorna i Del 3 och öva gärna mer på Flashcards och Simuleringar.";
            }
        }
