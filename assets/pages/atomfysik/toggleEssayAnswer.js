/* page:atomfysik fn:toggleEssayAnswer deps:- src:atomfysik/index.html:app-block L1132-L1144 MC 13056 */
        function toggleEssayAnswer(idx) {
            const ansBox = document.getElementById(`essay-ans-${idx}`);
            const btn = document.getElementById(`essay-btn-${idx}`);
            const isHidden = ansBox.classList.contains('hidden');

            if (isHidden) {
                ansBox.classList.remove('hidden');
                btn.innerHTML = `<i class="fa-solid fa-eye-slash mr-1"></i> Dölj exempelsvar`;
            } else {
                ansBox.classList.add('hidden');
                btn.innerHTML = `<i class="fa-solid fa-eye mr-1"></i> Visa exempelsvar`;
            }
        }
