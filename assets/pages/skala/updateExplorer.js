/* page:skala fn:updateExplorer deps:formatNum src:skala/index.html:app-block L614-L693 MC 13056 */
function updateExplorer() {
            const imgVal = parseFloat(document.getElementById('sliderImage').value);
            const realVal = parseFloat(document.getElementById('sliderReal').value);

            const scaleBadge = document.getElementById('scaleTypeBadge');
            const scaleResult = document.getElementById('explorerScaleResult');
            const scaleExplanation = document.getElementById('explorerScaleExplanation');

            const imgWrapper = document.getElementById('visualImgWrapper');
            const realWrapper = document.getElementById('visualRealWrapper');
            const ratioText = document.getElementById('visualRatioText');

            // Se till att SVG finns vid första laddningen
            if (!imgWrapper.querySelector('svg')) {
                imgWrapper.innerHTML = `<div class="w-full text-blue-600">${carSVG}</div>`;
                realWrapper.innerHTML = `<div class="w-full text-emerald-600">${carSVG}</div>`;
            }

            if (currentExplorerMode === 'reduction') {
                // Båda värdena i cm i detta läge
                document.getElementById('valImageDisplay').textContent = `${imgVal} cm`;
                document.getElementById('valRealDisplay').textContent = `${realVal} cm (${formatNum(realVal / 100)} m)`;
                
                document.getElementById('visualImgTag').textContent = `${imgVal} cm`;
                document.getElementById('visualRealTag').textContent = `${realVal} cm (${formatNum(realVal / 100)} m)`;

                // Beräkna skala (Bild : Verklighet)
                if (imgVal <= realVal) {
                    const ratio = realVal / imgVal;
                    scaleBadge.textContent = "Förminskning";
                    scaleBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30";
                    scaleResult.textContent = `1 : ${formatNum(ratio)}`;
                    scaleExplanation.textContent = `1 cm på bilden motsvarar ${formatNum(ratio)} cm (${formatNum(ratio/100)} m) i verkligheten.`;
                    ratioText.textContent = `Verkligheten är ${formatNum(ratio)} ggr större än bilden (1 : ${formatNum(ratio)})`;
                } else {
                    const ratio = imgVal / realVal;
                    scaleBadge.textContent = "Förstoring";
                    scaleBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30";
                    scaleResult.textContent = `${formatNum(ratio)} : 1`;
                    scaleExplanation.textContent = `${formatNum(ratio)} cm på bilden motsvarar 1 cm i verkligheten.`;
                    ratioText.textContent = `Bilden är ${formatNum(ratio)} ggr större än verkligheten (${formatNum(ratio)} : 1)`;
                }

                // Dynamisk bredd i pixlar så man ser tydligt hur bilen växer/krymper
                const imgPx = 45 + (imgVal / 20) * 115;     // 45px till 160px
                const realPx = 90 + (realVal / 1000) * 130; // 90px till 220px
                imgWrapper.style.width = `${imgPx}px`;
                realWrapper.style.width = `${realPx}px`;

            } else {
                // Förstoringsläge: Båda i mm (bild visas även i cm)
                document.getElementById('valImageDisplay').textContent = `${imgVal} mm (${formatNum(imgVal / 10)} cm)`;
                document.getElementById('valRealDisplay').textContent = `${realVal} mm`;

                document.getElementById('visualImgTag').textContent = `${imgVal} mm (${formatNum(imgVal / 10)} cm)`;
                document.getElementById('visualRealTag').textContent = `${realVal} mm`;

                if (imgVal >= realVal) {
                    const ratio = imgVal / realVal;
                    scaleBadge.textContent = "Förstoring";
                    scaleBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30";
                    scaleResult.textContent = `${formatNum(ratio)} : 1`;
                    scaleExplanation.textContent = `${formatNum(ratio)} mm på bilden motsvarar 1 mm i verkligheten (bilden är ${formatNum(ratio)} ggr större).`;
                    ratioText.textContent = `Bilden är ${formatNum(ratio)} ggr större än verkligheten (${formatNum(ratio)} : 1)`;
                } else {
                    const ratio = realVal / imgVal;
                    scaleBadge.textContent = "Förminskning";
                    scaleBadge.className = "px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30";
                    scaleResult.textContent = `1 : ${formatNum(ratio)}`;
                    scaleExplanation.textContent = `1 mm på bilden motsvarar ${formatNum(ratio)} mm i verkligheten.`;
                    ratioText.textContent = `Verkligheten är ${formatNum(ratio)} ggr större än bilden (1 : ${formatNum(ratio)})`;
                }

                // Dynamisk bredd i pixlar så man tydligt ser hur stor nyckelpigan blir
                const imgPx = 50 + (imgVal / 100) * 110;  // 50px till 160px
                const realPx = 30 + (realVal / 20) * 65;  // 30px till 95px
                imgWrapper.style.width = `${imgPx}px`;
                realWrapper.style.width = `${realPx}px`;
            }
        }
