/* page:brak1,skala,vinklar1 fn:checkQuizAnswer deps:- src:brak1/index.html:app-block L862-L890 MC 13056 (poäng räddas en gång per fråga och sväng MC 13087) */
        function checkQuizAnswer() {
            const q = quizBank[currentQuizIndex];
            const userRaw = document.getElementById('quizUserInput').value.trim().toLowerCase().replace(/\s+/g, '');
            const feedback = document.getElementById('quizFeedback');

            if (!userRaw) {
                feedback.className = "p-4 rounded-xl text-sm font-medium bg-amber-50 text-amber-800 border border-amber-200";
                feedback.innerHTML = `<i class="fa-solid fa-triangle-exclamation mr-1.5"></i> Skriv in ett svar först!`;
                feedback.classList.remove('hidden');
                return;
            }

            const isCorrect = q.acceptedAnswers.some(ans => ans.toLowerCase().replace(/\s+/g, '') === userRaw);

            // Poänget räknar varje fråga högst en gång per sväng: första rättningen gäller.
            if (!quizAnswered[currentQuizIndex]) {
                quizAnswered[currentQuizIndex] = true;
                if (isCorrect) {
                    quizScore++;
                }
            }

            if (isCorrect) {
                feedback.className = "p-4 rounded-xl text-sm font-medium bg-emerald-50 text-emerald-900 border border-emerald-200";
                feedback.innerHTML = `
                    <div class="font-bold text-emerald-700 mb-1"><i class="fa-solid fa-circle-check mr-1.5"></i> Rätt svar! Snyggt jobbat!</div>
                    <div>${q.explanation}</div>
                `;
            } else {
                feedback.className = "p-4 rounded-xl text-sm font-medium bg-rose-50 text-rose-900 border border-rose-200";
                feedback.innerHTML = `
                    <div class="font-bold text-rose-700 mb-1"><i class="fa-solid fa-circle-xmark mr-1.5"></i> Inte riktigt rätt.</div>
                    <div><strong>Rätt svar:</strong> ${q.acceptedAnswers[0]}<br><strong>Förklaring:</strong> ${q.explanation}</div>
                `;
            }
            feedback.classList.remove('hidden');
        }
