/* page:skala fn:setExampleC deps:calculateTabC src:skala/index.html:app-block L840-L846 MC 13056 */
function setExampleC(sL, sR, imgV, imgU) {
            document.getElementById('calcC_scaleLeft').value = sL;
            document.getElementById('calcC_scaleRight').value = sR;
            document.getElementById('calcC_imgVal').value = imgV;
            document.getElementById('calcC_imgUnit').value = imgU;
            calculateTabC();
        }
