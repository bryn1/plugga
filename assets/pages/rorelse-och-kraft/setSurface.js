/* page:rorelse-och-kraft fn:setSurface deps:- src:rorelse-och-kraft/index.html:app-block L826-L835 MC 13056 */
        function setSurface(name, mu) {
            fState.surfaceName = name;
            fState.mu = mu;
            document.querySelectorAll('.surface-btn').forEach(btn => {
                btn.classList.remove('active', 'border-2', 'border-brand-600', 'bg-brand-50', 'text-brand-800');
                btn.classList.add('border', 'border-slate-200', 'bg-white');
            });
            event.currentTarget.classList.remove('border', 'border-slate-200', 'bg-white');
            event.currentTarget.classList.add('active', 'border-2', 'border-brand-600', 'bg-brand-50', 'text-brand-800');
        }
