/* page:ljud fn:resizeWaveCanvas deps:- src:ljud/index.html:app-block L842-L847 MC 13056 */
        function resizeWaveCanvas() {
            if (!canvas) return;
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width || 600;
            canvas.height = rect.height || 224;
        }
