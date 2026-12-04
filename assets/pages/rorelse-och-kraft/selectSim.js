/* page:rorelse-och-kraft fn:selectSim deps:resizeAllCanvases src:rorelse-och-kraft/index.html:app-block L783-L797 MC 13056 */
        function selectSim(simId) {
            document.querySelectorAll('.sim-panel').forEach(el => el.classList.add('hidden'));
            document.getElementById(simId).classList.remove('hidden');

            document.querySelectorAll('.sim-btn').forEach(btn => {
                if (btn.dataset.sim === simId) {
                    btn.classList.add('active', 'bg-white', 'text-slate-900', 'shadow-md');
                    btn.classList.remove('bg-white/10', 'text-white');
                } else {
                    btn.classList.remove('active', 'bg-white', 'text-slate-900', 'shadow-md');
                    btn.classList.add('bg-white/10', 'text-white');
                }
            });
            resizeAllCanvases();
        }
