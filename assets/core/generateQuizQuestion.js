/* page:brak1,skala,vinklar1 fn:generateQuizQuestion deps:- src:brak1/index.html:app-block L845-L860 MC 13056 */
        function generateQuizQuestion() {
            let nextIndex;
            do {
                nextIndex = Math.floor(Math.random() * quizBank.length);
            } while (nextIndex === currentQuizIndex && quizBank.length > 1);
            
            currentQuizIndex = nextIndex;
            const q = quizBank[currentQuizIndex];

            document.getElementById('quizCategory').textContent = q.category;
            document.getElementById('quizQuestionText').textContent = q.question;
            document.getElementById('quizUserInput').value = '';
            
            const feedback = document.getElementById('quizFeedback');
            feedback.classList.add('hidden');
        }
