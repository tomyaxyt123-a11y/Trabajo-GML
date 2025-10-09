# Diagrama de Secuencia - API de Usuarios

## 📋 Descripción General
El diagrama de secuencia muestra la interacción entre diferentes componentes del sistema a lo largo del tiempo para los casos de uso principales.

## 🖼️ Diagramas Visuales

### Autenticación de Usuario
![Sequence Diagram - Authentication](./sequence-diagram-auth.png)

### Creación de Usuario
![Sequence Diagram - Create User](./sequence-diagram-create.png)

## 🔄 Secuencias Principales

### 1. Secuencia: Crear Usuario

#### Descripción
Muestra el flujo completo para crear un nuevo usuario en el sistema.

#### Diagrama Visual (Mermaid)
```mermaid
sequenceDiagram
    participant Client
    participant UserController
    participant AuthMiddleware
    participant ValidationMiddleware
    participant UserService
    participant IUserRepository
    participant Database
    participant Logger

    Client->>UserController: POST /api/users (CreateUserDTO)
    UserController->>AuthMiddleware: authenticate()
    AuthMiddleware->>AuthMiddleware: verifyJWT()
    AuthMiddleware-->>UserController: User authenticated
    UserController->>ValidationMiddleware: validate(CreateUserDTO)
    ValidationMiddleware->>ValidationMiddleware: validateFields()
    ValidationMiddleware-->>UserController: DTO valid
    UserController->>UserService: createUser(CreateUserDTO)
    UserService->>IUserRepository: existsByEmail(email)
    IUserRepository->>Database: SELECT COUNT(*) FROM users WHERE email = ?
    Database-->>IUserRepository: Count result
    IUserRepository-->>UserService: exists boolean
    alt Email already exists
        UserService->>Logger: error("Email already exists")
        UserService-->>UserController: throw ConflictException
        UserController-->>Client: 409 Conflict
    else Email available
        UserService->>IUserRepository: create(CreateUserDTO)
        IUserRepository->>Database: INSERT INTO users (...)
        Database-->>IUserRepository: Created user
        IUserRepository-->>UserService: User entity
        UserService->>Logger: info("User created successfully")
        UserService-->>UserController: UserDTO
        UserController-->>Client: 201 Created (UserDTO)
    end
```

### 2. Secuencia: Autenticar Usuario

#### Descripción
Muestra el flujo de autenticación de un usuario en el sistema.

#### Diagrama Visual (Mermaid)
```mermaid
sequenceDiagram
    participant Client
    participant AuthController
    participant UserService
    participant IUserRepository
    participant Database
    participant JWTService
    participant Logger

    Client->>AuthController: POST /api/auth/login (email, password)
    AuthController->>UserService: authenticateUser(email, password)
    UserService->>IUserRepository: findByEmail(email)
    IUserRepository->>Database: SELECT * FROM users WHERE email = ?
    Database-->>IUserRepository: User or null
    IUserRepository-->>UserService: User entity or null
    alt User not found
        UserService->>Logger: warn("Authentication failed: User not found")
        UserService-->>AuthController: throw UnauthorizedException
        AuthController-->>Client: 401 Unauthorized
    else User found
        UserService->>User: verifyPassword(password)
        alt Password invalid
            UserService->>Logger: warn("Authentication failed: Invalid password")
            UserService-->>AuthController: throw UnauthorizedException
            AuthController-->>Client: 401 Unauthorized
        else Password valid
            UserService->>User: updateLastLogin()
            UserService->>IUserRepository: update(id, { lastLoginAt: now })
            IUserRepository->>Database: UPDATE users SET last_login_at = ?
            Database-->>IUserRepository: Updated user
            IUserRepository-->>UserService: Updated user
            UserService->>JWTService: generateToken(user)
            JWTService-->>UserService: JWT token
            UserService->>Logger: info("User authenticated successfully")
            UserService-->>AuthController: { user: UserDTO, token: string }
            AuthController-->>Client: 200 OK ({ user, token })
        end
    end
```

### 3. Secuencia: Obtener Usuario por ID

#### Descripción
Muestra el flujo para obtener la información de un usuario específico.

#### Diagrama Visual (Mermaid)
```mermaid
sequenceDiagram
    participant Client
    participant UserController
    participant AuthMiddleware
    participant UserService
    participant IUserRepository
    participant Database
    participant Logger

    Client->>UserController: GET /api/users/:id
    UserController->>AuthMiddleware: authenticate()
    AuthMiddleware->>AuthMiddleware: verifyJWT()
    AuthMiddleware-->>UserController: User authenticated
    UserController->>AuthMiddleware: authorize([ADMIN, USER])
    AuthMiddleware->>AuthMiddleware: checkPermissions()
    AuthMiddleware-->>UserController: Authorized
    UserController->>UserService: getUserById(id)
    UserService->>IUserRepository: findById(id)
    IUserRepository->>Database: SELECT * FROM users WHERE id = ?
    Database-->>IUserRepository: User or null
    IUserRepository-->>UserService: User entity or null
    alt User not found
        UserService->>Logger: warn("User not found")
        UserService-->>UserController: throw NotFoundException
        UserController-->>Client: 404 Not Found
    else User found
        UserService->>Logger: info("User retrieved successfully")
        UserService-->>UserController: UserDTO
        UserController-->>Client: 200 OK (UserDTO)
    end
```

### 4. Secuencia: Actualizar Usuario

#### Descripción
Muestra el flujo para actualizar la información de un usuario existente.

#### Diagrama Visual (Mermaid)
```mermaid
sequenceDiagram
    participant Client
    participant UserController
    participant AuthMiddleware
    participant ValidationMiddleware
    participant UserService
    participant IUserRepository
    participant Database
    participant Logger

    Client->>UserController: PUT /api/users/:id (UpdateUserDTO)
    UserController->>AuthMiddleware: authenticate()
    AuthMiddleware->>AuthMiddleware: verifyJWT()
    AuthMiddleware-->>UserController: User authenticated
    UserController->>AuthMiddleware: authorize([ADMIN, USER])
    AuthMiddleware->>AuthMiddleware: checkOwnershipOrAdmin()
    AuthMiddleware-->>UserController: Authorized
    UserController->>ValidationMiddleware: validate(UpdateUserDTO)
    ValidationMiddleware->>ValidationMiddleware: validateFields()
    ValidationMiddleware-->>UserController: DTO valid
    UserController->>UserService: updateUser(id, UpdateUserDTO)
    UserService->>IUserRepository: findById(id)
    IUserRepository->>Database: SELECT * FROM users WHERE id = ?
    Database-->>IUserRepository: User or null
    IUserRepository-->>UserService: User entity or null
    alt User not found
        UserService->>Logger: warn("User not found for update")
        UserService-->>UserController: throw NotFoundException
        UserController-->>Client: 404 Not Found
    else User found
        alt Email change requested
            UserService->>IUserRepository: existsByEmail(newEmail)
            IUserRepository->>Database: SELECT COUNT(*) FROM users WHERE email = ? AND id != ?
            Database-->>IUserRepository: Count result
            IUserRepository-->>UserService: exists boolean
            alt Email already exists
                UserService->>Logger: error("Email already exists")
                UserService-->>UserController: throw ConflictException
                UserController-->>Client: 409 Conflict
            else Email available
                UserService->>IUserRepository: update(id, UpdateUserDTO)
                IUserRepository->>Database: UPDATE users SET ... WHERE id = ?
                Database-->>IUserRepository: Updated user
                IUserRepository-->>UserService: Updated user
                UserService->>Logger: info("User updated successfully")
                UserService-->>UserController: UserDTO
                UserController-->>Client: 200 OK (UserDTO)
            end
        else No email change
            UserService->>IUserRepository: update(id, UpdateUserDTO)
            IUserRepository->>Database: UPDATE users SET ... WHERE id = ?
            Database-->>IUserRepository: Updated user
            IUserRepository-->>UserService: Updated user
            UserService->>Logger: info("User updated successfully")
            UserService-->>UserController: UserDTO
            UserController-->>Client: 200 OK (UserDTO)
        end
    end
```

### 5. Secuencia: Eliminar Usuario

#### Descripción
Muestra el flujo para eliminar un usuario del sistema.

#### Diagrama Visual (Mermaid)
```mermaid
sequenceDiagram
    participant Client
    participant UserController
    participant AuthMiddleware
    participant UserService
    participant IUserRepository
    participant Database
    participant Logger

    Client->>UserController: DELETE /api/users/:id
    UserController->>AuthMiddleware: authenticate()
    AuthMiddleware->>AuthMiddleware: verifyJWT()
    AuthMiddleware-->>UserController: User authenticated
    UserController->>AuthMiddleware: authorize([ADMIN, USER])
    AuthMiddleware->>AuthMiddleware: checkOwnershipOrAdmin()
    AuthMiddleware-->>UserController: Authorized
    UserController->>UserService: deleteUser(id)
    UserService->>IUserRepository: findById(id)
    IUserRepository->>Database: SELECT * FROM users WHERE id = ?
    Database-->>IUserRepository: User or null
    IUserRepository-->>UserService: User entity or null
    alt User not found
        UserService->>Logger: warn("User not found for deletion")
        UserService-->>UserController: throw NotFoundException
        UserController-->>Client: 404 Not Found
    else User found
        UserService->>IUserRepository: delete(id)
        IUserRepository->>Database: DELETE FROM users WHERE id = ?
        Database-->>IUserRepository: Delete result
        IUserRepository-->>UserService: void
        UserService->>Logger: info("User deleted successfully")
        UserService-->>UserController: void
        UserController-->>Client: 204 No Content
    end
```

### 6. Secuencia: Obtener Lista de Usuarios (Paginada)

#### Descripción
Muestra el flujo para obtener una lista paginada de usuarios.

#### Diagrama Visual (Mermaid)
```mermaid
sequenceDiagram
    participant Client
    participant UserController
    participant AuthMiddleware
    participant UserService
    participant IUserRepository
    participant Database
    participant Logger

    Client->>UserController: GET /api/users?page=1&limit=10&sortBy=createdAt&sortOrder=desc
    UserController->>AuthMiddleware: authenticate()
    AuthMiddleware->>AuthMiddleware: verifyJWT()
    AuthMiddleware-->>UserController: User authenticated
    UserController->>AuthMiddleware: authorize([ADMIN])
    AuthMiddleware->>AuthMiddleware: checkAdminRole()
    AuthMiddleware-->>UserController: Authorized
    UserController->>UserService: getAllUsers(PaginationDTO)
    UserService->>IUserRepository: findAll(PaginationDTO)
    IUserRepository->>Database: SELECT * FROM users ORDER BY createdAt DESC LIMIT 10 OFFSET 0
    Database-->>IUserRepository: User[]
    IUserRepository-->>UserService: User[]
    UserService->>IUserRepository: count()
    IUserRepository->>Database: SELECT COUNT(*) FROM users
    Database-->>IUserRepository: Total count
    IUserRepository-->>UserService: Total count
    UserService->>Logger: info("Users list retrieved successfully")
    UserService-->>UserController: { users: UserDTO[], total: number, page: number, limit: number }
    UserController-->>Client: 200 OK (Paginated response)
```

## 🎯 Patrones en las Secuencias

### Patrones Comunes

1. **Autenticación**: Todas las operaciones protegidas pasan por el middleware de autenticación
2. **Autorización**: Después de autenticar, se verifica que el usuario tenga los permisos necesarios
3. **Validación**: Los datos de entrada se validan antes de procesar la lógica de negocio
4. **Manejo de Errores**: Cada operación tiene manejo de errores adecuado con logging
5. **Separación de Responsabilidades**: Cada componente tiene una responsabilidad clara

### Flujo Típico

1. **Cliente** envía solicitud al **Controlador**
2. **Controlador** pasa por **Middleware** (autenticación, autorización, validación)
3. **Controlador** llama al **Servicio** con los datos validados
4. **Servicio** interactúa con el **Repositorio** para operaciones de base de datos
5. **Repositorio** ejecuta operaciones en la **Base de Datos**
6. **Servicio** procesa los resultados y registra eventos en el **Logger**
7. **Servicio** devuelve el resultado al **Controlador**
8. **Controlador** formatea la respuesta y la envía al **Cliente**

### Manejo de Errores

- **401 Unauthorized**: Cuando la autenticación falla
- **403 Forbidden**: Cuando la autorización falla
- **404 Not Found**: Cuando el recurso solicitado no existe
- **409 Conflict**: Cuando hay conflictos (como email duplicado)
- **422 Unprocessable Entity**: Cuando la validación de datos falla
- **500 Internal Server Error**: Para errores inesperados del servidor

## 🔗 Enlaces a Otros Diagramas

- [Diagrama de Casos de Uso](./use-case-diagram.md)
- [Diagrama de Clases](./class-diagram.md)
- [Diagrama de Despliegue](./deployment-diagram.md)
- [Volver a Documentación Principal](../README.md)