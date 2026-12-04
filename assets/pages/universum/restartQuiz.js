/* page:universum fn:restartQuiz deps:renderQuizQuestion src:universum/index.html:app-block L948-L954 MC 13056 */
        function restartQuiz() {
            currentQuizIndex = 0;
            score = 0;
            document.getElementById('quiz-result').classList.add('hidden');
            document.getElementById('quiz-box').classList.remove('hidden');
            renderQuizQuestion();
        }
