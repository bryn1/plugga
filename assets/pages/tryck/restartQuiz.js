/* page:tryck fn:restartQuiz deps:renderQuizQuestion src:tryck/index.html:app-block L1384-L1391 MC 13056 */
        function restartQuiz() {
            quizOrder = [...quizQuestionsData].sort(() => Math.random() - 0.5);
            quizIdx = 0;
            quizScore = 0;
            document.getElementById('quiz-container').classList.remove('hidden');
            document.getElementById('quiz-result').classList.add('hidden');
            renderQuizQuestion();
        }
