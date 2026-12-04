/* page:universum fn:renderCard deps:- src:universum/index.html:app-block L809-L819 MC 13056 */
        function renderCard() {
            const cardInner = document.getElementById('flashcard-inner');
            isFlipped = false;
            cardInner.classList.remove('rotate-y-180');

            setTimeout(() => {
                document.getElementById('card-front').textContent = flashcards[currentCardIndex].front;
                document.getElementById('card-back').textContent = flashcards[currentCardIndex].back;
                document.getElementById('card-counter').textContent = `Kort ${currentCardIndex + 1} av ${flashcards.length}`;
            }, 150);
        }
