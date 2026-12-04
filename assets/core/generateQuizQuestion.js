/* page:brak1,skala,vinklar1 fn:generateQuizQuestion deps:restartQuiz src:brak1/index.html:app-block L845-L860 MC 13056 (quizgräns + slut MC 13087) */
        const quizLimit = 20;
        function generateQuizQuestion() {
            if (quizOver) {
                restartQuiz();
                return;
            }
            if (quizRunPos < quizRun.length) {
                // Återstart: samma frågeserie spelas upp i samma ordning — ingen ny slump ritas här.
                currentQuizIndex = quizRun[quizRunPos];
                quizRunPos++;
            } else if (quizRunPos >= quizLimit || quizSeenCount >= quizBank.length) {
                // Klart: nästa fråga hade blivit nummer 21 (ägarens tak), eller så är hela
                // frågemängden visad — på dessa tre sidor är mängden 14 frågor (MC 13107), så
                // det är normalt taket på 20 som sätter gränsen före mängden.
                quizOver = true;
                const resultBox = document.querySelector('.quiz-result');
                resultBox.querySelector('.result-score').textContent = `Du fick ${quizScore} av ${quizSeenCount} rätt!`;
                resultBox.classList.remove('hidden');
                document.querySelector('.quiz-run').classList.add('hidden');
                return;
            } else {
                let nextIndex;
                do {
                    nextIndex = Math.floor(Math.random() * quizBank.length);
                } while (nextIndex === currentQuizIndex && quizBank.length > 1);

                currentQuizIndex = nextIndex;
                quizRun.push(nextIndex);
                quizRunPos++;
                if (!quizSeen[nextIndex]) {
                    quizSeen[nextIndex] = true;
                    quizSeenCount++;
                }
            }

            const q = quizBank[currentQuizIndex];

            document.getElementById('quizCategory').textContent = q.category;
            document.getElementById('quizQuestionText').textContent = q.question;
            document.getElementById('quizUserInput').value = '';

            const feedback = document.getElementById('quizFeedback');
            feedback.classList.add('hidden');
        }
