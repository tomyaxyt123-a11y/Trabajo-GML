import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/user.service'
import { validateLoginDTO } from '@/lib/dto/user.dto'

const userService = new UserService()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validar datos de entrada
    const loginData = validateLoginDTO(body)
    
    // Autenticar usuario
    const authResponse = await userService.authenticateUser(loginData)
    
    return NextResponse.json(authResponse, { status: 200 })
  } catch (error) {
    console.error('Login error:', error)
    
    if (error instanceof Error) {
      if (error.message === 'Invalid credentials' || error.message === 'User is deactivated') {
        return NextResponse.json(
          { error: error.message },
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