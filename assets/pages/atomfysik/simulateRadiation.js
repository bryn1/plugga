/* page:atomfysik fn:simulateRadiation deps:- src:atomfysik/index.html:app-block L945-L970 MC 13056 */
        function simulateRadiation(type) {
            const beam = document.getElementById('radiation-beam');
            const feedback = document.getElementById('radiation-feedback');

            // Återställ stråle direkt
            beam.style.transition = 'none';
            beam.style.width = '0%';
            beam.style.opacity = '1';

            setTimeout(() => {
                beam.style.transition = 'width 0.7s ease-out';
                if (type === 'alpha') {
                    beam.className = "absolute left-16 top-1/2 -translate-y-1/2 h-3 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]";
                    beam.style.width = '22%'; // Stoppas vid pappret
                    feedback.innerHTML = "<strong class='text-red-400'>Alfastrålning (α):</strong> Stoppades direkt av pappersarket! Tunga heliumkärnor har mycket låg genomträngningsförmåga.";
                } else if (type === 'beta') {
                    beam.className = "absolute left-16 top-1/2 -translate-y-1/2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px_#60a5fa]";
                    beam.style.width = '52%'; // Går genom papper, stoppas vid aluminium
                    feedback.innerHTML = "<strong class='text-blue-400'>Betastrålning (β):</strong> Gick rakt igenom pappret men stoppades av aluminiumplåten!";
                } else if (type === 'gamma') {
                    beam.className = "absolute left-16 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-purple-400 shadow-[0_0_15px_#c084fc]";
                    beam.style.width = '82%'; // Går genom papper och aluminium, dämpas i tjockt bly
                    feedback.innerHTML = "<strong class='text-purple-400'>Gammastrålning (γ):</strong> Gick igenom både papper och aluminium! Först det tjocka blyblocket lyckades stoppa strålningen.";
                }
            }, 30);
        }
