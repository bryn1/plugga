/* page:skala fn:setExampleA deps:calculateTabA src:skala/index.html:app-block L718-L724 MC 13056 */
function setExampleA(imgV, imgU, realV, realU) {
            document.getElementById('calcA_imgVal').value = imgV;
            document.getElementById('calcA_imgUnit').value = imgU;
            document.getElementById('calcA_realVal').value = realV;
            document.getElementById('calcA_realUnit').value = realU;
            calculateTabA();
        }
