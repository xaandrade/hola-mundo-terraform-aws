# Usa una imagen base de Node.js
FROM node:18-alpine
# Establece el directorio de trabajo
WORKDIR /usr/src/app
# Copia los archivos de configuración y módulos
COPY package*.json ./
# Instala las dependencias
RUN npm install
# Copia el código
COPY . .
# Expone el puerto 3000
EXPOSE 3000
# Comando para iniciar el servidor
CMD [ "npm", "start" ]