/* page:tryck fn:initExam deps:toggleSelfCheck,updateSelfScore src:tryck/index.html:app-block L1567-L1625 MC 13056 */
        function initExam() {
            // Rendera Del 1
            const p1Div = document.getElementById('exam-part1');
            p1Div.innerHTML = examPart1Data.map((item, qIdx) => `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5" id="box-${item.id}">
                    <div class="font-bold text-slate-900 text-sm sm:text-base">${item.q}</div>
                    <div class="space-y-1.5">
                        ${item.opts.map((opt, oIdx) => `
                            <label class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white cursor-pointer text-sm">
                                <input type="radio" name="${item.id}" value="${oIdx}" class="accent-blue-600 w-4 h-4">
                                <span>${opt}</span>
                            </label>
                        `).join('')}
                    </div>
                    <div id="fb-${item.id}" class="text-xs font-bold hidden pt-1"></div>
                </div>
            `).join('');

            // Rendera Del 2
            const p2Div = document.getElementById('exam-part2');
            p2Div.innerHTML = examPart2Data.map(item => `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between gap-2" id="box-${item.id}">
                    <p class="text-sm text-slate-800 font-medium">${item.desc}</p>
                    <select id="sel-${item.id}" class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-900">
                        <option value="">-- Välj begrepp --</option>
                        ${examPart2Choices.map(c => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                    <div id="fb-${item.id}" class="text-xs font-bold hidden"></div>
                </div>
            `).join('');

            // Rendera Del 3
            const p3Div = document.getElementById('exam-part3');
            p3Div.innerHTML = examPart3Data.map(item => `
                <div class="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                    <div class="font-bold text-slate-900 text-base">${item.title}</div>
                    <p class="text-sm text-slate-700 leading-relaxed">${item.prompt}</p>
                    <textarea id="txt-${item.id}" rows="3" placeholder="Skriv ditt fysikaliska resonemang här..." class="w-full p-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"></textarea>
                    <div>
                        <button type="button" onclick="toggleSelfCheck('${item.id}')" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors">
                            <i class="fa-solid fa-eye mr-1"></i> Visa facit & checklista
                        </button>
                    </div>
                    <div id="check-${item.id}" class="hidden p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2.5 text-sm">
                        <div class="font-bold text-emerald-950">Exempelsvar (Facit):</div>
                        <p class="text-emerald-900 text-xs leading-relaxed">${item.modelAnswer}</p>
                        <div class="font-bold text-emerald-950 text-xs pt-1">Bocka i det du fick med i ditt svar för att räkna dina poäng:</div>
                        <div class="space-y-1">
                            ${item.keywords.map((kw, kIdx) => `
                                <label class="flex items-center gap-2 text-xs text-emerald-950 cursor-pointer">
                                    <input type="checkbox" class="self-check-${item.id} accent-emerald-600 w-4 h-4" onchange="updateSelfScore()">
                                    <span>${kw}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `).join('');
        }
