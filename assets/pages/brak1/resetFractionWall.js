/* page:brak1 fn:resetFractionWall deps:renderFractionWall src:brak1/index.html:app-block L611-L616 MC 13056 */
        function resetFractionWall() {
            wallDenominators.forEach(den => {
                wallState[den] = new Array(den).fill(false);
            });
            renderFractionWall();
        }
