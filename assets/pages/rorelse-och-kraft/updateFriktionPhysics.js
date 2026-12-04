/* page:rorelse-och-kraft fn:updateFriktionPhysics deps:- src:rorelse-och-kraft/index.html:app-block L845-L890 MC 13056 */
        function updateFriktionPhysics(dt) {
            const normalKraft = fState.massa * fState.g;
            const maxFriktion = fState.mu * normalKraft;
            let fFriktion = 0;
            let fRes = 0;

            if (Math.abs(fState.v) < 0.05) {
                // Lådan står stilla (vilofriktion)
                fState.v = 0;
                if (Math.abs(fState.fDrag) <= maxFriktion) {
                    fFriktion = -fState.fDrag;
                    fRes = 0;
                } else {
                    fFriktion = -Math.sign(fState.fDrag) * maxFriktion;
                    fRes = fState.fDrag + fFriktion;
                }
            } else {
                // Lådan rör sig (glidfriktion motverkar alltid rörelseriktningen)
                fFriktion = -Math.sign(fState.v) * maxFriktion;
                fRes = fState.fDrag + fFriktion;
            }

            fState.a = fRes / fState.massa;
            const prevV = fState.v;
            fState.v += fState.a * dt;

            // Stoppa om friktionen bromsar ner hastigheten förbi noll utan dragkraft
            if (fState.fDrag === 0 && Math.sign(prevV) !== Math.sign(fState.v)) {
                fState.v = 0;
                fState.a = 0;
            }

            // Uppdatera position (skala 1 m = 35 px)
            fState.x += fState.v * 35 * dt;

            // Wrap-around på skärmen så lådan inte försvinner
            if (fState.x > fCanvas.width + 40) fState.x = -80;
            if (fState.x < -80) fState.x = fCanvas.width + 40;

            // Uppdatera UI
            document.getElementById('f-val-v').textContent = fState.v.toFixed(1) + ' m/s';
            document.getElementById('f-val-a').textContent = fState.a.toFixed(2) + ' m/s²';
            document.getElementById('f-val-fres').textContent = Math.round(fRes) + ' N';

            return { fFriktion, fRes };
        }
