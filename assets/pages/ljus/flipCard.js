/* page:ljus fn:flipCard deps:- src:ljus/index.html:app-block L1688-L1693 MC 13056 */
        function flipCard() {
            const inner = document.getElementById('flashcard-inner');
            isCardFlipped = !isCardFlipped;
            if (isCardFlipped) inner.classList.add('rotate-y-180');
            else inner.classList.remove('rotate-y-180');
        }
