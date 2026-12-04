/* page:ljud fn:updateAudioParams deps:- src:ljud/index.html:app-block L830-L840 MC 13056 */
        function updateAudioParams() {
            const hz = parseInt(freqSlider.value);
            const db = parseInt(ampSlider.value);

            if (isAudioPlaying && oscillator && gainNode && audioCtx) {
                oscillator.frequency.setTargetAtTime(hz, audioCtx.currentTime, 0.02);
                // Mjuk och säker ljudvolym mellan 0.005 och 0.35 så det inte skadar öronen
                const normalizedVol = Math.pow((db - 5) / 110, 1.8) * 0.35;
                gainNode.gain.setTargetAtTime(normalizedVol, audioCtx.currentTime, 0.02);
            }
        }
