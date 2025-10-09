import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { validateChangePasswordDTO } from '@/lib/dto/user.dto'
import { authenticate, authorizeOwnershipOrAdmin } from '@/lib/middleware/auth.middleware'

const userService = new UserService()

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Autenticar
    const authenticatedRequest = await authenticate(request)
    
    // Verificar permisos (solo el propio usuario o admin)
    const authResult = authorizeOwnershipOrAdmin(authenticatedRequest, params.id)
    if (authResult) {
      return authResult
    }

    const body = await request.json()
    
    // Validar datos de entrada
    const changePasswordData = validateChangePasswordDTO(body)
    
    // Cambiar contraseña
    await userService.changePassword(params.id, changePasswordData)
    
    return NextResponse.json(
      { message: 'Password changed successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Change password error:', error)
    
    if (error instanceof Error) {
      if (error.message === 'User not found') {
        return NextResponse.json(
          { error: error.message },
          { status: 404 }
        )
      }
      if (error.message === 'Current password is incorrect') {
        return NextResponse.json(
          { error: error.message },
          { status: 400 }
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