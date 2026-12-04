/* page:skala fn:_page deps:calculateTabA,calculateTabB,calculateTabC,updateExplorer src:skala/index.html:app-block L474-L984 MC 13056 */

        // ==========================================
        // HJÄLPFUNKTIONER FÖR ENHETER & FORMATERING
        // ==========================================
        const unitToMm = {
            'mm': 1,
            'cm': 10,
            'dm': 100,
            'm': 1000,
            'km': 1000000
        };

        

        

        // ==========================================
        // SEKTION 1: VISUELL SKALA-UTFORSKARE
        // ==========================================
        let currentExplorerMode = 'reduction'; // 'reduction' eller 'enlargement'

        // Detaljerade SVG-illustrationer för Bil och Nyckelpiga
        const carSVG = `
            <svg viewBox="0 0 220 95" class="w-full h-auto drop-shadow-sm">
                <!-- Skugga under bilen -->
                <ellipse cx="110" cy="84" rx="95" ry="6" fill="rgba(15, 23, 42, 0.15)" />
                <!-- Kaross -->
                <path d="M22,58 L32,34 C36,24 46,20 60,20 L135,20 C150,20 160,26 168,38 L196,44 C205,46 210,52 210,60 L210,70 C210,74 206,77 201,77 L19,77 C14,77 10,74 10,70 L10,63 C10,60 15,58 22,58 Z" fill="currentColor" />
                <!-- Tak och fönster -->
                <path d="M44,38 L52,25 L132,25 L148,38 Z" fill="#e0f2fe" opacity="0.9" />
                <line x1="92" y1="25" x2="92" y2="38" stroke="currentColor" stroke-width="3" />
                <!-- Strålkastare & Bakljus -->
                <rect x="200" y="50" width="8" height="7" rx="2" fill="#fef08a" />
                <rect x="11" y="52" width="6" height="8" rx="2" fill="#ef4444" />
                <!-- Hjul -->
                <circle cx="54" cy="76" r="15" fill="#1e293b" />
                <circle cx="54" cy="76" r="7" fill="#cbd5e1" />
                <circle cx="166" cy="76" r="15" fill="#1e293b" />
                <circle cx="166" cy="76" r="7" fill="#cbd5e1" />
                <!-- Måttlinje under -->
                <line x1="12" y1="91" x2="208" y2="91" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2" />
            </svg>
        `;

        const ladybugSVG = `
            <svg viewBox="0 0 160 110" class="w-full h-auto drop-shadow-sm">
                <!-- Skugga -->
                <ellipse cx="85" cy="96" rx="58" ry="6" fill="rgba(15, 23, 42, 0.15)" />
                <!-- Ben -->
                <path d="M55,75 L42,92 M85,78 L82,94 M115,75 L128,92" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" />
                <!-- Antenner -->
                <path d="M28,48 Q16,35 12,40 M32,42 Q24,26 18,30" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
                <!-- Huvud -->
                <path d="M44,36 C26,36 22,52 24,64 C26,74 36,78 46,78 Z" fill="#1e293b" />
                <circle cx="32" cy="50" r="3" fill="#ffffff" />
                <!-- Kropp / Skal (Röd) -->
                <path d="M44,78 C44,32 138,32 142,78 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
                <!-- Prickar på skalet -->
                <circle cx="72" cy="55" r="7" fill="#1e293b" />
                <circle cx="102" cy="48" r="8" fill="#1e293b" />
                <circle cx="122" cy="64" r="6.5" fill="#1e293b" />
                <circle cx="88" cy="68" r="6" fill="#1e293b" />
                <!-- Glans -->
                <path d="M62,42 Q95,35 122,46" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="3" stroke-linecap="round" />
                <!-- Måttlinje under -->
                <line x1="22" y1="104" x2="142" y2="104" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,2" />
            </svg>
        `;

        

        

        // ==========================================
        // SEKTION 2: KALKYLATORN (A, B, C)
        // ==========================================
        

        // --- Flik A: Räkna ut Skalan ---
        

        

        // --- Flik B: Räkna ut Längd på Bild ---
        

        

        // --- Flik C: Räkna ut Längd i Verkligheten ---
        

        

        // ==========================================
        // SEKTION 3: ÖVNINGSUPPGIFTER (QUIZ)
        // ==========================================
        const quizBank = [
            {
                category: "Räkna ut skalan (Förminskning)",
                question: "En leksaksbil är 5 cm lång. I verkligheten är bilen 4 m (400 cm) lång. Vilken skala är leksaksbilen gjord i? (Skriv t.ex. 1:50)",
                acceptedAnswers: ["1:80", "1 : 80"],
                explanation: "Bild : Verklighet = 5 cm : 400 cm. Dela båda sidor med 5 → 1 : 80."
            },
            {
                category: "Räkna ut skalan (Förstoring)",
                question: "På ett foto är en myra 3 cm (30 mm) lång. I verkligheten är myran 6 mm lång. Vilken skala är fotot i? (Skriv t.ex. 10:1)",
                acceptedAnswers: ["5:1", "5 : 1"],
                explanation: "Bild : Verklighet = 30 mm : 6 mm. Dela båda sidor med 6 → 5 : 1."
            },
            {
                category: "Räkna ut längd i verkligheten",
                question: "På en karta i skala 1:10 000 är avståndet mellan skolan och badhuset 6 cm. Hur många meter är det i verkligheten? (Skriv t.ex. 500 m)",
                acceptedAnswers: ["600 m", "600m", "600 meter"],
                explanation: "6 cm × 10 000 = 60 000 cm. 60 000 cm = 600 m."
            },
            {
                category: "Räkna ut längd på bild",
                question: "Ett rum är 5 m (500 cm) långt i verkligheten. Du ska rita rummet i skala 1:100. Hur många centimeter långt blir rummet på din ritning?",
                acceptedAnswers: ["5 cm", "5cm", "5 centimeter", "5"],
                explanation: "500 cm / 100 = 5 cm."
            },
            {
                category: "Räkna ut längd i verkligheten (Förstoring)",
                question: "En ritning av ett kretskort är gjord i skala 20:1. På ritningen är en komponent 8 cm (80 mm) lång. Hur många millimeter (mm) är komponenten i verkligheten?",
                acceptedAnswers: ["4 mm", "4mm", "4 millimeter", "4"],
                explanation: "Bilden är 20 gånger större. 80 mm / 20 = 4 mm (eller 0,4 cm)."
            },
            {
                category: "Räkna ut längd på bild (Förstoring)",
                question: "En nyckelpiga är 7 mm lång i verkligheten. Du ritar av den i skala 10:1. Hur många centimeter (cm) lång blir nyckelpigan på din bild?",
                acceptedAnswers: ["7 cm", "7cm", "7 centimeter", "7"],
                explanation: "7 mm × 10 = 70 mm = 7 cm."
            },
            {
                category: "Räkna ut skalan (Förminskning)",
                question: "En modellbåt är 15 cm lång. I verkligheten är båten 9 m (900 cm) lång. Vilken skala är modellbåten gjord i? (Skriv t.ex. 1:50)",
                acceptedAnswers: ["1:60", "1 : 60"],
                explanation: "Bild : Verklighet = 15 cm : 900 cm. Dela båda sidor med 15 → 1 : 60."
            },
            {
                category: "Räkna ut skalan (Förminskning)",
                question: "På en ritning är en garagevägg 6 cm hög. I verkligheten är väggen 12 m (1200 cm) hög. Vilken skala är ritningen i? (Skriv t.ex. 1:50)",
                acceptedAnswers: ["1:200", "1 : 200"],
                explanation: "Bild : Verklighet = 6 cm : 1200 cm. Dela båda sidor med 6 → 1 : 200."
            },
            {
                category: "Räkna ut skalan (Förstoring)",
                question: "På en bild är en bi 6 cm stor (60 mm). I verkligheten är biet 15 mm långt. Vilken skala är bilden i? (Skriv t.ex. 10:1)",
                acceptedAnswers: ["4:1", "4 : 1"],
                explanation: "Bild : Verklighet = 60 mm : 15 mm. Dela båda sidor med 15 → 4 : 1."
            },
            {
                category: "Räkna ut skalan (Förstoring)",
                question: "På en förstoring är ett frö 4 cm stort (40 mm). I verkligheten är fröet 5 mm stort. Vilken skala är bilden i? (Skriv t.ex. 10:1)",
                acceptedAnswers: ["8:1", "8 : 1"],
                explanation: "Bild : Verklighet = 40 mm : 5 mm. Dela båda sidor med 5 → 8 : 1."
            },
            {
                category: "Räkna ut längd i verkligheten",
                question: "På en karta i skala 1:50 000 är avståndet mellan torpet och sjön 4 cm. Hur många meter är det i verkligheten? (Skriv t.ex. 500 m)",
                acceptedAnswers: ["2000 m", "2000m", "2000 meter"],
                explanation: "4 cm × 50 000 = 200 000 cm. 200 000 cm = 2000 m."
            },
            {
                category: "Räkna ut längd i verkligheten",
                question: "På en karta i skala 1:5 000 är gårdens längd 8 cm. Hur många meter är gården i verkligheten? (Skriv t.ex. 500 m)",
                acceptedAnswers: ["400 m", "400m", "400 meter"],
                explanation: "8 cm × 5 000 = 40 000 cm. 40 000 cm = 400 m."
            },
            {
                category: "Räkna ut längd på bild",
                question: "Ett köksbord är 180 cm långt i verkligheten. Du ska rita bordet i skala 1:20. Hur många centimeter långt blir bordet på ritningen?",
                acceptedAnswers: ["9 cm", "9cm", "9 centimeter", "9"],
                explanation: "180 cm / 20 = 9 cm."
            },
            {
                category: "Räkna ut längd på bild (Förstoring)",
                question: "En geting är 5 mm lång i verkligheten. Du ritar av den i skala 12:1. Hur många centimeter (cm) lång blir getingen på din bild?",
                acceptedAnswers: ["6 cm", "6cm", "6 centimeter", "6"],
                explanation: "5 mm × 12 = 60 mm = 6 cm."
            }
        ];

        let currentQuizIndex = 0;

        

        

        // Initiera sidan vid laddning
        window.onload = function() {
            updateExplorer();
            calculateTabA();
            calculateTabB();
            calculateTabC();
        };
    
