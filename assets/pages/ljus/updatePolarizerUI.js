/* page:ljus fn:updatePolarizerUI deps:- src:ljus/index.html:app-block L1006-L1021 MC 13056 */
        function updatePolarizerUI() {
            const angle = parseInt(polSlider.value);
            document.getElementById('pol-angle-text').textContent = angle + '°';
            const statusText = document.getElementById('pol-status-text');

            if (angle < 15) {
                statusText.className = 'text-sm font-medium text-emerald-700 bg-emerald-50 p-3 rounded-lg border border-emerald-200';
                statusText.innerHTML = '<strong>3. Efter Filter 2 (0°):</strong> Gallren är parallella. Nästan allt polariserat ljus släpps igenom!';
            } else if (angle < 75) {
                statusText.className = 'text-sm font-medium text-amber-800 bg-amber-50 p-3 rounded-lg border border-amber-200';
                statusText.innerHTML = `<strong>3. Efter Filter 2 (${angle}°):</strong> Filtret är vridet snett. En del av ljuset blockeras och strålen blir svagare.`;
            } else {
                statusText.className = 'text-sm font-medium text-rose-800 bg-rose-50 p-3 rounded-lg border border-rose-200';
                statusText.innerHTML = `<strong>3. Efter Filter 2 (${angle}°):</strong> Filtren är korsade (90°)! Det lodräta ljuset stoppas helt – det blir mörkt bakom filtret.`;
            }
        }
