/* page:universum fn:nextCard deps:renderCard src:universum/index.html:app-block L831-L834 MC 13056 */
        function nextCard() {
            currentCardIndex = (currentCardIndex + 1) % flashcards.length;
            renderCard();
        }
