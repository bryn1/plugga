/* page:rorelse-och-kraft fn:gradeExam deps:- src:rorelse-och-kraft/index.html:app-block L1581-L1655 MC 13056 */
        function gradeExam(e) {
            e.preventDefault();
            let points = 0;
            const maxPoints = 8; // 5 flerval + 3 räkneuppgifter

            const mcAnswers = {
                eq1: { ans: 'b', text: 'Rätt svar: B (60 km/h). v = s / t = 120 km / 2 h = 60 km/h.' },
                eq2: { ans: 'c', text: 'Rätt svar: C. Massan (kg) ändras aldrig, men tyngden (N) blir 6 ggr mindre.' },
                eq3: { ans: 'b', text: 'Rätt svar: B (Centripetalkraft). Den riktas alltid inåt mot cirkelns mitt.' },
                eq4: { ans: 'c', text: 'Rätt svar: C. Kraften minskar till en tredjedel, men arbetet (F · s) är oförändrat.' },
                eq5: { ans: 'b', text: 'Rätt svar: B. Stor stödyta och låg tyngdpunkt ger störst stabilitet.' }
            };

            Object.keys(mcAnswers).forEach((name, idx) => {
                const selected = document.querySelector(`input[name="${name}"]:checked`);
                const box = document.getElementById(`exam-q${idx + 1}`);
                const fb = box.querySelector('.exam-feedback');
                fb.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');

                if (selected && selected.value === mcAnswers[name].ans) {
                    points++;
                    fb.classList.add('bg-emerald-100', 'text-emerald-900');
                    fb.innerHTML = `<i class="fa-solid fa-check mr-1"></i> <strong>1/1 p:</strong> ${mcAnswers[name].text}`;
                } else {
                    fb.classList.add('bg-rose-100', 'text-rose-900');
                    fb.innerHTML = `<i class="fa-solid fa-xmark mr-1"></i> <strong>0/1 p:</strong> ${mcAnswers[name].text}`;
                }
            });

            // Räkneuppgift 6: 45 / 3.6 = 12.5
            const v6 = parseFloat(document.getElementById('eq6-input').value);
            const fb6 = document.getElementById('exam-q6').querySelector('.exam-feedback');
            fb6.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
            if (!isNaN(v6) && Math.abs(v6 - 12.5) <= 0.2) {
                points++;
                fb6.classList.add('bg-emerald-100', 'text-emerald-900');
                fb6.innerHTML = '<i class="fa-solid fa-check mr-1"></i> <strong>1/1 p:</strong> Rätt! 45 km/h / 3,6 = 12,5 m/s.';
            } else {
                fb6.classList.add('bg-rose-100', 'text-rose-900');
                fb6.innerHTML = '<i class="fa-solid fa-xmark mr-1"></i> <strong>0/1 p:</strong> Rätt svar är 12,5 m/s (45 / 3,6 = 12,5).';
            }

            // Räkneuppgift 7: 6 * 30 = 180
            const v7 = parseFloat(document.getElementById('eq7-input').value);
            const fb7 = document.getElementById('exam-q7').querySelector('.exam-feedback');
            fb7.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
            if (!isNaN(v7) && v7 === 180) {
                points++;
                fb7.classList.add('bg-emerald-100', 'text-emerald-900');
                fb7.innerHTML = '<i class="fa-solid fa-check mr-1"></i> <strong>1/1 p:</strong> Rätt! s = v · t = 6 m/s · 30 s = 180 meter.';
            } else {
                fb7.classList.add('bg-rose-100', 'text-rose-900');
                fb7.innerHTML = '<i class="fa-solid fa-xmark mr-1"></i> <strong>0/1 p:</strong> Rätt svar är 180 meter (6 · 30 = 180).';
            }

            // Räkneuppgift 8: 20 * 1.5 = 30
            const v8 = parseFloat(document.getElementById('eq8-input').value);
            const fb8 = document.getElementById('exam-q8').querySelector('.exam-feedback');
            fb8.classList.remove('hidden', 'bg-emerald-100', 'text-emerald-900', 'bg-rose-100', 'text-rose-900');
            if (!isNaN(v8) && v8 === 30) {
                points++;
                fb8.classList.add('bg-emerald-100', 'text-emerald-900');
                fb8.innerHTML = '<i class="fa-solid fa-check mr-1"></i> <strong>1/1 p:</strong> Rätt! F = m · a = 20 kg · 1,5 m/s² = 30 N.';
            } else {
                fb8.classList.add('bg-rose-100', 'text-rose-900');
                fb8.innerHTML = '<i class="fa-solid fa-xmark mr-1"></i> <strong>0/1 p:</strong> Rätt svar är 30 N (F = 20 · 1,5 = 30).';
            }

            // Visa bedömningsstöd för Del 3
            document.querySelectorAll('.exam-rubric').forEach(el => el.classList.remove('hidden'));

            const summary = document.getElementById('exam-summary');
            summary.innerHTML = `Resultat Del 1 & 2: ${points} / ${maxPoints} poäng. Jämför dina text-svar i Del 3 med facit nedan!`;
            summary.classList.remove('hidden');
        }
