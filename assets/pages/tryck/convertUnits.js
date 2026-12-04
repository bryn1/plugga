/* page:tryck fn:convertUnits deps:- src:tryck/index.html:app-block L1204-L1209 MC 13056 */
        function convertUnits() {
            const pa = parseFloat(document.getElementById('unit-pa-input').value) || 0;
            document.getElementById('unit-hpa').innerText = (pa / 100).toLocaleString('sv-SE', { maximumFractionDigits: 2 });
            document.getElementById('unit-kpa').innerText = (pa / 1000).toLocaleString('sv-SE', { maximumFractionDigits: 2 });
            document.getElementById('unit-bar').innerText = (pa / 100000).toLocaleString('sv-SE', { maximumFractionDigits: 3 });
        }
