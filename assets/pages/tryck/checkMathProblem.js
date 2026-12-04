/* page:tryck fn:checkMathProblem deps:- src:tryck/index.html:app-block L1191-L1202 MC 13056 */
        function checkMathProblem() {
            const userVal = parseFloat(document.getElementById('math-user-answer').value);
            const fb = document.getElementById('math-feedback');
            fb.classList.remove('hidden');
            if (userVal === currentMathAnswer) {
                fb.innerText = `Helt rätt! p = F / A = ${currentMathAnswer} Pa.`;
                fb.className = "text-xs font-bold text-emerald-700 bg-emerald-100 p-2 rounded-lg";
            } else {
                fb.innerText = `Inte riktigt. Kom ihåg formeln p = F / A (Kraft delat med Area). Rätt svar är ${currentMathAnswer} Pa.`;
                fb.className = "text-xs font-bold text-red-700 bg-red-100 p-2 rounded-lg";
            }
        }
