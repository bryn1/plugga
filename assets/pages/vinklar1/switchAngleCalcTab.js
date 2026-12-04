/* page:vinklar1 fn:switchAngleCalcTab deps:- src:vinklar1/index.html:app-block L632-L649 MC 13056 */
        function switchAngleCalcTab(tabName) {
            const tabs = ['right', 'straight', 'full', 'vertical'];
            tabs.forEach(t => {
                const btn = document.getElementById(`atab-${t}`);
                const panel = document.getElementById(`apanel-${t}`);
                const badge = btn.querySelector('span');

                if (t === tabName) {
                    btn.className = "p-4 text-xs sm:text-sm font-bold border-b-2 border-indigo-600 bg-white text-indigo-600 flex items-center justify-center gap-2 transition-colors";
                    badge.className = "w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs";
                    panel.classList.remove('hidden');
                } else {
                    btn.className = "p-4 text-xs sm:text-sm font-bold border-b-2 border-transparent text-slate-600 hover:text-slate-900 flex items-center justify-center gap-2 transition-colors";
                    badge.className = "w-5 h-5 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs";
                    panel.classList.add('hidden');
                }
            });
        }
