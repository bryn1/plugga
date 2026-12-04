/* page:ljud fn:prevCard deps:updateFlashcardUI src:ljud/index.html:app-block L1140-L1143 MC 13056 */
        function prevCard() {
            currentCardIdx = (currentCardIdx - 1 + flashcards.length) % flashcards.length;
            updateFlashcardUI();
        }
