/* page:skala fn:formatNum deps:- src:skala/index.html:app-block L486-L493 MC 13056 */
function formatNum(num) {
            // Formatera tal snyggt med svenskt kommatecken och avrundning vid behov
            if (Number.isInteger(num)) {
                return num.toLocaleString('sv-SE');
            }
            const rounded = Math.round(num * 1000) / 1000;
            return rounded.toLocaleString('sv-SE');
        }
