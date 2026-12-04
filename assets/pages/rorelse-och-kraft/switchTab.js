/* page:rorelse-och-kraft fn:switchTab deps:resizeAllCanvases src:rorelse-och-kraft/index.html:app-block L760-L781 MC 13056 */
        function switchTab(tabId) {
            // Dölj alla sektioner
            document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
            // Visa vald sektion
            document.getElementById('tab-' + tabId).classList.remove('hidden');

            // Uppdatera knappstilar
            document.querySelectorAll('.nav-btn').forEach(btn => {
                if (btn.dataset.tab === tabId) {
                    btn.classList.add('active', 'bg-brand-600', 'text-white', 'shadow-sm');
                    btn.classList.remove('text-slate-600', 'hover:bg-slate-100');
                } else {
                    btn.classList.remove('active', 'bg-brand-600', 'text-white', 'shadow-sm');
                    btn.classList.add('text-slate-600', 'hover:bg-slate-100');
                }
            });

            // Om vi går tillbaka till labbet, uppdatera canvas-storlekar
            if (tabId === 'labb') {
                resizeAllCanvases();
            }
        }
