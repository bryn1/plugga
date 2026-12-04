/* page:ljus fn:resizeCanvases deps:drawOpticsScene,drawRefractionScene src:ljus/index.html:app-block L1978-L1989 MC 13056 */
        function resizeCanvases() {
            [waveCanvas, polCanvas, refCanvas, optCanvas].forEach(canvas => {
                if (canvas && canvas.parentElement) {
                    const rect = canvas.parentElement.getBoundingClientRect();
                    if (rect.width > 0) {
                        canvas.width = rect.width - 16;
                    }
                }
            });
            drawRefractionScene();
            drawOpticsScene();
        }
