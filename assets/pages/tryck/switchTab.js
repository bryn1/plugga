/* page:tryck fn:switchTab deps:initGasParticles,updateLiquidSim,updateSolidSim src:tryck/index.html:app-block L785-L810 MC 13056 */
        function switchTab(tabId) {
            // Dölj alla flikar
            document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
            // Visa vald flik
            document.getElementById('tab-' + tabId).classList.remove('hidden');

            // Uppdatera aktiv knapp i menyn
            document.querySelectorAll('.nav-btn').forEach(btn => {
                if (btn.dataset.tab === tabId) {
                    btn.classList.remove('text-blue-100', 'hover:bg-white/15');
                    btn.classList.add('bg-white', 'text-blue-800', 'shadow-sm');
                } else {
                    btn.classList.add('text-blue-100', 'hover:bg-white/15');
                    btn.classList.remove('bg-white', 'text-blue-800', 'shadow-sm');
                }
            });

            // Om simuleringar öppnas, rita om canvas så storleken stämmer
            if (tabId === 'labb') {
                setTimeout(() => {
                    updateSolidSim();
                    updateLiquidSim();
                    initGasParticles();
                }, 50);
            }
        }
