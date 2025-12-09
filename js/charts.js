/**
 * CHARTS.JS - Módulo de Gráficos con Chart.js
 * Maneja todos los gráficos del ensayo
 */

// --- DATA OBJECTS ---
const analysisData = {
    vigilancia: {
        title: "Vigilancia Total",
        subtitle: "Si es gratis, tú eres el producto.",
        text: "Cada 'yapeo' no es solo dinero, es información. Bancos y Estado construyen un perfil detallado de tu vida: dónde comes, qué compras, a qué hora te mueves. Estamos entregando nuestra libertad financiera a cambio de no cargar monedas.",
        chartType: 'bubble',
        chartData: {
            datasets: [{
                label: 'Datos Recopilados',
                data: [
                    { x: 20, y: 30, r: 15 },
                    { x: 40, y: 10, r: 10 },
                    { x: 30, y: 20, r: 25 },
                    { x: 10, y: 40, r: 12 },
                    { x: 50, y: 30, r: 20 }
                ],
                backgroundColor: 'rgba(99, 102, 241, 0.6)'
            }]
        }
    },
    exclusion: {
        title: "Exclusión Brutal",
        subtitle: "Sin señal, no comes.",
        text: "En Lima es fácil. Pero en zonas rurales de Ayacucho o Huancavelica, donde la señal es un mito, eliminar el efectivo es condenar a la gente al trueque o al hambre. La brecha digital crea ciudadanos de segunda clase.",
        chartType: 'bar',
        labels: ['Lima', 'Arequipa', 'Huancavelica', 'Apurímac'],
        chartData: [90, 85, 30, 25],
        chartLabel: '% Conectividad Estable 4G'
    },
    crimen: {
        title: "Crimen en Esteroides",
        subtitle: "Tu celular es el cajero automático del ladrón.",
        text: "78,000 denuncias de extorsión. El robo de celular ya no es por el aparato, es por la app. Secuestros al paso para vaciar cuentas y estafas con QRs falsos son el pan de cada día.",
        chartType: 'doughnut',
        labels: ['Extorsión (Gota a Gota)', 'Fraude Informático', 'Robo de Celular', 'Suplantación'],
        chartData: [40, 35, 15, 10],
        backgroundColor: ['#ef4444', '#f97316', '#f59e0b', '#cbd5e1']
    }
};

let currentChart = null;

/**
 * Inicializa el gráfico de boom (crecimiento de usuarios)
 */
function initBoomChart() {
    const ctx = document.getElementById('boomChart');
    if (!ctx) return;
    
    new Chart(ctx.getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['2020 (Inicio)', '2022', '2024 (Actual)'],
            datasets: [{
                label: 'Usuarios (Millones)',
                data: [2, 10, 18],
                backgroundColor: '#8b5cf6',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } }
            }
        }
    });
}

/**
 * Muestra el análisis dinámico según la sección seleccionada
 * @param {string} key - Clave del análisis (vigilancia, exclusion, crimen)
 * @param {HTMLElement} element - Elemento DOM del card clickeado
 */
function showAnalysis(key, element) {
    // Update Active Tab UI
    document.querySelectorAll('.info-card').forEach(el => el.classList.remove('active'));
    if (element) element.classList.add('active');

    const data = analysisData[key];
    const container = document.getElementById('analysis-content');
    
    if (!container) return;

    // Inject HTML Content
    container.innerHTML = `
        <div class="flex flex-col h-full">
            <div class="mb-6">
                <h3 class="text-2xl font-bold text-slate-900">${data.title}</h3>
                <p class="text-sm font-bold text-red-500 uppercase tracking-wide mb-4">${data.subtitle}</p>
                <p class="text-slate-600 leading-relaxed">${data.text}</p>
            </div>
            <div class="flex-grow min-h-[250px] bg-slate-50 rounded-xl border border-slate-100 p-4 relative">
                <div class="chart-container">
                    <canvas id="analysisChart"></canvas>
                </div>
            </div>
        </div>
    `;

    // Render Chart
    const ctx = document.getElementById('analysisChart');
    if (!ctx) return;
    
    let config = {};

    if (key === 'exclusion') {
        config = {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: data.chartLabel,
                    data: data.chartData,
                    backgroundColor: (ctx) => {
                        const val = ctx.raw;
                        return val < 50 ? '#ef4444' : '#10b981';
                    },
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        };
    } else if (key === 'crimen') {
        config = {
            type: 'doughnut',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.chartData,
                    backgroundColor: data.backgroundColor,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        };
    } else {
        config = {
            type: 'bubble',
            data: data.chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    title: { display: true, text: 'Nodos de Datos Compartidos' }
                },
                scales: { x: { display: false }, y: { display: false } }
            }
        };
    }

    if (currentChart) currentChart.destroy();
    currentChart = new Chart(ctx.getContext('2d'), config);
}

/**
 * Exporta las funciones públicas
 */
window.chartsModule = {
    initBoomChart,
    showAnalysis,
    analysisData
};
