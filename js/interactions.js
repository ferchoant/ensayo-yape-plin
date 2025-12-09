/**
 * INTERACTIONS.JS - Módulo de Interacciones UI
 * Maneja toggles, acordeones, y navegación
 */

/**
 * Configura el toggle "Marketing vs Realidad"
 */
function setupToggle() {
    const toggle = document.getElementById('reality-toggle');
    if (!toggle) return;

    toggle.addEventListener('change', (e) => {
        const isReal = e.target.checked;
        const truthReveal = document.querySelector('.truth-reveal');

        if (isReal) {
            if (truthReveal) truthReveal.style.display = 'block';
            document.body.style.backgroundColor = '#fff1f2';
        } else {
            if (truthReveal) truthReveal.style.display = 'none';
            document.body.style.backgroundColor = '#f8fafc';
        }
    });
}

/**
 * Toggle para acordeón de soluciones
 * @param {number} id - ID de la solución
 */
function toggleSolution(id) {
    const content = document.getElementById(`sol-${id}`);
    const icon = document.getElementById(`icon-${id}`);

    if (!content || !icon) return;

    // Toggle Logic
    const isOpen = content.classList.contains('open');

    // Close all first
    document.querySelectorAll('.solution-content').forEach(el => el.classList.remove('open'));
    document.querySelectorAll('.fa-chevron-down').forEach(el => el.classList.remove('rotate-180'));

    if (!isOpen) {
        content.classList.add('open');
        icon.classList.add('rotate-180');
    }
}

/**
 * Setup smooth scroll para navegación
 */
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Setup keyboard navigation para accesibilidad
 */
function setupKeyboardNav() {
    // Info cards navegables con teclado
    document.querySelectorAll('.info-card').forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Análisis ${index + 1}`);

        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });
    });

    // Accordion items
    document.querySelectorAll('[onclick^="toggleSolution"]').forEach((btn, index) => {
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', `sol-${index + 1}`);
    });
}

/**
 * Exporta las funciones públicas
 */
window.interactionsModule = {
    setupToggle,
    toggleSolution,
    setupSmoothScroll,
    setupKeyboardNav
};
