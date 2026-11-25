# Guía de Despliegue en Hostinger

¡Todo está listo para subir tu sitio a Internet! Sigue estos pasos sencillos:

## 1. Archivos Preparados
Hemos generado una versión optimizada para producción de tu sitio web.
- **Archivo principal:** `website.zip` (Ubicado en la carpeta raíz del proyecto).
- Este archivo contiene todo lo necesario: el código HTML, JavaScript optimizado, los logos y assets.

## 2. Subir a Hostinger
1. Inicia sesión en tu panel de control de **Hostinger**.
2. Ve al **Administrador de Archivos** (File Manager).
3. Entra en la carpeta `public_html` (esta es la carpeta pública de tu dominio).
   - *Nota: Si hay archivos por defecto (como `default.php`), puedes borrarlos.*
4. Sube el archivo `website.zip`.
5. Haz clic derecho sobre `website.zip` y selecciona **Extract** (Extraer).
   - Asegúrate de extraerlo directamente en `public_html`, no en una subcarpeta.
   - Si se extrae en una carpeta como `dist`, entra en ella, selecciona todos los archivos, y muévelos a `public_html`.
6. Una vez extraído, puedes borrar el archivo `.zip`.

## 3. Verificación
Visita tu dominio (ej. `www.towertech.org`) y deberías ver el nuevo sitio cargando perfectamente con el nuevo logo y diseño.

## Detalles Técnicos
- El sitio es estático (SPA - Single Page Application).
- Usa Tailwind CSS vía CDN para asegurar los estilos.
- El archivo `index.html` es el punto de entrada.
- Si necesitas hacer cambios futuros, edita el código localmente, ejecuta `npm run build` y vuelve a subir el contenido de la carpeta `dist`.
