/* page:skala fn:formatBestLength deps:formatNum src:skala/index.html:app-block L495-L506 MC 13056 */
function formatBestLength(mmValue) {
            // Returnerar en lämplig enhet för slutsvar
            if (mmValue >= 1000000) {
                return `${formatNum(mmValue / 1000000)} km (${formatNum(mmValue / 1000)} m)`;
            } else if (mmValue >= 1000) {
                return `${formatNum(mmValue / 1000)} m (${formatNum(mmValue / 10)} cm)`;
            } else if (mmValue >= 10) {
                return `${formatNum(mmValue / 10)} cm (${formatNum(mmValue)} mm)`;
            } else {
                return `${formatNum(mmValue)} mm`;
            }
        }
