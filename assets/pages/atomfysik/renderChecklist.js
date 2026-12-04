/* page:atomfysik fn:renderChecklist deps:updateProgress src:atomfysik/index.html:app-block L886-L919 MC 13056 */
        function renderChecklist() {
            const container = document.getElementById('checklist-container');
            container.innerHTML = '';

            checklistData.forEach(group => {
                const card = document.createElement('div');
                card.className = "bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-4";

                const itemsHtml = group.items.map(item => {
                    const isChecked = !!checkedState[item.id];
                    return `
                        <label class="flex items-start gap-3 p-3 rounded-xl border ${isChecked ? 'bg-emerald-50/60 border-emerald-200' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'} cursor-pointer transition select-none">
                            <input type="checkbox" onchange="toggleCheckItem('${item.id}')" ${isChecked ? 'checked' : ''} class="mt-1 w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer">
                            <span class="text-sm ${isChecked ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}">${item.text}</span>
                        </label>
                    `;
                }).join('');

                card.innerHTML = `
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 rounded-xl bg-${group.color}-100 text-${group.color}-600 flex items-center justify-center">
                            <i class="fa-solid ${group.icon}"></i>
                        </div>
                        <h3 class="font-bold text-slate-900">${group.category}</h3>
                    </div>
                    <div class="space-y-2.5">
                        ${itemsHtml}
                    </div>
                `;
                container.appendChild(card);
            });

            updateProgress();
        }
