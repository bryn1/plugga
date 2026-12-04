/* page:rorelse-och-kraft fn:answerQuiz deps:- src:rorelse-och-kraft/index.html:app-block L1540-L1576 MC 13056 */
        function answerQuiz(qIdx, selectedIdx, btnEl) {
            const buttons = document.querySelectorAll(`.q-opt-${qIdx}`);
            // Inaktivera alla knappar på denna fråga
            buttons.forEach(b => b.disabled = true);

            const item = quizQuestions[qIdx];
            const isCorrect = selectedIdx === item.correct;
            quizAnswered++;

            if (isCorrect) {
                quizScore++;
                btnEl.classList.remove('bg-white', 'border-slate-200');
                btnEl.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-900', 'font-bold');
                btnEl.querySelector('.status-icon').innerHTML = '<i class="fa-solid fa-circle-check text-emerald-600"></i>';
            } else {
                btnEl.classList.remove('bg-white', 'border-slate-200');
                btnEl.classList.add('bg-rose-100', 'border-rose-500', 'text-rose-900');
                btnEl.querySelector('.status-icon').innerHTML = '<i class="fa-solid fa-circle-xmark text-rose-600"></i>';

                // Markera rätt svar
                const correctBtn = buttons[item.correct];
                correctBtn.classList.remove('bg-white', 'border-slate-200');
                correctBtn.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-900', 'font-bold');
            }

            const expEl = document.getElementById(`q-exp-${qIdx}`);
            expEl.innerHTML = `<strong>${isCorrect ? 'Rätt!' : 'Tyvärr fel.'}</strong> ${item.exp}`;
            expEl.classList.remove('hidden');

            document.getElementById('quiz-score').textContent = `${quizScore} / ${quizQuestions.length}`;

            if (quizAnswered === quizQuestions.length) {
                const resEl = document.getElementById('quiz-result');
                document.getElementById('quiz-final-text').textContent = `Du fick ${quizScore} av ${quizQuestions.length} poäng!`;
                resEl.classList.remove('hidden');
            }
        }
