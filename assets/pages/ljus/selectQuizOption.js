/* page:ljus fn:selectQuizOption deps:- src:ljus/index.html:app-block L1802-L1834 MC 13056 */
        function selectQuizOption(selectedIdx, btnElement) {
            if (quizAnswered) return;
            quizAnswered = true;

            const qObj = quizQuestions[quizIdx];
            const allBtns = document.getElementById('quiz-options').children;
            const feedback = document.getElementById('quiz-feedback');

            if (selectedIdx === qObj.correct) {
                quizScore++;
                document.getElementById('quiz-score').textContent = quizScore;
                btnElement.classList.remove('border-slate-200', 'hover:bg-blue-50/50');
                btnElement.classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-900', 'font-bold');
                btnElement.innerHTML += '<i class="fa-solid fa-circle-check text-emerald-600 text-lg"></i>';
                
                feedback.className = 'mt-6 p-4 rounded-xl text-sm bg-emerald-50 border border-emerald-200 text-emerald-900';
                feedback.textContent = qObj.exp;
            } else {
                btnElement.classList.remove('border-slate-200', 'hover:bg-blue-50/50');
                btnElement.classList.add('bg-rose-50', 'border-rose-500', 'text-rose-900');
                btnElement.innerHTML += '<i class="fa-solid fa-circle-xmark text-rose-600 text-lg"></i>';

                // Markera rätt svar
                const rightBtn = allBtns[qObj.correct];
                rightBtn.classList.add('bg-emerald-50', 'border-emerald-500', 'text-emerald-900', 'font-bold');
                rightBtn.innerHTML += '<i class="fa-solid fa-circle-check text-emerald-600 text-lg"></i>';

                feedback.className = 'mt-6 p-4 rounded-xl text-sm bg-rose-50 border border-rose-200 text-rose-900';
                feedback.textContent = "Inte riktigt! " + qObj.exp;
            }

            document.getElementById('quiz-next-btn').classList.remove('hidden');
        }
