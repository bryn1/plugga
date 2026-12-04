/* page:atomfysik fn:renderFlashcards deps:- src:atomfysik/index.html:app-block L975-L1016 MC 13056 */
        function renderFlashcards() {
            const grid = document.getElementById('flashcards-grid');
            grid.innerHTML = '';

            flashcardsData.forEach((card, idx) => {
                const wrapper = document.createElement('div');
                wrapper.className = "perspective-1000 h-72 cursor-pointer group";
                wrapper.onclick = () => {
                    const inner = wrapper.querySelector('.card-inner');
                    inner.classList.toggle('rotate-y-180');
                };

                wrapper.innerHTML = `
                    <div class="card-inner relative w-full h-full transform-style-3d">
                        <!-- Framsida (Fråga) -->
                        <div class="backface-hidden absolute inset-0 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 group-hover:border-blue-400 flex flex-col justify-between transition">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700">Fråga ${card.num}</span>
                                <span class="text-[11px] text-slate-400 font-medium">${card.topic}</span>
                            </div>
                            <h3 class="text-lg font-bold text-slate-900 leading-snug my-auto">${card.q}</h3>
                            <div class="text-xs text-blue-600 font-semibold flex items-center gap-1.5">
                                <i class="fa-solid fa-rotate"></i> Klicka för att se svar
                            </div>
                        </div>

                        <!-- Baksida (Svar) -->
                        <div class="backface-hidden rotate-y-180 absolute inset-0 bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
                            <div class="flex items-center justify-between">
                                <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/10 text-blue-200">Facit • Fråga ${card.num}</span>
                                <i class="fa-solid fa-check-circle text-emerald-400"></i>
                            </div>
                            <p class="text-sm text-slate-100 leading-relaxed my-auto overflow-y-auto pr-1">${card.a}</p>
                            <div class="text-xs text-blue-300 font-medium flex items-center gap-1.5">
                                <i class="fa-solid fa-rotate-left"></i> Klicka för att vända tillbaka
                            </div>
                        </div>
                    </div>
                `;
                grid.appendChild(wrapper);
            });
        }
