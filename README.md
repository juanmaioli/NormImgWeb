# 🖼️ NormIMG WebUI (v1.2.0)

¡Bienvenido a la interfaz web definitiva de **NormIMG**! 🤖 Una herramienta potente, moderna y ahora **containerizada** para normalizar tus imágenes a formato cuadrado con un elegante fondo desenfocado o blanco sólido.

## 🚀 Características Principales

1.  ✨ **Live Preview:** Mirá los cambios en tiempo real (desenfoque, fondo, dimensiones) antes de procesar.
2.  📊 **Metadatos:** Visualización instantánea de ancho, alto y peso de la imagen cargada.
3.  🖱️ **Experiencia Fluida:** Soporte completo para **Drag & Drop**.
4.  ⚙️ **Control Total CLI:** Acceso a todos los parámetros originales (`--size`, `--width`, `--height`, `--blur`, `--compression`, `--white`, `--convert`).
5.  🌗 **Modo Personalizado:** Selector de tema Claro/Oscuro con emojis y persistencia.
6.  💾 **Descarga Inteligente:** Las imágenes se descargan con su nombre original exacto.
7.  🐳 **Docker Ready:** Despliegue rápido y consistente usando contenedores.

## 🛠️ Instalación y Puesta en Marcha

### Con Docker (Recomendado 🐳)
Levantá todo en segundos:
```bash
cd web-ui
docker compose up -d --build
```
La app estará disponible en: `http://localhost:3000`

### Localmente (Node.js)
1.  Entrá a la carpeta e instalá las dependencias:
    ```bash
    cd web-ui
    pnpm install
    ```
2.  Iniciá el servidor:
    ```bash
    node server.js
    ```

## 🇦🇷 Stack Tecnológico
-   **Backend:** Node.js, Express 5, Multer.
-   **Procesamiento:** Jimp v1.6 (API moderna).
-   **Frontend:** HTML5, Bootstrap 5.3, Vanilla JavaScript.
-   **DevOps:** Docker & Docker Compose.

## 📝 Notas de Versión (v1.2.0)
-   Agregado soporte para **Docker**.
-   Implementada la **Vista Previa en Vivo** (Live Preview).
-   Selector de **Tema Claro/Oscuro** con persistencia en localStorage.
-   Sincronización completa con parámetros de línea de comandos.

---
Desarrollado con ❤️ por **Juan Gabriel Maioli** (es_AR)
