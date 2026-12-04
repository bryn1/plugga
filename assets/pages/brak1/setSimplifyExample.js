/* page:brak1 fn:setSimplifyExample deps:calculateSimplify src:brak1/index.html:app-block L704-L708 MC 13056 */
        function setSimplifyExample(n, d) {
            document.getElementById('simp_num').value = n;
            document.getElementById('simp_den').value = d;
            calculateSimplify();
        }
