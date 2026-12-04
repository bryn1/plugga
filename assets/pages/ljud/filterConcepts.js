/* page:ljud fn:filterConcepts deps:renderConcepts src:ljud/index.html:app-block L1090-L1093 MC 13056 */
        function filterConcepts() {
            const val = document.getElementById('conceptSearch').value;
            renderConcepts(val);
        }
