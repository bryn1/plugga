/* page:atomfysik fn:resetChecklist deps:renderChecklist src:atomfysik/index.html:app-block L927-L931 MC 13056 */
        function resetChecklist() {
            checkedState = {};
            localStorage.removeItem('atomfysik_checklist');
            renderChecklist();
        }
