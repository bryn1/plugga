/* page:atomfysik fn:updateProgress deps:- src:atomfysik/index.html:app-block L933-L940 MC 13056 */
        function updateProgress() {
            const total = checklistData.reduce((acc, g) => acc + g.items.length, 0);
            const completed = Object.values(checkedState).filter(Boolean).length;
            const pct = Math.round((completed / total) * 100);

            document.getElementById('progress-text').textContent = `${completed} av ${total} mål`;
            document.getElementById('progress-bar').style.width = `${pct}%`;
        }
