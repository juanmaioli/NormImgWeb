# Usamos una imagen ligera de Bun
FROM oven/bun:1-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de definición de dependencias
COPY package.json bun.lock* ./

# Instalar dependencias de producción
RUN bun install --production

# Copiar el resto del código
COPY . .

# Crear directorios necesarios y dar permisos
RUN mkdir -p uploads processed && \
    chown -R bun:bun /app

# Cambiar al usuario no-root por seguridad
USER bun

# Exponer el puerto del servidor
EXPOSE 8061

# Comando para iniciar la aplicación
CMD ["bun", "server.js"]
