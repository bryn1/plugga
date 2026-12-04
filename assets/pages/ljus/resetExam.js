/* page:ljus fn:resetExam deps:- src:ljus/index.html:app-block L1968-L1975 MC 13056 */
        function resetExam() {
            document.getElementById('practice-exam-form').reset();
            document.getElementById('exam-result-banner').classList.add('hidden');
            for (let i = 1; i <= 6; i++) {
                document.getElementById('feedback-q' + i).classList.add('hidden');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
