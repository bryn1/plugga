/* page:atomfysik fn:flipAllCards deps:- src:atomfysik/index.html:app-block L1018-L1026 MC 13056 */
        function flipAllCards(showAnswer) {
            document.querySelectorAll('.card-inner').forEach(inner => {
                if (showAnswer) {
                    inner.classList.add('rotate-y-180');
                } else {
                    inner.classList.remove('rotate-y-180');
                }
            });
        }
