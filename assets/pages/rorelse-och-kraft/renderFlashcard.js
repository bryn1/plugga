/* page:rorelse-och-kraft fn:renderFlashcard deps:- src:rorelse-och-kraft/index.html:app-block L1401-L1413 MC 13056 */
        function renderFlashcard() {
            const card = flashcardsData[fcIndex];
            document.getElementById('fc-front').textContent = card.front;
            document.getElementById('fc-back').textContent = card.back;
            document.getElementById('fc-category').textContent = card.cat;
            document.getElementById('fc-counter').textContent = `Kort ${fcIndex + 1} av ${flashcardsData.length}`;
            document.getElementById('fc-progress').style.width = `${((fcIndex + 1) / flashcardsData.length) * 100}%`;

            if (fcFlipped) {
                document.getElementById('fc-card-inner').classList.remove('rotate-y-180');
                fcFlipped = false;
            }
        }
