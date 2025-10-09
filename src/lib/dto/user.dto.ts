import { UserRole } from '@prisma/client'

export interface CreateUserDTO {
  email: string
  password: string
  firstName: string
  lastName: string
  role?: UserRole
}

export interface UpdateUserDTO {
  email?: string
  firstName?: string
  lastName?: string
  role?: UserRole
  isActive?: boolean
}

export interface UserResponseDTO {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  isActive: boolean
  createdAt: Date
  updatedAt: Date
  lastLoginAt?: Date
}

export interface LoginDTO {
  email: string
  password: string
}

export interface AuthResponseDTO {
  user: UserResponseDTO
  token: string
}

export interface PaginationDTO {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface UsersResponseDTO {
  users: UserResponseDTO[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ChangePasswordDTO {
  currentPassword: string
  newPassword: string
}

// Función para validar DTOs
export function validateCreateUserDTO(data: any): CreateUserDTO {
  const errors: string[] = []
  
  if (!data.email || typeof data.email !== 'string' || !data.email.includes('@')) {
    errors.push('Email is required and must be valid')
  }
  
  if (!data.password || typeof data.password !== 'string' || data.password.length < 6) {
    errors.push('Password is required and must be at least 6 characters')
  }
  
  if (!data.firstName || typeof data.firstName !== 'string' || data.firstName.trim().length === 0) {
    errors.push('First name is required')
  }
  
  if (!data.lastName || typeof data.lastName !== 'string' || data.lastName.trim().length === 0) {
    errors.push('Last name is required')
  }
  
  if (data.role && !Object.values(UserRole).includes(data.role)) {
    errors.push('Invalid role')
  }
  
  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`)
  }
  
  return {
    email: data.email.toLowerCase().trim(),
    password: data.password,
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    role: data.role || UserRole.USER
  }
}

export function validateUpdateUserDTO(data: any): UpdateUserDTO {
  const errors: string[] = []
  const updateData: UpdateUserDTO = {}
  
  if (data.email !== undefined) {
    if (typeof data.email !== 'string' || !data.email.includes('@')) {
      errors.push('Email must be valid')
    } else {
      updateData.email = data.email.toLowerCase().trim()
    }
  }
  
  if (data.firstName !== undefined) {
    if (typeof data.firstName !== 'string' || data.firstName.trim().length === 0) {
      errors.push('First name cannot be empty')
    } else {
      updateData.firstName = data.firstName.trim()
    }
  }
  
  if (data.lastName !== undefined) {
    if (typeof data.lastName !== 'string' || data.lastName.trim().length === 0) {
      errors.push('Last name cannot be empty')
    } else {
      updateData.lastName = data.lastName.trim()
    }
  }
  
  if (data.role !== undefined) {
    if (!Object.values(UserRole).includes(data.role)) {
      errors.push('Invalid role')
    } else {
      updateData.role = data.role
    }
  }
  
  if (data.isActive !== undefined) {
    if (typeof data.isActive !== 'boolean') {
      errors.push('isActive must be a boolean')
    } else {
      updateData.isActive = data.isActive
    }
  }
  
  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`)
  }
  
  return updateData
}

export function validateLoginDTO(data: any): LoginDTO {
  const errors: string[] = []
  
  if (!data.email || typeof data.email !== 'string' || !data.email.includes('@')) {
    errors.push('Email is required and must be valid')
  }
  
  if (!data.password || typeof data.password !== 'string') {
    errors.push('Password is required')
  }
  
  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`)
  }
  
  return {
    email: data.email.toLowerCase().trim(),
    password: data.password
  }
}

export function validateChangePasswordDTO(data: any): ChangePasswordDTO {
  const errors: string[] = []
  
  if (!data.currentPassword || typeof data.currentPassword !== 'string') {
    errors.push('Current password is required')
  }
  
  if (!data.newPassword || typeof data.newPassword !== 'string' || data.newPassword.length < 6) {
    errors.push('New password is required and must be at least 6 characters')
  }
  
  if (data.currentPassword === data.newPassword) {
    errors.push('New password must be different from current password')
  }
  
  if (errors.length > 0) {
    throw new Error(`Validation failed: ${errors.join(', ')}`)
  }
  
  return {
    currentPassword: data.currentPassword,
    newPassword: data.newPassword
  }
}