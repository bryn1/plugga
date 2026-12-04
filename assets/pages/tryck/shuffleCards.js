/* page:tryck fn:shuffleCards deps:renderCard src:tryck/index.html:app-block L1267-L1271 MC 13056 */
        function shuffleCards() {
            flashcardsData.sort(() => Math.random() - 0.5);
            currentCardIdx = 0;
            renderCard();
        }
