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
                <div class="chart-container" id="chart-area">
                    <canvas id="analysisChart"></canvas>
                </div>
            </div>
        </div>
    `;

    // Si es vigilancia, mostrar componente de nodos en lugar del gráfico
    if (key === 'vigilancia') {
        const chartArea = document.getElementById('chart-area');
        chartArea.innerHTML = `
            <div class="w-full bg-white p-6 rounded-xl border border-slate-200 shadow-md">
                <h4 class="text-center text-slate-600 font-semibold mb-6 text-xl">
                    Nodos de Datos Compartidos
                </h4>

                <div class="grid grid-cols-1 md:grid-cols-5 gap-6 text-center mb-6">

                    <!-- Usuario -->
                    <div class="p-4 bg-gradient-to-br from-violet-50 to-violet-100 rounded-xl border-2 border-violet-200 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                        <div class="flex justify-center mb-3">
                            <img src="assets/icono_usuario.png" alt="Usuario" class="w-12 h-12 object-contain">
                        </div>
                        <p class="text-base font-bold text-violet-700 mb-2">Usuario</p>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            DNI, celular, historial, ubicación, horarios de uso.
                        </p>
                    </div>

                    <!-- App Yape/Plin -->
                    <div class="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl border-2 border-indigo-200 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                        <div class="flex justify-center mb-3">
                            <i class="fa-solid fa-mobile-screen-button text-4xl text-indigo-600"></i>
                        </div>
                        <p class="text-base font-bold text-indigo-700 mb-2">App<br>(Yape / Plin)</p>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            Montos, contactos, dispositivo, patrones de comportamiento.
                        </p>
                    </div>

                    <!-- Banco Emisor -->
                    <div class="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                        <div class="flex justify-center mb-3">
                            <img src="assets/icono_banco_emisor.png" alt="Banco Emisor" class="w-12 h-12 object-contain">
                        </div>
                        <p class="text-base font-bold text-blue-700 mb-2">Banco Emisor</p>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            Saldo, historial financiero, riesgo, validación de la transacción.
                        </p>
                    </div>

                    <!-- Banco Receptor -->
                    <div class="p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl border-2 border-cyan-200 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                        <div class="flex justify-center mb-3">
                            <i class="fa-solid fa-building-columns text-4xl text-cyan-600"></i>
                        </div>
                        <p class="text-base font-bold text-cyan-700 mb-2">Banco Receptor</p>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            Monto recibido, procedencia, perfil del receptor.
                        </p>
                    </div>

                    <!-- Estado -->
                    <div class="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border-2 border-red-200 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">
                        <div class="flex justify-center mb-3">
                            <img src="assets/icono_estado.png" alt="Estado" class="w-12 h-12 object-contain">
                        </div>
                        <p class="text-base font-bold text-red-700 mb-2">Estado</p>
                        <p class="text-xs text-slate-500 mb-1 font-semibold text-[10px]">SBS / SUNAT / UIF</p>
                        <p class="text-xs text-slate-600 leading-relaxed">
                            Reportes sospechosos, fiscalización y cruces de datos.
                        </p>
                    </div>

                </div>

                <div class="flex justify-center mt-6 text-slate-500 text-sm font-medium">
                    <div class="flex flex-wrap items-center gap-2 justify-center">
                        <span class="text-violet-700 font-bold">Usuario</span>
                        <i class="fa-solid fa-arrow-right text-slate-400 text-xs"></i>
                        <span class="text-indigo-700 font-bold">App</span>
                        <i class="fa-solid fa-arrow-right text-slate-400 text-xs"></i>
                        <span class="text-blue-700 font-bold">Banco Emisor</span>
                        <i class="fa-solid fa-arrow-right text-slate-400 text-xs"></i>
                        <span class="text-cyan-700 font-bold">Banco Receptor</span>
                        <i class="fa-solid fa-arrow-right text-slate-400 text-xs"></i>
                        <span class="text-red-700 font-bold">Estado</span>
                    </div>
                </div>
            </div>
        `;
        return; // No renderizar gráfico, solo mostrar nodos
    }

    // Render Chart para exclusion y crimen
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
