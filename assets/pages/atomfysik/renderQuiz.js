/* page:atomfysik fn:renderQuiz deps:- src:atomfysik/index.html:app-block L1031-L1080 MC 13056 */
        function renderQuiz() {
            // Del 1: Kryssfrågor
            const mcContainer = document.getElementById('mc-questions-container');
            mcContainer.innerHTML = '';

            mcQuestions.forEach((item, qIdx) => {
                const div = document.createElement('div');
                div.className = "p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3";
                div.id = `mc-box-${qIdx}`;

                const optionsHtml = item.options.map((opt, oIdx) => `
                    <label id="mc-opt-${qIdx}-${oIdx}" class="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-blue-400 cursor-pointer transition text-sm">
                        <input type="radio" name="mc-q-${qIdx}" value="${oIdx}" class="w-4 h-4 text-blue-600 focus:ring-blue-500">
                        <span>${opt}</span>
                    </label>
                `).join('');

                div.innerHTML = `
                    <p class="font-bold text-slate-900">${item.q}</p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${optionsHtml}
                    </div>
                    <div id="mc-exp-${qIdx}" class="hidden text-xs p-3 rounded-lg mt-2"></div>
                `;
                mcContainer.appendChild(div);
            });

            // Del 2: Teoretiska frågor
            const essayContainer = document.getElementById('essay-questions-container');
            essayContainer.innerHTML = '';

            essayQuestions.forEach((item, idx) => {
                const div = document.createElement('div');
                div.className = "p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3";
                div.innerHTML = `
                    <p class="font-bold text-slate-900">${item.q}</p>
                    <textarea rows="3" placeholder="Skriv ditt svar här med egna ord..." class="w-full rounded-xl border border-slate-300 p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"></textarea>
                    <div>
                        <button onclick="toggleEssayAnswer(${idx})" id="essay-btn-${idx}" class="text-xs font-semibold px-3.5 py-2 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 transition">
                            <i class="fa-solid fa-eye mr-1"></i> Visa exempelsvar
                        </button>
                    </div>
                    <div id="essay-ans-${idx}" class="hidden p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 leading-relaxed">
                        <strong class="block text-emerald-800 mb-1">Exempelsvar (detta bör vara med):</strong>
                        ${item.modelAnswer}
                    </div>
                `;
                essayContainer.appendChild(div);
            });
        }
