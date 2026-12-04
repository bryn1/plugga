/* page:brak1 fn:setTargetExample deps:calculateTargetDen src:brak1/index.html:app-block L750-L755 MC 13056 */
        function setTargetExample(n, d, newD) {
            document.getElementById('targ_num').value = n;
            document.getElementById('targ_den').value = d;
            document.getElementById('targ_newDen').value = newD;
            calculateTargetDen();
        }
