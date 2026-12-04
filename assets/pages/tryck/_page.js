/* page:tryck fn:_page deps:convertUnits,initExam,renderCard,restartQuiz,updateLiquidSim,updateSolidSim src:tryck/index.html:app-block L784-L1719 MC 13056 */
        // --- FLIKNAVIGERING ---

        // =========================================================
        // 1. SIMULERINGAR (FASTA MATERIAL, VÄTSKA, GAS)
        // =========================================================

        // --- SIMULERING 1: FASTA MATERIAL ---


        // --- SIMULERING 2: VÄTSKOR ---

        // --- SIMULERING 3: GASMOLEKYLER (ANIMERAD CANVAS) ---
        let gasParticles = [];
        let gasAnimId = null;




        // =========================================================
        // 2. FORMEL & ENHETSLABBET
        // =========================================================
        let currentMathAnswer = 800;



        // =========================================================
        // 3. FLASHCARDS (ALLA BEGREPP FRÅN PROVEN)
        // =========================================================
        const flashcardsData = [
            { cat: "Luft & Atmosfär", front: "Atmosfär", back: "Det cirka 100 km tjocka luftlager som omger jorden och skapar ett lufttryck genom sin tyngd." },
            { cat: "Enheter", front: "Pascal (Pa)", back: "Grundenheten för tryck. 1 Pa motsvarar kraften 1 Newton fördelad på ytan 1 kvadratmeter (1 N/m²)." },
            { cat: "Enheter", front: "Hektopascal (hPa)", back: "Enhet som används i väderrapporter. 1 hPa = 100 Pascal. Normalt lufttryck är 1 013 hPa." },
            { cat: "Mätinstrument", front: "Barometer", back: "Mätinstrument som används för att mäta det fria lufttrycket i atmosfären." },
            { cat: "Mätinstrument", front: "Manometer", back: "Mätinstrument som används för att mäta trycket inuti slutna behållare, t.ex. ett cykeldäck eller gasflaska." },
            { cat: "Tillstånd", front: "Vakuum", back: "Ett helt lufttomt rum där det inte finns några gasmolekyler alls (trycket är 0 Pa)." },
            { cat: "Tryckskillnad", front: "Övertryck", back: "Ett tryck som är högre än det omgivande lufttrycket (t.ex. inuti ett välpumpat bildäck)." },
            { cat: "Tryckskillnad", front: "Undertryck", back: "Ett tryck som är lägre än det omgivande lufttrycket (t.ex. under en sugpropp eller i ett sugrör när du suger)." },
            { cat: "Vätskor", front: "Archimedes princip", back: "Säger att den uppåtriktade lyftkraften på ett föremål i en vätska/gas är lika stor som tyngden av den undanträngda vätskan/gasen." },
            { cat: "Vätskor", front: "Kommunicerande kärl", back: "Kärl eller rör som sitter ihop i botten så att vätskenivån blir exakt lika hög i alla delar (principen bakom vattentorn)." },
            { cat: "Kraft & Tryck", front: "Lyftkraft", back: "Den uppåtriktade kraft som gör att föremål känns lättare i vatten eller gör att varmluftsballonger och flygplan kan stiga." },
            { cat: "Väder", front: "Högtryck", back: "Ett lufttryck som är högre än normalt (över 1 013 hPa). Ger oftast klart, soligt och lugnt väder." },
            { cat: "Väder", front: "Lågtryck", back: "Ett lufttryck som är lägre än normalt (under 1 013 hPa). Ger oftast moln, vind och nederbörd." },
            { cat: "Experiment", front: "Magdeburgska halvkloten", back: "Berömt experiment från 1654 som visade hur starkt det omgivande lufttrycket trycker ihop två lufttomma kopparhalvklot." }
        ];

        let currentCardIdx = 0;
        let isCardFlipped = false;






        // =========================================================
        // 4. SNABBQUIZ (OMARBETADE & VÄNDA FRÅGOR FRÅN PROVEN)
        // =========================================================
        const quizQuestionsData = [
            {
                q: "En väderstation vid kusten visar att lufttrycket är 101 300 Pa. Hur många hektopascal (hPa) motsvarar det?",
                options: ["10,13 hPa", "101,3 hPa", "1 013 hPa", "10 130 hPa"],
                correct: 2,
                explanation: "Hekto betyder hundra (1 hPa = 100 Pa). Du delar alltså 101 300 med 100 och får 1 013 hPa, vilket är normalt lufttryck vid havsytan."
            },
            {
                q: "Du har pumpat en badboll stenhård inomhus i värmen. Vad händer med trycket i bollen om du tar ut den i snön på vintern?",
                options: [
                    "Trycket ökar eftersom kylan får luftmolekylerna att svälla.",
                    "Trycket minskar eftersom luftmolekylerna rör sig långsammare och krockar mindre hårt.",
                    "Trycket är exakt likadant eftersom antalet molekyler inte ändrats.",
                    "Det bildas omedelbart vakuum inuti badbollen."
                ],
                correct: 1,
                explanation: "När temperaturen sjunker tappar luftmolekylerna fart. De studsar varken lika ofta eller lika hårt mot insidan, så trycket sjunker."
            },
            {
                q: "En snickare vill att en spik ska tränga in så lätt som möjligt i en hård ekplanka. Vilken fysikalisk princip utnyttjar spikens vassa spets?",
                options: [
                    "Stor yta ger högt tryck vid liten kraft.",
                    "Liten yta ger ett mycket högt tryck även vid vanlig hammarkraft.",
                    "Spetsen skapar ett undertryck i träet som suger in spiken.",
                    "Spikens spets minskar jordens dragningskraft."
                ],
                correct: 1,
                explanation: "Eftersom Tryck = Kraft / Area gör den pyttelilla ytan på spikspetsen att trycket mot träet blir enormt stort."
            },
            {
                q: "Varför känner du en uppåtriktad kraft som gör att du nästan kan lyfta en tung sten under vattnet?",
                options: [
                    "Enligt Archimedes princip är lyftkraften lika stor som det undanträngda vattnets tyngd.",
                    "Lufttrycket underifrån pressar upp stenen genom sjöbottnen.",
                    "Vatten saknar tyngd på djup under 5 meter.",
                    "Stenens massa försvinner när den blir blöt."
                ],
                correct: 0,
                explanation: "Archimedes princip förklarar att allt som sänks ner i en vätska får en lyftkraft som motsvarar tyngden av den vätska som trängs undan."
            },
            {
                q: "Vilket mätinstrument skulle en bilmekaniker använda för att kontrollera lufttrycket inuti ett bildäck?",
                options: ["Barometer", "Dynamometer", "Manometer", "Termometer"],
                correct: 2,
                explanation: "En manometer mäter tryck inuti slutna behållare (som däck och gasflaskor). En barometer mäter det fria lufttrycket i vädret."
            },
            {
                q: "En bergsbestigare tar med sig en oöppnad påse med snacks från havsytan upp till en bergstopp på 3 500 meters höjd. Hur ser påsen ut på toppen?",
                options: [
                    "Den är helt platt och ihoptryckt.",
                    "Den är uppsvälld som en ballong.",
                    "Den har krympt till halva storleken.",
                    "Den ser exakt likadan ut."
                ],
                correct: 1,
                explanation: "På hög höjd är det omgivande lufttrycket mycket lägre. Luften inuti påsen har kvar sitt högre tryck från havsytan och pressar ut påsen."
            },
            {
                q: "Varför fungerar ett sugrör när du dricker saft ur ett glas?",
                options: [
                    "Vätskan dras upp av magnetism i plasten.",
                    "Du skapar ett undertryck i munnen/sugröret, så det omgivande lufttrycket pressar ner på saftytan och trycker upp saften i röret.",
                    "Saften kokar av kroppsvärmen och stiger uppåt.",
                    "Vakuum i glasets botten skjuter upp vätskan."
                ],
                correct: 1,
                explanation: "Du 'suger' egentligen inte upp vätskan – du sänker lufttrycket i sugröret så att atmosfärens lufttryck på vätskeytan i glaset trycker upp saften!"
            },
            {
                q: "Ett vattentorn ska försörja ett nytt bostadsområde med dricksvatten. Var måste vattenytan i tornet ligga i förhållande till husens översta våning?",
                options: [
                    "Lägre än husens källare.",
                    "På exakt samma höjd som gatan utanför.",
                    "Högre upp än kranarna på husens översta våning.",
                    "Höjden spelar ingen roll eftersom pumpar i kranen suger upp vattnet."
                ],
                correct: 2,
                explanation: "Enligt principen om kommunicerande kärl strävar vattnet efter att nå samma nivå. Vattenytan i tornet måste därför ligga högre än alla kranar."
            },
            {
                q: "Hur skapas lyftkraften runt en flygplansvinge när planet susar fram genom luften?",
                options: [
                    "Luften strömmar snabbare över den kupade ovansidan vilket ger lägre tryck där än på undersidan.",
                    "Vingen värmer upp luften ovanför så att det bildas ett vakuum.",
                    "Luften strömmar långsammare över ovansidan vilket ger högt tryck uppåt.",
                    "Flygplanets vingar fungerar som jättestora varmluftsballonger."
                ],
                correct: 0,
                explanation: "När luften strömmar snabbare över vingens välvda ovansida sjunker lufttrycket där. Det högre trycket under vingen trycker då planet uppåt."
            },
            {
                q: "I en ubåt som dyker ner till 200 meters djup utsätts skrovet för ett enormt tryck. Vad beror detta tryck främst på?",
                options: [
                    "Att vattnet blir kallare på djupet.",
                    "Tyngden av allt vatten som ligger ovanför ubåten.",
                    "Att fiskarna simmar in i skrovet.",
                    "Att jordens magnetfält är starkare på havsbotten."
                ],
                correct: 1,
                explanation: "Ju djupare ubåten dyker, desto högre vattenpelare ligger ovanför och pressar mot skrovet från alla håll."
            }
        ];

        let quizOrder = [];
        let quizIdx = 0;
        let quizScore = 0;
        let quizAnswered = false;





        // =========================================================
        // 5. ÖVNINGSPROV (HELT NYA FRÅGOR BASERADE PÅ PROVMÅLEN)
        // =========================================================
        const examPart1Data = [
            {
                id: "ep1_1",
                q: "1. Väderprognosen på TV visar att ett kraftigt högtryck drar in över Sverige. Vilket värde på lufttrycket stämmer bäst in på detta väderläge?",
                opts: ["985 hPa", "1 013 Pa", "1 032 hPa", "100 hPa"],
                correct: 2
            },
            {
                id: "ep1_2",
                q: "2. En person går över en frusen sjö där isen är tunn och lägger sig platt ner på mage när det börjar knaka. Varför minskar risken att gå igenom isen?",
                opts: [
                    "Personens kroppsvikt (tyngdkraften) minskar när man ligger ner.",
                    "Tyngden fördelas över en mycket större yta så att trycket mot isen blir lägre.",
                    "Isen blir varmare och starkare av kroppsvärmen.",
                    "Lufttrycket under isen ökar när man lägger sig ner."
                ],
                correct: 1
            },
            {
                id: "ep1_3",
                q: "3. En tom PET-flaska skruvas igen med korken på toppen av ett 3 000 meter högt berg och tas sedan med ner till stranden vid havet. Vad händer med flaskan?",
                opts: [
                    "Den trycks ihop och blir skrynklig eftersom det omgivande lufttrycket vid havet är högre.",
                    "Den exploderar eftersom trycket inuti är för högt.",
                    "Den sväller upp till dubbel storlek.",
                    "Den förändras inte alls."
                ],
                correct: 0
            },
            {
                id: "ep1_4",
                q: "4. Vad mäter man med en barometer?",
                opts: [
                    "Vattentrycket på havets botten.",
                    "Trycket inuti ett cykeldäck.",
                    "Det omgivande lufttrycket i atmosfären.",
                    "Hur många Newton en tyngd väger."
                ],
                correct: 2
            },
            {
                id: "ep1_5",
                q: "5. En badboll trycks ner helt under vattenytan i en pool och släpps sedan. Varför skjuter bollen upp som en raket mot ytan?",
                opts: [
                    "Vattnets lyftkraft på bollen är mycket större än badbollens egen tyngd.",
                    "Badbollen saknar massa.",
                    "Vattentrycket verkar enbart rakt uppåt i en pool.",
                    "Luftmolekylerna i bollen dras mot solen."
                ],
                correct: 0
            }
        ];

        const examPart2Data = [
            { id: "ep2_1", desc: "Ett helt lufttomt utrymme där inga molekyler krockar.", answer: "Vakuum" },
            { id: "ep2_2", desc: "Enheten 1 Newton per kvadratmeter (1 N/m²).", answer: "Pascal (Pa)" },
            { id: "ep2_3", desc: "Tryck som är högre än det omgivande lufttrycket, t.ex. i en fotboll.", answer: "Övertryck" },
            { id: "ep2_4", desc: "Gör att vätskenivån blir lika hög i alla ihopkopplade rör.", answer: "Kommunicerande kärl" },
            { id: "ep2_5", desc: "Lyftkraften är lika stor som tyngden av den undanträngda vätskan.", answer: "Archimedes princip" },
            { id: "ep2_6", desc: "Instrument som mäter trycket inuti en sluten behållare eller ett däck.", answer: "Manometer" }
        ];
        const examPart2Choices = ["Vakuum", "Pascal (Pa)", "Övertryck", "Kommunicerande kärl", "Archimedes princip", "Manometer", "Atmosfär", "Barometer"];

        const examPart3Data = [
            {
                id: "ep3_1",
                title: "1. Tomatsallad med slö kniv (2 poäng)",
                prompt: "Förklara med fysikaliska begrepp varför det är mycket svårare att skära igenom skalet på en tomat med en slö kniv än med en nyslipad vass kniv, även om du trycker lika hårt.",
                maxPts: 2,
                modelAnswer: "Tryck beror på både kraft och area (tryck = kraft / yta). En slö kniv har en bredare/större yta (egg) än en vass kniv. När samma kraft fördelas på en större yta blir trycket mot tomatskalet för lågt för att skära igenom det.",
                keywords: ["Använt begreppen kraft och yta/area", "Förklarat att större yta ger lägre tryck (eller liten yta = högt tryck)"]
            },
            {
                id: "ep3_2",
                title: "2. Den uppochnedvända muggen med vatten (2 poäng)",
                prompt: "Om du fyller ett glas med vatten, lägger ett plastlock/vykort över öppningen och vänder glaset upp och ner rinner vattnet inte ut. Förklara vilken kraft som håller fast locket och varför.",
                maxPts: 2,
                modelAnswer: "Det är det omgivande lufttrycket underifrån som pressar locket uppåt mot glaset. Lufttrycket utifrån är starkare än tyngden av vattnet inuti glaset.",
                keywords: ["Nämnt att det omgivande lufttrycket trycker underifrån/uppåt", "Jämfört lufttrycket med vattnets tyngd inuti glaset"]
            },
            {
                id: "ep3_3",
                title: "3. Kinas rislyktor / Varmluftsballong (2,5 poäng)",
                prompt: "När luften inuti en varmluftsballong värms upp med en brännare börjar ballongen sväva uppåt. Förklara vad som händer med luftmolekylerna och luftens densitet inuti ballongen, samt varför en lyftkraft uppstår.",
                maxPts: 2.5,
                modelAnswer: "När luften värms upp rör sig luftmolekylerna snabbare och tar mer plats (luften utvidgar sig och en del strömmar ut). Då blir det färre molekyler per volymenhet, vilket betyder att den varma luften får lägre densitet än den kalla luften utanför. Den tyngre, tätare kalla luften runt omkring trycker då upp ballongen med en lyftkraft (Archimedes princip).",
                keywords: ["Molekylerna rör sig snabbare och sprider ut sig", "Varm luft får lägre densitet än kall luft", "Lyftkraft uppstår eftersom den omgivande kalla luften är tyngre/tätare"]
            },
            {
                id: "ep3_4",
                title: "4. Sugproppen i badrummet (2,5 poäng)",
                prompt: "Du trycker fast en sugpropp på en slät kakelvägg så att den sitter stenhårt. Förklara vad du gör med luften bakom sugproppen när du trycker till, och vad det egentligen är som håller fast den på väggen.",
                maxPts: 2.5,
                modelAnswer: "När man trycker in sugproppen pressas luften ut under den så att det bildas ett undertryck (nästan vakuum) mellan sugproppen och kaklet. Eftersom det inte finns luft bakom som trycker utåt, pressar det starka omgivande lufttrycket från rummet mot sugproppens utsida och håller fast den.",
                keywords: ["Luften pressas ut så att ett undertryck/vakuum bildas", "Det omgivande lufttrycket utifrån trycker fast sugproppen mot väggen"]
            }
        ];






        // --- INITIERING VID SIDLADDNING ---
        window.onload = function() {
            renderCard();
            restartQuiz();
            initExam();
            convertUnits();
        };

        // Anpassa canvas vid ändrad skärmstorlek
        window.addEventListener('resize', () => {
            if (!document.getElementById('tab-labb').classList.contains('hidden')) {
                updateSolidSim();
                updateLiquidSim();
            }
        });
