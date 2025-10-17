import { apiUtils } from './api';
import type { ApiResponse, PaginatedResponse, Person, CreatePersonData, UpdatePersonData, PersonFilters } from '../types';

export const personService = {
  // Listar todas as pessoas com filtros opcionais
  async getAll(filters?: PersonFilters): Promise<PaginatedResponse<Person>> {
    const queryString = apiUtils.buildQueryString(filters || {});
    return apiUtils.get<PaginatedResponse<Person>>(`/people?${queryString}`);
  },

  // Buscar pessoa por ID
  async getById(id: number): Promise<ApiResponse<Person>> {
    return apiUtils.get<ApiResponse<Person>>(`/people/${id}`);
  },

  // Criar nova pessoa
  async create(data: CreatePersonData): Promise<ApiResponse<Person>> {
    return apiUtils.post<ApiResponse<Person>>('/people', data);
  },

  // Atualizar pessoa
  async update(id: number, data: UpdatePersonData): Promise<ApiResponse<Person>> {
    return apiUtils.put<ApiResponse<Person>>(`/people/${id}`, data);
  },

  // Excluir pessoa
  async delete(id: number): Promise<ApiResponse<void>> {
    return apiUtils.delete<ApiResponse<void>>(`/people/${id}`);
  },
};
