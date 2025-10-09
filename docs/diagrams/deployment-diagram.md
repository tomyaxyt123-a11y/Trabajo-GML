# Diagrama de Despliegue - API de Usuarios

## 📋 Descripción General
El diagrama de despliegue muestra la arquitectura física del sistema y cómo los componentes se distribuyen en diferentes entornos y servidores.

## 🖼️ Diagrama Visual

![Deployment Diagram](./deployment-diagram.png)

## 🌍 Entornos de Despliegue

### 1. Entorno de Desarrollo (Development)
- **Propósito**: Desarrollo local y pruebas iniciales
- **Características**: Hot reload, SQLite local, logs en consola
- **Acceso**: Localhost, sin balanceo de carga

### 2. Entorno de Staging (Preproducción)
- **Propósito**: Pruebas de integración y preproducción
- **Características**: Similar a producción, datos de prueba
- **Acceso**: Restringido, monitoreo básico

### 3. Entorno de Producción (Production)
- **Propósito**: Servicio a usuarios finales
- **Características**: Alta disponibilidad, monitoreo completo, backups
- **Acceso**: Público, CDN, balanceo de carga

## 🏗️ Componentes Físicos

### 1. Cliente (Client)
```mermaid
graph TD
    A[Cliente Web] --> B[Navegador Web]
    A --> C[Aplicación Móvil]
    A --> D[Cliente API]
    
    classDef client fill:#e3f2fd,stroke:#1976d2,stroke-width:2px;
    class A,B,C,D client;
```

### 2. Capa de Balanceo de Carga (Load Balancer)
```mermaid
graph TD
    E[Load Balancer] --> F[Nginx]
    E --> G[Cloudflare]
    
    classDef loadbalancer fill:#fff3e0,stroke:#f57c00,stroke-width:2px;
    class E,F,G loadbalancer;
```

### 3. Servidores de Aplicación (Application Servers)
```mermaid
graph TD
    H[Servidor de Aplicación] --> I[Node.js/Next.js]
    H --> J[Docker Container]
    H --> K[PM2 Process Manager]
    
    classDef server fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    class H,I,J,K server;
```

### 4. Base de Datos (Database)
```mermaid
graph TD
    L[Base de Datos] --> M[SQLite]
    L --> N[Archivo de Base de Datos]
    L --> O[Backup Storage]
    
    classDef database fill:#e8f5e8,stroke:#388e3c,stroke-width:2px;
    class L,M,N,O database;
```

### 5. Monitoreo y Logging (Monitoring & Logging)
```mermaid
graph TD
    P[Monitoreo] --> Q[Prometheus]
    P --> R[Grafana]
    P --> S[ELK Stack]
    
    classDef monitoring fill:#fce4ec,stroke:#c2185b,stroke-width:2px;
    class P,Q,R,S monitoring;
```

## 📊 Diagrama Completo de Despliegue

```mermaid
graph TB
    subgraph "Cliente"
        A[Aplicación Web]
        B[Aplicación Móvil]
        C[Cliente API]
    end
    
    subgraph "Capa de Red"
        D[Internet]
        E[DNS]
        F[Firewall]
    end
    
    subgraph "Balanceo de Carga"
        G[Nginx Load Balancer]
        H[SSL Termination]
    end
    
    subgraph "Servidores de Aplicación"
        I[Servidor 1]
        J[Servidor 2]
        K[Servidor 3]
        
        I --> L[Docker Container - Next.js App]
        J --> M[Docker Container - Next.js App]
        K --> N[Docker Container - Next.js App]
    end
    
    subgraph "Base de Datos"
        O[SQLite Database]
        P[Database File]
        Q[Backup Storage]
    end
    
    subgraph "Monitoreo y Logging"
        R[Prometheus]
        S[Grafana]
        T[ELK Stack]
    end
    
    subgraph "CI/CD Pipeline"
        U[GitHub Repository]
        V[GitHub Actions]
        W[Docker Registry]
    end
    
    A --> D
    B --> D
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    H --> J
    H --> K
    L --> O
    M --> O
    N --> O
    O --> P
    O --> Q
    I --> R
    J --> R
    K --> R
    R --> S
    R --> T
    U --> V
    V --> W
    W --> I
    W --> J
    W --> K
    
    classDef client fill:#e3f2fd,stroke:#1976d2,stroke-width:2px;
    classDef network fill:#fff3e0,stroke:#f57c00,stroke-width:2px;
    classDef loadbalancer fill:#e8f5e8,stroke:#388e3c,stroke-width:2px;
    classDef server fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    classDef database fill:#fce4ec,stroke:#c2185b,stroke-width:2px;
    classDef monitoring fill:#e1f5fe,stroke:#0277bd,stroke-width:2px;
    classDef cicd fill:#f1f8e9,stroke:#558b2f,stroke-width:2px;
    
    class A,B,C client;
    class D,E,F network;
    class G,H loadbalancer;
    class I,J,K,L,M,N server;
    class O,P,Q database;
    class R,S,T monitoring;
    class U,V,W cicd;
```

## ⚙️ Configuración por Entorno

### 1. Entorno de Desarrollo
```mermaid
graph LR
    subgraph "Desarrollo Local"
        A[Developer Machine]
        B[VS Code]
        C[Node.js]
        D[Docker Desktop]
        E[SQLite Local]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    
    classDef dev fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px;
    class A,B,C,D,E dev;
```

**Características:**
- Base de datos SQLite local
- Hot reload para desarrollo rápido
- Logging en consola
- Sin balanceo de carga
- Docker para consistencia de entorno

### 2. Entorno de Staging
```mermaid
graph TB
    subgraph "Staging Environment"
        A[Load Balancer]
        B[Application Server x1]
        C[Database Server]
        D[Monitoring]
    end
    
    A --> B
    B --> C
    B --> D
    
    classDef staging fill:#fff3e0,stroke:#ef6c00,stroke-width:2px;
    class A,B,C,D staging;
```

**Características:**
- Un servidor de aplicación
- Base de datos SQLite en servidor dedicado
- Monitoreo básico
- Configuración similar a producción
- Datos de prueba

### 3. Entorno de Producción
```mermaid
graph TB
    subgraph "Producción Environment"
        A[Cloudflare CDN]
        B[Nginx Load Balancer]
        C[Application Servers x3]
        D[Database Server]
        E[Backup Server]
        F[Monitoring Stack]
        G[Logging Stack]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    C --> F
    C --> G
    
    classDef prod fill:#ffebee,stroke:#c62828,stroke-width:2px;
    class A,B,C,D,E,F,G prod;
```

**Características:**
- Múltiples servidores de aplicación
- Balanceo de carga con Nginx
- CDN con Cloudflare
- Base de datos optimizada
- Sistema de backups automáticos
- Monitoreo completo
- Logging centralizado

## 🔧 Especificaciones Técnicas

### Servidores de Aplicación
- **CPU**: 2-4 vcores
- **RAM**: 4-8 GB
- **Almacenamiento**: 50 GB SSD
- **Sistema Operativo**: Ubuntu 22.04 LTS
- **Runtime**: Node.js 18+
- **Container**: Docker 24+

### Base de Datos
- **Motor**: SQLite 3
- **Almacenamiento**: SSD
- **Backup**: Diario y semanal
- **Replicación**: No aplicable (SQLite es single-file)

### Red
- **Load Balancer**: Nginx
- **SSL/TLS**: Let's Encrypt
- **CDN**: Cloudflare
- **Firewall**: UFW (Uncomplicated Firewall)

### Monitoreo
- **Métricas**: Prometheus
- **Visualización**: Grafana
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Alertas**: Email y Slack

## 🔄 Pipeline de Despliegue

```mermaid
graph LR
    subgraph "CI/CD Pipeline"
        A[GitHub Push]
        B[GitHub Actions]
        C[Run Tests]
        D[Build Docker Image]
        E[Push to Registry]
        F[Deploy to Staging]
        G[Run Integration Tests]
        H[Manual Approval]
        I[Deploy to Production]
    end
    
    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    
    classDef pipeline fill:#e1f5fe,stroke:#0277bd,stroke-width:2px;
    class A,B,C,D,E,F,G,H,I pipeline;
```

### Etapas del Pipeline

1. **Trigger**: Push a rama main/develop
2. **Build**: Compilación de la aplicación
3. **Test**: Ejecución de pruebas unitarias y de integración
4. **Docker Build**: Creación de imagen Docker
5. **Push**: Subida a Docker Registry
6. **Deploy Staging**: Despliegue en entorno de staging
7. **Integration Tests**: Pruebas de integración en staging
8. **Approval**: Aprobación manual para producción
9. **Deploy Production**: Despliegue en producción

## 🚀 Estrategias de Despliegue

### 1. Blue-Green Deployment
```mermaid
graph TB
    subgraph "Blue-Green Strategy"
        A[Blue Environment]
        B[Green Environment]
        C[Load Balancer]
        D[Database]
    end
    
    C --> A
    C --> B
    A --> D
    B --> D
    
    classDef environment fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px;
    class A,B environment;
    classDef infrastructure fill:#fff3e0,stroke:#ef6c00,stroke-width:2px;
    class C,D infrastructure;
```

### 2. Rolling Deployment
```mermaid
graph TB
    subgraph "Rolling Strategy"
        A[Server 1]
        B[Server 2]
        C[Server 3]
        D[Load Balancer]
    end
    
    D --> A
    D --> B
    D --> C
    
    classDef server fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px;
    class A,B,C server;
    classDef infrastructure fill:#fff3e0,stroke:#ef6c00,stroke-width:2px;
    class D infrastructure;
```

## 🔒 Seguridad de Despliegue

### 1. Seguridad de Red
- Firewall en todos los servidores
- Solo puertos necesarios abiertos (80, 443, 22)
- VPN para acceso administrativo
- SSL/TLS obligatorio

### 2. Seguridad de Aplicación
- Autenticación JWT
- Validación de entrada
- Rate limiting
- CORS configurado
- Headers de seguridad

### 3. Seguridad de Datos
- Encriptación de contraseñas
- Backups encriptados
- Acceso a base de datos restringido
- Auditoría de accesos

## 📈 Escalabilidad

### Horizontal Scaling
- Añadir más servidores de aplicación
- Configurar balanceo de carga
- Auto-scaling basado en métricas

### Vertical Scaling
- Aumentar recursos de servidores existentes
- Optimizar consultas a base de datos
- Implementar caché

### Estrategias de Caché
- Caché en memoria (Redis)
- Caché de consultas
- CDN para assets estáticos
- Browser caching

## 🔗 Enlaces a Otros Diagramas

- [Diagrama de Casos de Uso](./use-case-diagram.md)
- [Diagrama de Clases](./class-diagram.md)
- [Diagrama de Secuencia](./sequence-diagram.md)
- [Volver a Documentación Principal](../README.md)