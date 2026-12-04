/* page:ljud fn:resetQuiz deps:renderQuiz src:ljud/index.html:app-block L1272-L1275 MC 13056 */
        function resetQuiz() {
            renderQuiz();
            document.getElementById('quizScoreBox').textContent = "Besvara frågorna ovan och klicka på rätta!";
        }
