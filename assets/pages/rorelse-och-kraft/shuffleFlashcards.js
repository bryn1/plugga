/* page:rorelse-och-kraft fn:shuffleFlashcards deps:renderFlashcard src:rorelse-och-kraft/index.html:app-block L1430-L1437 MC 13056 */
        function shuffleFlashcards() {
            for (let i = flashcardsData.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [flashcardsData[i], flashcardsData[j]] = [flashcardsData[j], flashcardsData[i]];
            }
            fcIndex = 0;
            renderFlashcard();
        }
