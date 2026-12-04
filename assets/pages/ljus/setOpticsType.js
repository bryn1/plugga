/* page:ljus fn:setOpticsType deps:updateOpticsUI src:ljus/index.html:app-block L1380-L1400 MC 13056 */
        function setOpticsType(type) {
            currentOpticsType = type;
            document.querySelectorAll('.opt-btn').forEach(btn => {
                btn.classList.remove('bg-blue-600', 'text-white', 'shadow');
                btn.classList.add('text-slate-600', 'hover:text-slate-900');
            });
            const activeBtn = document.getElementById('opt-btn-' + type);
            activeBtn.classList.remove('text-slate-600', 'hover:text-slate-900');
            activeBtn.classList.add('bg-blue-600', 'text-white', 'shadow');

            const info = opticsInfo[type];
            optSlider.min = info.min;
            optSlider.max = info.max;
            optSlider.value = info.val;

            document.getElementById('optics-title').textContent = info.title;
            document.getElementById('optics-desc').innerHTML = info.desc;
            document.getElementById('optics-usage').innerHTML = info.usage;

            updateOpticsUI();
        }
