# 📝 Plan de Implementación: NormIMG WebUI

Este plan detalla la creación de una interfaz web para NormIMG, permitiendo el procesamiento de imágenes directamente desde el navegador.

## 1. 🏗️ Estructura del Proyecto (en subcarpeta `web-ui/`)
- `server.js`: Servidor Express para manejar subidas y procesamiento.
- `public/`: Archivos estáticos del frontend.
    - `index.html`: Estructura semántica y accesible.
    - `css/style.css`: Estilos basados en **UpdateUI** (Bootstrap 5.3 + custom).
    - `js/main.js`: Lógica de Drag & Drop, previsualización y comunicación con el backend.
- `uploads/`: Carpeta temporal para imágenes subidas.
- `processed/`: Carpeta para resultados listos para descarga.

## 2. 🛠️ Tareas Técnicas

### Fase 1: Backend (Express)
- [ ] Configurar `package.json` con dependencias: `express`, `multer`, `jimp`, `cors`.
- [ ] Crear el servidor básico en `server.js`.
- [ ] Implementar el endpoint `POST /upload` que reciba la imagen y parámetros (desenfoque).
- [ ] Integrar la lógica de `imagenFunciones.js` (adaptada para buffers o archivos temporales).

### Fase 2: Frontend (Vanilla JS)
- [ ] Crear `index.html` con soporte para **Modo Oscuro/Claro** automático.
- [ ] Implementar zona de **Drag & Drop** con feedback visual.
- [ ] Añadir controles deslizantes (sliders) para el nivel de desenfoque.
- [ ] Implementar la **Previsualización interactiva** usando `FileReader` o URLs de objeto.

### Fase 3: Estética y Accesibilidad (UpdateUI)
- [ ] Aplicar componentes de **Bootstrap 5.3**.
- [ ] Asegurar contraste WCAG y etiquetas ARIA.
- [ ] Añadir sombras suaves y bordes redondeados según el estándar.

### Fase 4: Integración y Pruebas
- [ ] Validar el flujo completo: Subida -> Procesamiento -> Previsualización -> Descarga.
- [ ] Realizar limpieza de archivos temporales.

## 3. ✅ Verificación
- [ ] Probar con diferentes formatos (JPG, PNG).
- [ ] Verificar accesibilidad con teclado.
- [ ] Comprobar visualización en dispositivos móviles (responsive).
