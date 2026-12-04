/* page:universum fn:flipCard deps:- src:universum/index.html:app-block L821-L829 MC 13056 */
        function flipCard() {
            const cardInner = document.getElementById('flashcard-inner');
            isFlipped = !isFlipped;
            if (isFlipped) {
                cardInner.classList.add('rotate-y-180');
            } else {
                cardInner.classList.remove('rotate-y-180');
            }
        }
