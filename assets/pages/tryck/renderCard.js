/* page:tryck fn:renderCard deps:- src:tryck/index.html:app-block L1234-L1245 MC 13056 */
        function renderCard() {
            const card = flashcardsData[currentCardIdx];
            document.getElementById('fc-category').innerText = card.cat;
            document.getElementById('fc-front').innerText = card.front;
            document.getElementById('fc-back').innerText = card.back;
            document.getElementById('fc-index').innerText = currentCardIdx + 1;
            document.getElementById('fc-total').innerText = flashcardsData.length;

            // Återställ vändning
            isCardFlipped = false;
            document.getElementById('flashcard-inner').classList.remove('rotate-y-180');
        }
