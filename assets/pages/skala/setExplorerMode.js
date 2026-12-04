/* page:skala fn:setExplorerMode deps:updateExplorer src:skala/index.html:app-block L561-L612 MC 13056 */
function setExplorerMode(mode) {
            currentExplorerMode = mode;
            const btnRed = document.getElementById('btnModeReduction');
            const btnEnl = document.getElementById('btnModeEnlargement');
            const sliderImg = document.getElementById('sliderImage');
            const sliderReal = document.getElementById('sliderReal');

            const imgWrapper = document.getElementById('visualImgWrapper');
            const realWrapper = document.getElementById('visualRealWrapper');

            if (mode === 'reduction') {
                // Styling flikar
                btnRed.className = "px-4 py-2 rounded-lg text-sm font-semibold transition-all bg-white text-blue-600 shadow-sm";
                btnEnl.className = "px-4 py-2 rounded-lg text-sm font-semibold transition-all text-slate-600 hover:text-slate-900";

                // Reglage för Förminskning (Bild i cm, Verklighet i cm/m)
                sliderImg.min = 1; sliderImg.max = 20; sliderImg.step = 1; sliderImg.value = 4;
                document.getElementById('minImageLabel').textContent = "1 cm";
                document.getElementById('maxImageLabel').textContent = "20 cm";

                sliderReal.min = 100; sliderReal.max = 1000; sliderReal.step = 20; sliderReal.value = 400;
                document.getElementById('minRealLabel').textContent = "100 cm (1 m)";
                document.getElementById('maxRealLabel').textContent = "1000 cm (10 m)";

                document.getElementById('visualObjectTitle').innerHTML = `<i class="fa-solid fa-car-side text-blue-600 mr-1"></i> Objekt: Bil (Förminskning)`;
                
                // Injicera Bil-SVG i båda rutorna
                imgWrapper.innerHTML = `<div class="w-full text-blue-600">${carSVG}</div>`;
                realWrapper.innerHTML = `<div class="w-full text-emerald-600">${carSVG}</div>`;
            } else {
                // Styling flikar
                btnEnl.className = "px-4 py-2 rounded-lg text-sm font-semibold transition-all bg-white text-blue-600 shadow-sm";
                btnRed.className = "px-4 py-2 rounded-lg text-sm font-semibold transition-all text-slate-600 hover:text-slate-900";

                // Reglage för Förstoring (Bild i mm/cm, Verklighet i mm)
                sliderImg.min = 10; sliderImg.max = 100; sliderImg.step = 5; sliderImg.value = 40;
                document.getElementById('minImageLabel').textContent = "10 mm (1 cm)";
                document.getElementById('maxImageLabel').textContent = "100 mm (10 cm)";

                sliderReal.min = 1; sliderReal.max = 20; sliderReal.step = 1; sliderReal.value = 8;
                document.getElementById('minRealLabel').textContent = "1 mm";
                document.getElementById('maxRealLabel').textContent = "20 mm";

                document.getElementById('visualObjectTitle').innerHTML = `<i class="fa-solid fa-bug text-rose-600 mr-1"></i> Objekt: Nyckelpiga (Förstoring)`;

                // Injicera Nyckelpiga-SVG i båda rutorna
                imgWrapper.innerHTML = `<div class="w-full">${ladybugSVG}</div>`;
                realWrapper.innerHTML = `<div class="w-full">${ladybugSVG}</div>`;
            }

            updateExplorer();
        }
