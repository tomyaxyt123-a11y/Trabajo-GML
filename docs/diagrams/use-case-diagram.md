# Diagrama de Casos de Uso - API de Usuarios

## 📋 Descripción General
El diagrama de casos de uso muestra las funcionalidades principales que ofrece la API de Usuarios y los actores que interactúan con el sistema.

## 🖼️ Diagrama Visual

![Use Case Diagram](./use-case-diagram.png)

## 👥 Actores
- **Administrador**: Usuario con privilegios completos para gestionar todos los usuarios
- **Usuario Regular**: Usuario que puede ver y modificar su propia información
- **Sistema Externo**: Otros servicios que consumen la API

## 🎯 Casos de Uso

### Gestión de Usuarios (Administrador)
- **Crear Usuario**: Permite al administrador crear nuevos usuarios en el sistema
- **Leer Todos los Usuarios**: Obtiene la lista completa de usuarios registrados
- **Leer Usuario por ID**: Obtiene información detallada de un usuario específico
- **Actualizar Usuario**: Modifica la información de un usuario existente
- **Eliminar Usuario**: Elimina un usuario del sistema

### Gestión de Perfil (Usuario Regular)
- **Ver Mi Perfil**: Accede a su propia información de usuario
- **Actualizar Mi Perfil**: Modifica su propia información
- **Eliminar Mi Cuenta**: Elimina su propia cuenta del sistema

### Integración (Sistema Externo)
- **Autenticar Usuario**: Valida las credenciales de un usuario
- **Verificar Permisos**: Comprueba los permisos de un usuario
- **Obtener Datos Básicos**: Accede a información pública de usuarios

## 🔗 Relaciones
- **<<include>>**: El caso de uso "Autenticar Usuario" está incluido en todos los casos que requieren autenticación
- **<<extend>>**: "Verificar Permisos" extiende los casos de uso que requieren autorización específica

## 📊 Diagrama Visual (Mermaid)

```mermaid
graph TD
    A[Administrador] --> B[Crear Usuario]
    A --> C[Leer Todos los Usuarios]
    A --> D[Leer Usuario por ID]
    A --> E[Actualizar Usuario]
    A --> F[Eliminar Usuario]
    
    G[Usuario Regular] --> H[Ver Mi Perfil]
    G --> I[Actualizar Mi Perfil]
    G --> J[Eliminar Mi Cuenta]
    
    K[Sistema Externo] --> L[Autenticar Usuario]
    K --> M[Verificar Permisos]
    K --> N[Obtener Datos Básicos]
    
    L -.-> B
    L -.-> C
    L -.-> D
    L -.-> E
    L -.-> F
    L -.-> H
    L -.-> I
    L -.-> J
    
    M -.-> E
    M -.-> F
    M -.-> I
    M -.-> J
    
    classDef actor fill:#e1f5fe,stroke:#01579b,stroke-width:2px;
    classDef usecase fill:#f3e5f5,stroke:#4a148c,stroke-width:2px;
    
    class A,G,K actor;
    class B,C,D,E,F,H,I,J,L,M,N usecase;
```

## 📝 Descripción Detallada de Casos de Uso

### UC-01: Crear Usuario
**Actor**: Administrador  
**Descripción**: Permite crear un nuevo usuario en el sistema con información básica como nombre, email, contraseña y rol.  
**Precondiciones**: El administrador debe estar autenticado y tener permisos de creación.  
**Postcondiciones**: El usuario es creado en la base de datos y se genera un ID único.

### UC-02: Leer Todos los Usuarios
**Actor**: Administrador  
**Descripción**: Obtiene una lista paginada de todos los usuarios registrados en el sistema.  
**Precondiciones**: El administrador debe estar autenticado.  
**Postcondiciones**: Se devuelve la lista de usuarios con información básica.

### UC-03: Leer Usuario por ID
**Actor**: Administrador, Usuario Regular (solo propio perfil)  
**Descripción**: Obtiene información detallada de un usuario específico por su ID.  
**Precondiciones**: El usuario debe estar autenticado.  
**Postcondiciones**: Se devuelve la información completa del usuario solicitado.

### UC-04: Actualizar Usuario
**Actor**: Administrador, Usuario Regular (solo propio perfil)  
**Descripción**: Modifica la información de un usuario existente.  
**Precondiciones**: El usuario debe estar autenticado y tener permisos para modificar el perfil.  
**Postcondiciones**: La información del usuario es actualizada en la base de datos.

### UC-05: Eliminar Usuario
**Actor**: Administrador, Usuario Regular (solo propia cuenta)  
**Descripción**: Elimina un usuario del sistema.  
**Precondiciones**: El usuario debe estar autenticado y tener permisos para eliminar.  
**Postcondiciones**: El usuario es eliminado de la base de datos.

### UC-06: Autenticar Usuario
**Actor**: Sistema Externo  
**Descripción**: Valida las credenciales de un usuario y genera un token de acceso.  
**Precondiciones**: El usuario debe existir en el sistema.  
**Postcondiciones**: Se genera un token JWT para el usuario autenticado.

### UC-07: Verificar Permisos
**Actor**: Sistema Externo  
**Descripción**: Comprueba si un usuario tiene los permisos necesarios para realizar una acción.  
**Precondiciones**: El usuario debe estar autenticado.  
**Postcondiciones**: Se devuelve un booleano indicando si tiene los permisos solicitados.

### UC-08: Obtener Datos Básicos
**Actor**: Sistema Externo  
**Descripción**: Accede a información pública de usuarios (nombre, avatar, etc.).  
**Precondiciones**: Ninguna.  
**Postcondiciones**: Se devuelve la información pública de los usuarios solicitados.

## 🔗 Enlaces a Otros Diagramas

- [Diagrama de Clases](./class-diagram.md)
- [Diagrama de Secuencia](./sequence-diagram.md)
- [Diagrama de Despliegue](./deployment-diagram.md)
- [Volver a Documentación Principal](../README.md)