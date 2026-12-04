/* page:brak1 fn:_page deps:calculateSimplify,calculateTargetDen,initFractionWall,updateFractionLab src:brak1/index.html:app-block L450-L898 MC 13056 */
        // Hjälpfunktion för Största Gemensamma Delare (SGD / GCD)

        // ==========================================
        // SEKTION 1: BRÅKLABORATORIET (CIRKEL & STAPEL)
        // ==========================================




        // ==========================================
        // SEKTION 2: INTERAKTIV BRÅKTAVLA
        // ==========================================
        const wallDenominators = [1, 2, 3, 4, 5, 6, 8, 10, 12];
        const wallColors = {
            1: 'bg-slate-700 text-white',
            2: 'bg-rose-500 text-white',
            3: 'bg-amber-500 text-white',
            4: 'bg-emerald-500 text-white',
            5: 'bg-sky-500 text-white',
            6: 'bg-indigo-500 text-white',
            8: 'bg-violet-500 text-white',
            10: 'bg-pink-500 text-white',
            12: 'bg-teal-600 text-white'
        };

        // Håller reda på valda bitar per rad: { 2: [true, false], ... }
        let wallState = {};







        // ==========================================
        // SEKTION 3: BRÅK-VERKTYGET (FÖRKORTA & FÖRLÄNG)
        // ==========================================

        // Flik A: Förkorta till enklaste form


        // Flik B: Förläng till en bestämd nämnare


        // ==========================================
        // SEKTION 4: ÖVNINGSUPPGIFTER (QUIZ)
        // ==========================================
        const quizBank = [
            {
                category: "Förlänga bråk",
                question: "Förläng bråket 2/3 med 4. Vilket bråk får du? (Skriv svaret som t.ex. 4/6)",
                acceptedAnswers: ["8/12"],
                explanation: "Multiplicera både täljare och nämnare med 4: (2 × 4) / (3 × 4) = 8/12."
            },
            {
                category: "Förkorta till enklaste form",
                question: "Förkorta bråket 12/16 så långt som möjligt (enklaste form). Vilket bråk får du?",
                acceptedAnswers: ["3/4"],
                explanation: "Både 12 och 16 kan delas med 4: (12 ÷ 4) / (16 ÷ 4) = 3/4."
            },
            {
                category: "Förläng till bestämd nämnare",
                question: "Förläng bråket 3/5 så att nämnaren blir 20. Vilket bråk får du?",
                acceptedAnswers: ["12/20"],
                explanation: "För att få 20 i nämnaren multiplicerar vi 5 med 4. Då gör vi likadant i täljaren: 3 × 4 = 12 → 12/20."
            },
            {
                category: "Förkorta till enklaste form",
                question: "Förkorta bråket 15/25 till enklaste form.",
                acceptedAnswers: ["3/5"],
                explanation: "Dela både täljare och nämnare med 5: (15 ÷ 5) / (25 ÷ 5) = 3/5."
            },
            {
                category: "Förläng till hundradelar",
                question: "Förläng bråket 3/4 så att nämnaren blir 100.",
                acceptedAnswers: ["75/100"],
                explanation: "4 × 25 = 100. Multiplicera även täljaren med 25: 3 × 25 = 75 → 75/100 (som också är 75%)."
            },
            {
                category: "Förkorta bråk",
                question: "Förkorta bråket 14/21 så långt som möjligt.",
                acceptedAnswers: ["2/3"],
                explanation: "Både 14 och 21 finns i 7:ans tabell. Dela båda med 7: (14 ÷ 7) / (21 ÷ 7) = 2/3."
            },
            {
                category: "Förlänga bråk",
                question: "Förläng bråket 3/7 med 5. Vilket bråk får du? (Skriv svaret som t.ex. 4/6)",
                acceptedAnswers: ["15/35"],
                explanation: "Multiplicera både täljare och nämnare med 5: (3 × 5) / (7 × 5) = 15/35."
            },
            {
                category: "Förlänga bråk",
                question: "Förläng bråket 2/5 med 6. Vilket bråk får du? (Skriv svaret som t.ex. 4/6)",
                acceptedAnswers: ["12/30"],
                explanation: "Multiplicera både täljare och nämnare med 6: (2 × 6) / (5 × 6) = 12/30."
            },
            {
                category: "Förkorta till enklaste form",
                question: "Förkorta bråket 20/28 så långt som möjligt (enklaste form). Vilket bråk får du?",
                acceptedAnswers: ["5/7"],
                explanation: "Både 20 och 28 kan delas med 4: (20 ÷ 4) / (28 ÷ 4) = 5/7."
            },
            {
                category: "Förkorta till enklaste form",
                question: "Förkorta bråket 24/42 till enklaste form.",
                acceptedAnswers: ["4/7"],
                explanation: "Både 24 och 42 kan delas med 6: (24 ÷ 6) / (42 ÷ 6) = 4/7."
            },
            {
                category: "Förkorta bråk",
                question: "Förkorta bråket 21/27 så långt som möjligt.",
                acceptedAnswers: ["7/9"],
                explanation: "Både 21 och 27 finns i 3:ans tabell. Dela båda med 3: (21 ÷ 3) / (27 ÷ 3) = 7/9."
            },
            {
                category: "Förläng till bestämd nämnare",
                question: "Förläng bråket 2/7 så att nämnaren blir 28. Vilket bråk får du?",
                acceptedAnswers: ["8/28"],
                explanation: "För att få 28 i nämnaren multiplicerar vi 7 med 4. Då gör vi likadant i täljaren: 2 × 4 = 8 → 8/28."
            },
            {
                category: "Förläng till bestämd nämnare",
                question: "Förläng bråket 5/6 så att nämnaren blir 24. Vilket bråk får du?",
                acceptedAnswers: ["20/24"],
                explanation: "För att få 24 i nämnaren multiplicerar vi 6 med 4. Då gör vi likadant i täljaren: 5 × 4 = 20 → 20/24."
            },
            {
                category: "Förläng till hundradelar",
                question: "Förläng bråket 1/25 så att nämnaren blir 100.",
                acceptedAnswers: ["4/100"],
                explanation: "25 × 4 = 100. Multiplicera även täljaren med 4: 1 × 4 = 4 → 4/100 (som också är 4 %)."
            }
        ];

        let currentQuizIndex = 0;



        // Initiera sidan vid laddning
        window.onload = function() {
            updateFractionLab();
            initFractionWall();
            calculateSimplify();
            calculateTargetDen();
        };
