/* page:tryck fn:renderQuizQuestion deps:selectQuizOption src:tryck/index.html:app-block L1393-L1414 MC 13056 */
        function renderQuizQuestion() {
            quizAnswered = false;
            const qObj = quizOrder[quizIdx];
            document.getElementById('quiz-q-num').innerText = quizIdx + 1;
            document.getElementById('quiz-q-total').innerText = quizOrder.length;
            document.getElementById('quiz-score').innerText = quizScore;
            document.getElementById('quiz-question').innerText = qObj.q;

            const optContainer = document.getElementById('quiz-options');
            optContainer.innerHTML = '';

            qObj.options.forEach((optText, i) => {
                const btn = document.createElement('button');
                btn.className = "w-full text-left p-4 rounded-xl border-2 border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 font-medium text-sm sm:text-base transition-all flex items-center gap-3";
                btn.innerHTML = `<span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">${String.fromCharCode(65 + i)}</span> <span>${optText}</span>`;
                btn.onclick = () => selectQuizOption(i, btn);
                optContainer.appendChild(btn);
            });

            document.getElementById('quiz-explanation').classList.add('hidden');
            document.getElementById('quiz-next-btn').classList.add('hidden');
        }
