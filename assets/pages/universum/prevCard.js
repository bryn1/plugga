/* page:universum fn:prevCard deps:renderCard src:universum/index.html:app-block L836-L839 MC 13056 */
        function prevCard() {
            currentCardIndex = (currentCardIndex - 1 + flashcards.length) % flashcards.length;
            renderCard();
        }
