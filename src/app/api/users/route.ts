import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { validateCreateUserDTO } from '@/lib/dto/user.dto'
import { authorize, authenticate } from '@/lib/middleware/auth.middleware'
import { UserRole } from '@prisma/client'

const userService = new UserService()

export async function GET(request: NextRequest) {
  try {
    // Autenticar y autorizar
    const authResult = await authorize([UserRole.ADMIN])(request)
    if (authResult) {
      return authResult
    }

    // Obtener parámetros de paginación
    const { searchParams } = new URL(request.url)
    const pagination = {
      page: parseInt(searchParams.get('page') || '1'),
      limit: parseInt(searchParams.get('limit') || '10'),
      sortBy: searchParams.get('sortBy') || 'createdAt',
      sortOrder: (searchParams.get('sortOrder') || 'desc') as 'asc' | 'desc'
    }

    // Obtener usuarios
    const usersResponse = await userService.getAllUsers(pagination)
    
    return NextResponse.json(usersResponse, { status: 200 })
  } catch (error) {
    console.error('Get users error:', error)
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Autenticar y autorizar
    const authResult = await authorize([UserRole.ADMIN])(request)
    if (authResult) {
      return authResult
    }

    const body = await request.json()
    
    // Validar datos de entrada
    const createUserData = validateCreateUserDTO(body)
    
    // Crear usuario
    const user = await userService.createUser(createUserData)
    
    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    console.error('Create user error:', error)
    
    if (error instanceof Error) {
      if (error.message === 'Email already exists') {
        return NextResponse.json(
          { error: error.message },
          { status: 409 }
        )
      }
      if (error.message.startsWith('Validation failed')) {
        return NextResponse.json(
          { error: error.message },
          { status: 422 }
        )
      }
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}