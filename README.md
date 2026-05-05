# 🖼️ NormIMG WebUI

¡Bienvenido a la interfaz web de **NormIMG**! 🤖 Una herramienta potente y sencilla para normalizar tus imágenes a formato cuadrado con un elegante fondo desenfocado, ideal para redes sociales y catálogos.

## 🚀 Características Principales

1.  ✨ **Efecto de Fondo:** Rellena los espacios vacíos con un desenfoque artístico de la misma imagen.
2.  🖱️ **Experiencia Fluida:** Soporte completo para **Drag & Drop** (arrastrar y soltar).
3.  👁️ **Previsualización en Tiempo Real:** Mirá el resultado exacto antes de descargarlo.
4.  🎚️ **Control Total:** Ajustá el nivel de desenfoque a tu gusto mediante un slider interactivo.
5.  🌗 **Diseño Moderno:** Interfaz basada en **UpdateUI** con modo oscuro automático.
6.  ♿ **Accesibilidad:** Cumple con estándares A11y para una experiencia inclusiva.

## 🛠️ Instalación y Puesta en Marcha

Si querés correr este proyecto en tu máquina, seguí estos pasos:

### 1. ⚙️ Preparación
Entrá a la carpeta del proyecto e instalá las dependencias necesarias:
```bash
cd web-ui
pnpm install
```

### 2. 🚀 Ejecución
Iniciá el servidor de desarrollo:
```bash
node server.js
```
Luego, abrí tu navegador favorito en: `http://localhost:3000`

## 🇦🇷 Stack Tecnológico
-   **Backend:** Node.js con Express 5.
-   **Procesamiento:** Jimp v1.6 (Manipulación de imágenes en memoria).
-   **Frontend:** HTML5 semántico, CSS (Bootstrap 5.3) y Vanilla JavaScript.
-   **Gestión de Archivos:** Multer para subidas temporales seguras.

## 📝 Notas de Versión (v1.1.0)
-   Implementación inicial de la interfaz web.
-   Corrección de compatibilidad con la API de Jimp v1+.
-   Sistema de limpieza automática de archivos originales tras el procesamiento.

---
Desarrollado con ❤️ por **Juan Gabriel Maioli** (es_AR)
