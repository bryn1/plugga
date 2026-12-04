/* page:ljud fn:nextCard deps:updateFlashcardUI src:ljud/index.html:app-block L1135-L1138 MC 13056 */
        function nextCard() {
            currentCardIdx = (currentCardIdx + 1) % flashcards.length;
            updateFlashcardUI();
        }
