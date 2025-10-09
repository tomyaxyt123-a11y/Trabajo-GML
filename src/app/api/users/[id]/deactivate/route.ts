import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { authorize } from '@/lib/middleware/auth.middleware'
import { UserRole } from '@prisma/client'

const userService = new UserService()

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // Autenticar y autorizar (solo admin)
    const authResult = await authorize([UserRole.ADMIN])(request)
    if (authResult) {
      return authResult
    }

    // Desactivar usuario
    const user = await userService.deactivateUser(params.id)
    
    return NextResponse.json(user, { status: 200 })
  } catch (error) {
    console.error('Deactivate user error:', error)
    
    if (error instanceof Error) {
      if (error.message === 'User not found') {
        return NextResponse.json(
          { error: error.message },
          { status: 404 }
        )
      }
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}