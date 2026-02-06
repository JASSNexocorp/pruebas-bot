# Etapa 1: Construccion
FROM node:20-alpine AS builder

WORKDIR /app

# Copiamos archivos de dependencias
COPY package*.json ./

# Instalamos dependencias
RUN npm ci

# Copar el codigo fuente 
COPY . .

# Compilar la aplicacion 
RUN npm run build

# Etapa 2: Produccion
FROM node:20-alpine AS production

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar solo dependencias de produccion
RUN npm ci --omit=dev

# Copiar el build desde la etapa anterior
COPY --from=builder /app/dist ./dist

# Puerto por defecto
ENV PORT=3000
EXPOSE 3000

# Usuario no-root
RUN addgroup -g 1001 -S nodejs && adduser -S nestjs -u 1001
USER nestjs

# Comando para iniciar la aplicación
CMD ["node", "dist/main.js"]

