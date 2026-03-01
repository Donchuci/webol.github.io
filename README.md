# 🌐 Webol — Landing Page Premium Dark Mode

## 📋 Descripción

Landing page premium en modo oscuro para **Webol**, una startup digital que transforma negocios locales en marcas digitales que venden. Diseñada con estética "Dark Luxury Tech" y acento teal profesional `#14938B`.

## 🎨 Paleta de Colores

| Token | Color | Uso |
|-------|-------|-----|
| `--primary-500` | `#14938B` | Color principal (teal) |
| `--primary-400` | `#1ABBAF` | Hover states |
| `--primary-600` | `#117E77` | Botones activos |
| `--bg-primary` | `#000000` | Fondo principal |
| `--bg-secondary` | `#09090B` | Fondo alternado |
| `--bg-tertiary` | `#18181B` | Cards |
| `--text-primary` | `#FFFFFF` | Texto principal |
| `--text-secondary` | `#E4E4E7` | Texto cuerpo |
| `--text-tertiary` | `#A1A1AA` | Texto secundario |

## 📸 Imágenes Generadas con IA

| Archivo | Descripción |
|---------|-------------|
| `images/hero_visual.png` | Visual principal del hero section |
| `images/service_1.png` | Diseño Web - Holographic screens |
| `images/service_2.png` | Embudos de Conversión - 3D funnel |
| `images/service_3.png` | SEO & Posicionamiento - Search ranking |
| `images/service_4.png` | Automatización - Workflow system |

> Los servicios 5 y 6 usan iconos emoji con efectos glow CSS.

## 🏗️ Estructura del Proyecto

```
webol-landing/
├── index.html          # Estructura HTML completa
├── styles.css          # Estilos CSS (Dark Mode Premium)
├── script.js           # Animaciones e interacciones
├── README.md           # Este archivo
└── images/
    ├── hero_visual.png # Visual principal
    ├── service_1.png   # Servicio: Diseño Web
    ├── service_2.png   # Servicio: Embudos
    ├── service_3.png   # Servicio: SEO
    └── service_4.png   # Servicio: Automatización
```

## ✨ Características

### Diseño
- 🌑 Modo oscuro premium "Dark Luxury"
- 🎨 Glassmorphism en cards
- ✨ Sistema de partículas flotantes (50 partículas)
- 🎯 Flip cards 3D interactivas para servicios
- 📱 100% Responsive (Desktop XL → Mobile)

### Animaciones
- 🎬 Fade-in-up al cargar el hero
- 🔄 Flip cards con hover en desktop / tap en mobile
- 📊 Contadores animados en métricas
- 👁️ Scroll reveal con Intersection Observer
- 🌊 Parallax suave en elementos del hero
- 💫 Gradient shift en botones CTA
- ✨ Pulse glow en botones principales

### Secciones
1. **Hero** — Título + CTA + Visual 3D + Estadísticas
2. **Social Proof** — Logos de clientes
3. **Servicios** — 6 flip cards con imágenes IA
4. **Resultados** — Dashboard con métricas animadas
5. **Proceso** — Timeline de 4 pasos
6. **Testimonios** — 3 testimonios con ratings
7. **Nosotros** — About con highlights
8. **CTA Final** — Call to action con glow pulsante
9. **Footer** — Links + redes sociales

## 🚀 Cómo Usar

1. Abre `index.html` en tu navegador
2. O sirve con cualquier servidor local:
   ```bash
   # Con Python
   python -m http.server 8080

   # Con Node.js
   npx serve .
   ```

## ✏️ Personalización

### Cambiar Color Principal
En `styles.css`, modifica las variables CSS:
```css
--primary-500: #14938B;  /* Tu nuevo color */
--primary-rgb: 20, 147, 139;  /* Valores RGB del color */
```

### Cambiar Logo
El logo está embebido como SVG inline en `index.html`. Búscalo en el `<nav>` y `<footer>`.

### Modificar Contenido
Todo el contenido de texto está directamente en `index.html`.

## 📱 Breakpoints Responsive

| Breakpoint | Comportamiento |
|------------|----------------|
| > 1440px | Layout completo, máximo esplendor |
| 1024-1439px | Ajustes menores de espaciado |
| 768-1023px | Grids de 2 columnas |
| < 768px | 1 columna, menú hamburguesa |
| < 480px | Tipografía reducida |

## 🔧 Tipografía

- **Títulos:** Plus Jakarta Sans (Google Fonts) - weight 600-800
- **Cuerpo:** Inter (Google Fonts) - weight 400-600

## 📄 Licencia

© 2026 Webol. Todos los derechos reservados.
