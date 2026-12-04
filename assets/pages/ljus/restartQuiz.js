/* page:ljus fn:restartQuiz deps:loadQuizQuestion src:ljus/index.html:app-block L1847-L1854 MC 13056 */
        function restartQuiz() {
            quizIdx = 0;
            quizScore = 0;
            document.getElementById('quiz-score').textContent = '0';
            document.getElementById('quiz-result').classList.add('hidden');
            document.getElementById('quiz-container').classList.remove('hidden');
            loadQuizQuestion();
        }
