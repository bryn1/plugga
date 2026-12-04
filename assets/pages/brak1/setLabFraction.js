/* page:brak1 fn:setLabFraction deps:updateFractionLab src:brak1/index.html:app-block L465-L470 MC 13056 */
        function setLabFraction(num, den, factor) {
            document.getElementById('sliderNum').value = num;
            document.getElementById('sliderDen').value = den;
            document.getElementById('sliderFactor').value = factor;
            updateFractionLab();
        }
