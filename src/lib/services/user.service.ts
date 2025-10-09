import { db } from '@/lib/db'
import { User } from '@prisma/client'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { 
  CreateUserDTO, 
  UpdateUserDTO, 
  UserResponseDTO, 
  LoginDTO, 
  AuthResponseDTO,
  PaginationDTO,
  UsersResponseDTO,
  ChangePasswordDTO
} from '@/lib/dto/user.dto'

export class UserService {
  private readonly JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret'
  private readonly SALT_ROUNDS = 12

  // Convertir entidad User a UserResponseDTO
  private toUserResponseDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      lastLoginAt: user.lastLoginAt
    }
  }

  // Hashear contraseña
  private async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.SALT_ROUNDS)
  }

  // Verificar contraseña
  private async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword)
  }

  // Generar token JWT
  private generateToken(userId: string, email: string, role: string): string {
    return jwt.sign(
      { userId, email, role },
      this.JWT_SECRET,
      { expiresIn: '24h' }
    )
  }

  // Crear usuario
  async createUser(data: CreateUserDTO): Promise<UserResponseDTO> {
    // Verificar si el email ya existe
    const existingUser = await db.user.findUnique({
      where: { email: data.email }
    })

    if (existingUser) {
      throw new Error('Email already exists')
    }

    // Hashear contraseña
    const hashedPassword = await this.hashPassword(data.password)

    // Crear usuario
    const user = await db.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role || 'USER'
      }
    })

    return this.toUserResponseDTO(user)
  }

  // Obtener usuario por ID
  async getUserById(id: string): Promise<UserResponseDTO | null> {
    const user = await db.user.findUnique({
      where: { id }
    })

    if (!user) {
      return null
    }

    return this.toUserResponseDTO(user)
  }

  // Obtener usuario por email
  async getUserByEmail(email: string): Promise<UserResponseDTO | null> {
    const user = await db.user.findUnique({
      where: { email }
    })

    if (!user) {
      return null
    }

    return this.toUserResponseDTO(user)
  }

  // Obtener todos los usuarios (paginado)
  async getAllUsers(pagination: PaginationDTO = {}): Promise<UsersResponseDTO> {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = pagination
    const skip = (page - 1) * limit

    // Construir ordenamiento
    const orderBy: any = {}
    orderBy[sortBy] = sortOrder

    // Obtener usuarios y total
    const [users, total] = await Promise.all([
      db.user.findMany({
        skip,
        take: limit,
        orderBy,
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
          lastLoginAt: true
        }
      }),
      db.user.count()
    ])

    const totalPages = Math.ceil(total / limit)

    return {
      users: users.map(user => this.toUserResponseDTO(user)),
      total,
      page,
      limit,
      totalPages
    }
  }

  // Actualizar usuario
  async updateUser(id: string, data: UpdateUserDTO): Promise<UserResponseDTO> {
    // Verificar si el usuario existe
    const existingUser = await db.user.findUnique({
      where: { id }
    })

    if (!existingUser) {
      throw new Error('User not found')
    }

    // Si se actualiza el email, verificar que no exista
    if (data.email && data.email !== existingUser.email) {
      const emailExists = await db.user.findUnique({
        where: { email: data.email }
      })

      if (emailExists) {
        throw new Error('Email already exists')
      }
    }

    // Actualizar usuario
    const updatedUser = await db.user.update({
      where: { id },
      data: {
        ...(data.email && { email: data.email }),
        ...(data.firstName && { firstName: data.firstName }),
        ...(data.lastName && { lastName: data.lastName }),
        ...(data.role && { role: data.role }),
        ...(data.isActive !== undefined && { isActive: data.isActive })
      }
    })

    return this.toUserResponseDTO(updatedUser)
  }

  // Eliminar usuario
  async deleteUser(id: string): Promise<void> {
    // Verificar si el usuario existe
    const existingUser = await db.user.findUnique({
      where: { id }
    })

    if (!existingUser) {
      throw new Error('User not found')
    }

    await db.user.delete({
      where: { id }
    })
  }

  // Autenticar usuario
  async authenticateUser(data: LoginDTO): Promise<AuthResponseDTO> {
    // Buscar usuario por email
    const user = await db.user.findUnique({
      where: { email: data.email }
    })

    if (!user) {
      throw new Error('Invalid credentials')
    }

    // Verificar contraseña
    const isPasswordValid = await this.verifyPassword(data.password, user.password)
    if (!isPasswordValid) {
      throw new Error('Invalid credentials')
    }

    // Verificar si el usuario está activo
    if (!user.isActive) {
      throw new Error('User is deactivated')
    }

    // Actualizar último login
    await db.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() }
    })

    // Generar token
    const token = this.generateToken(user.id, user.email, user.role)

    return {
      user: this.toUserResponseDTO(user),
      token
    }
  }

  // Cambiar contraseña
  async changePassword(userId: string, data: ChangePasswordDTO): Promise<void> {
    // Buscar usuario
    const user = await db.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      throw new Error('User not found')
    }

    // Verificar contraseña actual
    const isCurrentPasswordValid = await this.verifyPassword(data.currentPassword, user.password)
    if (!isCurrentPasswordValid) {
      throw new Error('Current password is incorrect')
    }

    // Hashear nueva contraseña
    const hashedNewPassword = await this.hashPassword(data.newPassword)

    // Actualizar contraseña
    await db.user.update({
      where: { id: userId },
      data: { password: hashedNewPassword }
    })
  }

  // Activar usuario
  async activateUser(id: string): Promise<UserResponseDTO> {
    const user = await db.user.update({
      where: { id },
      data: { isActive: true }
    })

    return this.toUserResponseDTO(user)
  }

  // Desactivar usuario
  async deactivateUser(id: string): Promise<UserResponseDTO> {
    const user = await db.user.update({
      where: { id },
      data: { isActive: false }
    })

    return this.toUserResponseDTO(user)
  }

  // Verificar token JWT
  verifyToken(token: string): any {
    try {
      return jwt.verify(token, this.JWT_SECRET)
    } catch (error) {
      throw new Error('Invalid token')
    }
  }
}