const API_BASE = 'http://localhost:5279'

interface LoginRequest {
  email: string
  password: string
  rememberMe: boolean
}

interface AuthResponse {
  success: boolean
  message?: string
  data?: Record<string, unknown>
}

export const login = async (credentials: LoginRequest): Promise<AuthResponse> => {
  try {
    const response = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      credentials: 'include', // Important: sends and receives cookies
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Login failed')
    }

    return await response.json()
  } catch (error) {
    console.error('Login request failed:', error)
    throw error instanceof Error ? error : new Error('An error occurred during login')
  }
}

export const logout = async (): Promise<void> => {
  try {
    await fetch(`${API_BASE}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    })
  } catch (error) {
    console.error('Logout failed:', error)
  }
}

export const checkAuth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE}/api/auth/check`, {
      method: 'GET',
      credentials: 'include',
    })
    return response.ok
  } catch (error) {
    console.error('Auth check failed:', error)
    return false
  }
}
