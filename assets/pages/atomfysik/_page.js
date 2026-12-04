/* page:atomfysik fn:_page deps:renderChecklist,renderFlashcards,renderQuiz src:atomfysik/index.html:app-block L539-L1151 MC 13056 */
        // 1. DATA: ATT-KUNNA-LISTAN (Exakt baserad på lärarens dokument)
        const checklistData = [
            {
                category: "Atomens uppbyggnad",
                icon: "fa-atom",
                color: "blue",
                items: [
                    { id: "c1", text: "Vad en atom är." },
                    { id: "c2", text: "Vilka partiklar som bygger upp en atom (protoner, neutroner, elektroner)." },
                    { id: "c3", text: "Var i atomen partiklarna finns." }
                ]
            },
            {
                category: "Isotoper och grundämnen",
                icon: "fa-shapes",
                color: "indigo",
                items: [
                    { id: "c4", text: "Vad en isotop är." },
                    { id: "c5", text: "Hur isotoper skiljer sig från vanliga atomer." }
                ]
            },
            {
                category: "Radioaktivitet",
                icon: "fa-radiation",
                color: "amber",
                items: [
                    { id: "c6", text: "Vad som menas med radioaktivt sönderfall." },
                    { id: "c7", text: "Skillnaden mellan alfastrålning, betastrålning och gammastrålning." },
                    { id: "c8", text: "Vad joniserande strålning är." }
                ]
            },
            {
                category: "Mätning av strålning",
                icon: "fa-gauge-high",
                color: "emerald",
                items: [
                    { id: "c9", text: "Hur man mäter radioaktivitet (enheten Becquerel)." },
                    { id: "c10", text: "Vad en geigermätare används till." }
                ]
            },
            {
                category: "Halveringstid och kol-14-metoden",
                icon: "fa-hourglass-half",
                color: "purple",
                items: [
                    { id: "c11", text: "Vad halveringstid betyder." },
                    { id: "c12", text: "Hur kol-14-metoden fungerar." }
                ]
            },
            {
                category: "Fission och fusion",
                icon: "fa-bolt",
                color: "orange",
                items: [
                    { id: "c13", text: "Vad som händer vid fission och hur det används i kärnkraftverk." },
                    { id: "c14", text: "Vad fusion är och var det sker naturligt." }
                ]
            },
            {
                category: "Strålskydd och samhällsfrågor",
                icon: "fa-shield-halved",
                color: "rose",
                items: [
                    { id: "c15", text: "Hur man skyddar sig mot radioaktiv strålning." },
                    { id: "c16", text: "Vilka fördelar och nackdelar som finns med användning av kärnkraft." }
                ]
            }
        ];

        // 2. DATA: INSTUDERINGSFRÅGOR (Alla 15 frågor från dokumentet + utförliga svar)
        const flashcardsData = [
            {
                num: 1,
                topic: "Atomens uppbyggnad",
                q: "Vad är en atom?",
                a: "En atom är den minsta byggstenen av ett grundämne som fortfarande har grundämnets kemiska egenskaper. All materia runt omkring oss är uppbyggd av atomer."
            },
            {
                num: 2,
                topic: "Atomens uppbyggnad",
                q: "Vilka partiklar finns i en atom och var finns de?",
                a: "I atomkärnan i mitten finns positivt laddade protoner och oladdade (neutrala) neutroner. Runt kärnan, i olika elektronskal, kretsar negativt laddade elektroner."
            },
            {
                num: 3,
                topic: "Isotoper och grundämnen",
                q: "Vad är en isotop?",
                a: "Isotoper är varianter av samma grundämne som har lika många protoner i kärnan, men olika antal neutroner (och därmed olika masstal)."
            },
            {
                num: 4,
                topic: "Isotoper och grundämnen",
                q: "Varför är antalet protoner viktigt för vilket grundämne det är?",
                a: "Antalet protoner (atomnumret) fungerar som atomens identitet. Alla atomer med 6 protoner är kol, oavsett hur många neutroner eller elektroner de har. Ändras antalet protoner blir det ett helt nytt grundämne."
            },
            {
                num: 5,
                topic: "Radioaktivitet",
                q: "Vad innebär radioaktivt sönderfall?",
                a: "Att en instabil atomkärna med överskottsenergi spontant faller sönder och sänder ut radioaktiv strålning (alfa-, beta- eller gammastrålning) för att bli mer stabil."
            },
            {
                num: 6,
                topic: "Radioaktivitet",
                q: "Vad är skillnaden mellan alfastrålning, betastrålning och gammastrålning?",
                a: "Alfastrålning består av heliumkärnor (2 protoner, 2 neutroner) och stoppas av papper. Betastrålning är snabba elektroner och stoppas av aluminium. Gammastrålning är energirik elektromagnetisk strålning som är mest genomträngande och kräver tjockt bly eller betong för att stoppas."
            },
            {
                num: 7,
                topic: "Radioaktivitet",
                q: "Vad menas med joniserande strålning?",
                a: "Strålning som har så hög energi att den kan slå loss elektroner från atomer så att atomerna blir laddade joner. Detta kan skada celler och DNA i levande varelser."
            },
            {
                num: 8,
                topic: "Mätning av strålning",
                q: "Vilken enhet används för att mäta radioaktivitet?",
                a: "Becquerel (Bq). 1 Bq betyder att en atomkärna sönderfaller per sekund. (För stråldos i kroppen används Sievert, Sv)."
            },
            {
                num: 9,
                topic: "Mätning av strålning",
                q: "Vad används en geigermätare till?",
                a: "Den används för att upptäcka och mäta joniserande strålning (radioaktivitet). Den ger ifrån sig ett knäppande ljud varje gång strålning registreras i mätarens Geiger-Müllerrör."
            },
            {
                num: 10,
                topic: "Halveringstid och kol-14",
                q: "Vad menas med ett ämnes halveringstid?",
                a: "Den tid det tar för hälften (50 %) av de radioaktiva atomkärnorna i ett prov att sönderfalla."
            },
            {
                num: 11,
                topic: "Halveringstid och kol-14",
                q: "Hur fungerar kol-14-metoden och vad används den till?",
                a: "Levande organismer tar upp radioaktivt kol-14 så länge de lever. När de dör slutar upptaget och kol-14 börjar sönderfalla (halveringstid ca 5 730 år). Genom att mäta hur mycket kol-14 som finns kvar kan man åldersbestämma gamla organiska fynd (upp till ca 50 000 år)."
            },
            {
                num: 12,
                topic: "Fission och fusion",
                q: "Vad är fission och hur används den i ett kärnkraftverk?",
                a: "Fission är kärnklyvning – tunga urankärnor beskjuts med neutroner och klyvs, vilket frigör värme och nya neutroner i en kontrollerad kedjereaktion. Värmen kokar vatten till ånga som driver en turbin och en generator som alstrar el."
            },
            {
                num: 13,
                topic: "Fission och fusion",
                q: "Vad är fusion och var sker det naturligt?",
                a: "Fusion är kärnsammanslagning – lätta atomkärnor (t.ex. väte) slås samman till tyngre kärnor (helium) under extrem värme och tryck, vilket frigör enorm energi. Det sker naturligt i solen och andra stjärnor."
            },
            {
                num: 14,
                topic: "Strålskydd och samhälle",
                q: "Hur kan man skydda sig mot joniserande strålning?",
                a: "Genom att begränsa tiden man utsätts för strålning, hålla stort avstånd till strålkällan och använda strålskärmning (t.ex. blyförkläde, betongväggar eller skyddsdräkt mot radioaktivt damm)."
            },
            {
                num: 15,
                topic: "Strålskydd och samhälle",
                q: "Vilka fördelar och nackdelar finns med användning av kärnkraft?",
                a: "Fördelar: Inga utsläpp av koldioxid vid elproduktion, mycket energi och stabil el dygnet runt. Nackdelar: Radioaktivt avfall som måste slutförvaras i 100 000 år, risk för allvarliga olyckor samt miljöpåverkan vid uranbrytning."
            }
        ];

        // 3. DATA: ÖVNINGSPROV DEL 1 (Exakt de 10 kryssfrågorna)
        const mcQuestions = [
            {
                q: "1. Vad är en atom främst uppbyggd av?",
                options: [
                    "a) Protoner och neutroner",
                    "b) Elektroner och neutroner",
                    "c) Endast protoner",
                    "d) Endast elektroner"
                ],
                correct: 0,
                explanation: "Atomens massa finns nästan helt i atomkärnan som består av protoner och neutroner (runt kärnan finns även lätta elektroner)."
            },
            {
                q: "2. Vad kallas partiklarna i atomkärnan?",
                options: [
                    "a) Elektroner och protoner",
                    "b) Protoner och neutroner",
                    "c) Elektroner och neutroner",
                    "d) Kvarkar"
                ],
                correct: 1,
                explanation: "I atomkärnan sitter protonerna (+) och neutronerna (0). Elektronerna rör sig i skal utanför kärnan."
            },
            {
                q: "3. Vilken laddning har en elektron?",
                options: [
                    "a) Positiv",
                    "b) Negativ",
                    "c) Neutral",
                    "d) Växlande"
                ],
                correct: 1,
                explanation: "Elektronen är negativt laddad (–), protonen är positivt laddad (+) och neutronen är neutral (0)."
            },
            {
                q: "4. Vilket av följande beskriver bäst en isotop?",
                options: [
                    "a) En atom med fler protoner än neutroner",
                    "b) En atom med lika många protoner och olika neutroner",
                    "c) En atom med olika antal protoner och neutroner",
                    "d) En atom med fler elektroner än neutroner"
                ],
                correct: 1,
                explanation: "Isotoper tillhör samma grundämne (lika många protoner) men har olika antal neutroner i kärnan."
            },
            {
                q: "5. Vad kallas processen när en atomkärna spontant sönderfaller?",
                options: [
                    "a) Fusion",
                    "b) Fission",
                    "c) Radioaktivt sönderfall",
                    "d) Strålning"
                ],
                correct: 2,
                explanation: "När en instabil atomkärna spontant faller sönder och avger strålning kallas det radioaktivt sönderfall."
            },
            {
                q: "6. Vad mäts radioaktiv strålning oftast i?",
                options: [
                    "a) Newton",
                    "b) Becquerel",
                    "c) Joule",
                    "d) Watt"
                ],
                correct: 1,
                explanation: "Aktiviteten hos ett radioaktivt ämne mäts i Becquerel (Bq), vilket anger antal sönderfall per sekund."
            },
            {
                q: "7. Vilken strålning är mest genomträngande?",
                options: [
                    "a) Alfastrålning",
                    "b) Betastrålning",
                    "c) Gammastrålning",
                    "d) Röntgenstrålning"
                ],
                correct: 2,
                explanation: "Gammastrålning är den mest energirika och genomträngande strålningen och kräver tjockt bly eller betong för att stoppas."
            },
            {
                q: "8. Vad används en geigermätare till?",
                options: [
                    "a) Mäta temperatur",
                    "b) Mäta radioaktiv strålning",
                    "c) Mäta elektrisk spänning",
                    "d) Mäta magnetfält"
                ],
                correct: 1,
                explanation: "En geigermätare (Geiger-Müllerrör) detekterar och mäter joniserande/radioaktiv strålning."
            },
            {
                q: "9. Vad kallas det när två atomkärnor slås samman och bildar en större kärna?",
                options: [
                    "a) Fission",
                    "b) Fusion",
                    "c) Sönderfall",
                    "d) Strålning"
                ],
                correct: 1,
                explanation: "Fusion betyder sammanslagning (t.ex. när vätekärnor slås ihop till helium i solen). Fission betyder klyvning."
            },
            {
                q: "10. Vilken kraft håller samman protonerna och neutronerna i en atomkärna?",
                options: [
                    "a) Gravitation",
                    "b) Elektromagnetisk kraft",
                    "c) Stark kärnkraft",
                    "d) Svag kärnkraft"
                ],
                correct: 2,
                explanation: "Den starka kärnkraften övervinner repulsionen mellan de positivt laddade protonerna och håller ihop atomkärnan."
            }
        ];

        // 4. DATA: ÖVNINGSPROV DEL 2 (Exakt frågorna 11-20 med modell-facit)
        const essayQuestions = [
            {
                q: "11. Beskriv hur en atom är uppbyggd. Vilka delar består den av och var i atomen finns de?",
                modelAnswer: "En atom består av en mycket liten och tät atomkärna i mitten samt elektronskal runt omkring. I kärnan finns positivt laddade protoner och oladdade neutroner (som hålls ihop av den starka kärnkraften). Runt kärnan kretsar negativt laddade elektroner i olika skal (K, L, M osv.). Mellan kärnan och elektronerna är det mest tomrum."
            },
            {
                q: "12. Vad är skillnaden mellan en isotop och en vanlig atom av ett grundämne?",
                modelAnswer: "Båda tillhör samma grundämne eftersom de har exakt lika många protoner i kärnan (samma atomnummer). Skillnaden är antalet neutroner i kärnan. Eftersom neutronerna har massa får isotopen ett annat masstal (är tyngre eller lättare) än den vanligaste varianten av grundämnet, och vissa isotoper kan dessutom vara instabila (radioaktiva)."
            },
            {
                q: "13. Förklara skillnaden mellan alfa-, beta- och gammastrålning.",
                modelAnswer: "Alfastrålning består av heliumkärnor (2 protoner och 2 neutroner). Den har kort räckvidd och stoppas av ett papper, men gör att atomen bildar ett nytt grundämne. Betastrålning är snabba elektroner som sänds ut när en neutron blir en proton; den stoppas av aluminiumplåt och bildar också ett nytt grundämne. Gammastrålning är energirik elektromagnetisk strålning (fotoner) utan massa; den förändrar inte grundämnet utan gör bara av med överskottsenergi, och kräver tjockt bly eller betong för att stoppas."
            },
            {
                q: "14. Hur fungerar kol-14-metoden för att bestämma ålder på gamla föremål?",
                modelAnswer: "Alla levande växter och djur tar upp kol från naturen, inklusive en liten del radioaktivt kol-14. När organismen dör slutar den ta upp nytt kol-14, och det kol-14 som finns kvar börjar sönderfalla med en halveringstid på ca 5 730 år. Genom att mäta hur mycket kol-14 som finns kvar i förhållande till vanligt kol-12 kan forskare räkna ut hur länge sedan organismen dog."
            },
            {
                q: "15. Beskriv hur ett kärnkraftverk producerar elektricitet med hjälp av fission.",
                modelAnswer: "I reaktorn beskjuts tunga urankärnor (Uran-235) med neutroner så att kärnorna klyvs (fission). Då frigörs stora mängder värmeenergi och nya neutroner som driver en kontrollerad kedjereaktion (som regleras med styrstavar). Värmen används för att koka vatten till vattenånga under högt tryck. Ångan driver en turbin, som i sin tur driver en generator som omvandlar rörelseenergin till elektricitet."
            },
            {
                q: "16. Vad innebär strålskydd och varför är det viktigt vid arbete med radioaktiva ämnen?",
                modelAnswer: "Strålskydd handlar om åtgärder för att skydda människor och miljö mot skadlig joniserande strålning. Det är viktigt eftersom strålningen kan skada kroppens celler och DNA, vilket kan leda till strålsjuka eller cancer. Man skyddar sig genom att minska tiden vid strålkällan, öka avståndet till den och använda strålskärmning som bly eller betong."
            },
            {
                q: "17. Förklara vad som menas med joniserande strålning och ge exempel på var vi kan stöta på den i vardagen.",
                modelAnswer: "Joniserande strålning är strålning med så hög energi att den kan slå bort elektroner från atomer så att de blir laddade joner. Exempel i vardagen är radongas som tränger upp från marken in i hus, röntgenstrålning på sjukhus och hos tandläkaren, kosmisk strålning från rymden (extra märkbart vid flygresor) samt stark UV-strålning från solen."
            },
            {
                q: "18. Beskriv fusion och varför forskare försöker utveckla fusionskraftverk.",
                modelAnswer: "Fusion innebär att två lätta atomkärnor (t.ex. väteisotoper) slås samman under extremt hög temperatur och högt tryck till en tyngre kärna (helium), vilket frigör enorma mängder energi. Forskare försöker utveckla fusionskraftverk på jorden eftersom det skulle ge nästan obegränsat med fossilfri energi (väte finns i vatten) och till skillnad från dagens kärnkraft inte skapar något långlivat radioaktivt avfall."
            },
            {
                q: "19. Vad innebär det att ett ämne har en viss halveringstid? Ge ett exempel på hur halveringstid används i praktiken.",
                modelAnswer: "Halveringstiden är den tid det tar för hälften av de radioaktiva atomkärnorna i ett ämne att sönderfalla. I praktiken används det till exempel inom arkeologin (kol-14 med halveringstid 5 730 år för att åldersbestämma gamla fynd) och inom sjukvården (man väljer radioaktiva spårämnen med kort halveringstid på några timmar vid undersökningar så att strålningen snabbt försvinner ur patientens kropp)."
            },
            {
                q: "20. Resonera kring både fördelar och nackdelar med användning av kärnkraft i samhället.",
                modelAnswer: "Fördelar är att kärnkraften ger stora mängder planerbar el dygnet runt oavsett väder, och att den inte släpper ut någon koldioxid under drift, vilket är bra för klimatet. Nackdelar är att det bildas farligt radioaktivt avfall som måste förvaras säkert i upp till 100 000 år, risken för förödande olyckor (som Tjernobyl), miljöförstöring vid uranbrytning samt risken att kärnteknik kan användas för att tillverka kärnvapen."
            }
        ];

        // ===================================================================
        // FUNKTIONER FÖR FLIKNAVIGERING
        // ===================================================================

        // ===================================================================
        // FUNKTIONER FÖR CHECKLISTA (MED LOCALSTORAGE)
        // ===================================================================
        let checkedState = JSON.parse(localStorage.getItem('atomfysik_checklist') || '{}');





        // ===================================================================
        // INTERAKTIV SIMULATOR FÖR STRÅLNING
        // ===================================================================

        // ===================================================================
        // FUNKTIONER FÖR FLASHCARDS (INSTUDERINGSFRÅGOR)
        // ===================================================================


        // ===================================================================
        // FUNKTIONER FÖR ÖVNINGSPROV (DEL 1 & DEL 2)
        // ===================================================================




        // Initiera sidan när den laddas
        window.onload = function() {
            renderChecklist();
            renderFlashcards();
            renderQuiz();
        };
