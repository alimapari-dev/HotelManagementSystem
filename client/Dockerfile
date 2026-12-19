# syntax=docker/dockerfile:1
# Build from the repo root: docker build -f client/Dockerfile .
FROM node:22-slim AS build
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY shared /app/shared
COPY client ./
ARG VITE_SERVER_URL
ARG VITE_ARRIVAL_DEMO=false
ENV VITE_SERVER_URL=$VITE_SERVER_URL VITE_ARRIVAL_DEMO=$VITE_ARRIVAL_DEMO
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/client/dist /usr/share/nginx/html
COPY <<'EOF' /etc/nginx/conf.d/default.conf
server {
    listen 80;
    root /usr/share/nginx/html;
    location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
    location / { try_files $uri $uri/ /index.html; }
}
EOF
