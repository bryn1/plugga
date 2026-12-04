/* page:rorelse-och-kraft fn:resetGravitationSim deps:drawGravitationScene src:rorelse-och-kraft/index.html:app-block L1170-L1177 MC 13056 */
        function resetGravitationSim() {
            gState.dropping = false;
            gState.ballY = 45;
            gState.ballV = 0;
            gState.featherY = 45;
            gState.featherV = 0;
            drawGravitationScene();
        }
