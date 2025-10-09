# 📊 Índice de Diagramas UML

Este directorio contiene todos los diagramas UML del proyecto **API de Usuarios con Next.js**, incluyendo representaciones visuales en formato PNG.

## 📋 Diagramas Disponibles

### 1. [Diagrama de Casos de Uso](./use-case-diagram.md)
- **Descripción**: Muestra las funcionalidades principales del sistema y los actores que interactúan con él
- **Imagen**: `use-case-diagram.png`
- **Contenido**:
  - Actores (Administrador, Usuario Regular, Sistema Externo)
  - Casos de uso principales
  - Relaciones entre casos de uso
  - Descripciones detalladas de cada caso de uso
- **Formato**: Markdown con diagramas Mermaid + imagen PNG

### 2. [Diagrama de Clases](./class-diagram.md)
- **Descripción**: Muestra la estructura estática del sistema con entidades, atributos, métodos y relaciones
- **Imagen**: `class-diagram.png`
- **Contenido**:
  - Entidades principales (User, UserService, UserController)
  - DTOs (Data Transfer Objects)
  - Interfaces de repositorio
  - Middleware de autenticación y validación
  - Patrones de diseño implementados
- **Formato**: Markdown con diagramas Mermaid + imagen PNG

### 3. [Diagrama de Secuencia](./sequence-diagram.md)
- **Descripción**: Muestra la interacción entre componentes a lo largo del tiempo para diferentes operaciones
- **Imágenes**: 
  - `sequence-diagram-auth.png` (Autenticación)
  - `sequence-diagram-create.png` (Creación de usuario)
- **Contenido**:
  - Secuencia de autenticación de usuarios
  - Secuencia de creación de usuarios
  - Secuencia de obtención de usuarios
  - Secuencia de actualización y eliminación
  - Patrones comunes en las interacciones
- **Formato**: Markdown con diagramas Mermaid + imágenes PNG

### 4. [Diagrama de Despliegue](./deployment-diagram.md)
- **Descripción**: Muestra la arquitectura física del sistema y cómo se distribuyen los componentes
- **Imagen**: `deployment-diagram.png`
- **Contenido**:
  - Entornos (Desarrollo, Staging, Producción)
  - Componentes físicos (Servidores, Balanceadores, Base de Datos)
  - Configuración por entorno
  - Pipeline de despliegue
  - Estrategias de despliegue (Blue-Green, Rolling)
- **Formato**: Markdown con diagramas Mermaid + imagen PNG

## 🖼️ Galería de Imágenes

### Diagrama de Casos de Uso
![Use Case Diagram](./use-case-diagram.png)

### Diagrama de Clases
![Class Diagram](./class-diagram.png)

### Diagrama de Secuencia - Autenticación
![Sequence Diagram - Authentication](./sequence-diagram-auth.png)

### Diagrama de Secuencia - Creación de Usuario
![Sequence Diagram - Create User](./sequence-diagram-create.png)

### Diagrama de Despliegue
![Deployment Diagram](./deployment-diagram.png)

## 🔗 Navegación

### Entre Diagramas
- [Diagrama de Casos de Uso](./use-case-diagram.md) ← [Diagrama de Clases](./class-diagram.md) → [Diagrama de Secuencia](./sequence-diagram.md) → [Diagrama de Despliegue](./deployment-diagram.md)

### Documentación Principal
- [Volver a Documentación Principal](../README.md)

## 🛠️ Cómo Ver los Diagramas

### 1. Visualización en Markdown
Los diagramas están escritos en formato Markdown con código Mermaid. Puedes verlos directamente en:

- **GitHub**: Renderiza automáticamente los diagramas Mermaid
- **VS Code**: Con la extensión "Markdown Preview Mermaid Support"
- **Navegadores**: Copiar el código Mermaid y pegarlo en [Mermaid Live Editor](https://mermaid.live)

### 2. Exportar como Imágenes
Si necesitas exportar los diagramas como imágenes:

1. Copia el código Mermaid de cada diagrama
2. Pégalo en [Mermaid Live Editor](https://mermaid.live)
3. Usa la opción de exportación para descargar como PNG, SVG o PDF

### 3. Integración con Documentación
Los diagramas están enlazados desde la documentación principal y se pueden acceder directamente:

```markdown
[Diagrama de Casos de Uso](./diagrams/use-case-diagram.md)
[Diagrama de Clases](./diagrams/class-diagram.md)
[Diagrama de Secuencia](./diagrams/sequence-diagram.md)
[Diagrama de Despliegue](./diagrams/deployment-diagram.md)
```

## 📝 Convenciones Utilizadas

### Mermaid Syntax
- **graph TD**: Top-Down diagramas de flujo
- **classDiagram**: Diagramas de clases UML
- **sequenceDiagram**: Diagramas de secuencia UML
- **graph TB**: Top-Bottom para diagramas complejos

### Colores y Estilos
- **Actores**: Azul claro (`#e1f5fe`)
- **Casos de Uso**: Púrpura claro (`#f3e5f5`)
- **Servidores**: Púrpura (`#f3e5f5`)
- **Base de Datos**: Rosa claro (`#fce4ec`)
- **Monitoreo**: Azul cielo (`#e1f5fe`)
- **CI/CD**: Verde claro (`#f1f8e9`)

### Nomenclatura
- **Clases**: PascalCase (`UserService`, `UserController`)
- **Métodos**: camelCase (`createUser`, `authenticate`)
- **Variables**: camelCase (`firstName`, `lastLoginAt`)
- **Constantes**: UPPER_SNAKE_CASE (`NODE_ENV`, `JWT_SECRET`)

## 🔧 Actualización de Diagramas

Los diagramas están diseñados para ser mantenidos fácilmente:

### Para Modificar un Diagrama
1. Edita el archivo `.md` correspondiente
2. Modifica el código Mermaid según sea necesario
3. Actualiza las descripciones si cambian las funcionalidades
4. Verifica que los enlaces sigan funcionando

### Para Agregar un Nuevo Diagrama
1. Crea un nuevo archivo `.md` en este directorio
2. Sigue la estructura de los diagramas existentes
3. Agrega el enlace al README principal
4. Actualiza este índice

### Buenas Prácticas
- **Mantener consistencia** en estilos y colores
- **Documentar cambios** en las descripciones
- **Verificar enlaces** regularmente
- **Actualizar versiones** cuando cambie el código

## 🚀 Integración con el Proyecto

Los diagramas UML están integrados con:

### Documentación
- **README principal**: Enlaces a todos los diagramas
- **Guías de desarrollo**: Referencias a diagramas relevantes
- **Documentación de API**: Contexto de arquitectura

### Desarrollo
- **Onboarding**: Nuevos desarrolladores entienden la arquitectura
- **Code Reviews**: Referencia para decisiones de diseño
- **Mantenimiento**: Guía para modificaciones futuras

### Despliegue
- **Infraestructura**: Guía para configuración de entornos
- **Monitoreo**: Contexto para métricas y alertas
- **Escalabilidad**: Base para decisiones de arquitectura

---

**Última Actualización**: 2025-06-18  
**Versión**: 1.0.0  
**Mantenido por**: Equipo de Desarrollo