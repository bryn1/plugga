/* page:universum fn:selectAnswer deps:- src:universum/index.html:app-block L875-L915 MC 13056 */
        function selectAnswer(selectedIndex, btnElement) {
            if (answeredCurrent) return;
            answeredCurrent = true;

            const q = quizData[currentQuizIndex];
            const allButtons = document.getElementById('quiz-options').children;
            const feedbackBox = document.getElementById('quiz-feedback');
            const feedbackTitle = document.getElementById('quiz-feedback-title');
            const feedbackText = document.getElementById('quiz-feedback-text');

            // Lås alla knappar och visa rätt/fel
            for (let i = 0; i < allButtons.length; i++) {
                allButtons[i].disabled = true;
                allButtons[i].classList.remove('hover:bg-slate-800');
                if (i === q.correct) {
                    allButtons[i].classList.remove('bg-slate-800/80', 'border-slate-700');
                    allButtons[i].classList.add('bg-emerald-900/50', 'border-emerald-500', 'text-emerald-100');
                }
            }

            if (selectedIndex === q.correct) {
                score++;
                document.getElementById('quiz-score-text').textContent = `Poäng: ${score}`;
                feedbackBox.className = "mt-6 p-4 rounded-xl border bg-emerald-950/60 border-emerald-500/50 text-sm leading-relaxed";
                feedbackTitle.className = "font-bold mb-1 text-emerald-400";
                feedbackTitle.textContent = "✅ Rätt svar!";
            } else {
                btnElement.classList.remove('bg-slate-800/80', 'border-slate-700');
                btnElement.classList.add('bg-rose-900/50', 'border-rose-500', 'text-rose-100');
                feedbackBox.className = "mt-6 p-4 rounded-xl border bg-rose-950/60 border-rose-500/50 text-sm leading-relaxed";
                feedbackTitle.className = "font-bold mb-1 text-rose-400";
                feedbackTitle.textContent = "❌ Inte riktigt rätt";
            }

            feedbackText.textContent = q.explanation;
            feedbackBox.classList.remove('hidden');

            const nextBtn = document.getElementById('quiz-next-btn');
            nextBtn.textContent = currentQuizIndex === quizData.length - 1 ? "Se resultat 🏆" : "Nästa fråga →";
            nextBtn.classList.remove('hidden');
        }
