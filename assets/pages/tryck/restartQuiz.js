/* page:tryck fn:restartQuiz deps:renderQuizQuestion src:tryck/index.html:app-block L1384-L1391 MC 13056
   INTENTIONAL DESIGN, owner ruling 2026-12-04 (MC 12995): "Change nothing — the re-shuffle is intentional".
   The re-sort below is deliberate: a second run must not be memorised by position. Do NOT "fix" it to replay
   a fixed order — Universum/Ljus restarts replay the same order by design; Tryck re-shuffles by design. */
        function restartQuiz() {
            quizOrder = [...quizQuestionsData].sort(() => Math.random() - 0.5);
            quizIdx = 0;
            quizScore = 0;
            document.getElementById('quiz-container').classList.remove('hidden');
            document.getElementById('quiz-result').classList.add('hidden');
            renderQuizQuestion();
        }
