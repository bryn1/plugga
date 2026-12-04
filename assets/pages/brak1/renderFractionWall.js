/* page:brak1 fn:renderFractionWall deps:- src:brak1/index.html:app-block L638-L679 MC 13056 */
        function renderFractionWall() {
            const container = document.getElementById('fractionWallContainer');
            let html = '';
            let activeSummary = [];

            wallDenominators.forEach(den => {
                const row = wallState[den];
                const selectedCount = row.filter(Boolean).length;
                if (selectedCount > 0) {
                    activeSummary.push(`${selectedCount}/${den}`);
                }

                html += `<div class="flex items-center gap-2">`;
                // Radens bråk-indikator till vänster
                html += `<div class="w-12 text-right text-xs font-extrabold ${selectedCount > 0 ? 'text-slate-900' : 'text-slate-400'}">${selectedCount}/${den}</div>`;
                
                // Själva raden med bitar
                html += `<div class="flex-1 flex h-9 rounded-lg overflow-hidden border border-slate-300 bg-slate-100">`;
                for (let i = 0; i < den; i++) {
                    const isSelected = row[i];
                    const activeClass = isSelected ? wallColors[den] : 'bg-white hover:bg-slate-50 text-slate-600';
                    const borderClass = i < den - 1 ? 'border-r border-slate-300' : '';
                    const label = den === 1 ? '1 hel' : `1/${den}`;
                    
                    html += `
                        <button onclick="toggleWallPiece(${den}, ${i})" class="flex-1 h-full flex items-center justify-center text-[11px] sm:text-xs font-bold transition-colors ${activeClass} ${borderClass}">
                            ${label}
                        </button>
                    `;
                }
                html += `</div></div>`;
            });

            container.innerHTML = html;

            const summaryEl = document.getElementById('wallActiveFractions');
            if (activeSummary.length > 0) {
                summaryEl.textContent = `Markerade bråk: ${activeSummary.join('  •  ')}`;
            } else {
                summaryEl.textContent = '';
            }
        }
