/* page:ljus fn:updateOpticsUI deps:drawOpticsScene src:ljus/index.html:app-block L1402-L1407 MC 13056 */
        function updateOpticsUI() {
            const info = opticsInfo[currentOpticsType];
            const val = optSlider.value;
            document.getElementById('optics-slider-label').innerHTML = `${info.label} <span id="optics-slider-val" class="font-bold text-blue-600 text-lg">${val}${info.unit}</span>`;
            drawOpticsScene();
        }
