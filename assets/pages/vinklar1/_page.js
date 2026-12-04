/* page:vinklar1 fn:_page deps:buildProtractor,calculateAngleTabA,calculateAngleTabB,calculateAngleTabC,calculateAngleTabD,updateAngleExplorer src:vinklar1/index.html:app-block L482-L881 MC 13056 */
        // ==========================================
        // SEKTION 1: INTERAKTIV VINKEL- & GRADSKIVA
        // ==========================================
        let showProtractor = true;






        // ==========================================
        // SEKTION 2: KALKYLATOR FÖR VINKELSAMBAND
        // ==========================================

        // Flik A: Rät vinkel (90°)

        // Flik B: Sidovinklar (180°)

        // Flik C: Helt varv (360°)

        // Flik D: Vertikalvinklar (Korsande linjer)

        // ==========================================
        // SEKTION 3: ÖVNINGSUPPGIFTER (QUIZ)
        // ==========================================
        const quizBank = [
            {
                category: "Vinkeltyper",
                question: "Vad kallas en vinkel som är 125°? (Skriv t.ex. spetsig, rät, trubbig eller rak)",
                acceptedAnswers: ["trubbig", "trubbig vinkel", "entrubbigvinkel"],
                explanation: "En vinkel mellan 90° och 180° kallas för en trubbig vinkel."
            },
            {
                category: "Vinkeltyper",
                question: "Hur många grader är en rak vinkel (ett halvt varv)?",
                acceptedAnswers: ["180", "180°", "180 grader"],
                explanation: "Ett helt varv är 360°, så ett halvt varv (en rak vinkel) är 180°."
            },
            {
                category: "Räkna med sidovinklar (180°)",
                question: "Två vinklar är sidovinklar (ligger längs en rak linje). Den ena vinkeln är 65°. Hur stor är den andra vinkeln?",
                acceptedAnswers: ["115", "115°", "115 grader"],
                explanation: "Sidovinklar är tillsammans 180°. 180° − 65° = 115°."
            },
            {
                category: "Räkna med rät vinkel (90°)",
                question: "En rät vinkel (90°) delas i två delar. Den ena delen är 38°. Hur stor är den andra delen?",
                acceptedAnswers: ["52", "52°", "52 grader"],
                explanation: "En rät vinkel är 90°. 90° − 38° = 52°."
            },
            {
                category: "Helt varv (360°)",
                question: "Tre vinklar möts i en punkt och bildar ett helt varv. Två av vinklarna är 100° och 140°. Hur stor är den tredje vinkeln?",
                acceptedAnswers: ["120", "120°", "120 grader"],
                explanation: "Ett helt varv är 360°. 360° − (100° + 140°) = 360° − 240° = 120°."
            },
            {
                category: "Korsande linjer (Vertikalvinklar)",
                question: "Två raka linjer korsar varandra. En av vinklarna är 42°. Hur stor är vinkeln rakt mitt emot (vertikalvinkeln)?",
                acceptedAnswers: ["42", "42°", "42 grader"],
                explanation: "Vertikalvinklar står mitt emot varandra vid korsande linjer och är alltid exakt lika stora (42°)."
            },
            {
                category: "Vinkeltyper",
                question: "Vad kallas en vinkel som är 90°? (Skriv t.ex. spetsig, rät, trubbig eller rak)",
                acceptedAnswers: ["rät", "rät vinkel", "enrätvinkel"],
                explanation: "En vinkel på exakt 90° kallas för en rät vinkel."
            },
            {
                category: "Vinkeltyper",
                question: "Vad kallas en vinkel som är 35°? (Skriv t.ex. spetsig, rät, trubbig eller rak)",
                acceptedAnswers: ["spetsig", "spetsig vinkel", "enspetsigvinkel"],
                explanation: "En vinkel som är mindre än 90° kallas för en spetsig vinkel."
            },
            {
                category: "Vinkeltyper",
                question: "Hur många grader är ett helt varv?",
                acceptedAnswers: ["360", "360°", "360 grader"],
                explanation: "Ett helt varv är 360°. Ett halvt varv (en rak vinkel) är hälften, alltså 180°."
            },
            {
                category: "Räkna med sidovinklar (180°)",
                question: "Två vinklar är sidovinklar (ligger längs en rak linje). Den ena vinkeln är 132°. Hur stor är den andra vinkeln?",
                acceptedAnswers: ["48", "48°", "48 grader"],
                explanation: "Sidovinklar är tillsammans 180°. 180° − 132° = 48°."
            },
            {
                category: "Räkna med sidovinklar (180°)",
                question: "Två vinklar är sidovinklar (ligger längs en rak linje). Den ena vinkeln är 27°. Hur stor är den andra vinkeln?",
                acceptedAnswers: ["153", "153°", "153 grader"],
                explanation: "Sidovinklar är tillsammans 180°. 180° − 27° = 153°."
            },
            {
                category: "Räkna med rät vinkel (90°)",
                question: "En rät vinkel (90°) delas i två delar. Den ena delen är 74°. Hur stor är den andra delen?",
                acceptedAnswers: ["16", "16°", "16 grader"],
                explanation: "En rät vinkel är 90°. 90° − 74° = 16°."
            },
            {
                category: "Helt varv (360°)",
                question: "Tre vinklar möts i en punkt och bildar ett helt varv. Två av vinklarna är 45° och 125°. Hur stor är den tredje vinkeln?",
                acceptedAnswers: ["190", "190°", "190 grader"],
                explanation: "Ett helt varv är 360°. 360° − (45° + 125°) = 360° − 170° = 190°."
            },
            {
                category: "Korsande linjer (Vertikalvinklar)",
                question: "Två raka linjer korsar varandra. En av vinklarna är 118°. Hur stor är vinkeln rakt mitt emot (vertikalvinkeln)?",
                acceptedAnswers: ["118", "118°", "118 grader"],
                explanation: "Vertikalvinklar står mitt emot varandra vid korsande linjer och är alltid exakt lika stora (118°)."
            }
        ];

        let currentQuizIndex = 0;



        // Initiera sidan vid laddning
        window.onload = function() {
            buildProtractor();
            updateAngleExplorer();
            calculateAngleTabA();
            calculateAngleTabB();
            calculateAngleTabC();
            calculateAngleTabD();
        };
