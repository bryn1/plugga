/* page:rorelse-och-kraft fn:updateFriktionControls deps:- src:rorelse-och-kraft/index.html:app-block L819-L824 MC 13056 */
        function updateFriktionControls() {
            fState.fDrag = parseFloat(document.getElementById('slider-dragkraft').value);
            fState.massa = parseFloat(document.getElementById('slider-massa').value);
            document.getElementById('label-dragkraft').textContent = fState.fDrag + ' N';
            document.getElementById('label-massa').textContent = fState.massa + ' kg';
        }
