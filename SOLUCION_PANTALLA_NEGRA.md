# Guía de Solución - Pantalla Negra

Si ves una pantalla oscura es una ¡BUENA SEÑAL! Significa que el fondo negro está cargando, pero el cerebro de la página (JavaScript) no encuentra sus archivos.

Esto pasa comúnomente porque los servidores a veces se confunden con las rutas absolutas.

## 1. Solución Rápida (Nuevo Archivo)
He generado un nuevo archivo **`website_v2.zip`** con una configuración especial (`base: './'`) que fuerza a la página a buscar sus archivos **localmente**, sin importar en qué carpeta la pongas.

### Pasos:
1. Ve al File Manager de Hostinger.
2. **Borra** los archivos que subiste antes (asegura que `public_html` esté limpio).
3. Sube el nuevo archivo **`website_v2.zip`**.
4. Extráelo.
5. ¡Prueba de nuevo!

## 2. Si el problema persiste...
Si aun así ves la pantalla negra, necesito que hagas de "Detective" por un minuto:
1. Abre tu página web.
2. Haz clic derecho en cualquier parte oscura -> **Inspeccionar** (Inspect).
3. Ve a la pestaña **"Console"** (Consola).
4. Mándame una foto o el texto de cualquier error en ROJO que veas ahí. Eso nos dirá exactamente qué está pasando.
