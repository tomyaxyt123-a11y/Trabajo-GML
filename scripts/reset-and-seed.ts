import { db } from '../src/lib/db'
import { UserService } from '../src/lib/services/user.service'
import { UserRole } from '@prisma/client'

async function resetAndSeedDatabase() {
  const userService = new UserService()
  
  try {
    console.log('🧹 Limpiando base de datos...')
    
    // Eliminar todos los usuarios existentes
    await db.user.deleteMany({})
    console.log('✅ Todos los usuarios eliminados')
    
    console.log('🌱 Iniciando siembra de base de datos...')
    
    // Crear usuario administrador
    const adminUser = await userService.createUser({
      email: 'admin@ejemplo.com',
      password: 'admin123',
      firstName: 'Administrador',
      lastName: 'Sistema',
      role: UserRole.ADMIN
    })
    console.log('✅ Usuario administrador creado:', adminUser.email)
    
    // Crear usuario regular
    const regularUser = await userService.createUser({
      email: 'usuario@ejemplo.com',
      password: 'usuario123',
      firstName: 'Usuario',
      lastName: 'Regular',
      role: UserRole.USER
    })
    console.log('✅ Usuario regular creado:', regularUser.email)
    
    // Crear usuario moderador
    const moderatorUser = await userService.createUser({
      email: 'moderador@ejemplo.com',
      password: 'moderador123',
      firstName: 'Moderador',
      lastName: 'Sistema',
      role: UserRole.MODERATOR
    })
    console.log('✅ Usuario moderador creado:', moderatorUser.email)
    
    // Crear usuarios adicionales para pruebas
    const testUsers = [
      { email: 'juan.perez@ejemplo.com', password: 'juan123', firstName: 'Juan', lastName: 'Pérez' },
      { email: 'maria.garcia@ejemplo.com', password: 'maria123', firstName: 'María', lastName: 'García' },
      { email: 'carlos.lopez@ejemplo.com', password: 'carlos123', firstName: 'Carlos', lastName: 'López' },
      { email: 'ana.martinez@ejemplo.com', password: 'ana123', firstName: 'Ana', lastName: 'Martínez' },
      { email: 'luis.rodriguez@ejemplo.com', password: 'luis123', firstName: 'Luis', lastName: 'Rodríguez' }
    ]
    
    for (const userData of testUsers) {
      const user = await userService.createUser({
        ...userData,
        role: UserRole.USER
      })
      console.log('✅ Usuario de prueba creado:', user.email)
    }
    
    // Desactivar un usuario para pruebas
    const userToDeactivate = await userService.getUserByEmail('juan.perez@ejemplo.com')
    if (userToDeactivate) {
      await userService.deactivateUser(userToDeactivate.id)
      console.log('✅ Usuario desactivado para pruebas: juan.perez@ejemplo.com')
    }
    
    console.log('🎉 Siembra de base de datos completada exitosamente!')
    console.log('\n📝 Usuarios de prueba creados:')
    console.log('   Admin: admin@ejemplo.com / admin123')
    console.log('   Usuario: usuario@ejemplo.com / usuario123')
    console.log('   Moderador: moderador@ejemplo.com / moderador123')
    console.log('   Juan (inactivo): juan.perez@ejemplo.com / juan123')
    console.log('   María: maria.garcia@ejemplo.com / maria123')
    console.log('   Carlos: carlos.lopez@ejemplo.com / carlos123')
    console.log('   Ana: ana.martinez@ejemplo.com / ana123')
    console.log('   Luis: luis.rodriguez@ejemplo.com / luis123')
    
  } catch (error) {
    console.error('❌ Error durante la siembra de la base de datos:', error)
    process.exit(1)
  } finally {
    await db.$disconnect()
  }
}

// Ejecutar el script
resetAndSeedDatabase()