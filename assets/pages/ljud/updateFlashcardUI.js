/* page:ljud fn:updateFlashcardUI deps:- src:ljud/index.html:app-block L1116-L1126 MC 13056 */
        function updateFlashcardUI() {
            const inner = document.getElementById('fc-inner');
            isFlipped = false;
            inner.classList.remove('rotate-y-180');

            setTimeout(() => {
                document.getElementById('fc-front').textContent = flashcards[currentCardIdx].front;
                document.getElementById('fc-back').textContent = flashcards[currentCardIdx].back;
                document.getElementById('fc-counter').textContent = `Kort ${currentCardIdx + 1} av ${flashcards.length}`;
            }, 120);
        }
