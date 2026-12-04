/* page:brak1 fn:initFractionWall deps:renderFractionWall src:brak1/index.html:app-block L595-L604 MC 13056 */
        function initFractionWall() {
            wallDenominators.forEach(den => {
                wallState[den] = new Array(den).fill(false);
            });
            // Förifyll 1/2 och 2/4 som ett tydligt startexempel
            wallState[2][0] = true;
            wallState[4][0] = true;
            wallState[4][1] = true;
            renderFractionWall();
        }
