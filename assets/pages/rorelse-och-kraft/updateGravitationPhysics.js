/* page:rorelse-och-kraft fn:updateGravitationPhysics deps:- src:rorelse-och-kraft/index.html:app-block L1184-L1209 MC 13056 */
        function updateGravitationPhysics(dt) {
            if (!gState.dropping) return;
            const floorY = gCanvas.height - 35;
            const isVacuum = document.getElementById('toggle-vakuum').checked;
            const scale = 18; // pixlar per meter

            // Bowlingklot (nästan opåverkat av luftmotstånd)
            if (gState.ballY < floorY - 18) {
                gState.ballV += gState.g * dt;
                gState.ballY += gState.ballV * scale * dt;
                if (gState.ballY >= floorY - 18) gState.ballY = floorY - 18;
            }

            // Fjäder (påverkas kraftigt av luftmotstånd om inte vakuum är valt)
            if (gState.featherY < floorY - 12) {
                if (isVacuum) {
                    gState.featherV += gState.g * dt;
                } else {
                    // Gränshastighet i luft p.g.a. stort luftmotstånd
                    const terminalV = 1.4 * (gState.g / 9.82);
                    gState.featherV += (gState.g - (gState.featherV / terminalV) * gState.g) * dt;
                }
                gState.featherY += gState.featherV * scale * dt;
                if (gState.featherY >= floorY - 12) gState.featherY = floorY - 12;
            }
        }
