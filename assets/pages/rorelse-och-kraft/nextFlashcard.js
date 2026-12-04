/* page:rorelse-och-kraft fn:nextFlashcard deps:renderFlashcard src:rorelse-och-kraft/index.html:app-block L1420-L1423 MC 13056 */
        function nextFlashcard() {
            fcIndex = (fcIndex + 1) % flashcardsData.length;
            renderFlashcard();
        }
