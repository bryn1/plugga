/* page:tryck fn:resetExam deps:initExam src:tryck/index.html:app-block L1699-L1703 MC 13056 */
        function resetExam() {
            initExam();
            document.getElementById('exam-total-score').innerText = '0';
            document.getElementById('exam-result-banner').classList.add('hidden');
        }
