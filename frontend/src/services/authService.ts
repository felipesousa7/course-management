import type { LoginData, RegisterData, AuthResponse, User } from '../types';
import { api } from './api';

export const authService = {
  async login(loginData: LoginData): Promise<AuthResponse> {
    try {
      const response = await api.post('/auth/login', loginData);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Erro ao fazer login';
      throw new Error(message);
    }
  },

  async register(registerData: RegisterData): Promise<AuthResponse> {
    try {
      const response = await api.post('/auth/register', registerData);
      return response.data;
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Erro ao criar conta';
      throw new Error(message);
    }
  },

  async getCurrentUser(): Promise<{ success: boolean; user?: User; message: string }> {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Erro ao buscar usuário');
    }
  },

  logout(): void {
    localStorage.removeItem('token');
  }
};
