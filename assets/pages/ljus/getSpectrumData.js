/* page:ljus fn:getSpectrumData deps:- src:ljus/index.html:app-block L824-L906 MC 13056 */
        function getSpectrumData(nm) {
            if (nm < 380) {
                return {
                    color: '#a855f7', // Visualiseras som glödande lila i labbet
                    glow: 'rgba(168, 85, 247, 0.6)',
                    badge: 'Osynligt: Ultraviolett strålning (UV)',
                    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
                    title: `Ultraviolett strålning (${nm} nm)`,
                    desc: 'UV-strålning har kortare våglängd och mer energi än synligt ljus. Våra ögon kan inte se den, men huden reagerar genom att bilda pigment (solbränna).',
                    usage: 'Jordens ozonskikt stoppar den farligaste UV-strålningen. Används även för att sterilisera utrustning och avslöja äkta sedlar.'
                };
            } else if (nm < 450) {
                return {
                    color: '#8b5cf6',
                    glow: 'rgba(139, 92, 246, 0.6)',
                    badge: 'Synligt ljus: Violett',
                    badgeClass: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
                    title: `Violett ljus (${nm} nm)`,
                    desc: 'Det mest energirika synliga ljuset med de kortaste våglängderna som ögat kan uppfatta.',
                    usage: 'Bryts allra mest när vitt ljus passerar genom ett glasprisma eller en regndroppe.'
                };
            } else if (nm < 495) {
                return {
                    color: '#3b82f6',
                    glow: 'rgba(59, 130, 246, 0.6)',
                    badge: 'Synligt ljus: Blått',
                    badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
                    title: `Blått ljus (${nm} nm)`,
                    desc: 'Kortvågigt synligt ljus. I jordens atmosfär sprids blått solljus åt alla håll, vilket gör att himlen ser blå ut.',
                    usage: 'Används i moderna LED-skärmar och är viktigt för att styra vår dygnsrytm.'
                };
            } else if (nm < 570) {
                return {
                    color: '#10b981',
                    glow: 'rgba(16, 185, 129, 0.6)',
                    badge: 'Synligt ljus: Grönt',
                    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
                    title: `Grönt ljus (${nm} nm)`,
                    desc: 'Ligger mitt i det synliga spektrumet. Människans öga är extra känsligt för just gröna nyanser.',
                    usage: 'Blad och gräs ser gröna ut eftersom klorofyllet reflekterar grönt ljus och absorberar rött och blått.'
                };
            } else if (nm < 590) {
                return {
                    color: '#eab308',
                    glow: 'rgba(234, 179, 8, 0.6)',
                    badge: 'Synligt ljus: Gult',
                    badgeClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
                    title: `Gult ljus (${nm} nm)`,
                    desc: 'Ett mycket tydligt ljus för ögat med medellång våglängd.',
                    usage: 'Används ofta i varningsskyltar och gatubelysning eftersom det syns tydligt i dimma och mörker.'
                };
            } else if (nm < 620) {
                return {
                    color: '#f97316',
                    glow: 'rgba(249, 115, 22, 0.6)',
                    badge: 'Synligt ljus: Orange',
                    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
                    title: `Orange ljus (${nm} nm)`,
                    desc: 'Längre våglängd än gult ljus. Vid solnedgången måste solljuset färdas långt genom atmosfären och då når främst orange och rött fram.',
                    usage: 'Reflekteras av t.ex. morötter och apelsiner.'
                };
            } else if (nm <= 750) {
                return {
                    color: '#ef4444',
                    glow: 'rgba(239, 68, 68, 0.6)',
                    badge: 'Synligt ljus: Rött',
                    badgeClass: 'bg-red-500/20 text-red-300 border-red-500/40',
                    title: `Rött ljus (${nm} nm)`,
                    desc: 'Det synliga ljus som har längst våglängd och minst energi. Bryts minst i ett prisma.',
                    usage: 'Används i bromsljus och trafikljus eftersom rött ljus tränger igenom dimma och dis bra.'
                };
            } else {
                return {
                    color: '#f43f5e',
                    glow: 'rgba(244, 63, 94, 0.4)',
                    badge: 'Osynligt: Infraröd strålning (IR)',
                    badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
                    title: `Infraröd strålning / Värmestrålning (${nm} nm)`,
                    desc: 'IR-strålning har längre våglängd än rött ljus. Vi kan inte se den med ögonen, men vi känner den som värme mot huden.',
                    usage: 'Används i värmekameror, fjärrkontroller till TV och värmelampor. Alla varma föremål (även du!) sänder ut IR-strålning.'
                };
            }
        }
