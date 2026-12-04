/* page:rorelse-och-kraft fn:startTroghetTest deps:resetTroghetSim src:rorelse-och-kraft/index.html:app-block L1020-L1026 MC 13056 */
        function startTroghetTest() {
            resetTroghetSim();
            tState.running = true;
            const badge = document.getElementById('troghet-status');
            badge.textContent = 'Körning pågår...';
            badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-brand-100 text-brand-800';
        }
