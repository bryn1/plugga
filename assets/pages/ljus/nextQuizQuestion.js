/* page:ljus fn:nextQuizQuestion deps:loadQuizQuestion src:ljus/index.html:app-block L1836-L1845 MC 13056 */
        function nextQuizQuestion() {
            quizIdx++;
            if (quizIdx < quizQuestions.length) {
                loadQuizQuestion();
            } else {
                document.getElementById('quiz-container').classList.add('hidden');
                document.getElementById('quiz-result').classList.remove('hidden');
                document.getElementById('quiz-final-text').textContent = `Du fick ${quizScore} av ${quizQuestions.length} poäng!`;
            }
        }
