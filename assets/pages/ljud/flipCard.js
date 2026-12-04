/* page:ljud fn:flipCard deps:- src:ljud/index.html:app-block L1128-L1133 MC 13056 */
        function flipCard() {
            isFlipped = !isFlipped;
            const inner = document.getElementById('fc-inner');
            if (isFlipped) inner.classList.add('rotate-y-180');
            else inner.classList.remove('rotate-y-180');
        }
