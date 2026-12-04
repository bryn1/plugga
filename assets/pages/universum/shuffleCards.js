/* page:universum fn:shuffleCards deps:renderCard src:universum/index.html:app-block L841-L848 MC 13056 */
        function shuffleCards() {
            for (let i = flashcards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
            }
            currentCardIndex = 0;
            renderCard();
        }
