# Usamos una imagen ligera de Node.js
FROM node:20-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de definición de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar el resto del código
COPY . .

# Crear directorios necesarios y dar permisos
RUN mkdir -p uploads processed && \
    chown -R node:node /app

# Cambiar al usuario no-root por seguridad
USER node

# Exponer el puerto del servidor
EXPOSE 8061

# Comando para iniciar la aplicación
CMD ["node", "server.js"]
