/* page:ljus fn:switchTab deps:resizeCanvases src:ljus/index.html:app-block L796-L816 MC 13056 */
        function switchTab(tabName) {
            // Dölj alla sektioner
            document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
            // Återställ alla knappar
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white', 'shadow');
                btn.classList.add('text-slate-300', 'hover:text-white', 'hover:bg-slate-700');
            });

            // Visa vald sektion
            document.getElementById('section-' + tabName).classList.remove('hidden');
            // Markera vald knapp
            const activeBtn = document.getElementById('tab-' + tabName);
            activeBtn.classList.remove('text-slate-300', 'hover:text-white', 'hover:bg-slate-700');
            activeBtn.classList.add('bg-blue-600', 'text-white', 'shadow');

            // Om labbet öppnas, rita om canvases så storleken blir rätt
            if (tabName === 'labb') {
                resizeCanvases();
            }
        }
