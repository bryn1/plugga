/* page:universum fn:switchTab deps:renderCard,renderQuizQuestion src:universum/index.html:app-block L786-L806 MC 13056 */
        function switchTab(tabName) {
            // Dölj alla sektioner
            document.getElementById('sec-las').classList.add('hidden');
            document.getElementById('sec-kort').classList.add('hidden');
            document.getElementById('sec-quiz').classList.add('hidden');

            // Återställ knappstilar
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white', 'shadow');
                btn.classList.add('text-slate-300', 'hover:text-white');
            });

            // Visa vald sektion och markera knapp
            document.getElementById('sec-' + tabName).classList.remove('hidden');
            const activeBtn = document.getElementById('tab-' + tabName);
            activeBtn.classList.remove('text-slate-300', 'hover:text-white');
            activeBtn.classList.add('bg-indigo-600', 'text-white', 'shadow');

            if (tabName === 'kort') renderCard();
            if (tabName === 'quiz' && currentQuizIndex === 0 && !answeredCurrent) renderQuizQuestion();
        }
