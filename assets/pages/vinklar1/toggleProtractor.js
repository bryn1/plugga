/* page:vinklar1 fn:toggleProtractor deps:- src:vinklar1/index.html:app-block L517-L528 MC 13056 */
        function toggleProtractor() {
            showProtractor = !showProtractor;
            const group = document.getElementById('protractorGroup');
            const btnText = document.getElementById('protractorBtnText');
            if (showProtractor) {
                group.classList.remove('hidden');
                btnText.textContent = "Dölj gradskiva";
            } else {
                group.classList.add('hidden');
                btnText.textContent = "Visa gradskiva";
            }
        }
