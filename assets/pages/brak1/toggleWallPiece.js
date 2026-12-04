/* page:brak1 fn:toggleWallPiece deps:renderFractionWall src:brak1/index.html:app-block L606-L609 MC 13056 */
        function toggleWallPiece(den, index) {
            wallState[den][index] = !wallState[den][index];
            renderFractionWall();
        }
