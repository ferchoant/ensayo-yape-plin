/**
 * MAIN.JS - Punto de Entrada Principal
 * Inicializa todos los módulos de la aplicación
 */

/**
 * Inicializa la aplicación cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Ensayo Interactivo Yape/Plin - Inicializando...');

    // Inicializar gráficos
    if (window.chartsModule) {
        console.log('📊 Inicializando gráficos...');
        window.chartsModule.initBoomChart();

        // Cargar el análisis por defecto (vigilancia)
        const defaultCard = document.querySelector('.info-card.active');
        window.chartsModule.showAnalysis('vigilancia', defaultCard);
    }

    // Inicializar interacciones
    if (window.interactionsModule) {
        console.log('🎯 Configurando interacciones...');
        window.interactionsModule.setupToggle();
        window.interactionsModule.setupSmoothScroll();
        window.interactionsModule.setupKeyboardNav();
    }

    // Las funciones de IA se cargan bajo demanda cuando el usuario las usa

    console.log('✅ Aplicación lista!');
});

/**
 * Funciones globales para mantener compatibilidad con HTML
 * (onclick handlers)
 */

// Wrapper para showAnalysis
function showAnalysis(key, element) {
    if (window.chartsModule) {
        window.chartsModule.showAnalysis(key, element);
    }
}

// Wrapper para toggleSolution
function toggleSolution(id) {
    if (window.interactionsModule) {
        window.interactionsModule.toggleSolution(id);
    }
}

// Wrapper para previewImage
function previewImage(input) {
    if (window.aiModule) {
        window.aiModule.previewImage(input);
    }
}

// Wrapper para analyzeScam
function analyzeScam() {
    if (window.aiModule) {
        window.aiModule.analyzeScam();
    }
}

// Wrapper para draftComplaint
function draftComplaint() {
    if (window.aiModule) {
        window.aiModule.draftComplaint();
    }
}
