/* page:ljud fn:resetExam deps:- src:ljud/index.html:app-block L1365-L1376 MC 13056 */
        function resetExam() {
            ['exam-q1a', 'exam-q1b', 'exam-q1c', 'exam-q1d', 'exam-q2a', 'exam-q2b', 'exam-q2c'].forEach(id => {
                document.getElementById(id).value = '';
            });
            ['exam-q3-work', 'exam-q3-ans', 'exam-q4-work', 'exam-q4-ans', 'exam-q5', 'exam-q6', 'exam-q7'].forEach(id => {
                document.getElementById(id).value = '';
            });
            ['feedback-q1', 'feedback-q2', 'feedback-q3', 'feedback-q4', 'feedback-q5', 'feedback-q6', 'feedback-q7'].forEach(id => {
                document.getElementById(id).classList.add('hidden');
            });
            document.getElementById('examSummary').textContent = 'När du är klar klickar du på knappen för att rätta uppgift 1–4 och se exempelsvar (facit) på uppgift 5–7.';
        }
