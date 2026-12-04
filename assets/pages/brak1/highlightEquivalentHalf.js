/* page:brak1 fn:highlightEquivalentHalf deps:renderFractionWall,resetFractionWall src:brak1/index.html:app-block L618-L626 MC 13056 */
        function highlightEquivalentHalf() {
            resetFractionWall();
            [2, 4, 6, 8, 10, 12].forEach(den => {
                for (let i = 0; i < den / 2; i++) {
                    wallState[den][i] = true;
                }
            });
            renderFractionWall();
        }
