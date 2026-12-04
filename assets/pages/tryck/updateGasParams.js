/* page:tryck fn:updateGasParams deps:- src:tryck/index.html:app-block L1064-L1104 MC 13056 */
        function updateGasParams() {
            const temp = parseInt(document.getElementById('gas-temp').value);
            const targetCount = parseInt(document.getElementById('gas-count').value);
            const vol = parseInt(document.getElementById('gas-vol').value);

            document.getElementById('gas-temp-val').innerText = temp;
            document.getElementById('gas-count-val').innerText = targetCount;
            document.getElementById('gas-vol-val').innerText = vol;

            // Justera antal partiklar smidigt
            while (gasParticles.length < targetCount) {
                gasParticles.push({
                    x: 40 + Math.random() * 100,
                    y: 40 + Math.random() * 150,
                    vx: (Math.random() - 0.5) * 2,
                    vy: (Math.random() - 0.5) * 2
                });
            }
            while (gasParticles.length > targetCount) {
                gasParticles.pop();
            }

            // Beräkna simulerat tryck (normalvärde: temp=20, count=35, vol=100 => 1013 hPa)
            const kelvinRatio = (temp + 273) / 293;
            const countRatio = targetCount / 35;
            const volRatio = 100 / vol;
            const simPressure = Math.round(1013 * kelvinRatio * countRatio * volRatio);

            document.getElementById('gas-pressure-readout').innerText = simPressure.toLocaleString('sv-SE');
            const badge = document.getElementById('gas-status-badge');
            if (simPressure > 1350) {
                badge.innerText = "Kraftigt övertryck!";
                badge.className = "px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800";
            } else if (simPressure < 800) {
                badge.innerText = "Undertryck";
                badge.className = "px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800";
            } else {
                badge.innerText = "Normalt tryck";
                badge.className = "px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800";
            }
        }
