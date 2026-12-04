/* page:skala fn:setExampleB deps:calculateTabB src:skala/index.html:app-block L793-L799 MC 13056 */
function setExampleB(sL, sR, realV, realU) {
            document.getElementById('calcB_scaleLeft').value = sL;
            document.getElementById('calcB_scaleRight').value = sR;
            document.getElementById('calcB_realVal').value = realV;
            document.getElementById('calcB_realUnit').value = realU;
            calculateTabB();
        }
