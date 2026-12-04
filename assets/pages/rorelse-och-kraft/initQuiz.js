/* page:rorelse-och-kraft fn:initQuiz deps:answerQuiz src:rorelse-och-kraft/index.html:app-block L1508-L1538 MC 13056 */
        function initQuiz() {
            quizScore = 0;
            quizAnswered = 0;
            document.getElementById('quiz-score').textContent = `0 / ${quizQuestions.length}`;
            document.getElementById('quiz-result').classList.add('hidden');
            const container = document.getElementById('quiz-container');
            container.innerHTML = '';

            quizQuestions.forEach((item, qIdx) => {
                const card = document.createElement('div');
                card.className = 'p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3';
                card.id = `q-card-${qIdx}`;

                let buttonsHtml = '';
                item.options.forEach((opt, oIdx) => {
                    buttonsHtml += `
                        <button onclick="answerQuiz(${qIdx}, ${oIdx}, this)" class="q-opt-${qIdx} w-full text-left p-3 rounded-xl bg-white border border-slate-200 hover:border-brand-500 text-sm font-medium transition flex items-center justify-between">
                            <span>${opt}</span>
                            <span class="status-icon"></span>
                        </button>
                    `;
                });

                card.innerHTML = `
                    <div class="font-bold text-slate-900 text-sm"><span class="text-brand-600 mr-1">${qIdx + 1}.</span> ${item.q}</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${buttonsHtml}</div>
                    <div id="q-exp-${qIdx}" class="hidden text-xs p-3 rounded-xl bg-brand-50 text-brand-900 border border-brand-200"></div>
                `;
                container.appendChild(card);
            });
        }
