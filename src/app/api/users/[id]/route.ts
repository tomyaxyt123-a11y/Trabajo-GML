import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { validateUpdateUserDTO } from '@/lib/dto/user.dto'
import { authorize, authenticate, authorizeOwnershipOrAdmin } from '@/lib/middleware/auth.middleware'
import { UserRole } from '@prisma/client'

const userService = new UserService()

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Autenticar
    const authenticatedRequest = await authenticate(request)
    
    // Obtener usuario
    const user = await userService.getUserById(params.id)
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Verificar permisos
    const authResult = authorizeOwnershipOrAdmin(authenticatedRequest, params.id)
    if (authResult) {
      return authResult
    }
    
    return NextResponse.json(user, { status: 200 })
  } catch (error) {
    console.error('Get user error:', error)
    
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Autenticar
    const authenticatedRequest = await authenticate(request)
    
    // Verificar permisos
    const authResult = authorizeOwnershipOrAdmin(authenticatedRequest, params.id)
    if (authResult) {
      return authResult
    }

    const body = await request.json()
    
    // Validar datos de entrada
    const updateUserData = validateUpdateUserDTO(body)
    
    // Solo los admin pueden cambiar el rol y estado activo
    if (authenticatedRequest.user?.role !== UserRole.ADMIN) {
      delete updateUserData.role
      delete updateUserData.isActive
    }
    
    // Actualizar usuario
    const updatedUser = await userService.updateUser(params.id, updateUserData)
    
    return NextResponse.json(updatedUser, { status: 200 })
  } catch (error) {
    console.error('Update user error:', error)
    
    if (error instanceof Error) {
      if (error.message === 'User not found') {
        return NextResponse.json(
          { error: error.message },
          { status: 404 }
        )
      }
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
      if (error.message === 'Unauthorized') {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        )
      }
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Autenticar
    const authenticatedRequest = await authenticate(request)
    
    // Verificar permisos
    const authResult = authorizeOwnershipOrAdmin(authenticatedRequest, params.id)
    if (authResult) {
      return authResult
    }

    // Eliminar usuario
    await userService.deleteUser(params.id)
    
    return NextResponse.json(null, { status: 204 })
  } catch (error) {
    console.error('Delete user error:', error)
    
    if (error instanceof Error) {
      if (error.message === 'User not found') {
        return NextResponse.json(
          { error: error.message },
          { status: 404 }
        )
      }
      if (error.message === 'Unauthorized') {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        )
      }
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}