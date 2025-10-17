import axios, { AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Instância do axios configurada
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token automaticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    console.error('API Error:', error);
    
    // Tratar diferentes tipos de erro
    if (error.response) {
      // Erro da API (4xx, 5xx)
      const status = error.response.status;
      const data = error.response.data as any;
      
      // Criar um novo erro com a mensagem do backend
      const backendMessage = data.message || 'Erro desconhecido';
      const customError = new Error(backendMessage);
      
      switch (status) {
        case 400:
          console.error('Bad Request:', backendMessage);
          break;
        case 401:
          console.error('Unauthorized:', 'Não autorizado');
          break;
        case 403:
          console.error('Forbidden:', 'Acesso negado');
          break;
        case 404:
          console.error('Not Found:', 'Recurso não encontrado');
          break;
        case 409:
          console.error('Conflict:', backendMessage);
          break;
        case 422:
          console.error('Validation Error:', backendMessage);
          break;
        case 500:
          console.error('Server Error:', 'Erro interno do servidor');
          break;
        default:
          console.error('API Error:', backendMessage);
      }
      
      return Promise.reject(customError);
    } else if (error.request) {
      // Erro de rede
      console.error('Network Error:', 'Erro de conexão com o servidor');
      const networkError = new Error('Erro de conexão com o servidor');
      return Promise.reject(networkError);
    } else {
      // Outros erros
      console.error('Error:', error.message);
      return Promise.reject(error);
    }
  }
);

// Funções utilitárias para requisições
export const apiUtils = {
  // GET genérico
  get: async <T>(url: string, params?: Record<string, any>) => {
    try {
      const response = await api.get(url, { params });
      return response.data as T;
    } catch (error) {
      throw error;
    }
  },

  // POST genérico
  post: async <T>(url: string, data?: any) => {
    try {
      const response = await api.post(url, data);
      return response.data as T;
    } catch (error) {
      throw error;
    }
  },

  // PUT genérico
  put: async <T>(url: string, data?: any) => {
    try {
      const response = await api.put(url, data);
      return response.data as T;
    } catch (error) {
      throw error;
    }
  },

  // DELETE genérico
  delete: async <T>(url: string) => {
    try {
      const response = await api.delete(url);
      return response.data as T;
    } catch (error) {
      throw error;
    }
  },

  // Construir query string para filtros
  buildQueryString: (filters: Record<string, any>) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });
    return params.toString();
  },

  // Função para extrair mensagem de erro
  getErrorMessage: (error: any): string => {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    if (error.message) {
      return error.message;
    }
    if (error.request) {
      return 'Erro de conexão com o servidor';
    }
    return 'Erro desconhecido';
  },
};
