# Ensayo Interactivo: Yape & Plin

## 📖 Descripción

Ensayo digital interactivo que analiza críticamente el impacto de las billeteras digitales **Yape** y **Plin** en el Perú, explorando tres pilares fundamentales:

1. 🔍 **Vigilancia Total** - La privacidad financiera perdida
2. 📡 **Exclusión Digital** - La brecha rural tecnológica
3. 🎭 **Crimen 2.0** - Estafas y extorsión en la era digital

---

## 🚀 Cómo Usar

### Abrir Localmente

1. Navega a la carpeta del proyecto
2. Abre `index.html` en tu navegador favorito
3. ¡Explora el ensayo interactivo!

### Funcionalidades Interactivas

#### 🎚️ Toggle "Marketing vs Realidad"
Cambia entre la visión promocional y el análisis crítico

#### 📊 Secciones de Análisis
Haz clic en las tarjetas para explorar:
- **Vigilancia Total**
- **Exclusión Digital**
- **Crimen 2.0**

Cada sección incluye gráficos dinámicos con Chart.js

#### 🤖 Herramientas de IA (Gemini 2.0)

**Analizador de Vouchers/Chats**
- Sube una captura de un voucher sospechoso o chat de WhatsApp
- La IA detectará inconsistencias visuales y patrones de estafa

**Redactor Legal**
- Genera reclamos formales para bancos
- Basado en normativa peruana (SBS, Indecopi)

> ⚠️ **Nota**: Para usar las herramientas de IA, necesitas una API key de Google AI Studio.  
> Obtén una gratis aquí: https://aistudio.google.com/apikey

---

## 📁 Estructura del Proyecto

```
Yape_Plin_Ensayo_Final/
├── index.html              # Página principal
├── css/
│   ├── styles.css          # Sistema de diseño (variables, reset, base)
│   └── components.css      # Componentes modulares (cards, buttons, etc.)
├── js/
│   ├── main.js             # Inicialización de la app
│   ├── charts.js           # Gráficos con Chart.js
│   ├── ai-integration.js   # Integración con Gemini API
│   └── interactions.js     # Interacciones UI (toggle, accordion)
└── assets/                 # Recursos (imágenes, etc.)
```

---

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Sistema de diseño con variables
- **JavaScript ES6** - Módulos separados
- **Tailwind CSS** (CDN) - Framework de utilidades
- **Chart.js** - Visualización de datos
- **Marked.js** - Renderizado de Markdown
- **Google Gemini 2.0 API** - Análisis con IA
- **Font Awesome** - Iconografía

---

## ⚙️ Configuración de API Key

Al usar las herramientas de IA por primera vez:

1. Aparecerá un modal solicitando tu API key
2. Ingresa tu clave de Google AI Studio
3. La clave se guardará en `sessionStorage` (solo durante tu sesión)
4. No se envía a ningún servidor externo

**Seguridad**: La API key se almacena localmente en tu navegador y se elimina al cerrar la pestaña.

---

## 🎨 Personalización

### Colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
    --color-primary: #8b5cf6;    /* Violeta principal */
    --color-yape: #742284;       /* Morado Yape */
    --color-plin: #00bfd3;       /* Cyan Plin */
    --color-danger: #ef4444;     /* Rojo alertas */
}
```

### Datos de Gráficos

Modifica los datos en `js/charts.js`:

```javascript
const analysisData = {
    vigilancia: { /* ... */ },
    exclusion: { /* ... */ },
    crimen: { /* ... */ }
};
```

---

## 🧪 Testing

### Verificación Manual

1. **Toggle**: Activar "Versión Realidad" debe cambiar el fondo
2. **Análisis**: Click en cada card debe actualizar gráficos
3. **Acordeón**: Expandir/colapsar soluciones propuestas
4. **IA Tools**: Ingresar API key y probar análisis

### Compatibilidad

✅ Chrome 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Edge 90+  

---

## 📝 Licencia

Este es un proyecto educativo/académico para análisis crítico de tecnología financiera en Perú.

---

## 👤 Autor

Ensayo Digital - 2024

---

## 🤝 Contribuciones

Si deseas mejorar el ensayo:

1. Edita los archivos .css para estilos
2. Modifica los módulos .js para funcionalidad
3. Actualiza datos en `charts.js` con información más reciente

---

## 📚 Referencias

- Reporte Cybercrime PNP 2024
- Estadísticas del Banco Central de Reserva (BCR)
- Análisis de medios: Gestión, La República
- Normativa SBS sobre seguridad bancaria

---

## ⚠️ Disclaimer

Este ensayo representa una opinión crítica fundamentada en datos públicos. No representa a las marcas Yape, Plin, o sus instituciones bancarias. El objetivo es generar debate constructivo sobre inclusión financiera digital.
