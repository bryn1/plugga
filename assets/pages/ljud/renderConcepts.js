/* page:ljud fn:renderConcepts deps:- src:ljud/index.html:app-block L1067-L1088 MC 13056 */
        function renderConcepts(filterText = '') {
            const grid = document.getElementById('conceptsGrid');
            const q = filterText.toLowerCase();
            const filtered = conceptsData.filter(c =>
                c.term.toLowerCase().includes(q) ||
                c.desc.toLowerCase().includes(q) ||
                c.tag.toLowerCase().includes(q)
            );

            grid.innerHTML = filtered.map(c => `
                <div class="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between hover:shadow-md transition">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <h3 class="text-lg font-extrabold text-slate-900">${c.term}</h3>
                            <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 shrink-0">${c.tag}</span>
                        </div>
                        <div class="mb-3">${c.svg}</div>
                        <p class="text-sm text-slate-600 leading-relaxed">${c.desc}</p>
                    </div>
                </div>
            `).join('');
        }
