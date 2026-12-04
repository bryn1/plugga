/* page:ljus fn:drawFocusPoint deps:- src:ljus/index.html:app-block L1635-L1645 MC 13056 */
        function drawFocusPoint(ctx, x, y, label) {
            ctx.fillStyle = '#f43f5e';
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#fda4af';
            ctx.font = 'bold 11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, x, y + 20);
        }
