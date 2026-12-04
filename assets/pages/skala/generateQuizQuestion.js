/* page:skala fn:generateQuizQuestion deps:- src:skala/index.html:app-block L930-L945 MC 13056 */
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
