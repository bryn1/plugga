/* page:universum fn:renderQuizQuestion deps:selectAnswer src:universum/index.html:app-block L851-L873 MC 13056 */
        function renderQuizQuestion() {
            answeredCurrent = false;
            const q = quizData[currentQuizIndex];

            document.getElementById('quiz-progress-text').textContent = `Fråga ${currentQuizIndex + 1} av ${quizData.length}`;
            document.getElementById('quiz-score-text').textContent = `Poäng: ${score}`;
            document.getElementById('quiz-progress-bar').style.width = `${((currentQuizIndex + 1) / quizData.length) * 100}%`;
            document.getElementById('quiz-question').textContent = q.question;

            const optionsContainer = document.getElementById('quiz-options');
            optionsContainer.innerHTML = '';

            q.options.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.className = "w-full text-left p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium transition-all flex items-center gap-3";
                btn.innerHTML = `<span class="w-7 h-7 rounded-lg bg-slate-700 text-slate-300 flex items-center justify-center text-xs font-bold shrink-0">${String.fromCharCode(65 + idx)}</span> <span>${opt}</span>`;
                btn.onclick = () => selectAnswer(idx, btn);
                optionsContainer.appendChild(btn);
            });

            document.getElementById('quiz-feedback').classList.add('hidden');
            document.getElementById('quiz-next-btn').classList.add('hidden');
        }
