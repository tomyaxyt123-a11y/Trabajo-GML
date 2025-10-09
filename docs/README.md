# API de Usuarios con Next.js - Proyecto DevOps

## 📋 Información del Proyecto

**Nombre del Proyecto:** API de Usuarios con Next.js  
**Descripción:** API REST para gestionar usuarios con operaciones CRUD, implementada con Next.js 15, TypeScript y SQLite.  
**Equipo de Trabajo:** Equipo de Ejemplo  
**Fecha de Inicio:** 2025-06-18  
**Fecha Estimada de Finalización:** 2025-07-18  

## 🏗️ Arquitectura del Sistema

### Tecnologías Utilizadas

- **Frontend Framework:** Next.js 15 con App Router
- **Lenguaje:** TypeScript 5
- **Base de Datos:** SQLite con Prisma ORM
- **Autenticación:** JWT (JSON Web Tokens)
- **Estilos:** Tailwind CSS con shadcn/ui
- **Contenerización:** Docker
- **CI/CD:** GitHub Actions

### Estructura del Proyecto

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # Endpoints de la API
│   │   ├── auth/                 # Endpoints de autenticación
│   │   │   ├── login/           # POST /api/auth/login
│   │   │   └── me/              # GET /api/auth/me
│   │   └── users/               # Endpoints de usuarios
│   │       ├── route.ts         # GET /api/users, POST /api/users
│   │       └── [id]/           # Endpoints individuales
│   │           ├── route.ts     # GET, PUT, DELETE
│   │           ├── change-password/
│   │           ├── activate/
│   │           └── deactivate/
│   └── page.tsx                 # Página principal de prueba
├── lib/                         # Librerías y utilidades
│   ├── db/                      # Configuración de Prisma
│   ├── dto/                     # Data Transfer Objects
│   ├── middleware/              # Middleware de autenticación
│   └── services/                # Lógica de negocio
├── components/                  # Componentes UI
└── hooks/                       # Custom hooks
```

## 🚀 Funcionalidades

### Autenticación
- Login con JWT
- Verificación de token
- Protección de rutas
- Roles de usuario (Admin, User, Moderator)

### Gestión de Usuarios
- Crear usuarios
- Leer usuarios (individual y listado paginado)
- Actualizar usuarios
- Eliminar usuarios
- Activar/Desactivar usuarios
- Cambiar contraseña

### Seguridad
- Hashing de contraseñas con bcrypt
- Validación de datos de entrada
- Autorización por roles
- Protección contra inyección SQL

## 📊 Diagramas UML

Los diagramas UML están disponibles en la carpeta `docs/diagrams/`:

- [Diagrama de Casos de Uso](./diagrams/use-case-diagram.md)
- [Diagrama de Clases](./diagrams/class-diagram.md)
- [Diagrama de Secuencia](./diagrams/sequence-diagram.md)
- [Diagrama de Despliegue](./diagrams/deployment-diagram.md)

## 🔧 Instalación y Configuración

### Requisitos Previos
- Node.js 18+
- npm o yarn
- Git

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd api-usuarios-nextjs
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   Editar el archivo `.env` con las siguientes variables:
   ```env
   DATABASE_URL=file:./dev.db
   JWT_SECRET=tu-secreto-jwt-muy-seguro
   NEXTAUTH_SECRET=tu-secreto-nextauth
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Inicializar base de datos**
   ```bash
   npm run db:push
   npm run db:seed
   ```

5. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

La aplicación estará disponible en `http://localhost:3000`

## 📚 API Reference

### Endpoints de Autenticación

#### POST /api/auth/login
Inicia sesión y devuelve un token JWT.

**Request Body:**
```json
{
  "email": "admin@ejemplo.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "user": {
    "id": "clx123...",
    "email": "admin@ejemplo.com",
    "firstName": "Administrador",
    "lastName": "Sistema",
    "role": "ADMIN",
    "isActive": true,
    "createdAt": "2025-06-18T00:00:00.000Z",
    "updatedAt": "2025-06-18T00:00:00.000Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### GET /api/auth/me
Obtiene el perfil del usuario autenticado.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "clx123...",
  "email": "admin@ejemplo.com",
  "firstName": "Administrador",
  "lastName": "Sistema",
  "role": "ADMIN",
  "isActive": true,
  "createdAt": "2025-06-18T00:00:00.000Z",
  "updatedAt": "2025-06-18T00:00:00.000Z"
}
```

### Endpoints de Usuarios

#### GET /api/users
Obtiene lista paginada de usuarios (solo admin).

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Límite de resultados por página (default: 10)
- `sortBy` (opcional): Campo para ordenar (default: createdAt)
- `sortOrder` (opcional): Dirección de ordenamiento (asc/desc, default: desc)

**Response:**
```json
{
  "users": [
    {
      "id": "clx123...",
      "email": "admin@ejemplo.com",
      "firstName": "Administrador",
      "lastName": "Sistema",
      "role": "ADMIN",
      "isActive": true,
      "createdAt": "2025-06-18T00:00:00.000Z",
      "updatedAt": "2025-06-18T00:00:00.000Z"
    }
  ],
  "total": 8,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

#### POST /api/users
Crea un nuevo usuario (solo admin).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "nuevo@ejemplo.com",
  "password": "contraseña123",
  "firstName": "Nombre",
  "lastName": "Apellido",
  "role": "USER"
}
```

**Response:**
```json
{
  "id": "clx456...",
  "email": "nuevo@ejemplo.com",
  "firstName": "Nombre",
  "lastName": "Apellido",
  "role": "USER",
  "isActive": true,
  "createdAt": "2025-06-18T00:00:00.000Z",
  "updatedAt": "2025-06-18T00:00:00.000Z"
}
```

#### GET /api/users/[id]
Obtiene un usuario por ID.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "clx123...",
  "email": "admin@ejemplo.com",
  "firstName": "Administrador",
  "lastName": "Sistema",
  "role": "ADMIN",
  "isActive": true,
  "createdAt": "2025-06-18T00:00:00.000Z",
  "updatedAt": "2025-06-18T00:00:00.000Z"
}
```

#### PUT /api/users/[id]
Actualiza un usuario.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "actualizado@ejemplo.com",
  "firstName": "Nombre Actualizado",
  "lastName": "Apellido Actualizado"
}
```

**Response:**
```json
{
  "id": "clx123...",
  "email": "actualizado@ejemplo.com",
  "firstName": "Nombre Actualizado",
  "lastName": "Apellido Actualizado",
  "role": "ADMIN",
  "isActive": true,
  "createdAt": "2025-06-18T00:00:00.000Z",
  "updatedAt": "2025-06-18T00:00:00.000Z"
}
```

#### DELETE /api/users/[id]
Elimina un usuario.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `204 No Content`

#### POST /api/users/[id]/change-password
Cambia la contraseña de un usuario.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "currentPassword": "contraseña_actual",
  "newPassword": "nueva_contraseña123"
}
```

**Response:**
```json
{
  "message": "Password changed successfully"
}
```

#### POST /api/users/[id]/activate
Activa un usuario (solo admin).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "clx123...",
  "email": "usuario@ejemplo.com",
  "firstName": "Usuario",
  "lastName": "Ejemplo",
  "role": "USER",
  "isActive": true,
  "createdAt": "2025-06-18T00:00:00.000Z",
  "updatedAt": "2025-06-18T00:00:00.000Z"
}
```

#### POST /api/users/[id]/deactivate
Desactiva un usuario (solo admin).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "clx123...",
  "email": "usuario@ejemplo.com",
  "firstName": "Usuario",
  "lastName": "Ejemplo",
  "role": "USER",
  "isActive": false,
  "createdAt": "2025-06-18T00:00:00.000Z",
  "updatedAt": "2025-06-18T00:00:00.000Z"
}
```

## 🧪 Testing

### Datos de Prueba

El proyecto incluye datos de prueba que se pueden cargar con:
```bash
npm run db:seed
```

**Usuarios de prueba:**
- Admin: `admin@ejemplo.com` / `admin123`
- Usuario: `usuario@ejemplo.com` / `usuario123`
- Moderador: `moderador@ejemplo.com` / `moderador123`
- Juan (inactivo): `juan.perez@ejemplo.com` / `juan123`
- María: `maria.garcia@ejemplo.com` / `maria123`
- Carlos: `carlos.lopez@ejemplo.com` / `carlos123`
- Ana: `ana.martinez@ejemplo.com` / `ana123`
- Luis: `luis.rodriguez@ejemplo.com` / `luis123`

### Pruebas Manuales

La aplicación incluye una interfaz de prueba en `http://localhost:3000` que permite:
- Iniciar sesión con diferentes usuarios
- Registrar nuevos usuarios
- Ver lista de usuarios (solo admin)
- Ver perfil del usuario actual
- Probar todos los endpoints de la API

## 🐳 Docker

### Construir Imagen
```bash
docker build -t api-usuarios-nextjs .
```

### Ejecutar Contenedor
```bash
docker run -p 3000:3000 --env-file .env api-usuarios-nextjs
```

### Docker Compose
```bash
docker-compose up -d
```

## 🔄 CI/CD

### GitHub Actions

El proyecto incluye configuración de GitHub Actions para:

1. **Pruebas Automáticas:** Se ejecutan en cada push y pull request
2. **Build de Docker:** Construye la imagen Docker
3. **Despliegue Automático:** Despliega en producción cuando se mergea a main

### Flujo de CI/CD

1. **Developer** hace push a rama feature
2. **GitHub Actions** ejecuta pruebas y linting
3. **Developer** crea Pull Request
4. **GitHub Actions** ejecuta pruebas nuevamente
5. **Reviewer** aprueba el PR
6. **Developer** mergea a main
7. **GitHub Actions** construye y despliega a producción

## 📈 Monitoreo

### Logs
Los logs están disponibles en:
- Consola del servidor
- Docker logs
- GitHub Actions logs

### Métricas
- Tiempos de respuesta de la API
- Tasa de errores
- Uso de recursos del servidor

## 🔒 Seguridad

### Medidas de Seguridad Implementadas

1. **Autenticación JWT:** Tokens firmados con clave secreta
2. **Hashing de Contraseñas:** bcrypt con salt rounds
3. **Validación de Entrada:** DTOs con validación estricta
4. **Autorización por Roles:** Control de acceso basado en roles
5. **HTTPS:** Configuración para producción
6. **CORS:** Configuración restrictiva
7. **Rate Limiting:** Protección contra ataques de fuerza bruta

### Buenas Prácticas

- Nunca exponer contraseñas en logs
- Usar variables de entorno para datos sensibles
- Validar todos los datos de entrada
- Implementar manejo adecuado de errores
- Mantener dependencias actualizadas

## 🚨 Manejo de Errores

### Códigos de Error

- **400 Bad Request:** Datos de entrada inválidos
- **401 Unauthorized:** No autenticado o token inválido
- **403 Forbidden:** No tiene permisos para la acción
- **404 Not Found:** Recurso no encontrado
- **409 Conflict:** Conflicto (ej: email duplicado)
- **422 Unprocessable Entity:** Error de validación
- **500 Internal Server Error:** Error del servidor

### Formato de Respuesta de Error

```json
{
  "error": "Mensaje descriptivo del error"
}
```

## 📝 Desarrollo

### Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Iniciar servidor de desarrollo
npm run build            # Construir para producción
npm run start            # Iniciar servidor de producción
npm run lint             # Ejecutar ESLint

# Base de datos
npm run db:push          # Sincronizar esquema con BD
npm run db:seed          # Poblar BD con datos de prueba
npm run db:studio        # Abrir Prisma Studio
npm run db:reset         # Limpiar y repoblar BD
```

### Convenciones de Código

- **TypeScript:** Tipado estricto
- **ESLint:** Configuración con reglas de Next.js
- **Nomenclatura:** camelCase para variables, PascalCase para clases
- **Comentarios:** Documentar funciones complejas
- **Imports:** Organizar y agrupar imports

## 🤝 Contribución

### Flujo de Trabajo

1. **Fork** el repositorio
2. **Crear** rama feature/tu-feature
3. **Hacer** cambios y commits
4. **Push** a tu rama
5. **Crear** Pull Request

### Requisitos para Pull Requests

- Tests pasando
- Código lintado
- Documentación actualizada
- Mensajes de commits claros

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Contacto

- **Email:** equipo@ejemplo.com
- **Issues:** [GitHub Issues](https://github.com/tu-repo/issues)
- **Discusiones:** [GitHub Discussions](https://github.com/tu-repo/discussions)

## 🎯 Roadmap

### Versión 1.1 (Próxima)
- [ ] Implementar refresh tokens
- [ ] Añadir sistema de auditoría
- [ ] Mejorar documentación con Swagger/OpenAPI
- [ ] Añadir tests unitarios y de integración

### Versión 1.2 (Futura)
- [ ] Implementar OAuth2
- [ ] Añadir sistema de notificaciones
- [ ] Implementar cache con Redis
- [ ] Añadir internacionalización

### Versión 2.0 (Largo plazo)
- [ ] Microservicios
- [ ] GraphQL API
- [ ] Machine Learning para detección de anomalías
- [ ] Dashboard de analytics

---

**Última Actualización:** 2025-06-18  
**Versión:** 1.0.0