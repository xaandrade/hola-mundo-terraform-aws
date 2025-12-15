# Usa una imagen base de Nginx (servidor web)
FROM nginx:alpine
# Elimina el archivo de configuración por defecto
# RUN rm /etc/nginx/conf.d/default.conf
# Copia nuestro archivo HTML a la carpeta de Nginx
COPY index.html /usr/share/nginx/html/index.html
# (Opcional) Copia una configuración simple de Nginx
# Puedes omitir esta parte para simplicidad.
# EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]