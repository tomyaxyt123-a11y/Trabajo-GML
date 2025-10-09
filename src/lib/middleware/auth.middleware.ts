import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { UserRole } from '@prisma/client'

const userService = new UserService()

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    userId: string
    email: string
    role: UserRole
  }
}

export async function authenticate(request: NextRequest): Promise<AuthenticatedRequest> {
  try {
    // Obtener token del header Authorization
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new Error('Missing or invalid authorization header')
    }

    const token = authHeader.substring(7)
    
    // Verificar token
    const decoded = userService.verifyToken(token)
    
    // Añadir información del usuario a la request
    const authenticatedRequest = request as AuthenticatedRequest
    authenticatedRequest.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role
    }

    return authenticatedRequest
  } catch (error) {
    throw new Error('Unauthorized: Invalid token')
  }
}

export function authorize(roles: UserRole[]) {
  return async (request: NextRequest): Promise<NextResponse | null> => {
    try {
      const authenticatedRequest = await authenticate(request)
      
      if (!authenticatedRequest.user) {
        return NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        )
      }

      // Verificar si el usuario tiene el rol requerido
      if (!roles.includes(authenticatedRequest.user.role)) {
        return NextResponse.json(
          { error: 'Forbidden: Insufficient permissions' },
          { status: 403 }
        )
      }

      return null // Continuar con la solicitud
    } catch (error) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
  }
}

export function authorizeOwnershipOrAdmin(request: NextRequest, resourceUserId: string): NextResponse | null {
  const authenticatedRequest = request as AuthenticatedRequest
  
  if (!authenticatedRequest.user) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  // Permitir si es admin o si es el dueño del recurso
  if (authenticatedRequest.user.role === UserRole.ADMIN || 
      authenticatedRequest.user.userId === resourceUserId) {
    return null
  }

  return NextResponse.json(
    { error: 'Forbidden: You can only access your own resources' },
    { status: 403 }
  )
}