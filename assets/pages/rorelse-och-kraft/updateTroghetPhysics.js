/* page:rorelse-och-kraft fn:updateTroghetPhysics deps:- src:rorelse-och-kraft/index.html:app-block L1028-L1067 MC 13056 */
        function updateTroghetPhysics(dt) {
            const wallX = tCanvas.width - 65;
            const carWidth = 130;
            const pxPerSec = (tState.speedKmh / 3.6) * 14;

            if (tState.running && !tState.crashed) {
                tState.carX += pxPerSec * dt;
                tState.pkgX = tState.carX + 35;

                // Kontrollera krock med betongvägg
                if (tState.carX + carWidth >= wallX) {
                    tState.carX = wallX - carWidth;
                    tState.crashed = true;
                    tState.running = false;
                    tState.pkgVx = pxPerSec;
                    tState.pkgVy = -40;
                    const hasBelt = document.getElementById('toggle-balte').checked;
                    tState.dummyVx = hasBelt ? 0 : pxPerSec * 0.9;

                    const badge = document.getElementById('troghet-status');
                    badge.textContent = hasBelt ? 'Krock! Bältet räddade dockan' : 'Krock! Dockan flög framåt!';
                    badge.className = hasBelt
                        ? 'px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800'
                        : 'px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800';
                }
            } else if (tState.crashed) {
                // Paketet på taket fortsätter framåt p.g.a. tröghet tills det träffar marken
                const groundY = tCanvas.height - 45;
                const startPkgY = groundY - 68;
                if (startPkgY + tState.pkgY < groundY - 18) {
                    tState.pkgX += tState.pkgVx * dt;
                    tState.pkgVy += 450 * dt; // gravitation neråt
                    tState.pkgY += tState.pkgVy * dt;
                }
                // Obältad docka flyger framåt in i rutan
                if (tState.dummyVx > 0 && tState.dummyOffset < 42) {
                    tState.dummyOffset += tState.dummyVx * dt;
                }
            }
        }
