/* page:skala fn:switchCalcTab deps:- src:skala/index.html:app-block L698-L715 MC 13056 */
function switchCalcTab(tabName) {
            const tabs = ['scale', 'image', 'real'];
            tabs.forEach(t => {
                const btn = document.getElementById(`tab-${t}`);
                const panel = document.getElementById(`panel-${t}`);
                const badge = btn.querySelector('span');

                if (t === tabName) {
                    btn.className = "p-4 text-sm font-bold border-b-2 border-indigo-600 bg-white text-indigo-600 flex items-center justify-center gap-2 transition-colors";
                    badge.className = "w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs";
                    panel.classList.remove('hidden');
                } else {
                    btn.className = "p-4 text-sm font-bold border-b-2 border-transparent text-slate-600 hover:text-slate-900 flex items-center justify-center gap-2 transition-colors";
                    badge.className = "w-6 h-6 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs";
                    panel.classList.add('hidden');
                }
            });
        }
