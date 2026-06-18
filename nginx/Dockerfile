FROM nginx:1.27-alpine

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY script.js /usr/share/nginx/html/script.js
COPY css /usr/share/nginx/html/css
COPY img /usr/share/nginx/html/img

EXPOSE 80
