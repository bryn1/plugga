/* page:atomfysik fn:switchTab deps:- src:atomfysik/index.html:app-block L863-L879 MC 13056 */
        function switchTab(tabName) {
            // Dölj alla sektioner
            document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
            // Visa vald sektion
            document.getElementById(`section-${tabName}`).classList.remove('hidden');

            // Uppdatera knapparnas utseende
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
                btn.classList.add('bg-white/10', 'text-slate-200');
            });
            const activeBtn = document.getElementById(`tab-${tabName}`);
            activeBtn.classList.remove('bg-white/10', 'text-slate-200');
            activeBtn.classList.add('bg-blue-600', 'text-white', 'shadow-sm');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
