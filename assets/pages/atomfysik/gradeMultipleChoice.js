/* page:atomfysik fn:gradeMultipleChoice deps:- src:atomfysik/index.html:app-block L1082-L1125 MC 13056 */
        function gradeMultipleChoice() {
            let score = 0;
            mcQuestions.forEach((item, qIdx) => {
                const selected = document.querySelector(`input[name="mc-q-${qIdx}"]:checked`);
                const expBox = document.getElementById(`mc-exp-${qIdx}`);

                // Återställ stilar på alternativ
                item.options.forEach((_, oIdx) => {
                    const optLabel = document.getElementById(`mc-opt-${qIdx}-${oIdx}`);
                    optLabel.classList.remove('bg-emerald-50', 'border-emerald-500', 'text-emerald-900', 'bg-red-50', 'border-red-500', 'text-red-900');
                    optLabel.classList.add('bg-white', 'border-slate-200');
                });

                // Markera rätt svar grönt
                const correctLabel = document.getElementById(`mc-opt-${qIdx}-${item.correct}`);
                correctLabel.classList.remove('bg-white', 'border-slate-200');
                correctLabel.classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-900', 'font-semibold');

                expBox.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-red-100', 'text-red-900');

                if (selected && parseInt(selected.value) === item.correct) {
                    score++;
                    expBox.classList.add('bg-emerald-100', 'text-emerald-900');
                    expBox.innerHTML = `<i class="fa-solid fa-check-circle mr-1"></i> <strong>Rätt!</strong> ${item.explanation}`;
                } else {
                    if (selected) {
                        const wrongLabel = document.getElementById(`mc-opt-${qIdx}-${selected.value}`);
                        wrongLabel.classList.remove('bg-white', 'border-slate-200');
                        wrongLabel.classList.add('bg-red-50', 'border-red-500', 'text-red-900');
                    }
                    expBox.classList.add('bg-red-100', 'text-red-900');
                    expBox.innerHTML = `<i class="fa-solid fa-circle-xmark mr-1"></i> <strong>Inte riktigt.</strong> ${item.explanation}`;
                }
            });

            const badge = document.getElementById('quiz-score-badge');
            badge.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-800', 'bg-amber-100', 'text-amber-800');
            if (score >= 8) {
                badge.classList.add('bg-emerald-100', 'text-emerald-800');
            } else {
                badge.classList.add('bg-amber-100', 'text-amber-800');
            }
            badge.textContent = `Resultat Del 1: ${score} / ${mcQuestions.length} poäng`;
        }
