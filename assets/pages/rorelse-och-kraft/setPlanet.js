/* page:rorelse-och-kraft fn:setPlanet deps:resetGravitationSim src:rorelse-och-kraft/index.html:app-block L1153-L1168 MC 13056 */
        function setPlanet(name, gVal, bgColor) {
            gState.g = gVal;
            gState.bg = bgColor;
            const title = name === 'jorden' ? 'Jorden' : (name === 'manen' ? 'Månen' : 'Jupiter');
            document.getElementById('grav-planet-badge').textContent = `${title} (g = ${gVal.toString().replace('.', ',')} m/s²)`;
            document.getElementById('tyngd-klot').textContent = (10 * gVal).toFixed(1).replace('.', ',') + ' N';
            document.getElementById('tyngd-fjader').textContent = (0.01 * gVal).toFixed(2).replace('.', ',') + ' N';

            document.querySelectorAll('.planet-btn').forEach(btn => {
                btn.classList.remove('active', 'border-2', 'border-brand-600', 'bg-brand-50', 'text-brand-800');
                btn.classList.add('border', 'border-slate-200', 'bg-white');
            });
            event.currentTarget.classList.remove('border', 'border-slate-200', 'bg-white');
            event.currentTarget.classList.add('active', 'border-2', 'border-brand-600', 'bg-brand-50', 'text-brand-800');
            resetGravitationSim();
        }
