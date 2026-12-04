/* page:rorelse-och-kraft fn:resetFriktionSim deps:updateFriktionControls src:rorelse-och-kraft/index.html:app-block L837-L843 MC 13056 */
        function resetFriktionSim() {
            fState.x = fCanvas.width / 2 - 40;
            fState.v = 0;
            fState.a = 0;
            document.getElementById('slider-dragkraft').value = 0;
            updateFriktionControls();
        }
