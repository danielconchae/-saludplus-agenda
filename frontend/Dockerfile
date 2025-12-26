# Build
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Serve con nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Angular build output (Angular 17+ suele quedar en dist/<project>/browser)
# Probamos ruta genérica: dist/*/browser
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80