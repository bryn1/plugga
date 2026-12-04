/* page:ljus fn:updateWaveUI deps:getSpectrumData src:ljus/index.html:app-block L908-L920 MC 13056 */
        function updateWaveUI() {
            const nm = parseInt(wavelengthSlider.value);
            document.getElementById('wavelength-value').textContent = nm + ' nm';
            const data = getSpectrumData(nm);
            
            const badge = document.getElementById('wave-overlay-badge');
            badge.textContent = data.badge;
            badge.className = `absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border ${data.badgeClass}`;
            
            document.getElementById('wave-title').textContent = data.title;
            document.getElementById('wave-desc').textContent = data.desc;
            document.getElementById('wave-usage').textContent = data.usage;
        }
