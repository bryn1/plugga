/* page:brak1,skala,vinklar1 fn:restartQuiz deps:generateQuizQuestion src:new MC 13087 — spelar upp samma frågeserie i samma ordning, ingen omblandning (ägarens "Försök igen"; trycks reglerade omblandning MC 12995 gäller ej dessa sidor) */
        function restartQuiz() {
            if (!quizOver) {
                return;
            }
            quizOver = false;
            quizRunPos = 0;
            quizScore = 0;
            quizAnswered = {};
            document.querySelector('.quiz-result').classList.add('hidden');
            document.querySelector('.quiz-run').classList.remove('hidden');
            generateQuizQuestion();
        }
