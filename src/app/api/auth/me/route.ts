import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { authenticate } from '@/lib/middleware/auth.middleware'

const userService = new UserService()

export async function GET(request: NextRequest) {
  try {
    // Autenticar
    const authenticatedRequest = await authenticate(request)
    
    if (!authenticatedRequest.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Obtener perfil del usuario
    const user = await userService.getUserById(authenticatedRequest.user.userId)
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(user, { status: 200 })
  } catch (error) {
    console.error('Get profile error:', error)
    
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