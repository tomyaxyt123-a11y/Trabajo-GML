'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function Home() {
  console.log('Home component is rendering')
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({ 
    email: '', 
    password: '', 
    firstName: '', 
    lastName: '' 
  })
  const [authToken, setAuthToken] = useState('')
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const API_BASE = ''

  const handleLogin = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      })
      const data = await res.json()
      setResponse(data)
      if (res.ok) {
        setAuthToken(data.token)
      }
    } catch (error) {
      setResponse({ error: 'Network error' })
    }
    setLoading(false)
  }

  const handleRegister = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/users`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify(registerData)
      })
      const data = await res.json()
      setResponse(data)
    } catch (error) {
      setResponse({ error: 'Network error' })
    }
    setLoading(false)
  }

  const handleGetUsers = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/users`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      })
      const data = await res.json()
      setResponse(data)
    } catch (error) {
      setResponse({ error: 'Network error' })
    }
    setLoading(false)
  }

  const handleGetProfile = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      })
      const data = await res.json()
      setResponse(data)
    } catch (error) {
      setResponse({ error: 'Network error' })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            API de Usuarios con Next.js
          </h1>
          <p className="text-slate-600">
            Proyecto DevOps - API REST para gestión de usuarios
          </p>
        </div>

        <Tabs defaultValue="auth" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="auth">Autenticación</TabsTrigger>
            <TabsTrigger value="users">Gestión de Usuarios</TabsTrigger>
            <TabsTrigger value="response">Respuesta API</TabsTrigger>
          </TabsList>

          <TabsContent value="auth" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Iniciar Sesión</CardTitle>
                  <CardDescription>
                    Ingresa tus credenciales para autenticarte
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      placeholder="usuario@ejemplo.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-password">Contraseña</Label>
                    <Input
                      id="login-password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="••••••••"
                    />
                  </div>
                  <Button onClick={handleLogin} disabled={loading} className="w-full">
                    {loading ? 'Cargando...' : 'Iniciar Sesión'}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Registrar Usuario</CardTitle>
                  <CardDescription>
                    Crea un nuevo usuario en el sistema
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      value={registerData.email}
                      onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                      placeholder="nuevo@ejemplo.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-password">Contraseña</Label>
                    <Input
                      id="register-password"
                      type="password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-firstName">Nombre</Label>
                    <Input
                      id="register-firstName"
                      type="text"
                      value={registerData.firstName}
                      onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                      placeholder="Juan"
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-lastName">Apellido</Label>
                    <Input
                      id="register-lastName"
                      type="text"
                      value={registerData.lastName}
                      onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                      placeholder="Pérez"
                    />
                  </div>
                  <Button onClick={handleRegister} disabled={loading} className="w-full">
                    {loading ? 'Cargando...' : 'Registrar Usuario'}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Token de Autenticación</CardTitle>
                <CardDescription>
                  Token JWT actual (se genera al iniciar sesión)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-100 p-3 rounded-md">
                  <code className="text-sm text-slate-600 break-all">
                    {authToken || 'No hay token disponible'}
                  </code>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Operaciones de Usuario</CardTitle>
                  <CardDescription>
                    Realiza operaciones sobre los usuarios
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button onClick={handleGetUsers} disabled={loading || !authToken} className="w-full">
                    {loading ? 'Cargando...' : 'Obtener Todos los Usuarios'}
                  </Button>
                  <Button onClick={handleGetProfile} disabled={loading || !authToken} className="w-full">
                    {loading ? 'Cargando...' : 'Obtener Mi Perfil'}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Información del Proyecto</CardTitle>
                  <CardDescription>
                    Detalles de la API implementada
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <strong>Framework:</strong> Next.js 15 con TypeScript
                  </div>
                  <div>
                    <strong>Base de Datos:</strong> SQLite con Prisma ORM
                  </div>
                  <div>
                    <strong>Autenticación:</strong> JWT (JSON Web Tokens)
                  </div>
                  <div>
                    <strong>Endpoints:</strong> REST API completa
                  </div>
                  <div>
                    <strong>Seguridad:</strong> Hashing de contraseñas con bcrypt
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Endpoints Disponibles</CardTitle>
                <CardDescription>
                  Lista de endpoints de la API
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div><code className="bg-slate-100 px-2 py-1 rounded">POST /api/auth/login</code> - Iniciar sesión</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">GET /api/auth/me</code> - Obtener perfil</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">GET /api/users</code> - Listar usuarios</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">POST /api/users</code> - Crear usuario</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">GET /api/users/[id]</code> - Obtener usuario</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">PUT /api/users/[id]</code> - Actualizar usuario</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">DELETE /api/users/[id]</code> - Eliminar usuario</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">POST /api/users/[id]/change-password</code> - Cambiar contraseña</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">POST /api/users/[id]/activate</code> - Activar usuario</div>
                  <div><code className="bg-slate-100 px-2 py-1 rounded">POST /api/users/[id]/deactivate</code> - Desactivar usuario</div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="response" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Respuesta de la API</CardTitle>
                <CardDescription>
                  Última respuesta recibida de la API
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 text-slate-100 p-4 rounded-md overflow-auto max-h-96">
                  <pre className="text-sm">
                    <code>{JSON.stringify(response, null, 2)}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}