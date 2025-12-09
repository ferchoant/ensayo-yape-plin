/**
 * AI-INTEGRATION.JS - Integración con Gemini 2.0 Flash
 * Análisis de vouchers, chats, y generación de reclamos legales
 */

// Storage key para API key
const API_KEY_STORAGE = 'gemini_api_key';
let selectedFileBase64 = null;

/**
 * Obtiene la API key de forma segura
 * Primero intenta desde sessionStorage, si no existe, pregunta al usuario
 */
function getApiKey() {
    let key = sessionStorage.getItem(API_KEY_STORAGE);

    if (!key) {
        // Modal simple para ingresar API key
        const modal = createApiKeyModal();
        document.body.appendChild(modal);

        return new Promise((resolve) => {
            const input = modal.querySelector('#api-key-input');
            const submitBtn = modal.querySelector('#submit-api-key');
            const cancelBtn = modal.querySelector('#cancel-api-key');

            submitBtn.addEventListener('click', () => {
                key = input.value.trim();
                if (key) {
                    sessionStorage.setItem(API_KEY_STORAGE, key);
                    document.body.removeChild(modal);
                    resolve(key);
                } else {
                    alert('Por favor ingresa una API key válida');
                }
            });

            cancelBtn.addEventListener('click', () => {
                document.body.removeChild(modal);
                resolve(null);
            });
        });
    }

    return Promise.resolve(key);
}

/**
 * Crea un modal para ingresar la API key
 */
function createApiKeyModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <h3 class="text-xl font-bold text-slate-900 mb-4">
                <i class="fa-solid fa-key text-violet-600 mr-2"></i>
                Configurar API Key de Gemini
            </h3>
            <p class="text-sm text-slate-600 mb-4">
                Para usar las herramientas de IA, necesitas una API key de Google AI Studio.
                <a href="https://aistudio.google.com/apikey" target="_blank" class="text-violet-600 underline">
                    Obtener aquí →
                </a>
            </p>
            <input 
                type="password" 
                id="api-key-input" 
                placeholder="AIza..." 
                class="w-full p-3 border border-slate-300 rounded-lg mb-4 font-mono text-sm"
            />
            <div class="flex gap-3">
                <button 
                    id="submit-api-key" 
                    class="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold py-2 px-4 rounded-lg transition"
                >
                    Guardar
                </button>
                <button 
                    id="cancel-api-key" 
                    class="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 px-4 rounded-lg transition"
                >
                    Cancelar
                </button>
            </div>
            <p class="text-xs text-slate-400 mt-3 italic">
                * La API key se guarda solo durante esta sesión (no se envía a servidores externos)
            </p>
        </div>
    `;
    return modal;
}

/**
 * Preview de imagen cargada
 */
function previewImage(input) {
    const preview = document.getElementById('preview');
    const file = input.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            preview.src = e.target.result;
            preview.style.display = 'block';

            // Extract Base64 data (remove "data:image/png;base64," prefix)
            selectedFileBase64 = e.target.result.split(',')[1];
        }
        reader.readAsDataURL(file);
    }
}

/**
 * Llamada a Gemini API
 * @param {string} prompt - Prompt para la IA
 * @param {string} resultElementId - ID del elemento donde mostrar resultado
 * @param {string} imageBase64 - Imagen en base64 (opcional)
 */
async function callGemini(prompt, resultElementId, imageBase64 = null) {
    const resultDiv = document.getElementById(resultElementId);
    if (!resultDiv) return;

    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = '<span class="loading-dots text-violet-600 font-bold">Analizando evidencia con IA</span>';

    // Obtener API key
    const apiKey = await getApiKey();

    if (!apiKey) {
        resultDiv.innerHTML = '<span class="text-red-500">Operación cancelada. No se proporcionó API key.</span>';
        return;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;

    const parts = [{ text: prompt }];

    // Add image if available
    if (imageBase64) {
        parts.push({
            inlineData: {
                mimeType: "image/jpeg",
                data: imageBase64
            }
        });
    }

    const payload = {
        contents: [{ parts: parts }]
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`HTTP ${response.status}: ${errorData?.error?.message || 'Error desconocido'}`);
        }

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        // Render Markdown
        resultDiv.innerHTML = marked.parse(text);

    } catch (error) {
        let errorMsg = `Error: No se pudo conectar con la IA. (${error.message})`;

        if (error.message.includes('API_KEY_INVALID')) {
            errorMsg = 'Error: API key inválida. <button onclick="sessionStorage.removeItem(\'gemini_api_key\'); location.reload();" class="underline text-violet-600">Reintentar</button>';
        }

        resultDiv.innerHTML = `<span class="text-red-500">${errorMsg}</span>`;
        console.error('Gemini API Error:', error);
    }
}

/**
 * Analiza voucher o chat sospechoso
 */
function analyzeScam() {
    const input = document.getElementById('scam-input').value;

    if (!input && !selectedFileBase64) {
        alert("Por favor sube una imagen o escribe un texto.");
        return;
    }

    const prompt = `Actúa como un experto en ciberseguridad peruano. Analiza la imagen (si hay una) o el texto proporcionado.
    
    Si es una imagen de voucher:
    - Busca errores en tipografía, alineación o datos que indiquen que es FALSO (Generador de Yape falso).
    - Verifica si la hora/fecha tiene sentido.
    
    Si es texto:
    - Analiza si usa ingeniería social.

    Responde en formato Markdown:
    1. **Veredicto:** (Real / Sospechoso / Falso)
    2. **Análisis:** (Por qué)
    3. **Recomendación:** (Qué hacer)`;

    callGemini(prompt, 'scam-result', selectedFileBase64);
}

/**
 * Genera reclamo legal
 */
function draftComplaint() {
    const amount = document.getElementById('legal-amount').value;
    const bank = document.getElementById('legal-bank').value;
    const details = document.getElementById('legal-details').value;

    if (!amount || !bank || !details) {
        alert('Por favor completa todos los campos');
        return;
    }

    const prompt = `Actúa como un abogado peruano experto en derechos del consumidor financiero (Indecopi). Redacta un texto formal de reclamo dirigido a ${bank} por un monto de S/. ${amount}.
    
    Hechos: ${details}.
    
    Argumentos a incluir:
    - Fallo en los sistemas de seguridad del banco.
    - Exigencia de devolución inmediata citando normativa de la SBS.
    
    El tono debe ser firme, formal y legal. Genera solo el cuerpo del texto para copiar y pegar.`;

    callGemini(prompt, 'legal-result');
}

/**
 * Exporta las funciones públicas
 */
window.aiModule = {
    previewImage,
    analyzeScam,
    draftComplaint,
    getApiKey
};
