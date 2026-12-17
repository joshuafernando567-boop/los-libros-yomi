# Doce Historias Para Ti — Edición Regalo

Aplicación web interactiva estilo Wattpad, optimizada para leerse en **iPhone** (diseño mobile-first, `safe-area-inset`, tipografía editorial, modos Claro / Sepia / Oscuro, ajuste de tamaño de letra y soporte para guardarse en la pantalla de inicio desde Safari).

## Estructura del proyecto

- `index.html`: Portada de regalo, índice general, vista de lector, selector rápido de los 12 libros y guía visual para Safari.
- `styles.css`: Estilos responsive mobile-first con variables para tema Claro, Sepia y Oscuro.
- `data/books.js`: Contenido editable de los **12 libros** (títulos, dedicatorias, sinopsis, canción alusiva con enlaces a Spotify/Apple Music/YouTube y capítulos).
- `app.js`: Navegación fluida, barra de progreso de lectura, selector rápido y guardado de preferencias en `localStorage`.
- `manifest.json` e `icons/icon.svg`: Configuración para instalarse como Web App en iOS.

## Cómo personalizar los 12 libros

Abre `data/books.js` y edita cada objeto del arreglo `window.BOOKS_DATA`:
- `title` y `subtitle`: Título y subtítulo del libro.
- `presentation`: `dedication`, `synopsis` y `context`.
- `song`: `title`, `artist`, `note` y `links` (`spotify`, `appleMusic`, `youtube`).
- `chapters`: Lista de capítulos, cada uno con `title` y `paragraphs` (arreglo de párrafos).

## Cómo probarlo localmente

Puedes iniciar un servidor estático rápido desde esta carpeta:

```bash
python -m http.server 8080
```

Y abrir `http://localhost:8080` en el navegador (o publicarlo gratis en GitHub Pages / Netlify / Vercel para compartir el enlace directo por iPhone).
