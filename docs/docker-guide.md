# Guía de Docker - API de Usuarios con Next.js

## 🐳 Introducción

Esta guía explica cómo configurar y ejecutar la API de Usuarios con Next.js utilizando Docker y Docker Compose.

## 📋 Requisitos

- Docker 20.10+
- Docker Compose 2.0+
- Git

## 🔧 Configuración

### 1. Dockerfile

El proyecto incluye un Dockerfile optimizado para producción:

```dockerfile
# Etapa de construcción
FROM node:18-alpine AS builder

WORKDIR /app

# Copiar package files
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependencias
RUN npm ci --only=production

# Copiar código fuente
COPY . .

# Generar Prisma Client
RUN npx prisma generate

# Construir aplicación
RUN npm run build

# Etapa de producción
FROM node:18-alpine AS runner

WORKDIR /app

# Instalar dependencias de producción
RUN npm install -g prisma

# Copiar desde builder
COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Exponer puerto
EXPOSE 3000

# Variable de entorno
ENV NODE_ENV=production
ENV PORT=3000

# Comando de inicio
CMD ["node", "server.js"]
```

### 2. Docker Compose

El archivo `docker-compose.yml` para desarrollo:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=file:./data/dev.db
      - JWT_SECRET=your-jwt-secret-key
      - NEXTAUTH_SECRET=your-nextauth-secret
    volumes:
      - ./data:/app/data
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/auth/me"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  # Prisma Studio para desarrollo (opcional)
  studio:
    image: node:18-alpine
    working_dir: /app
    command: npx prisma studio --port 5555 --host 0.0.0.0
    ports:
      - "5555:5555"
    volumes:
      - ./:/app
    environment:
      - DATABASE_URL=file:./data/dev.db
    profiles:
      - tools
```

## 🚀 Uso

### Desarrollo

1. **Iniciar servicios**
   ```bash
   docker-compose up -d
   ```

2. **Verificar estado**
   ```bash
   docker-compose ps
   ```

3. **Ver logs**
   ```bash
   docker-compose logs -f app
   ```

4. **Iniciar Prisma Studio (opcional)**
   ```bash
   docker-compose --profile tools up studio
   ```

### Producción

1. **Construir imagen**
   ```bash
   docker build -t api-usuarios-nextjs:latest .
   ```

2. **Ejecutar contenedor**
   ```bash
   docker run -d \
     --name api-usuarios \
     -p 3000:3000 \
     -v $(pwd)/data:/app/data \
     -e NODE_ENV=production \
     -e DATABASE_URL=file:./data/dev.db \
     -e JWT_SECRET=your-production-jwt-secret \
     -e NEXTAUTH_SECRET=your-production-nextauth-secret \
     api-usuarios-nextjs:latest
   ```

### Variables de Entorno

Crea un archivo `.env.docker`:

```env
NODE_ENV=production
DATABASE_URL=file:./data/dev.db
JWT_SECRET=super-secure-jwt-secret-change-in-production
NEXTAUTH_SECRET=super-secure-nextauth-secret-change-in-production
NEXTAUTH_URL=http://localhost:3000
```

## 🔍 Monitoreo

### Health Checks

El contenedor incluye health checks automáticos:

```bash
# Verificar salud del contenedor
docker inspect --format='{{json .State.Health}}' api-usuarios

# Ver health checks en tiempo real
docker events --filter 'event=health_status'
```

### Logs

```bash
# Ver logs en tiempo real
docker-compose logs -f app

# Ver logs de las últimas 24 horas
docker-compose logs --since 24h app

# Filtrar logs por nivel
docker-compose logs app | grep ERROR
```

### Métricas

```bash
# Uso de recursos
docker stats api-usuarios

# Inspeccionar contenedor
docker inspect api-usuarios
```

## 🛠️ Mantenimiento

### Actualizar Imagen

```bash
# Construir nueva versión
docker build -t api-usuarios-nextjs:v2.0.0 .

# Detener contenedor actual
docker stop api-usuarios
docker rm api-usuarios

# Iniciar nueva versión
docker run -d --name api-usuarios \
  -p 3000:3000 \
  api-usuarios-nextjs:v2.0.0
```

### Backup de Datos

```bash
# Crear backup
docker exec api-usuarios tar czf /tmp/backup.tar.gz /app/data
docker cp api-usuarios:/tmp/backup.tar.gz ./backup-$(date +%Y%m%d).tar.gz

# Restaurar backup
docker cp ./backup-20250618.tar.gz api-usuarios:/tmp/backup.tar.gz
docker exec api-usuarios tar xzf /tmp/backup.tar.gz -C /
```

### Limpieza

```bash
# Limpiar imágenes no utilizadas
docker image prune -f

# Limpiar contenedores detenidos
docker container prune -f

# Limpiar volúmenes no utilizados
docker volume prune -f

# Limpiar todo (cuidado!)
docker system prune -a
```

## 🚨 Solución de Problemas

### Problemas Comunes

#### 1. Contenedor no inicia
```bash
# Ver logs de error
docker-compose logs app

# Verificar variables de entorno
docker exec api-usuarios env

# Verificar archivos
docker exec api-usuarios ls -la /app
```

#### 2. Problemas de base de datos
```bash
# Verificar archivo de base de datos
docker exec api-usuarios ls -la /app/data

# Verificar permisos
docker exec api-usuarios ls -la /app/data/dev.db

# Reconstruir base de datos
docker exec api-usuarios npx prisma db push
```

#### 3. Problemas de red
```bash
# Verificar red Docker
docker network ls

# Verificar conectividad
docker exec api-usuarios curl -f http://localhost:3000

# Verificar puertos
docker port api-usuarios
```

#### 4. Problemas de permisos
```bash
# Verificar usuario dentro del contenedor
docker exec api-usuarios whoami

# Verificar permisos de archivos
docker exec api-usuarios ls -la /app/data

# Corregir permisos
docker exec api-usuarios chown -R node:node /app/data
```

### Debug Avanzado

```bash
# Entrar al contenedor en modo interactivo
docker exec -it api-usuarios sh

# Verificar procesos
docker exec api-usuarios ps aux

# Verificar uso de disco
docker exec api-usuarios df -h

# Verificar memoria
docker exec api-usuarios free -m

# Verificar red
docker exec api-usuarios netstat -tlnp
```

## 📊 Escalabilidad

### Escalado Horizontal

```bash
# Escalar a múltiples instancias
docker-compose up -d --scale app=3

# Verificar instancias
docker-compose ps

# Configurar balanceador de carga (nginx)
version: '3.8'
services:
  app:
    build: .
    deploy:
      replicas: 3
    environment:
      - NODE_ENV=production
  
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - app
```

### Configuración de Producción

```yaml
version: '3.8'

services:
  app:
    build: .
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '1.0'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
    environment:
      - NODE_ENV=production
      - DATABASE_URL=file:./data/dev.db
      - JWT_SECRET=${JWT_SECRET}
      - NEXTAUTH_SECRET=${NEXTAUTH_SECRET}
    volumes:
      - ./data:/app/data
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped
```

## 🔒 Seguridad

### Mejoras de Seguridad

1. **Usuario no root**
   ```dockerfile
   # Agregar al Dockerfile
   RUN addgroup -g 1001 -S nodejs
   RUN adduser -S nextjs -u 1001
   USER nextjs
   ```

2. **Multi-stage build**
   ```dockerfile
   # Ya implementado en el Dockerfile
   FROM node:18-alpine AS builder
   # ... construcción
   FROM node:18-alpine AS runner
   # ... producción
   ```

3. **Escaneo de vulnerabilidades**
   ```bash
   # Escanear imagen
   docker scan api-usuarios-nextjs:latest
   
   # Usar Snyk
   npm install -g snyk
   snyk test --docker api-usuarios-nextjs:latest
   ```

4. **Secretos seguros**
   ```bash
   # Usar Docker secrets
   echo "your-jwt-secret" | docker secret create jwt_secret -
   echo "your-nextauth-secret" | docker secret create nextauth_secret -
   
   # En docker-compose.yml
   secrets:
     - jwt_secret
     - nextauth_secret
   ```

## 📈 Monitoreo y Logging

### Configuración de Logging

```yaml
# En docker-compose.yml
services:
  app:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

### Monitoreo con Prometheus

```yaml
# docker-compose.monitoring.yml
version: '3.8'

services:
  prometheus:
    image: prom/prometheus
    ports:
      - "9090:9090"
    volumes:
      - ./prometheus.yml:/etc/prometheus/prometheus.yml

  grafana:
    image: grafana/grafana
    ports:
      - "3001:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana-storage:/var/lib/grafana

volumes:
  grafana-storage:
```

---

**Última Actualización:** 2025-06-18  
**Versión:** 1.0.0