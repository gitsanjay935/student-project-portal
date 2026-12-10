
# Use Nginx web server
FROM nginx:alpine

# Copy HTML file
COPY index.html /usr/share/nginx/html/index.html

# Copy CSS file
COPY style.css /usr/share/nginx/html/style.css

# Copy JavaScript file
COPY script.js /usr/share/nginx/html/script.js

# Expose web server port
EXPOSE 80
