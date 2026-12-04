/* page:rorelse-och-kraft fn:prevFlashcard deps:renderFlashcard src:rorelse-och-kraft/index.html:app-block L1425-L1428 MC 13056 */
        function prevFlashcard() {
            fcIndex = (fcIndex - 1 + flashcardsData.length) % flashcardsData.length;
            renderFlashcard();
        }
