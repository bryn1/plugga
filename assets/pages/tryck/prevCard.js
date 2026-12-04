/* page:tryck fn:prevCard deps:renderCard src:tryck/index.html:app-block L1262-L1265 MC 13056 */
        function prevCard() {
            currentCardIdx = (currentCardIdx - 1 + flashcardsData.length) % flashcardsData.length;
            renderCard();
        }
