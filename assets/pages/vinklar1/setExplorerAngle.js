/* page:vinklar1 fn:setExplorerAngle deps:updateAngleExplorer src:vinklar1/index.html:app-block L530-L533 MC 13056 */
        function setExplorerAngle(deg) {
            document.getElementById('sliderAngle').value = deg;
            updateAngleExplorer();
        }
