/* page:tryck fn:initGasParticles deps:animateGas,updateGasParams src:tryck/index.html:app-block L1049-L1062 MC 13056 */
        function initGasParticles() {
            const count = parseInt(document.getElementById('gas-count').value);
            gasParticles = [];
            for (let i = 0; i < count; i++) {
                gasParticles.push({
                    x: Math.random() * 200 + 30,
                    y: Math.random() * 200 + 30,
                    vx: (Math.random() - 0.5) * 2,
                    vy: (Math.random() - 0.5) * 2
                });
            }
            updateGasParams();
            if (!gasAnimId) animateGas();
        }
