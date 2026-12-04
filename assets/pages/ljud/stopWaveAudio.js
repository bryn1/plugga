/* page:ljud fn:stopWaveAudio deps:- src:ljud/index.html:app-block L812-L828 MC 13056 */
        function stopWaveAudio() {
            if (oscillator) {
                try {
                    oscillator.stop();
                    oscillator.disconnect();
                } catch (e) {}
                oscillator = null;
            }
            isAudioPlaying = false;
            const btn = document.getElementById('audioToggleBtn');
            const text = document.getElementById('audioToggleText');
            if (btn && text) {
                btn.classList.remove('bg-rose-600', 'hover:bg-rose-700');
                btn.classList.add('bg-indigo-600', 'hover:bg-indigo-700');
                text.textContent = 'Lyssna på tonen';
            }
        }
