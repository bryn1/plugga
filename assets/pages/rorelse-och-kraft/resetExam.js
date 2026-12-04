/* page:rorelse-och-kraft fn:resetExam deps:- src:rorelse-och-kraft/index.html:app-block L1657-L1661 MC 13056 */
        function resetExam() {
            document.getElementById('exam-form').reset();
            document.querySelectorAll('.exam-feedback, .exam-rubric').forEach(el => el.classList.add('hidden'));
            document.getElementById('exam-summary').classList.add('hidden');
        }
