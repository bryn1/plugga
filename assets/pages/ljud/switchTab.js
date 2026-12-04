/* page:ljud fn:switchTab deps:resizeWaveCanvas,stopWaveAudio src:ljud/index.html:app-block L733-L757 MC 13056 */
        function switchTab(tabName) {
            // Stäng av våglabbets ljud automatiskt om eleven byter flik
            if (tabName !== 'fakta' && isAudioPlaying) {
                stopWaveAudio();
            }

            // Dölj alla sektioner
            document.querySelectorAll('.tab-content').forEach(sec => sec.classList.add('hidden'));
            // Återställ alla knappstilar
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('bg-indigo-600', 'text-white', 'shadow');
                btn.classList.add('text-indigo-200', 'hover:text-white', 'hover:bg-white/10');
            });

            // Visa vald sektion
            document.getElementById('sec-' + tabName).classList.remove('hidden');
            const activeBtn = document.getElementById('tab-' + tabName);
            activeBtn.classList.add('bg-indigo-600', 'text-white', 'shadow');
            activeBtn.classList.remove('text-indigo-200', 'hover:text-white', 'hover:bg-white/10');

            // Om faktafliken öppnas, se till att canvas har rätt storlek
            if (tabName === 'fakta') {
                resizeWaveCanvas();
            }
        }
