/* page:brak1 fn:drawBarHTML deps:- src:brak1/index.html:app-block L502-L512 MC 13056 */
        function drawBarHTML(containerId, num, den, fillClass) {
            const container = document.getElementById(containerId);
            let html = '';
            for (let i = 0; i < den; i++) {
                const isFilled = i < num;
                const borderRight = i < den - 1 ? 'border-r border-slate-800/40' : '';
                const bg = isFilled ? fillClass : 'bg-slate-100';
                html += `<div class="h-full flex-1 ${bg} ${borderRight} transition-all duration-200"></div>`;
            }
            container.innerHTML = html;
        }
