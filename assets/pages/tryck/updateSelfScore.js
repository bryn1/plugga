/* page:tryck fn:updateSelfScore deps:gradeExam src:tryck/index.html:app-block L1632-L1637 MC 13056 */
        function updateSelfScore() {
            // Uppdaterar poängvisning live om eleven redan klickat på rätta
            if (!document.getElementById('exam-result-banner').classList.contains('hidden')) {
                gradeExam();
            }
        }
