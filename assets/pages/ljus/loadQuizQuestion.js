/* page:ljus fn:loadQuizQuestion deps:selectQuizOption src:ljus/index.html:app-block L1782-L1800 MC 13056 */
        function loadQuizQuestion() {
            quizAnswered = false;
            const qObj = quizQuestions[quizIdx];
            document.getElementById('quiz-progress').textContent = `Fråga ${quizIdx + 1} av ${quizQuestions.length}`;
            document.getElementById('quiz-question').textContent = qObj.q;
            document.getElementById('quiz-feedback').classList.add('hidden');
            document.getElementById('quiz-next-btn').classList.add('hidden');

            const optionsDiv = document.getElementById('quiz-options');
            optionsDiv.innerHTML = '';

            qObj.options.forEach((opt, i) => {
                const btn = document.createElement('button');
                btn.className = 'w-full text-left p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 font-medium text-slate-700 transition-all flex items-center justify-between';
                btn.innerHTML = `<span>${opt}</span>`;
                btn.onclick = () => selectQuizOption(i, btn);
                optionsDiv.appendChild(btn);
            });
        }
