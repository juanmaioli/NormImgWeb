# 🖼️ NormIMG WebUI (v1.4.1)

¡Bienvenido a la interfaz web definitiva de **NormIMG**! 🤖 Una herramienta potente, moderna y ahora **containerizada** con soporte **SSL nativo**. Normalizá tus imágenes a formato cuadrado con un elegante fondo desenfocado o blanco sólido de forma segura.

## 🚀 Características Principales

1.  ✨ **Live Preview:** Mirá los cambios en tiempo real (desenfoque, fondo, dimensiones) antes de procesar.
2.  📊 **Metadatos:** Visualización instantánea de ancho, alto y peso de la imagen cargada.
3.  🖱️ **Experiencia Fluida:** Soporte completo para **Drag & Drop**.
4.  ⚙️ **Control Total CLI:** Acceso a todos los parámetros originales (`--size`, `--width`, `--height`, `--blur`, `--compression`, `--white`, `--convert`).
5.  🌗 **Modo Personalizado:** Selector de tema Claro/Oscuro con emojis y persistencia.
6.  🔐 **SSL Seguro:** Soporte para HTTPS mediante certificados en la carpeta `./ssl`.
7.  🐳 **Docker Ready:** Despliegue rápido y consistente usando contenedores en el puerto `8061`.

## 🛠️ Instalación y Puesta en Marcha

### Con Docker (Recomendado 🐳)
Levantá todo en segundos con soporte seguro:
1. Asegurate de tener tus certificados (`apache.crt` y `apache.key`) en la carpeta `ssl/`.
2. Levantá el contenedor:
```bash
cd web-ui
docker compose up -d --build
```
La app estará disponible en: `https://drawers.docker:8061` (asegurá el mapeo en tu archivo `hosts`).

### Localmente (Bun)
1.  Entrá a la carpeta e instalá las dependencias:
    ```bash
    cd web-ui
    bun install
    ```
2.  Iniciá el servidor:
    ```bash
    bun server.js
    ```

## 🇦🇷 Stack Tecnológico
-   **Backend:** Bun, Express 5, Multer, HTTPS.
-   **Procesamiento:** Jimp v1.7 (API moderna).
-   **Frontend:** HTML5, Bootstrap 5.3, Vanilla JavaScript.
-   **DevOps:** Docker (`oven/bun:1-alpine`) & Docker Compose.

## 📝 Notas de Versión (v1.4.1)
-   🐳 **Optimización Docker:** Se evita la duplicación de capas (`USER bun` + `--chown`), reduciendo el peso final de la imagen.
-   ⚡ **Migración a Bun:** Runtime y contenedor basados en `oven/bun:1-alpine`.
-   🔒 **Soporte SSL:** Implementación de HTTPS para conexiones seguras en el puerto `8061`.

---
Desarrollado con ❤️ por **Juan Gabriel Maioli** (es_AR)
