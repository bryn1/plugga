/* page:universum fn:nextQuestion deps:renderQuizQuestion,showQuizResult src:universum/index.html:app-block L917-L924 MC 13056 */
        function nextQuestion() {
            currentQuizIndex++;
            if (currentQuizIndex < quizData.length) {
                renderQuizQuestion();
            } else {
                showQuizResult();
            }
        }
