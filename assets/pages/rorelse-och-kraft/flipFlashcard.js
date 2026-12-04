/* page:rorelse-och-kraft fn:flipFlashcard deps:- src:rorelse-och-kraft/index.html:app-block L1415-L1418 MC 13056 */
        function flipFlashcard() {
            fcFlipped = !fcFlipped;
            document.getElementById('fc-card-inner').classList.toggle('rotate-y-180', fcFlipped);
        }
