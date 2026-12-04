/* page:ljus fn:setPolarizerAngle deps:updatePolarizerUI src:ljus/index.html:app-block L1001-L1004 MC 13056 */
        function setPolarizerAngle(angle) {
            polSlider.value = angle;
            updatePolarizerUI();
        }
