# Diagrama de Clases - API de Usuarios

## 📋 Descripción General
El diagrama de clases muestra la estructura estática del sistema, incluyendo las entidades principales, sus atributos, métodos y relaciones.

## 🖼️ Diagrama Visual

![Class Diagram](./class-diagram.png)

## 🏗️ Clases Principales

### 1. User (Entidad Principal)
```typescript
class User {
  +id: string
  +email: string
  +password: string
  +firstName: string
  +lastName: string
  +role: UserRole
  +isActive: boolean
  +createdAt: Date
  +updatedAt: Date
  +lastLoginAt: Date
  
  +validate(): boolean
  +hashPassword(): void
  +verifyPassword(password: string): boolean
  +toJSON(): UserDTO
  +updateProfile(data: UpdateUserDTO): void
  +deactivate(): void
  +activate(): void
}
```

### 2. UserRole (Enumeración)
```typescript
enum UserRole {
  ADMIN = "admin"
  USER = "user"
  MODERATOR = "moderator"
}
```

### 3. UserService (Servicio de Lógica de Negocio)
```typescript
class UserService {
  -userRepository: IUserRepository
  -passwordService: IPasswordService
  -logger: ILogger
  
  +createUser(data: CreateUserDTO): Promise<User>
  +getUserById(id: string): Promise<User | null>
  +getUserByEmail(email: string): Promise<User | null>
  +getAllUsers(pagination: PaginationDTO): Promise<User[]>
  +updateUser(id: string, data: UpdateUserDTO): Promise<User>
  +deleteUser(id: string): Promise<void>
  +authenticateUser(email: string, password: string): Promise<User | null>
  +changePassword(id: string, oldPassword: string, newPassword: string): Promise<void>
}
```

### 4. IUserRepository (Interfaz de Repositorio)
```typescript
interface IUserRepository {
  +create(data: CreateUserDTO): Promise<User>
  +findById(id: string): Promise<User | null>
  +findByEmail(email: string): Promise<User | null>
  +findAll(pagination: PaginationDTO): Promise<User[]>
  +update(id: string, data: UpdateUserDTO): Promise<User>
  +delete(id: string): Promise<void>
  +existsByEmail(email: string): Promise<boolean>
}
```

### 5. PrismaUserRepository (Implementación del Repositorio)
```typescript
class PrismaUserRepository implements IUserRepository {
  -prisma: PrismaClient
  
  +create(data: CreateUserDTO): Promise<User>
  +findById(id: string): Promise<User | null>
  +findByEmail(email: string): Promise<User | null>
  +findAll(pagination: PaginationDTO): Promise<User[]>
  +update(id: string, data: UpdateUserDTO): Promise<User>
  +delete(id: string): Promise<void>
  +existsByEmail(email: string): Promise<boolean>
}
```

### 6. UserController (Controlador API)
```typescript
class UserController {
  -userService: UserService
  
  +createUser(req: Request, res: Response): Promise<void>
  +getUserById(req: Request, res: Response): Promise<void>
  +getAllUsers(req: Request, res: Response): Promise<void>
  +updateUser(req: Request, res: Response): Promise<void>
  +deleteUser(req: Request, res: Response): Promise<void>
  +authenticate(req: Request, res: Response): Promise<void>
  +getProfile(req: Request, res: Response): Promise<void>
  +updateProfile(req: Request, res: Response): Promise<void>
}
```

### 7. DTOs (Data Transfer Objects)

#### CreateUserDTO
```typescript
class CreateUserDTO {
  +email: string
  +password: string
  +firstName: string
  +lastName: string
  +role: UserRole
  
  +validate(): boolean
}
```

#### UpdateUserDTO
```typescript
class UpdateUserDTO {
  +email?: string
  +firstName?: string
  +lastName?: string
  +role?: UserRole
  +isActive?: boolean
  
  +validate(): boolean
}
```

#### UserDTO
```typescript
class UserDTO {
  +id: string
  +email: string
  +firstName: string
  +lastName: string
  +role: UserRole
  +isActive: boolean
  +createdAt: Date
  +updatedAt: Date
}
```

#### PaginationDTO
```typescript
class PaginationDTO {
  +page: number
  +limit: number
  +sortBy?: string
  +sortOrder?: 'asc' | 'desc'
}
```

### 8. Middleware (Clases de Soporte)

#### AuthMiddleware
```typescript
class AuthMiddleware {
  -jwtService: JWTService
  
  +authenticate(req: Request, res: Response, next: NextFunction): Promise<void>
  +authorize(roles: UserRole[]): (req: Request, res: Response, next: NextFunction) => Promise<void>
}
```

#### ValidationMiddleware
```typescript
class ValidationMiddleware {
  +validate(dto: ClassConstructor): (req: Request, res: Response, next: NextFunction) => Promise<void>
}
```

#### ErrorMiddleware
```typescript
class ErrorMiddleware {
  +handleError(err: Error, req: Request, res: Response, next: NextFunction): void
}
```

## 📊 Diagrama Visual (Mermaid)

```mermaid
classDiagram
    class User {
        +id: string
        +email: string
        +password: string
        +firstName: string
        +lastName: string
        +role: UserRole
        +isActive: boolean
        +createdAt: Date
        +updatedAt: Date
        +lastLoginAt: Date
        +validate(): boolean
        +hashPassword(): void
        +verifyPassword(password: string): boolean
        +toJSON(): UserDTO
        +updateProfile(data: UpdateUserDTO): void
        +deactivate(): void
        +activate(): void
    }
    
    class UserRole {
        <<enumeration>>
        ADMIN
        USER
        MODERATOR
    }
    
    class UserService {
        -userRepository: IUserRepository
        -passwordService: IPasswordService
        -logger: ILogger
        +createUser(data: CreateUserDTO): Promise~User~
        +getUserById(id: string): Promise~User or null~
        +getUserByEmail(email: string): Promise~User or null~
        +getAllUsers(pagination: PaginationDTO): Promise~User[]~
        +updateUser(id: string, data: UpdateUserDTO): Promise~User~
        +deleteUser(id: string): Promise~void~
        +authenticateUser(email: string, password: string): Promise~User or null~
        +changePassword(id: string, oldPassword: string, newPassword: string): Promise~void~
    }
    
    class IUserRepository {
        <<interface>>
        +create(data: CreateUserDTO): Promise~User~
        +findById(id: string): Promise~User or null~
        +findByEmail(email: string): Promise~User or null~
        +findAll(pagination: PaginationDTO): Promise~User[]~
        +update(id: string, data: UpdateUserDTO): Promise~User~
        +delete(id: string): Promise~void~
        +existsByEmail(email: string): Promise~boolean~
    }
    
    class PrismaUserRepository {
        -prisma: PrismaClient
        +create(data: CreateUserDTO): Promise~User~
        +findById(id: string): Promise~User or null~
        +findByEmail(email: string): Promise~User or null~
        +findAll(pagination: PaginationDTO): Promise~User[]~
        +update(id: string, data: UpdateUserDTO): Promise~User~
        +delete(id: string): Promise~void~
        +existsByEmail(email: string): Promise~boolean~
    }
    
    class UserController {
        -userService: UserService
        +createUser(req: Request, res: Response): Promise~void~
        +getUserById(req: Request, res: Response): Promise~void~
        +getAllUsers(req: Request, res: Response): Promise~void~
        +updateUser(req: Request, res: Response): Promise~void~
        +deleteUser(req: Request, res: Response): Promise~void~
        +authenticate(req: Request, res: Response): Promise~void~
        +getProfile(req: Request, res: Response): Promise~void~
        +updateProfile(req: Request, res: Response): Promise~void~
    }
    
    class CreateUserDTO {
        +email: string
        +password: string
        +firstName: string
        +lastName: string
        +role: UserRole
        +validate(): boolean
    }
    
    class UpdateUserDTO {
        +email?: string
        +firstName?: string
        +lastName?: string
        +role?: UserRole
        +isActive?: boolean
        +validate(): boolean
    }
    
    class UserDTO {
        +id: string
        +email: string
        +firstName: string
        +lastName: string
        +role: UserRole
        +isActive: boolean
        +createdAt: Date
        +updatedAt: Date
    }
    
    class PaginationDTO {
        +page: number
        +limit: number
        +sortBy?: string
        +sortOrder?: 'asc' or 'desc'
    }
    
    class AuthMiddleware {
        -jwtService: JWTService
        +authenticate(req: Request, res: Response, next: NextFunction): Promise~void~
        +authorize(roles: UserRole[]): Function
    }
    
    class ValidationMiddleware {
        +validate(dto: ClassConstructor): Function
    }
    
    class ErrorMiddleware {
        +handleError(err: Error, req: Request, res: Response, next: NextFunction): void
    }
    
    User --> UserRole
    UserService --> IUserRepository
    PrismaUserRepository --> IUserRepository
    UserService --> CreateUserDTO
    UserService --> UpdateUserDTO
    UserService --> UserDTO
    UserService --> PaginationDTO
    UserController --> UserService
    User --> UserDTO
    UserController --> CreateUserDTO
    UserController --> UpdateUserDTO
    AuthMiddleware --> UserRole
    ValidationMiddleware --> CreateUserDTO
    ValidationMiddleware --> UpdateUserDTO
```

## 🔗 Explicación de Relaciones

### Herencia e Implementación
- `PrismaUserRepository` implementa la interfaz `IUserRepository`
- `User` utiliza la enumeración `UserRole` para definir el tipo de rol

### Dependencias
- `UserService` depende de `IUserRepository` para el acceso a datos
- `UserController` depende de `UserService` para la lógica de negocio
- `UserService` utiliza varios DTOs para la transferencia de datos
- Los middleware utilizan las clases de DTO para validación

### Composición
- `User` contiene un atributo `role` de tipo `UserRole`
- `UserService` contiene instancias de `IUserRepository`, `IPasswordService` y `ILogger`

## 🎯 Patrones de Diseño Utilizados

1. **Repository Pattern**: Abstrae el acceso a datos a través de `IUserRepository`
2. **DTO Pattern**: Separa los datos de entrada/salida de las entidades del dominio
3. **Dependency Injection**: Las clases reciben sus dependencias a través del constructor
4. **Middleware Pattern**: Separa las preocupaciones transversales como autenticación y validación
5. **Service Layer Pattern**: Separa la lógica de negocio del controlador y el repositorio

## 🔗 Enlaces a Otros Diagramas

- [Diagrama de Casos de Uso](./use-case-diagram.md)
- [Diagrama de Secuencia](./sequence-diagram.md)
- [Diagrama de Despliegue](./deployment-diagram.md)
- [Volver a Documentación Principal](../README.md)