/* page:rorelse-och-kraft fn:updateGylleneCalc deps:drawGylleneScene src:rorelse-och-kraft/index.html:app-block L1262-L1272 MC 13056 */
        function updateGylleneCalc() {
            const s = parseFloat(document.getElementById('slider-ramp').value);
            const h = 2.0; // höjd 2 m
            const tyngd = 1000; // 1000 N (100 kg)
            const kraft = Math.round((tyngd * h) / s);

            document.getElementById('label-ramp').textContent = s.toFixed(1) + ' m';
            document.getElementById('calc-s').textContent = s.toFixed(1);
            document.getElementById('calc-f').textContent = kraft + ' N';
            drawGylleneScene(s, kraft);
        }
