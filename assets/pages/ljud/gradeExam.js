/* page:ljud fn:gradeExam deps:- src:ljud/index.html:app-block L1280-L1363 MC 13056 */
        function gradeExam() {
            let autoPoints = 0;
            const maxAutoPoints = 9; // 4 på U1 + 3 på U2 + 1 på U3 + 1 på U4

            // Uppgift 1
            const q1a = document.getElementById('exam-q1a').value;
            const q1b = document.getElementById('exam-q1b').value;
            const q1c = document.getElementById('exam-q1c').value;
            const q1d = document.getElementById('exam-q1d').value;
            let q1Score = 0;
            if (q1a === 'frekvens') q1Score++;
            if (q1b === 'vakuum') q1Score++;
            if (q1c === 'resonans') q1Score++;
            if (q1d === 'ultraljud') q1Score++;
            autoPoints += q1Score;

            const fb1 = document.getElementById('feedback-q1');
            fb1.classList.remove('hidden');
            fb1.className = `p-4 rounded-2xl text-sm ${q1Score === 4 ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'}`;
            fb1.innerHTML = `<strong>Resultat Uppgift 1 (${q1Score}/4 rätt):</strong> Rätt svar är: a) Frekvens, b) Vakuum, c) Resonans, d) Ultraljud.`;

            // Uppgift 2
            const q2a = document.getElementById('exam-q2a').value;
            const q2b = document.getElementById('exam-q2b').value;
            const q2c = document.getElementById('exam-q2c').value;
            let q2Score = 0;
            if (q2a === 'A') q2Score++;
            if (q2b === 'B') q2Score++;
            if (q2c === 'A') q2Score++;
            autoPoints += q2Score;

            const fb2 = document.getElementById('feedback-q2');
            fb2.classList.remove('hidden');
            fb2.className = `p-4 rounded-2xl text-sm ${q2Score === 3 ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200'}`;
            fb2.innerHTML = `<strong>Resultat Uppgift 2 (${q2Score}/3 rätt):</strong> a) Våg A har längst avstånd mellan vågtopparna (störst våglängd). b) Våg B har flest svängningar (högst frekvens). c) Våg A har högst vågtoppar (störst amplitud).`;

            // Uppgift 3 (5 s * 340 m/s = 1700 m)
            const q3Ans = parseFloat(document.getElementById('exam-q3-ans').value);
            const fb3 = document.getElementById('feedback-q3');
            fb3.classList.remove('hidden');
            if (q3Ans === 1700) {
                autoPoints++;
                fb3.className = 'p-4 rounded-2xl text-sm bg-emerald-50 text-emerald-900 border border-emerald-200';
                fb3.innerHTML = `<strong>Rätt uträknat! (1 700 m)</strong><br>Lösning: Eftersom ljuset når oss nästan direkt färdas ljudet enkel väg: s = v · t = 340 m/s · 5 s = <strong>1 700 meter</strong>.`;
            } else {
                fb3.className = 'p-4 rounded-2xl text-sm bg-rose-50 text-rose-900 border border-rose-200';
                fb3.innerHTML = `<strong>Facit Uppgift 3:</strong> Rätt svar är <strong>1 700 meter</strong>.<br>Uträkning: Ljudet går enkel väg från fyrverkeriet till dig: s = v · t = 340 m/s · 5 s = 1 700 m.`;
            }

            // Uppgift 4 (0,6 s / 2 = 0,3 s * 1500 m/s = 450 m)
            const q4Ans = parseFloat(document.getElementById('exam-q4-ans').value);
            const fb4 = document.getElementById('feedback-q4');
            fb4.classList.remove('hidden');
            if (q4Ans === 450) {
                autoPoints++;
                fb4.className = 'p-4 rounded-2xl text-sm bg-emerald-50 text-emerald-900 border border-emerald-200';
                fb4.innerHTML = `<strong>Helt rätt! (450 m)</strong><br>Lösning: Ljudet färdas ner till botten OCH tillbaka upp på 0,6 s. Tiden ner till botten är alltså 0,6 / 2 = 0,3 s. Djupet: s = 1 500 m/s · 0,3 s = <strong>450 meter</strong>.`;
            } else {
                fb4.className = 'p-4 rounded-2xl text-sm bg-rose-50 text-rose-900 border border-rose-200';
                fb4.innerHTML = `<strong>Facit Uppgift 4:</strong> Rätt svar är <strong>450 meter</strong> (vanligt fel är 900 m om man glömmer dela med 2!).<br>Uträkning: Ljudet går ner och upp på 0,6 s → enkel väg tar 0,3 s. s = 1 500 m/s · 0,3 s = 450 m.`;
            }

            // Uppgift 5–7: Visa exempelsvar för självvärdering
            const fb5 = document.getElementById('feedback-q5');
            fb5.classList.remove('hidden');
            fb5.innerHTML = `<strong>Exempelsvar för A-nivå (jämför med ditt svar):</strong><br>
            1. När man slår på stämgaffeln börjar dess skänklar <strong>vibrera</strong> (svänga fram och tillbaka).<br>
            2. Vibrationerna knuffar till luftmolekylerna intill så att det bildas <strong>förtätningar och förtunningar</strong> – en mekanisk <strong>ljudvåg</strong> som sprids genom luften (ca 340 m/s).<br>
            3. Ljudvågen fångas upp av ytterörat, går in i hörselgången och sätter <strong>trumhinnan</strong> i vibration.<br>
            4. Vibrationerna förstärks av de tre <strong>hörselbenen</strong> (hammaren, städet, stigbygeln) och leds vidare in i <strong>snäckan</strong>, där sinnesceller omvandlar rörelsen till elektriska nervsignaler som skickas till <strong>hjärnan</strong>.`;

            const fb6 = document.getElementById('feedback-q6');
            fb6.classList.remove('hidden');
            fb6.innerHTML = `<strong>Exempelsvar (jämför med ditt svar):</strong><br>
            <strong>a)</strong> 40 Hz ligger inom människans hörbara område (20–20 000 Hz) och uppfattas som en <strong>mycket mörk, djup baston</strong>. 95 dB är en <strong>mycket stark ljudnivå</strong> (som en konsert eller gräsklippare). Ja, det är skadligt – över 85 dB finns risk för permanenta hörselskador och tinnitus om man utsätts för ljudet en längre stund.<br>
            <strong>b)</strong> Humlan slår med vingarna väldigt snabbt (över 100–200 gånger per sekund = över 100 Hz), vilket ligger inom vårt hörbara område. Svanen slår med vingarna mycket långsammare (under 20 slag per sekund = under 20 Hz), vilket bildar ohörbart <strong>infraljud</strong>.`;

            const fb7 = document.getElementById('feedback-q7');
            fb7.classList.remove('hidden');
            fb7.innerHTML = `<strong>Exempelsvar (jämför med ditt svar):</strong><br>
            Fenomenet kallas <strong>resonans</strong> (medsvängning). Alla föremål, även ett vinglas, har en bestämd <strong>egenfrekvens</strong>. När ljudvågorna från sångaren träffar glaset med exakt samma frekvens som glasets egenfrekvens förstärks glasets vibrationer mer och mer tills glaset inte håller längre och spricker.`;

            document.getElementById('examSummary').innerHTML = `Automatiskt rättade delar: <span class="text-indigo-600 text-lg">${autoPoints} av ${maxAutoPoints} poäng</span>. Läs nu igenom exempelsvaren på uppgift 5–7 och se om du fick med de markerade nyckelorden!`;
        }
