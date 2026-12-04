/* page:tryck fn:toggleSelfCheck deps:- src:tryck/index.html:app-block L1627-L1630 MC 13056 */
        function toggleSelfCheck(id) {
            const box = document.getElementById('check-' + id);
            box.classList.toggle('hidden');
        }
