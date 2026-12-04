/* page:ljus fn:prevCard deps:renderFlashcard src:ljus/index.html:app-block L1700-L1703 MC 13056 */
        function prevCard() {
            currentCardIdx = (currentCardIdx - 1 + flashcards.length) % flashcards.length;
            renderFlashcard();
        }
