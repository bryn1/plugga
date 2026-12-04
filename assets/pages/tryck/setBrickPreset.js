/* page:tryck fn:setBrickPreset deps:updateSolidSim src:tryck/index.html:app-block L846-L850 MC 13056 */
        function setBrickPreset(force, area) {
            document.getElementById('solid-force').value = force;
            document.getElementById('solid-area').value = area;
            updateSolidSim();
        }
