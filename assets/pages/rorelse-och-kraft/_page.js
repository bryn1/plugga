/* page:rorelse-och-kraft fn:_page deps:drawTroghetScene,initQuiz,mainAnimationLoop,renderFlashcard,resetFriktionSim,resetGravitationSim,resetTroghetSim,resizeAllCanvases,updateFriktionControls,updateGylleneCalc src:rorelse-och-kraft/index.html:app-block L757-L1676 MC 13056 */
        /* =========================================================
           1. FLIKHANTERING (NAVIGATION)
           ========================================================= */


        /* =========================================================
           2. SIMULERING 1: KRAFT, FRIKTION & ACCELERATION
           ========================================================= */
        const fState = {
            x: 100,
            v: 0,
            a: 0,
            fDrag: 0,
            massa: 50,
            mu: 0.30,
            surfaceName: 'tra',
            g: 9.82
        };

        const fCanvas = document.getElementById('canvas-friktion');
        const fCtx = fCanvas.getContext('2d');

        document.getElementById('slider-dragkraft').addEventListener('input', updateFriktionControls);
        document.getElementById('slider-massa').addEventListener('input', updateFriktionControls);







        /* =========================================================
           3. SIMULERING 2: TRÖGHETSLAGEN (KROCKTEST)
           ========================================================= */
        const tCanvas = document.getElementById('canvas-troghet');
        const tCtx = tCanvas.getContext('2d');

        const tState = {
            running: false,
            crashed: false,
            carX: 40,
            pkgX: 65,
            pkgY: 0,
            pkgVx: 0,
            pkgVy: 0,
            dummyOffset: 0,
            dummyVx: 0,
            speedKmh: 50
        };

        document.getElementById('slider-bilfart').addEventListener('input', function() {
            tState.speedKmh = parseInt(this.value);
            const ms = (tState.speedKmh / 3.6).toFixed(1);
            document.getElementById('label-bilfart').textContent = `${tState.speedKmh} km/h (${ms} m/s)`;
            if (!tState.running && !tState.crashed) drawTroghetScene();
        });





        /* =========================================================
           4. SIMULERING 3: GRAVITATION & FRITT FALL
           ========================================================= */
        const gCanvas = document.getElementById('canvas-gravitation');
        const gCtx = gCanvas.getContext('2d');

        const gState = {
            dropping: false,
            g: 9.82,
            planet: 'Jorden',
            bg: '#1e293b',
            ballY: 40,
            ballV: 0,
            featherY: 40,
            featherV: 0
        };






        /* =========================================================
           5. SIMULERING 4: MEKANIKENS GYLLENE REGEL
           ========================================================= */
        const gyCanvas = document.getElementById('canvas-gyllene');
        const gyCtx = gyCanvas.getContext('2d');



        /* =========================================================
           6. HUVUDLOOP & RESPONSIV CANVAS-HANTERING
           ========================================================= */

        let lastTime = performance.now();

        /* =========================================================
           7. FLASHCARDS DATA & LOGIK
           ========================================================= */
        const flashcardsData = [
            { cat: 'Kraft', front: 'Newton (N)', back: 'Enheten för kraft. Ett äpple på 100 gram dras mot jorden med tyngdkraften ca 1 N.' },
            { cat: 'Kraft', front: 'Dynamometer', back: 'Ett mätinstrument med en fjäder som används för att mäta hur stor en kraft är i Newton.' },
            { cat: 'Newtons lagar', front: 'Tröghetslagen (Newtons 1:a lag)', back: 'Föremåls motstånd mot att ändra sin rörelse. Ett föremål fortsätter rakt fram med konstant fart om inga krafter påverkar det.' },
            { cat: 'Newtons lagar', front: 'Newtons 2:a lag (F = m · a)', back: 'Ju större kraft och ju mindre massa ett föremål har, desto snabbare accelererar det.' },
            { cat: 'Newtons lagar', front: 'Kraft och motkraft (Newtons 3:e lag)', back: 'Varje kraft har en lika stor men motriktad motkraft (t.ex. när du trycker handen mot en vägg).' },
            { cat: 'Rörelse', front: 'Likformig rörelse', back: 'En rörelse med helt konstant hastighet i en rät linje.' },
            { cat: 'Rörelse', front: 'Acceleration', back: 'När hastigheten ökar per tidsenhet. Mäts i m/s².' },
            { cat: 'Rörelse', front: 'Retardation', back: 'När hastigheten minskar (inbromsning), dvs. negativ acceleration.' },
            { cat: 'Rörelse', front: 'Centripetalkraft', back: 'Den kraft som drar ett föremål inåt mot mitten i en cirkelrörelse (t.ex. i en kurva).' },
            { cat: 'Friktion', front: 'Friktion', back: 'En bromsande kraft som uppstår när två ojämna ytor gnids mot varandra. Omvandlar rörelseenergi till värme.' },
            { cat: 'Gravitation', front: 'Massa vs. Tyngd', back: 'Massa (kg) är mängden materia och är alltid densamma. Tyngd (N) är dragningskraften och varierar beroende på planet.' },
            { cat: 'Gravitation', front: 'Fritt fall', back: 'Ett fall där endast tyngdkraften verkar (inget luftmotstånd). I vakuum faller en fjäder och en sten lika snabbt!' },
            { cat: 'Stabilitet', front: 'Tyngdpunkt & Stödyta', back: 'Ett föremål är stabilt när det har låg tyngdpunkt och bred stödyta så att lodlinjen faller innanför stödytan.' },
            { cat: 'Mekanik', front: 'Mekanikens gyllene regel', back: '"Det man vinner i kraft, förlorar man i väg." Enkla maskiner minskar kraften men kräver en längre sträcka.' },
            { cat: 'Formler', front: 'Omvandla m/s och km/h', back: 'Talet 3,6! Multiplicera m/s med 3,6 för att få km/h. Dividera km/h med 3,6 för att få m/s.' }
        ];

        let fcIndex = 0;
        let fcFlipped = false;






        /* =========================================================
           8. SNABBQUIZ DATA & LOGIK
           ========================================================= */
        const quizQuestions = [
            {
                q: 'Vilken enhet mäts kraft i?',
                options: ['Kilogram (kg)', 'Newton (N)', 'Joule (J)', 'Meter per sekund (m/s)'],
                correct: 1,
                exp: 'Kraft mäts i Newton (N), uppkallat efter Isaac Newton.'
            },
            {
                q: 'När bussen plötsligt bromsar in åker du framåt i sätet. Vilken fysikalisk lag förklarar detta?',
                options: ['Mekanikens gyllene regel', 'Gravitationslagen', 'Tröghetslagen (Newtons 1:a lag)', 'Centripetalkraften'],
                correct: 2,
                exp: 'Tröghetslagen säger att din kropp vill fortsätta framåt med bussens tidigare hastighet.'
            },
            {
                q: 'Vad blir 20 m/s omvandlat till km/h?',
                options: ['20 km/h', '5,5 km/h', '72 km/h', '200 km/h'],
                correct: 2,
                exp: '20 m/s · 3,6 = 72 km/h.'
            },
            {
                q: 'Du släpper en hammare och en fjäder samtidigt i vakuum på månen. Vilken landar först?',
                options: ['Hammaren landar först', 'Fjädern landar först', 'De landar exakt samtidigt', 'Ingen av dem faller'],
                correct: 2,
                exp: 'I vakuum finns inget luftmotstånd, så alla föremål accelererar lika snabbt oavsett massa!'
            },
            {
                q: 'En bok ligger helt stilla på ett bord. Vad gäller för krafterna som verkar på boken?',
                options: ['Det verkar inga krafter alls', 'Tyngdkraften är större än normalkraften', 'Krafterna är lika stora och motriktade (jämvikt)', 'Friktionen drar boken uppåt'],
                correct: 2,
                exp: 'Tyngdkraften neråt och bordets normalkraft uppåt tar ut varandra – det råder jämvikt.'
            },
            {
                q: 'Vad kallas den kraft som uppstår när två ojämna ytor gnids mot varandra?',
                options: ['Tröghet', 'Friktion', 'Retardation', 'Acceleration'],
                correct: 1,
                exp: 'Friktion bromsar rörelsen och omvandlar rörelseenergi till värme.'
            },
            {
                q: 'Varför har en Formel 1-bil extremt låg tyngdpunkt och bred hjulbas (stor stödyta)?',
                options: ['För att den ska väga mer', 'För att öka stabiliteten och inte välta i kurvor', 'För att minska friktionen mot asfalten', 'För att motverka gravitationen'],
                correct: 1,
                exp: 'Låg tyngdpunkt och stor stödyta gör att lodlinjen stannar innanför hjulen även i skarpa kurvor.'
            },
            {
                q: 'Vad innebär mekanikens gyllene regel?',
                options: ['Kraften är alltid lika med massan', 'Det man vinner i kraft, förlorar man i väg', 'Alla föremål faller med 9,82 m/s²', 'Friktionen är alltid noll i vakuum'],
                correct: 1,
                exp: 'Med en hävstång eller ramp krävs mindre kraft, men du måste dra en längre sträcka.'
            },
            {
                q: 'Vilket av följande är ett exempel på retardation?',
                options: ['En bil ökar farten från 50 till 90 km/h', 'Ett tåg kör i exakt 100 km/h', 'En cyklist bromsar in inför ett rödljus', 'En sten ligger stilla på marken'],
                correct: 2,
                exp: 'Retardation betyder att hastigheten minskar (inbromsning).'
            },
            {
                q: 'Om du väger 60 kg på jorden, vad är din ungefärliga tyngd i Newton på jorden?',
                options: ['6 N', '60 N', '600 N', '6000 N'],
                correct: 2,
                exp: 'Tyngden F = m · g ≈ 60 kg · 10 m/s² = 600 N (exakt 589 N).'
            }
        ];

        let quizScore = 0;
        let quizAnswered = 0;



        /* =========================================================
           9. ÖVNINGSPROV RÄTTNING
           ========================================================= */


        /* =========================================================
           INITIERING VID SIDLADDNING
           ========================================================= */
        window.addEventListener('resize', resizeAllCanvases);
        window.onload = function() {
            resizeAllCanvases();
            resetFriktionSim();
            resetTroghetSim();
            resetGravitationSim();
            updateGylleneCalc();
            renderFlashcard();
            initQuiz();
            requestAnimationFrame(mainAnimationLoop);
        };
