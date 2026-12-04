/* page:tryck fn:nextQuizQuestion deps:renderQuizQuestion src:tryck/index.html:app-block L1449-L1464 MC 13056 */
        function nextQuizQuestion() {
            quizIdx++;
            if (quizIdx < quizOrder.length) {
                renderQuizQuestion();
            } else {
                document.getElementById('quiz-container').classList.add('hidden');
                document.getElementById('quiz-result').classList.remove('hidden');
                document.getElementById('quiz-final-score').innerText = quizScore;
                document.getElementById('quiz-final-total').innerText = quizOrder.length;

                const fb = document.getElementById('quiz-final-feedback');
                if (quizScore >= 9) fb.innerText = "Grymt jobbat! Du har superkoll på tryck och är väl förberedd inför provet.";
                else if (quizScore >= 6) fb.innerText = "Bra jobbat! Kika gärna på förklaringarna till frågorna du missade och testa en gång till.";
                else fb.innerText = "Bra träning! Läs igenom faktasidan och testa simuleringarna innan du kör quizet igen.";
            }
        }
