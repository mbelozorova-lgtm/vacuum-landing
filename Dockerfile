FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY . .
EXPOSE 8080
CMD ["sh", "-c", "sed -i \"s/listen       80;/listen       ${PORT};/\" /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
