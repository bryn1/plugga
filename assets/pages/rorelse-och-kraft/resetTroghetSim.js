/* page:rorelse-och-kraft fn:resetTroghetSim deps:drawTroghetScene src:rorelse-och-kraft/index.html:app-block L1004-L1018 MC 13056 */
        function resetTroghetSim() {
            tState.running = false;
            tState.crashed = false;
            tState.carX = 40;
            tState.pkgX = 65;
            tState.pkgY = 0;
            tState.pkgVx = 0;
            tState.pkgVy = 0;
            tState.dummyOffset = 0;
            tState.dummyVx = 0;
            const badge = document.getElementById('troghet-status');
            badge.textContent = 'Redo för test';
            badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800';
            drawTroghetScene();
        }
