/* page:rorelse-och-kraft fn:resizeAllCanvases deps:drawGravitationScene,drawTroghetScene,updateGylleneCalc src:rorelse-och-kraft/index.html:app-block L1343-L1353 MC 13056 */
        function resizeAllCanvases() {
            [fCanvas, tCanvas, gCanvas, gyCanvas].forEach(c => {
                if (c && c.parentElement && c.parentElement.clientWidth > 0) {
                    c.width = c.parentElement.clientWidth;
                    c.height = c.parentElement.clientHeight;
                }
            });
            drawTroghetScene();
            drawGravitationScene();
            updateGylleneCalc();
        }
