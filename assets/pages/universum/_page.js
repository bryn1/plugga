/* page:universum fn:_page deps:renderCard,renderQuizQuestion src:universum/index.html:app-block L621-L960 MC 13056 */
        // --- INTERAKTIV STJÄRNKARTA ---

        // --- DATA FÖR FLASHCARDS (16 kort från provdokumentet) ---
        let flashcards = [
            { front: "Planeternas ordning & minnesramsa", back: "Merkurius, Venus, Jorden, Mars, Jupiter, Saturnus, Uranus, Neptunus (Pluto). 'Mamma Vattnar Jorden Medans Jag Sätter Ut Nya Plantor.'" },
            { front: "Stenplaneter vs Gasjättar", back: "De 4 inre är små stenplaneter (minst är Merkurius). De 4 yttre är stora gasjättar utan fast yta (störst är Jupiter med sin röda fläck)." },
            { front: "Asteroidbältet", back: "Ligger mellan Mars och Jupiter och består av stora stenar och dvärgplaneter som Pluto." },
            { front: "Fusion", back: "Processen i solens och stjärnors kärna där Väte (H) slås ihop till Helium (He), vilket skapar ljus och värme." },
            { front: "Hur skapas guld och silver?", back: "Stjärnor skapar grundämnen via fusion upp till Järn (nr 26). Tyngre grundämnen som guld och silver kräver en supernovaexplosion." },
            { front: "Solens temperatur", back: "Ca 15 miljoner grader i kärnan, men bara ca 6 000 grader på ytan (vilket gör att vi ser den som gul)." },
            { front: "Solfläckar & Protuberanser", back: "Solfläckar är mindre varma områden på ytan. Protuberanser är utbrott av partiklar som skapar norrsken och kan störa elektronik." },
            { front: "Nebulosa", back: "Stora gasmoln i rymden där nya stjärnor föds." },
            { front: "Supernova", back: "En mycket stor ljusstark stjärna som exploderar." },
            { front: "Komet", back: "En stor is- och snöboll som kretsar runt solen i en oval bana och får en svans när den närmar sig solen." },
            { front: "Meteor vs Meteorit", back: "Meteor = asteroid som brinner upp i atmosfären (stjärnfall, 'ej oss når'). Meteorit = sten som slår ner på jorden och gör en krater ('ända hit')." },
            { front: "Geocentrisk världsbild", back: "Den äldre världsbilden där man trodde att Jorden låg i centrum och allt kretsade runt oss." },
            { front: "Heliocentrisk världsbild", back: "Världsbilden där Solen ligger i centrum och planeterna kretsar runt solen." },
            { front: "Ljusets hastighet & Ljusår", back: "Ljuset färdas i 300 000 km/s. Ett ljusår är den sträcka ljuset hinner färdas på ett år." },
            { front: "Hitta Polstjärnan", back: "Ta avståndet mellan de två bakersta stjärnorna i Karlavagnen och förläng det 5 gånger uppåt." }
        ];

        let currentCardIndex = 0;
        let isFlipped = false;

        // --- DATA FÖR QUIZ (12 frågor baserade på provdokumentet) ---
        const quizData = [
            {
                question: "Vilken är rätt ordning på planeterna från solen och utåt?",
                options: [
                    "Merkurius, Venus, Jorden, Mars, Saturnus, Jupiter, Uranus, Neptunus",
                    "Merkurius, Venus, Jorden, Mars, Jupiter, Saturnus, Uranus, Neptunus",
                    "Venus, Merkurius, Jorden, Mars, Jupiter, Saturnus, Neptunus, Uranus",
                    "Merkurius, Mars, Jorden, Venus, Jupiter, Saturnus, Uranus, Neptunus"
                ],
                correct: 1,
                explanation: "Minnesramsan: Mamma Vattnar Jorden Medans Jag Sätter Ut Nya (Plantor) = Merkurius, Venus, Jorden, Mars, Jupiter, Saturnus, Uranus, Neptunus."
            },
            {
                question: "Var i solsystemet hittar vi Asteroidbältet och dvärgplaneter?",
                options: [
                    "Mellan Jorden och Mars",
                    "Mellan Mars och Jupiter",
                    "Mellan Saturnus och Uranus",
                    "Innanför Merkurius bana"
                ],
                correct: 1,
                explanation: "Mellan de fyra inre stenplaneterna och de fyra yttre gasjättarna – alltså mellan Mars och Jupiter – finns Asteroidbältet."
            },
            {
                question: "Vilka två grundämnen består solen huvudsakligen av?",
                options: [
                    "Syre och Kväve",
                    "Järn och Guld",
                    "Väte (H) och Helium (He)",
                    "Koldioxid och Väte"
                ],
                correct: 2,
                explanation: "Solen består mest av väte och helium. I kärnan slås vätekärnor ihop till heliumkärnor i en process som kallas fusion."
            },
            {
                question: "Vad krävs för att tyngre grundämnen än järn (t.ex. guld och silver) ska kunna bildas i universum?",
                options: [
                    "Att en komet krockar med solen",
                    "En supernovaexplosion",
                    "Att en gasjätte svalnar",
                    "Vanlig fusion i en liten stjärna som solen"
                ],
                correct: 1,
                explanation: "Stjärnor kan skapa grundämnen upp till grundämne 26 (Järn) via fusion. För ämnen tyngre än järn, som guld och silver, krävs den extrema energin i en supernovaexplosion."
            },
            {
                question: "Ungefär hur varm är solen i sin kärna respektive på sin yta?",
                options: [
                    "6 000 grader i kärnan och 15 miljoner grader på ytan",
                    "15 miljoner grader i kärnan och 6 000 grader på ytan",
                    "1 miljon grader i kärnan och 100 000 grader på ytan",
                    "15 000 grader i kärnan och 600 grader på ytan"
                ],
                correct: 1,
                explanation: "Solen är ca 15 miljoner grader varm i kärnan, men bara ca 6 000 grader på ytan – vilket är anledningen till att vi uppfattar solen som gul."
            },
            {
                question: "Vad kallas de utbrott från solens yta som kastar ut partiklar som kan skapa norrsken och skada elektronik på jorden?",
                options: [
                    "Nebulosor",
                    "Solfläckar",
                    "Protuberanser",
                    "Meteorer"
                ],
                correct: 2,
                explanation: "Protuberanser är jättelika utbrott av partiklar från solen. Solfläckar är istället de mörkare, lite svalare områdena på solens yta."
            },
            {
                question: "Vad är en nebulosa?",
                options: [
                    "En is- och snöboll med svans",
                    "Ett stort gasmoln i rymden där nya stjärnor föds",
                    "En sten som slår ner på jorden och bildar en krater",
                    "En slocknad dvärgplanet"
                ],
                correct: 1,
                explanation: "Nebulosor är enorma gas- och stoftmoln i rymden som fungerar som stjärnornas barnkammare."
            },
            {
                question: "Vilken minnesregel hjälper dig att skilja på en meteor och en meteorit?",
                options: [
                    "Meteor = 'ända hit' (slår ner), Meteorit = 'ej oss når' (brinner upp)",
                    "Meteor = 'ej oss når' (brinner upp som stjärnfall), Meteorit = 'ända hit' (slår ner på jorden)",
                    "Meteor består av is, Meteorit består av gas",
                    "Meteor är en stjärna, Meteorit är en planet"
                ],
                correct: 1,
                explanation: "En meteor brinner upp i atmosfären ('ej oss når' = stjärnfall), medan en meteorit når hela vägen fram ('ända hit') och bildar en krater."
            },
            {
                question: "Vad innebär den geocentriska världsbilden?",
                options: [
                    "Att Solen befinner sig i universums centrum",
                    "Att Jorden befinner sig i universums centrum",
                    "Att universum uppstod i Big Bang",
                    "Att Vintergatan är den enda galaxen"
                ],
                correct: 1,
                explanation: "Geo betyder jord. I den geocentriska världsbilden trodde man att Jorden var i centrum, till skillnad från den heliocentriska (Helios = sol) där Solen är i centrum."
            },
            {
                question: "Hur snabbt färdas ljuset i rymden?",
                options: [
                    "300 km/s",
                    "3 000 km/s",
                    "300 000 km/s",
                    "300 000 km/h"
                ],
                correct: 2,
                explanation: "Ljusets hastighet i rymden är 300 000 kilometer per sekund (km/s). Sträckan ljuset hinner på ett helt år kallas ett ljusår."
            },
            {
                question: "Hur använder du stjärnbilden Karlavagnen för att hitta Polstjärnan?",
                options: [
                    "Följ handtaget 3 gånger åt vänster",
                    "Ta avståndet mellan de två bakersta stjärnorna i vagnen och förläng det 5 gånger uppåt",
                    "Titta rakt ner under det mittersta hjulet",
                    "Polstjärnan är den starkaste stjärnan i själva Karlavagnen"
                ],
                correct: 1,
                explanation: "Genom att mäta avståndet mellan de två bakre stjärnorna i Karlavagnen och gå 5 gånger det avståndet rakt uppåt hittar du Polstjärnan, som visar väderstrecket norr."
            }
        ];

        let currentQuizIndex = 0;
        let score = 0;
        let answeredCurrent = false;

        // --- FLIKHANTERING ---

        // --- FLASHCARD-FUNKTIONER ---





        // --- QUIZ-FUNKTIONER ---





        // Initiera vid sidladdning
        window.onload = function() {
            renderCard();
            renderQuizQuestion();
        };
