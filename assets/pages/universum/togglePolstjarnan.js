/* page:universum fn:togglePolstjarnan deps:- src:universum/index.html:app-block L622-L632 MC 13056 */
        function togglePolstjarnan() {
            const guide = document.getElementById('polstjarnan-guide');
            const btn = document.getElementById('btn-polstjarnan');
            if (guide.classList.contains('opacity-0')) {
                guide.classList.remove('opacity-0');
                btn.textContent = "Dölj hjälplinje";
            } else {
                guide.classList.add('opacity-0');
                btn.textContent = "Visa hjälplinje ↗";
            }
        }
