# syntax=docker/dockerfile:1
# Build from the repo root: docker build -f client/Dockerfile .
FROM node:22-slim AS build
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY shared /app/shared
COPY client ./
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/client/dist /usr/share/nginx/html
COPY <<'EOF' /etc/nginx/conf.d/default.conf
server {
    listen 80;
    root /usr/share/nginx/html;
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/css text/javascript application/javascript application/json image/svg+xml model/gltf-binary;
    # Vite fingerprints build output. Shipped artwork keeps stable URLs.
    location ~ "^/assets/[^/]+-[A-Za-z0-9_-]{8}\.(js|mjs|css|woff2?|svg|webp|bin)$" {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    location /assets/ { expires 1d; }
    location = /index.html { add_header Cache-Control "no-cache"; }
    location / { try_files $uri $uri/ /index.html; }
}
EOF
