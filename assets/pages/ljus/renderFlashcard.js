/* page:ljus fn:renderFlashcard deps:- src:ljus/index.html:app-block L1670-L1686 MC 13056 */
        function renderFlashcard() {
            const inner = document.getElementById('flashcard-inner');
            const frontEl = document.getElementById('card-front-text');
            const backEl = document.getElementById('card-back-text');
            const counterEl = document.getElementById('card-counter');
            if (!inner || !frontEl || !backEl || !counterEl) return;

            if (isCardFlipped) {
                inner.classList.remove('rotate-y-180');
                isCardFlipped = false;
            }
            setTimeout(() => {
                frontEl.textContent = flashcards[currentCardIdx].front;
                backEl.textContent = flashcards[currentCardIdx].back;
                counterEl.textContent = `Kort ${currentCardIdx + 1} av ${flashcards.length}`;
            }, 120);
        }
