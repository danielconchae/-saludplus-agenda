# Build
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Normalizamos el output del build a /out (para no depender del nombre del proyecto)
RUN set -eux; \
    mkdir -p /out; \
    BROWSER_DIR="$(find dist -maxdepth 3 -type d -name browser | head -n 1 || true)"; \
    if [ -n "$BROWSER_DIR" ]; then \
      cp -R "$BROWSER_DIR"/* /out/; \
    else \
      # fallback para builds que no usan /browser
      FIRST_DIST_DIR="$(find dist -maxdepth 1 -mindepth 1 -type d | head -n 1)"; \
      cp -R "$FIRST_DIST_DIR"/* /out/; \
    fi

# Serve con nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Borramos el html por defecto de nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiamos el build real de Angular a la raíz
COPY --from=build /out/ /usr/share/nginx/html/

EXPOSE 80