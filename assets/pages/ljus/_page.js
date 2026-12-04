/* page:ljus fn:_page deps:drawPolarizerAnimation,drawRefractionScene,drawWaveAnimation,loadQuizQuestion,renderFlashcard,resizeCanvases,setOpticsType,updateOpticsUI,updatePolarizerUI,updateWaveUI src:ljus/index.html:app-block L795-L2005 MC 13056 */
        // --- 1. FLIKHANTERING ---

        // --- 2. EXPERIMENT 1: VÅGLÄNGD, FÄRGER, UV & IR ---
        const waveCanvas = document.getElementById('wave-canvas');
        const waveCtx = waveCanvas.getContext('2d');
        const wavelengthSlider = document.getElementById('wavelength-slider');
        let wavePhase = 0;



        wavelengthSlider.addEventListener('input', updateWaveUI);


        // --- 3. EXPERIMENT 2: POLARISERAT LJUS ---
        const polCanvas = document.getElementById('polarizer-canvas');
        const polCtx = polCanvas.getContext('2d');
        const polSlider = document.getElementById('polarizer-slider');
        let polPhase = 0;



        polSlider.addEventListener('input', updatePolarizerUI);



        // --- 4. EXPERIMENT 3: LJUSETS BRYTNING & TOTALREFLEKTION ---
        const refCanvas = document.getElementById('refraction-canvas');
        const refCtx = refCanvas.getContext('2d');
        const angleSlider = document.getElementById('angle-slider');
        let refractionMode = 'air-to-water'; // 'air-to-water' eller 'water-to-air'


        angleSlider.addEventListener('input', drawRefractionScene);



        // --- 4B. EXPERIMENT 4: SPEGLAR & LINSER ---
        const optCanvas = document.getElementById('optics-canvas');
        const optCtx = optCanvas.getContext('2d');
        const optSlider = document.getElementById('optics-slider');
        let currentOpticsType = 'plane-mirror';

        const opticsInfo = {
            'plane-mirror': {
                title: 'Plan spegel',
                label: 'Infallsvinkel mot normalen:',
                min: 0, max: 60, val: 25, unit: '°',
                desc: 'En helt platt spegel reflekterar ljuset enligt <strong>reflektionslagen</strong>: infallsvinkeln är alltid lika stor som reflektionsvinkeln. Parallella strålar fortsätter att vara parallella.',
                usage: 'Ger en spegelvänd skenbild lika långt bakom spegeln som du står framför. Används i vanlig väggspegel och periskop.'
            },
            'concave-mirror': {
                title: 'Konkav spegel (buktar inåt)',
                label: 'Brännvidd (avstånd till fokus):',
                min: 80, max: 220, val: 140, unit: ' mm',
                desc: 'En konkav spegel buktar inåt (som insidan av en sked). Den <strong>samlar parallella ljusstrålar</strong> i en brännpunkt (fokus) framför spegeln.',
                usage: 'Används i sminkspeglar (förstorar på nära håll), ficklampors reflektorer, strålkastare och solugnar.'
            },
            'convex-mirror': {
                title: 'Konvex spegel (buktar utåt)',
                label: 'Brännvidd (virtuellt fokus):',
                min: 80, max: 220, val: 130, unit: ' mm',
                desc: 'En konvex spegel buktar utåt (som utsidan av en sked). Den <strong>sprider parallella ljusstrålar</strong> så att de ser ut att komma från en brännpunkt bakom spegeln.',
                usage: 'Ger en förminskad bild men ett mycket bredare synfält. Perfekt som backspegel på fordon och i skymda gatukorsningar.'
            },
            'convex-lens': {
                title: 'Konvex lins (Samlingslins)',
                label: 'Brännvidd (linsens styrka):',
                min: 90, max: 230, val: 150, unit: ' mm',
                desc: 'Tjockast på mitten. Ljuset bryts två gånger (in i och ut ur glaset) så att parallella strålar <strong>samlas i en brännpunkt (fokus)</strong> bakom linsen.',
                usage: 'Används i förstoringsglas (lupp), kameror, projektorer samt glasögon för att korrigera <strong>översynthet</strong>.'
            },
            'concave-lens': {
                title: 'Konkav lins (Spridningslins)',
                label: 'Brännvidd (virtuellt fokus):',
                min: 90, max: 230, val: 140, unit: ' mm',
                desc: 'Tunnast på mitten. Linsen <strong>sprider parallella ljusstrålar</strong> utåt så att de ser ut att stråla ut från en brännpunkt framför linsen.',
                usage: 'Används i glasögon för att korrigera <strong>närsynthet</strong> (lång ögonglob) samt i titthål i ytterdörrar.'
            }
        };



        optSlider.addEventListener('input', updateOpticsUI);



        // --- 5. FLASHCARDS LOGIK ---
        let flashcards = [
            { front: "Normal", back: "En tänkt linje som ritas vinkelrätt (90°) mot ytan där en ljusstråle träffar. Alla vinklar mäts mot normalen." },
            { front: "Reflektionslagen", back: "Infallsvinkeln är alltid lika stor som reflektionsvinkeln när ljus studsar mot en blank yta." },
            { front: "Konkav spegel", back: "En spegel som buktar inåt (som insidan av en sked). Samlar parallella ljusstrålar i en brännpunkt." },
            { front: "Konvex spegel", back: "En spegel som buktar utåt. Sprider ljuset och ger en förminskad bild med brett synfält (t.ex. backspegel)." },
            { front: "Brännpunkt (Fokus)", back: "Den punkt där parallella ljusstrålar möts efter att ha passerat en konvex lins eller reflekterats i en konkav spegel." },
            { front: "Konvex lins", back: "En lins som är tjockast på mitten (samlingslins). Används i förstoringsglas och för att korrigera översynthet." },
            { front: "Konkav lins", back: "En lins som är tunnast på mitten (spridningslins). Används i glasögon för att korrigera närsynthet." },
            { front: "Totalreflektion", back: "När ljus går från ett tätare till ett tunnare ämne med stor vinkel och allt ljus studsar tillbaka inåt. Grunden för fiberoptik." },
            { front: "Fiberoptik", back: "Tunna glastrådar där ljussignaler studsar fram med hjälp av totalreflektion för att skicka data (internet) med ljusets hastighet." },
            { front: "Absorption", back: "När ett föremål fångar upp ljus. En grön tröja absorberar alla färger utom grönt, som den reflekterar." },
            { front: "Spektrum", back: "Uppdelningen av vitt ljus i regnbågens färger (från violett med kort våglängd till rött med lång våglängd)." },
            { front: "Ultraviolett strålning (UV)", back: "Osynlig elektromagnetisk strålning med kortare våglängd än violett ljus. Ger solbränna och stoppas delvis av ozonskiktet." },
            { front: "Infraröd strålning (IR)", back: "Osynlig värmestrålning med längre våglängd än rött ljus. Används i fjärrkontroller och värmekameror." },
            { front: "Polariserat ljus", back: "Ljus vars vågor svänger i en enda riktning (istället för åt alla håll). Polaroidglasögon blockerar horisontellt polariserade solreflexer." },
            { front: "Laser", back: "Koncentrerat och energirikt ljus som består av en enda våglängd (en enda ren färg) där alla vågor svänger i takt." },
            { front: "Ljusets hastighet", back: "Ca 300 000 km/s i vakuum och luft. I vatten och glas går ljuset långsammare." }
        ];

        let currentCardIdx = 0;
        let isCardFlipped = false;






        // --- 6. SNABBQUIZ LOGIK ---
        const quizQuestions = [
            {
                q: "Hur snabbt färdas ljuset i vakuum?",
                options: ["300 m/s", "30 000 km/s", "300 000 km/s", "3 000 000 km/s"],
                correct: 2,
                exp: "Rätt! Ljuset färdas med otroliga 300 000 km/s (vilket motsvarar ca 7,5 varv runt jorden på en enda sekund)."
            },
            {
                q: "Vad händer med en ljusstråle när den går från luft (tunnare) ner i vatten (tätare)?",
                options: ["Den bryts mot normalen", "Den bryts från normalen", "Den fortsätter helt rakt fram", "Den ökar sin hastighet"],
                correct: 0,
                exp: "Rätt! I vatten går ljuset långsammare än i luft, vilket gör att strålen bryts inåt mot normalen."
            },
            {
                q: "Vilken färg i det synliga spektrumet har kortast våglängd och mest energi?",
                options: ["Rött", "Grönt", "Gult", "Violett"],
                correct: 3,
                exp: "Rätt! Violett ljus ligger runt 400 nm och har kortast våglängd av de synliga färgerna. Direkt efter kommer osynlig UV-strålning."
            },
            {
                q: "Varför använder man en konvex spegel som backspegel på fordon?",
                options: ["Den förstorar bilarna bakom", "Den ger ett större synfält så man ser ett bredare område", "Den tar bort all bländning", "Den samlar ljuset i en brännpunkt"],
                correct: 1,
                exp: "Rätt! En konvex spegel buktar utåt och sprider ljuset, vilket ger en förminskad bild men ett mycket bredare synfält."
            },
            {
                q: "Vilket fenomen utnyttjas i optiska fibrer för att skicka internet-signaler?",
                options: ["Polarisering", "Totalreflektion", "Absorption", "Skenbilder"],
                correct: 1,
                exp: "Rätt! Ljuset träffar fiberns insida med så stor vinkel att totalreflektion uppstår – allt ljus studsar vidare utan att läcka ut."
            },
            {
                q: "En person är närsynt (har för lång ögonglob). Vilken lins behövs i glasögonen?",
                options: ["Konvex lins (samlingslins)", "Plan lins", "Konkav lins (spridningslins)", "Prisma"],
                correct: 2,
                exp: "Rätt! Vid närsynthet bryts ljuset för tidigt framför näthinnan. En konkav spridningslins sprider strålarna lite innan de når ögat så bilden hamnar rätt."
            },
            {
                q: "Vad skiljer polariserat ljus från vanligt ljus från en glödlampa?",
                options: ["Polariserat ljus har bara en våglängd", "Polariserat ljus svänger bara i en enda riktning", "Polariserat ljus färdas långsammare", "Polariserat ljus är osynligt"],
                correct: 1,
                exp: "Rätt! Vanligt ljus svänger i alla riktningar, medan polariserat ljus filtrerats så att vågorna bara svänger i ett plan."
            },
            {
                q: "Vad kallas den osynliga strålning som har något längre våglängd än rött ljus?",
                options: ["Ultraviolett strålning (UV)", "Röntgenstrålning", "Infraröd strålning (IR)", "Gammastrålning"],
                correct: 2,
                exp: "Rätt! Infraröd (IR) strålning upplever vi som värme och används i t.ex. värmekameror och fjärrkontroller."
            },
            {
                q: "Om en ljusstråle träffar en spegel med infallsvinkeln 42°, hur stor är reflektionsvinkeln?",
                options: ["42°", "48°", "84°", "90°"],
                correct: 0,
                exp: "Rätt! Enligt reflektionslagen är reflektionsvinkeln alltid lika stor som infallsvinkeln (42°)."
            },
            {
                q: "Varför blir en svart bil mycket varmare i solen än en vit bil?",
                options: ["Svart färg reflekterar allt solljus", "Svart färg absorberar nästan allt ljus och omvandlar det till värme", "Svart färg släpper igenom UV-strålning", "Vit färg skapar kyla"],
                correct: 1,
                exp: "Rätt! En svart yta absorberar alla våglängder i solljuset, vilket gör att strålningsenergin blir till värme."
            }
        ];

        let quizIdx = 0;
        let quizScore = 0;
        let quizAnswered = false;





        // --- 7. ÖVNINGSPROV RÄTTNING ---


        // --- 8. RESPONSIV HANTERING AV CANVASES ---

        window.addEventListener('resize', resizeCanvases);

        // Initiering vid sidladdning
        window.onload = function() {
            updateWaveUI();
            updatePolarizerUI();
            setOpticsType('plane-mirror');
            resizeCanvases();
            renderFlashcard();
            loadQuizQuestion();
            
            // Starta animationsloopar
            drawWaveAnimation();
            drawPolarizerAnimation();
        };
