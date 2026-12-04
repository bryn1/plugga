/* page:brak1 fn:highlightEquivalentThird deps:renderFractionWall,resetFractionWall src:brak1/index.html:app-block L628-L636 MC 13056 */
        function highlightEquivalentThird() {
            resetFractionWall();
            [3, 6, 12].forEach(den => {
                for (let i = 0; i < den / 3; i++) {
                    wallState[den][i] = true;
                }
            });
            renderFractionWall();
        }
