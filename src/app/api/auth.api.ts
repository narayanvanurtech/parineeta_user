
import axios from 'axios'

const API_BASE_URL = "http://localhost:5000/api";

// Create axios instance with default config
const authApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Types
export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
}

export interface ForgotPasswordData {
  email: string
}

export interface ResetPasswordData {
  token: string
  password: string
  confirmPassword: string
}

export interface User {
  _id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface LoginResponse {
  message: string
  token: string
  user: User
  loginType: string
  role: string
}

export interface SignupResponse {
  message: string
  token: string
  user: User
  role: string
}

export interface ForgotPasswordResponse {
  message: string
  success: boolean
}

export interface ResetPasswordResponse {
  message: string
  success: boolean
}

// Helper function to store auth data
const storeAuthData = (token: string, user: User, role: string) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
  localStorage.setItem('role', role)
}

// Login user and get token
export const loginUser = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const response = await authApi.post<LoginResponse>('/auth/login', {
      email: credentials.email,
      password: credentials.password,
    });

    console.log("🔥 LOGIN RAW RESPONSE:", response.data);  // <-- ADD HERE

    // Store token and user data in localStorage
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    if (response.data.role) {
      localStorage.setItem('role', response.data.role)
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
    throw error;
  }
}


// Signup user
export const registerUser = async (credentials: SignupCredentials): Promise<SignupResponse> => {
  try {
    const response = await authApi.post<SignupResponse>('/auth/register', {
      firstName: credentials.firstName,
      lastName: credentials.lastName,
      email: credentials.email,
      phone: credentials.phone,
      password: credentials.password,
      confirmPassword: credentials.confirmPassword,
    })
     
    // Store token and user data in localStorage
    if (response.data.token) {
      localStorage.setItem('token', response.data.token)
    }
    if (response.data.user) {
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    if (response.data.role) {
      localStorage.setItem('role', response.data.role)
    }
    
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Register failed')
    }
    throw error
  }
}

// Forgot password - request reset link
export const forgetPassword = async (emailData: ForgotPasswordData): Promise<ForgotPasswordResponse> => {
  try {
    const response = await authApi.post<ForgotPasswordResponse>('/auth/forgot-password', {
      email: emailData.email,
    })
    
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to send reset instructions')
    }
    throw error
  }
}

// Reset password with token
export const resetPassword = async (resetData: ResetPasswordData): Promise<ResetPasswordResponse> => {
  try {
    const response = await authApi.post<ResetPasswordResponse>('/auth/reset-password', {
      token: resetData.token,
      password: resetData.password,
      confirmPassword: resetData.confirmPassword,
    })
    
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to reset password')
    }
    throw error
  }
}

// Alternative endpoints for forgot password
export const requestPasswordReset = async (emailData: ForgotPasswordData): Promise<ForgotPasswordResponse> => {
  try {
    const endpoints = [
      '/auth/forgot-password',
      '/auth/forgotpassword',
      '/auth/password/forgot',
      '/auth/send-reset-link'
    ]
    
    let response;
    let lastError;

    for (const endpoint of endpoints) {
      try {
        response = await authApi.post<ForgotPasswordResponse>(endpoint, {
          email: emailData.email,
        })
        console.log(`Success with endpoint: ${endpoint}`)
        break;
      } catch (error: any) {
        lastError = error
        console.log(`Failed with endpoint: ${endpoint}`, error.response?.data)
        continue;
      }
    }

    if (!response) {
      throw new Error('All password reset endpoints failed')
    }
    
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || 'Failed to send reset instructions')
    }
    throw error
  }
}

// Logout user (clear tokens and user data)
export const logoutUser = (): void => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  localStorage.removeItem('role')
}

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('token')
}

// Get current user
export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('user')
  return userStr ? JSON.parse(userStr) : null
}

// Get auth token
export const getToken = (): string | null => {
  return localStorage.getItem('token')
}

export default authApi