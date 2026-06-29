// Aseguramos que TODO el HTML esté cargado antes de mover un solo dedo
document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. INTERACTIVIDAD: MODO OSCURO / MODO CLARO
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'light';

            if (currentTheme !== 'dark') {
                newTheme = 'dark';
                themeToggleBtn.textContent = '☀️ Light';
            } else {
                themeToggleBtn.textContent = '🌙 Dark';
            }

            document.documentElement.setAttribute('data-theme', newTheme);
        });
    }

    /* ==========================================================================
       2. INTERACTIVIDAD: MOSTRAR / OCULTAR INFORMACIÓN (Leer más)
       ========================================================================== */
    const readMoreBtn = document.getElementById('read-more-btn');
    const moreInfoDiv = document.getElementById('more-info');

    if (readMoreBtn && moreInfoDiv) {
        readMoreBtn.addEventListener('click', () => {
            moreInfoDiv.classList.toggle('show');

            if (moreInfoDiv.classList.contains('show')) {
                readMoreBtn.textContent = 'Leer menos';
            } else {
                readMoreBtn.textContent = 'Leer más';
            }
        });
    }

    /* ==========================================================================
       3. INTERACTIVIDAD: ACORDEÓN DE CONSECUENCIAS (Por Clases - Seguro)
       ========================================================================== */
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    if (accordionHeaders.length > 0) {
        accordionHeaders.forEach(header => {
            header.addEventListener('click', function() {
                const content = this.nextElementSibling;
                
                if (!content) return; 
                
                const spanSymbol = this.querySelector('span');

                content.classList.toggle('is-open');

                if (spanSymbol) {
                    if (content.classList.contains('is-open')) {
                        spanSymbol.textContent = '-';
                        spanSymbol.style.transform = 'rotate(180deg)';
                    } else {
                        spanSymbol.textContent = '+';
                        spanSymbol.style.transform = 'rotate(0deg)';
                    }
                }
            });
        });
    } // <-- Aquí se cerraba correctamente el bloque de los acordeones

    /* ==========================================================================
       4. INTERACTIVIDAD: EXPLOSIÓN DE CORAZONES EN BOTÓN NOTAS
       ========================================================================== */
    const btnNotas = document.getElementById('btn-notas');

    if (btnNotas) {
        btnNotas.addEventListener('click', (e) => {
            const cantidadCorazones = 15; 
            const rect = btnNotas.getBoundingClientRect();

            for (let i = 0; i < cantidadCorazones; i++) {
                const corazon = document.createElement('span');
                corazon.classList.add('corazon-particula');
                corazon.innerHTML = '❤️'; 

                corazon.style.left = `${e.clientX - rect.left}px`;
                corazon.style.top = `${e.clientY - rect.top}px`;

                const angulo = Math.random() * Math.PI * 2;
                const distancia = Math.random() * 100 + 50; 
                const x = Math.cos(angulo) * distancia;
                const y = Math.sin(angulo) * distancia - 30; 
                const rotacion = (Math.random() - 0.5) * 60; 

                corazon.style.setProperty('--x', `${x}px`);
                corazon.style.setProperty('--y', `${y}px`);
                corazon.style.setProperty('--r', `${rotacion}deg`);

                btnNotas.appendChild(corazon);

                corazon.addEventListener('animationend', () => {
                    corazon.remove();
                });
            }
        });
    }

});