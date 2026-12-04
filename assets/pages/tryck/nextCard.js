/* page:tryck fn:nextCard deps:renderCard src:tryck/index.html:app-block L1257-L1260 MC 13056 */
        function nextCard() {
            currentCardIdx = (currentCardIdx + 1) % flashcardsData.length;
            renderCard();
        }
