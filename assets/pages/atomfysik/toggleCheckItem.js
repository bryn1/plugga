/* page:atomfysik fn:toggleCheckItem deps:renderChecklist src:atomfysik/index.html:app-block L921-L925 MC 13056 */
        function toggleCheckItem(id) {
            checkedState[id] = !checkedState[id];
            localStorage.setItem('atomfysik_checklist', JSON.stringify(checkedState));
            renderChecklist();
        }
