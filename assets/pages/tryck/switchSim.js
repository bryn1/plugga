/* page:tryck fn:switchSim deps:initGasParticles,updateLiquidSim,updateSolidSim src:tryck/index.html:app-block L815-L843 MC 13056 */
        function switchSim(simType) {
            document.querySelectorAll('.sim-panel').forEach(p => p.classList.add('hidden'));
            document.querySelectorAll('.sim-panel').forEach(p => p.classList.remove('grid'));
            
            const activePanel = document.getElementById('sim-' + simType);
            activePanel.classList.remove('hidden');
            activePanel.classList.add('grid');

            // Uppdatera knappfärger
            const colors = {
                solid: 'bg-orange-600 text-white shadow-sm',
                liquid: 'bg-cyan-600 text-white shadow-sm',
                gas: 'bg-indigo-600 text-white shadow-sm'
            };
            ['solid', 'liquid', 'gas'].forEach(type => {
                const btn = document.getElementById('sim-btn-' + type);
                if (type === simType) {
                    btn.className = `sim-tab-btn px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${colors[type]}`;
                } else {
                    btn.className = 'sim-tab-btn px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all';
                }
            });

            setTimeout(() => {
                if (simType === 'solid') updateSolidSim();
                if (simType === 'liquid') updateLiquidSim();
                if (simType === 'gas') initGasParticles();
            }, 30);
        }
