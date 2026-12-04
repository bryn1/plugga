/* page:rorelse-och-kraft fn:drawArrow deps:- src:rorelse-och-kraft/index.html:app-block L892-L918 MC 13056 */
        function drawArrow(ctx, fromX, fromY, toX, toY, color, label) {
            if (Math.abs(toX - fromX) < 4) return;
            const headlen = 10;
            const angle = Math.atan2(toY - fromY, toX - fromX);
            ctx.save();
            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(toX, toY);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(toX, toY);
            ctx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
            ctx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
            ctx.closePath();
            ctx.fill();

            if (label) {
                ctx.font = 'bold 12px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(label, (fromX + toX) / 2, fromY - 10);
            }
            ctx.restore();
        }
