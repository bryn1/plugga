/* page:ljud fn:renderQuiz deps:- src:ljud/index.html:app-block L1220-L1236 MC 13056 */
        function renderQuiz() {
            const container = document.getElementById('quizContainer');
            container.innerHTML = quizQuestions.map((item, qIdx) => `
                <div class="py-6 space-y-3" id="quiz-block-${qIdx}">
                    <h3 class="font-bold text-slate-900 text-base">${item.q}</h3>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        ${item.options.map((opt, oIdx) => `
                            <label class="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition text-sm" id="q${qIdx}-opt${oIdx}-label">
                                <input type="radio" name="quiz-q${qIdx}" value="${oIdx}" class="accent-indigo-600 w-4 h-4">
                                <span>${opt}</span>
                            </label>
                        `).join('')}
                    </div>
                    <div id="quiz-exp-${qIdx}" class="hidden text-xs p-3 rounded-xl bg-slate-100 text-slate-700"></div>
                </div>
            `).join('');
        }
