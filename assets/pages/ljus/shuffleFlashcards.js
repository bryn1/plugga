/* page:ljus fn:shuffleFlashcards deps:renderFlashcard src:ljus/index.html:app-block L1705-L1712 MC 13056 */
        function shuffleFlashcards() {
            for (let i = flashcards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
            }
            currentCardIdx = 0;
            renderFlashcard();
        }
