/* page:universum fn:toggleTextlista deps:- src:MC 13090 (ny function — tillagd med textlistan, ej en app-block-split) */
        function toggleTextlista() {
            const panel = document.getElementById('textlista-panel');
            const btn = document.getElementById('btn-textlista');
            const isCollapsed = btn.getAttribute('aria-expanded') !== 'true';
            // Panelen finns alltid kvar i sidan som riktiga ord — knappen flyttar den
            // bara in/ut ur det visuella (sr-only), aldrig in/ut i DOM:en.
            panel.classList.toggle('sr-only', !isCollapsed);
            btn.setAttribute('aria-expanded', isCollapsed ? 'true' : 'false');
            btn.textContent = isCollapsed ? 'Dölj textlista' : 'Visa textlista';
        }
