/* page:rorelse-och-kraft fn:mainAnimationLoop deps:drawFriktionScene,drawGravitationScene,drawTroghetScene,updateFriktionPhysics,updateGravitationPhysics,updateTroghetPhysics src:rorelse-och-kraft/index.html:app-block L1356-L1375 MC 13056 */
        function mainAnimationLoop(now) {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            // Uppdatera och rita aktiv simulering
            if (!document.getElementById('sim-friktion').classList.contains('hidden')) {
                const forces = updateFriktionPhysics(dt);
                drawFriktionScene(forces);
            }
            if (!document.getElementById('sim-troghet').classList.contains('hidden')) {
                updateTroghetPhysics(dt);
                drawTroghetScene();
            }
            if (!document.getElementById('sim-gravitation').classList.contains('hidden')) {
                updateGravitationPhysics(dt);
                drawGravitationScene();
            }

            requestAnimationFrame(mainAnimationLoop);
        }
