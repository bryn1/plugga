/* page:tryck fn:generateMathProblem deps:- src:tryck/index.html:app-block L1170-L1189 MC 13056 */
        function generateMathProblem() {
            const types = [
                () => {
                    const F = (Math.floor(Math.random() * 8) + 2) * 100; // 200-900 N
                    const A = [0.2, 0.5, 2, 4][Math.floor(Math.random() * 4)];
                    currentMathAnswer = F / A;
                    return `En låda trycker mot golvet med kraften ${F} N och har kontaktytan ${A} m². Hur stort blir trycket i Pascal (Pa)?`;
                },
                () => {
                    const F = (Math.floor(Math.random() * 5) + 5) * 100; // 500-900 N
                    const A = 0.05;
                    currentMathAnswer = F / A;
                    return `En person väger ${F} N och står på ett ben så att skosulans yta är ${A} m². Beräkna trycket mot marken i Pa.`;
                }
            ];
            const chosen = types[Math.floor(Math.random() * types.length)]();
            document.getElementById('math-problem-text').innerText = chosen;
            document.getElementById('math-user-answer').value = '';
            document.getElementById('math-feedback').classList.add('hidden');
        }
