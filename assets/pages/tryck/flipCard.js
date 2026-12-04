/* page:tryck fn:flipCard deps:- src:tryck/index.html:app-block L1247-L1255 MC 13056 */
        function flipCard() {
            isCardFlipped = !isCardFlipped;
            const inner = document.getElementById('flashcard-inner');
            if (isCardFlipped) {
                inner.classList.add('rotate-y-180');
            } else {
                inner.classList.remove('rotate-y-180');
            }
        }
