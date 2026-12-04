/* page:ljud fn:gradeQuiz deps:- src:ljud/index.html:app-block L1238-L1270 MC 13056 */
        function gradeQuiz() {
            let score = 0;
            quizQuestions.forEach((item, qIdx) => {
                const selected = document.querySelector(`input[name="quiz-q${qIdx}"]:checked`);
                const expBox = document.getElementById(`quiz-exp-${qIdx}`);
                expBox.classList.remove('hidden', 'bg-emerald-50', 'text-emerald-800', 'bg-rose-50', 'text-rose-800');

                // Nollställ färger på alternativ
                item.options.forEach((_, oIdx) => {
                    const lbl = document.getElementById(`q${qIdx}-opt${oIdx}-label`);
                    lbl.classList.remove('border-emerald-500', 'bg-emerald-50', 'border-rose-500', 'bg-rose-50');
                });

                const correctLbl = document.getElementById(`q${qIdx}-opt${item.correct}-label`);
                correctLbl.classList.add('border-emerald-500', 'bg-emerald-50');

                if (selected && parseInt(selected.value) === item.correct) {
                    score++;
                    expBox.classList.add('bg-emerald-50', 'text-emerald-800');
                    expBox.innerHTML = `<strong>Rätt!</strong> ${item.explanation}`;
                } else {
                    if (selected) {
                        const wrongLbl = document.getElementById(`q${qIdx}-opt${selected.value}-label`);
                        wrongLbl.classList.add('border-rose-500', 'bg-rose-50');
                    }
                    expBox.classList.add('bg-rose-50', 'text-rose-800');
                    expBox.innerHTML = `<strong>Inte riktigt.</strong> ${item.explanation}`;
                }
            });

            const scoreBox = document.getElementById('quizScoreBox');
            scoreBox.innerHTML = `Resultat: <span class="text-indigo-600 text-lg">${score} / ${quizQuestions.length}</span> rätt!`;
        }
