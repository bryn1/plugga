/* page:universum fn:showQuizResult deps:- src:universum/index.html:app-block L926-L946 MC 13056 */
        function showQuizResult() {
            document.getElementById('quiz-box').classList.add('hidden');
            const resultBox = document.getElementById('quiz-result');
            resultBox.classList.remove('hidden');

            document.getElementById('result-score').textContent = `Du fick ${score} av ${quizData.length} rätt!`;

            const emoji = document.getElementById('result-emoji');
            const msg = document.getElementById('result-message');

            if (score >= 9) {
                emoji.textContent = "🚀🌟";
                msg.textContent = "Helt fantastiskt! Du är en riktig rymdexpert och är mer än redo för provet!";
            } else if (score >= 6) {
                emoji.textContent = "👍🪐";
                msg.textContent = "Bra jobbat! Du har koll på det mesta. Kika gärna igenom flashcardsen för att sätta de sista detaljerna.";
            } else {
                emoji.textContent = "📚🔭";
                msg.textContent = "Bra kämpat! Läs igenom sammanfattningen under 'Läs & Lär' och testa sedan quizet igen så kommer poängen skjuta i höjden!";
            }
        }
