/* page:ljud fn:toggleWaveAudio deps:stopWaveAudio,updateAudioParams src:ljud/index.html:app-block L777-L810 MC 13056 */
        function toggleWaveAudio() {
            const btn = document.getElementById('audioToggleBtn');
            const text = document.getElementById('audioToggleText');

            if (!isAudioPlaying) {
                try {
                    if (!audioCtx) {
                        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    }
                    if (audioCtx.state === 'suspended') {
                        audioCtx.resume();
                    }

                    oscillator = audioCtx.createOscillator();
                    gainNode = audioCtx.createGain();

                    oscillator.type = 'sine'; // Ren sinuston som matchar vågen på skärmen
                    oscillator.connect(gainNode);
                    gainNode.connect(audioCtx.destination);

                    updateAudioParams();
                    oscillator.start();
                    isAudioPlaying = true;

                    btn.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
                    btn.classList.add('bg-rose-600', 'hover:bg-rose-700');
                    text.textContent = 'Stäng av ljudet';
                } catch (err) {
                    console.error('Kunde inte starta ljud:', err);
                }
            } else {
                stopWaveAudio();
            }
        }
