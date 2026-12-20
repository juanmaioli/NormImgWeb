# Usamos una imagen ligera de Bun
FROM oven/bun:1-alpine

# Crear directorio de trabajo y carpetas con permisos para bun antes de instalar
WORKDIR /app
RUN mkdir -p /app/uploads /app/processed && chown -R bun:bun /app

# Cambiar al usuario no-root desde el inicio (evita duplicar capas con chown)
USER bun

# Copiar archivos de definición de dependencias
COPY --chown=bun:bun package.json bun.lock* ./

# Instalar dependencias de producción
RUN bun install --production

# Copiar el resto del código
COPY --chown=bun:bun . .

# Exponer el puerto del servidor
EXPOSE 8061

# Comando para iniciar la aplicación
CMD ["bun", "server.js"]
