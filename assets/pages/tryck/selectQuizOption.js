/* page:tryck fn:selectQuizOption deps:- src:tryck/index.html:app-block L1416-L1447 MC 13056 */
        function selectQuizOption(selectedIdx, btnElement) {
            if (quizAnswered) return;
            quizAnswered = true;

            const qObj = quizOrder[quizIdx];
            const buttons = document.getElementById('quiz-options').querySelectorAll('button');
            const expBox = document.getElementById('quiz-explanation');

            buttons.forEach((b, idx) => {
                b.disabled = true;
                if (idx === qObj.correct) {
                    b.className = "w-full text-left p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold text-sm sm:text-base flex items-center gap-3";
                } else if (idx === selectedIdx) {
                    b.className = "w-full text-left p-4 rounded-xl border-2 border-red-400 bg-red-50 text-red-950 font-medium text-sm sm:text-base flex items-center gap-3";
                } else {
                    b.className = "w-full text-left p-4 rounded-xl border-2 border-slate-100 opacity-60 text-sm sm:text-base flex items-center gap-3";
                }
            });

            if (selectedIdx === qObj.correct) {
                quizScore++;
                document.getElementById('quiz-score').innerText = quizScore;
                expBox.className = "p-4 rounded-xl text-sm leading-relaxed bg-emerald-100 text-emerald-900 border border-emerald-300";
                expBox.innerHTML = `<strong><i class="fa-solid fa-circle-check mr-1"></i> Rätt svar!</strong><br>${qObj.explanation}`;
            } else {
                expBox.className = "p-4 rounded-xl text-sm leading-relaxed bg-amber-100 text-amber-950 border border-amber-300";
                expBox.innerHTML = `<strong><i class="fa-solid fa-circle-info mr-1"></i> Inte riktigt rätt.</strong><br>${qObj.explanation}`;
            }

            expBox.classList.remove('hidden');
            document.getElementById('quiz-next-btn').classList.remove('hidden');
        }
