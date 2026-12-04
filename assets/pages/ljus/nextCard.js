/* page:ljus fn:nextCard deps:renderFlashcard src:ljus/index.html:app-block L1695-L1698 MC 13056 */
        function nextCard() {
            currentCardIdx = (currentCardIdx + 1) % flashcards.length;
            renderFlashcard();
        }
