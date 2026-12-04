/* page:ljud fn:_page deps:drawWave,renderConcepts,renderQuiz,resizeWaveCanvas,updateFlashcardUI src:ljud/index.html:app-block L727-L1387 MC 13056 */
        // Initiera Lucide-ikoner
        lucide.createIcons();

        // ---------------------------------------------------------
        // 1. FLIKHANTERING
        // ---------------------------------------------------------

        // ---------------------------------------------------------
        // 2. INTERAKTIVT VÅGLABB (CANVAS + WEB AUDIO API)
        // ---------------------------------------------------------
        const canvas = document.getElementById('waveCanvas');
        const ctx = canvas.getContext('2d');
        const freqSlider = document.getElementById('freqSlider');
        const ampSlider = document.getElementById('ampSlider');
        const freqVal = document.getElementById('freqVal');
        const ampVal = document.getElementById('ampVal');
        const waveDesc = document.getElementById('wave-desc');
        let phase = 0;

        // Web Audio API-variabler för syntetiskt ljud (utan externa ljudfiler)
        let audioCtx = null;
        let oscillator = null;
        let gainNode = null;
        let isAudioPlaying = false;






        window.addEventListener('resize', resizeWaveCanvas);

        // ---------------------------------------------------------
        // 3. BEGREPP MED BILDSTÖD (SVG)
        // ---------------------------------------------------------
        const conceptsData = [
            {
                term: "Frekvens (Hz)",
                tag: "Tonhöjd",
                desc: "Antal svängningar per sekund. Hög frekvens ger en ljus (pipig) ton och låg frekvens ger en mörk (basig) ton.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <path d="M10 45 Q 35 15, 60 45 T 110 45" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
                        <text x="15" y="80" fill="#38bdf8" font-size="10" font-weight="bold">Låg frekvens (mörk)</text>
                        <path d="M130 45 Q 137 15, 144 45 T 158 45 T 172 45 T 186 45 T 200 45 T 214 45 T 228 45" fill="none" stroke="#f472b6" stroke-width="2.5"/>
                        <text x="130" y="80" fill="#f472b6" font-size="10" font-weight="bold">Hög frekvens (ljus)</text>
                      </svg>`
            },
            {
                term: "Våglängd (λ)",
                tag: "Vågegenskap",
                desc: "Avståndet mellan två vågtoppar (eller två förtätningar). Hög frekvens innebär kort våglängd.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <path d="M15 55 Q 45 15, 75 55 T 135 55 T 195 55" fill="none" stroke="#34d399" stroke-width="3"/>
                        <line x1="45" y1="22" x2="165" y2="22" stroke="#fbbf24" stroke-width="2"/>
                        <circle cx="45" cy="35" r="3" fill="#fbbf24"/>
                        <circle cx="165" cy="35" r="3" fill="#fbbf24"/>
                        <text x="80" y="16" fill="#fbbf24" font-size="10" font-weight="bold">Våglängd</text>
                      </svg>`
            },
            {
                term: "Amplitud & Decibel (dB)",
                tag: "Ljudstyrka",
                desc: "Vågens höjd från mittlinjen till vågtoppen. Stor amplitud betyder starkt ljud (högt decibeltal).",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <line x1="10" y1="50" x2="230" y2="50" stroke="#475569" stroke-dasharray="3"/>
                        <path d="M15 50 Q 40 38, 65 50 T 115 50" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                        <path d="M125 50 Q 150 10, 175 50 T 225 50" fill="none" stroke="#f43f5e" stroke-width="3"/>
                        <line x1="150" y1="50" x2="150" y2="30" stroke="#fbbf24" stroke-width="2"/>
                        <text x="156" y="38" fill="#fbbf24" font-size="9" font-weight="bold">Amplitud</text>
                      </svg>`
            },
            {
                term: "Förtätning & Förtunning",
                tag: "Ljudvåg i luft",
                desc: "Ljud färdas som tryckvågor där luftmolekylerna trycks ihop (förtätning) och dras isär (förtunning).",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <g fill="#38bdf8">
                            <circle cx="30" cy="30" r="2.5"/><circle cx="33" cy="45" r="2.5"/><circle cx="29" cy="60" r="2.5"/>
                            <circle cx="37" cy="35" r="2.5"/><circle cx="38" cy="52" r="2.5"/><circle cx="42" cy="42" r="2.5"/>
                            <circle cx="80" cy="40" r="2.5"/><circle cx="95" cy="50" r="2.5"/>
                            <circle cx="135" cy="30" r="2.5"/><circle cx="138" cy="45" r="2.5"/><circle cx="134" cy="60" r="2.5"/>
                            <circle cx="142" cy="35" r="2.5"/><circle cx="143" cy="52" r="2.5"/><circle cx="147" cy="42" r="2.5"/>
                            <circle cx="190" cy="38" r="2.5"/><circle cx="205" cy="52" r="2.5"/>
                        </g>
                        <text x="18" y="80" fill="#38bdf8" font-size="9">Förtätning</text>
                        <text x="72" y="80" fill="#94a3b8" font-size="9">Förtunning</text>
                        <text x="125" y="80" fill="#38bdf8" font-size="9">Förtätning</text>
                      </svg>`
            },
            {
                term: "Vakuum (Rymden)",
                tag: "Utbredning",
                desc: "Ett område helt utan materia (lufttomt). Eftersom det saknas molekyler som kan krocka kan ljud inte färdas i vakuum.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-950 rounded-xl">
                        <circle cx="120" cy="45" r="30" fill="none" stroke="#64748b" stroke-width="2"/>
                        <path d="M112 38 L120 38 L128 31 L128 59 L120 52 L112 52 Z" fill="#cbd5e1"/>
                        <line x1="95" y1="20" x2="145" y2="70" stroke="#ef4444" stroke-width="3"/>
                        <text x="160" y="48" fill="#94a3b8" font-size="10" font-weight="bold">0 dB (Tyst)</text>
                      </svg>`
            },
            {
                term: "Eko & Ekolod",
                tag: "Reflektion",
                desc: "När ljudvågor studsar mot en hård yta (bergvägg eller havsbotten). Tiden det tar används för att räkna ut avstånd.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <rect x="20" y="25" width="40" height="14" rx="4" fill="#38bdf8"/>
                        <path d="M65 30 L195 30" stroke="#34d399" stroke-width="2" stroke-dasharray="4"/>
                        <path d="M195 40 L65 40" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4"/>
                        <path d="M200 10 L215 80 L230 80 L230 10 Z" fill="#64748b"/>
                        <text x="85" y="24" fill="#34d399" font-size="9">Ljud ut →</text>
                        <text x="85" y="54" fill="#fbbf24" font-size="9">← Eko tillbaka</text>
                      </svg>`
            },
            {
                term: "Ultraljud (> 20 000 Hz)",
                tag: "Hög frekvens",
                desc: "Ohörbart ljust ljud över människans hörselgräns. Används vid fosterdiagnostik, ekolod och av fladdermöss.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <text x="20" y="35" fill="#a78bfa" font-size="13" font-weight="bold">&gt; 20 000 Hz (20 kHz)</text>
                        <path d="M20 60 Q 25 45, 30 60 T 40 60 T 50 60 T 60 60 T 70 60 T 80 60 T 90 60 T 100 60 T 110 60 T 120 60" fill="none" stroke="#a78bfa" stroke-width="2"/>
                        <text x="135" y="63" fill="#cbd5e1" font-size="10">Delfin • Fosterultraljud</text>
                      </svg>`
            },
            {
                term: "Infraljud (< 20 Hz)",
                tag: "Låg frekvens",
                desc: "Ohörbart mörkt ljud under 20 Hz. Kan ändå kännas i kroppen och orsaka trötthet. Skapas av vindkraftverk och åska.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <text x="20" y="32" fill="#fb923c" font-size="13" font-weight="bold">&lt; 20 Hz</text>
                        <path d="M20 60 Q 75 30, 130 60 T 225 60" fill="none" stroke="#fb923c" stroke-width="3"/>
                        <text x="120" y="32" fill="#cbd5e1" font-size="10">Elefanter • Vindkraftverk</text>
                      </svg>`
            },
            {
                term: "Resonans & Egenfrekvens",
                tag: "Förstärkning",
                desc: "När ett föremål träffas av vibrationer med samma frekvens som sin egenfrekvens börjar det svänga med och förstärker ljudet.",
                svg: `<svg viewBox="0 0 240 90" class="w-full h-24 bg-slate-900 rounded-xl">
                        <rect x="35" y="25" width="6" height="40" fill="#38bdf8"/>
                        <rect x="47" y="25" width="6" height="40" fill="#38bdf8"/>
                        <rect x="41" y="65" width="6" height="15" fill="#38bdf8"/>
                        <path d="M70 45 Q 85 30, 100 45 T 130 45" fill="none" stroke="#fbbf24" stroke-width="2"/>
                        <rect x="155" y="25" width="6" height="40" fill="#f43f5e"/>
                        <rect x="167" y="25" width="6" height="40" fill="#f43f5e"/>
                        <rect x="161" y="65" width="6" height="15" fill="#f43f5e"/>
                        <text x="182" y="48" fill="#f43f5e" font-size="10" font-weight="bold">Svänger med!</text>
                      </svg>`
            }
        ];



        // ---------------------------------------------------------
        // 4. FLASHCARDS
        // ---------------------------------------------------------
        let flashcards = [
            { front: "Hur uppstår ljud?", back: "När ett föremål börjar vibrera (svänga fram och tillbaka) och sätter luften eller materian intill i vågrörelse." },
            { front: "Varför kan ljud inte spridas i rymden?", back: "I rymden råder vakuum (lufttomt). Ljud är mekaniska vågor som kräver atomer/molekyler för att föras vidare." },
            { front: "Ljudets hastighet i luft, vatten och stål", back: "Luft: ca 340 m/s • Vatten: ca 1 500 m/s • Stål: ca 5 000 m/s. Ljudet går snabbast i fasta ämnen där atomerna sitter tätast." },
            { front: "Varför ser vi blixten före åskmullret?", back: "Ljuset färdas med 300 000 km/s (når oss direkt), medan ljudet bara går med 340 m/s." },
            { front: "Människans hörbara tonomfång", back: "20 Hz – 20 000 Hz (20 kHz). Med åldern försämras förmågan att höra de allra högsta (ljusaste) frekvenserna." },
            { front: "Vad är Infraljud?", back: "Ljud med frekvens under 20 Hz. Vi hör det inte, men det kan kännas som vibrationer och ge huvudvärk. Skapas av t.ex. vindkraftverk och elefanter." },
            { front: "Vad är Ultraljud?", back: "Ljud med frekvens över 20 000 Hz. Används vid fosterundersökning, ekolod på fartyg samt av delfiner och fladdermöss." },
            { front: "Vad bestämmer tonhöjden (mörk/ljus ton)?", back: "Frekvensen (Hz). Hög frekvens = kort våglängd = ljus ton. Låg frekvens = lång våglängd = mörk ton." },
            { front: "Vad bestämmer ljudstyrkan (stark/svag ton)?", back: "Amplituden (vågens höjd), som mäts i enheten decibel (dB)." },
            { front: "Vad är Tinnitus?", back: "En hörselskada som gör att man hör ett ständigt pipande, ringande eller susande ljud fast det är helt tyst runt omkring." },
            { front: "Vad menas med Resonans?", back: "Medsvängning – när ett föremål träffas av vibrationer med samma frekvens som sin egenfrekvens och börjar svänga kraftigt (t.ex. resonanslådan på en gitarr)." },
            { front: "Hur räknar man ut avstånd vid eko / ekolod?", back: "Eftersom ljudet går fram OCH tillbaka måste man dela tiden (eller den totala sträckan) med 2. Formeln: s = v · (t / 2)." }
        ];

        let currentCardIdx = 0;
        let isFlipped = false;






        // ---------------------------------------------------------
        // 5. SNABBQUIZ (10 NYA FLERVALSFRÅGOR)
        // ---------------------------------------------------------
        const quizQuestions = [
            {
                q: "1. Vad krävs alltid för att en ljudvåg ska kunna sprida sig från en ljudkälla?",
                options: ["Elektricitet", "Materia (t.ex. luft, vatten eller metall)", "Vakuum", "Ljus"],
                correct: 1,
                explanation: "Ljud är mekaniska vibrationer som måste knuffa på atomer/molekyler för att spridas."
            },
            {
                q: "2. I vilket av följande ämnen färdas ljudet snabbast?",
                options: ["Luft", "Vatten", "Järnvägsräls av stål", "Vakuum"],
                correct: 2,
                explanation: "I fasta ämnen som stål sitter atomerna mycket tätt, så ljudet färdas i ca 5 000 m/s (jämfört med 340 m/s i luft)."
            },
            {
                q: "3. Om en gitarrsträng svänger 200 gånger per sekund, vad är dess frekvens?",
                options: ["200 dB", "200 Hz", "200 m/s", "200 kHz"],
                correct: 1,
                explanation: "Frekvens mäts i Hertz (Hz) och anger antal svängningar per sekund."
            },
            {
                q: "4. Vad händer med tonen om du ökar frekvensen på en ljudkälla?",
                options: ["Tonen blir ljusare och våglängden blir kortare", "Tonen blir mörkare och starkare", "Ljudvolymen ökar i decibel", "Tonen blir mörkare och våglängden blir längre"],
                correct: 0,
                explanation: "Högre frekvens betyder fler svängningar per sekund – vågorna sitter tätare (kortare våglängd) och tonen låter ljusare."
            },
            {
                q: "5. Vilket frekvensområde kan en ung frisk människa höra?",
                options: ["2 – 2 000 Hz", "20 – 20 000 Hz", "200 – 200 000 Hz", "0 – 120 Hz"],
                correct: 1,
                explanation: "Människans hörbara tonomfång ligger mellan cirka 20 Hz och 20 000 Hz (20 kHz)."
            },
            {
                q: "6. Vid en medicinsk undersökning av ett foster används ljud med frekvensen 2 MHz (2 000 000 Hz). Kan fostret höra ljudet?",
                options: ["Ja, det låter väldigt högt i magen", "Nej, det är ultraljud som ligger långt över hörselgränsen", "Ja, men bara som ett mörkt muller", "Nej, för ljud kan inte färdas i vätska"],
                correct: 1,
                explanation: "2 MHz = 2 000 000 Hz, vilket är ultraljud (över 20 000 Hz) och helt ohörbart för både mamman och fostret."
            },
            {
                q: "7. Du ropar mot en bergvägg och hör ditt eko efter 2 sekunder. Hur långt bort är bergväggen? (v = 340 m/s)",
                options: ["680 meter", "340 meter", "170 meter", "1 360 meter"],
                correct: 1,
                explanation: "Ljudet färdas till väggen på 1 sekund och tillbaka på 1 sekund. Sträckan till väggen = 340 m/s · 1 s = 340 meter."
            },
            {
                q: "8. Vid ungefär vilken ljudnivå går smärtgränsen för det mänskliga örat?",
                options: ["50 dB", "85 dB", "120–125 dB", "20 000 dB"],
                correct: 2,
                explanation: "Vid ca 120–125 dB (t.ex. ett startande jetplan på nära håll) gör det ont i öronen och risken för omedelbar skada är stor."
            },
            {
                q: "9. Vad händer vid fenomenet resonans?",
                options: ["Ljudet försvinner helt i ett rum", "Ett föremål träffas av sin egenfrekvens och börjar svänga kraftigt", "Ljudet omvandlas till ljus", "Frekvensen sänks till infraljud"],
                correct: 1,
                explanation: "Resonans (medsvängning) uppstår när ett föremål träffas av vibrationer med samma frekvens som sin egenfrekvens."
            },
            {
                q: "10. Hur kan hjärnan avgöra om en ambulans kommer från vänster eller höger?",
                options: ["Genom att ljudet byter frekvens", "Genom tidsskillnaden och styrkeskillnaden mellan vänster och höger öra", "Genom att trumhinnan snurrar", "Det kan hjärnan inte avgöra utan att titta"],
                correct: 1,
                explanation: "Ljudet når det närmaste örat någon millisekund tidigare och är något starkare där, vilket hjärnan tolkar som riktning."
            }
        ];




        // ---------------------------------------------------------
        // 6. RÄTTNING AV TRÄNINGSPROV
        // ---------------------------------------------------------


        // ---------------------------------------------------------
        // 7. STARTA ALLT NÄR SIDAN LADDATS
        // ---------------------------------------------------------
        window.onload = function () {
            resizeWaveCanvas();
            drawWave();
            renderConcepts();
            updateFlashcardUI();
            renderQuiz();
        };
