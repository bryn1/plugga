/* page:brak1 fn:gcd deps:- src:brak1/index.html:app-block L451-L460 MC 13056 */
        function gcd(a, b) {
            a = Math.abs(Math.round(a));
            b = Math.abs(Math.round(b));
            while (b !== 0) {
                let t = b;
                b = a % b;
                a = t;
            }
            return a;
        }
