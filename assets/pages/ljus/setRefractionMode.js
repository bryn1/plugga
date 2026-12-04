/* page:ljus fn:setRefractionMode deps:drawRefractionScene src:ljus/index.html:app-block L1169-L1182 MC 13056 */
        function setRefractionMode(mode) {
            refractionMode = mode;
            const btnAW = document.getElementById('btn-air-water');
            const btnWA = document.getElementById('btn-water-air');

            if (mode === 'air-to-water') {
                btnAW.className = 'px-3 py-2 text-xs sm:text-sm font-bold rounded-lg bg-blue-600 text-white shadow transition-all';
                btnWA.className = 'px-3 py-2 text-xs sm:text-sm font-bold rounded-lg text-slate-600 hover:text-slate-900 transition-all';
            } else {
                btnWA.className = 'px-3 py-2 text-xs sm:text-sm font-bold rounded-lg bg-blue-600 text-white shadow transition-all';
                btnAW.className = 'px-3 py-2 text-xs sm:text-sm font-bold rounded-lg text-slate-600 hover:text-slate-900 transition-all';
            }
            drawRefractionScene();
        }
