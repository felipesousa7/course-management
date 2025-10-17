import { apiUtils } from './api';
import type { ApiResponse, PaginatedResponse, Course, CreateCourseData, UpdateCourseData, CourseFilters } from '../types';

export const courseService = {
  // Listar todos os cursos com filtros opcionais
  async getAll(filters?: CourseFilters): Promise<PaginatedResponse<Course>> {
    const queryString = apiUtils.buildQueryString(filters || {});
    return apiUtils.get<PaginatedResponse<Course>>(`/courses?${queryString}`);
  },

  // Buscar curso por ID
  async getById(id: number): Promise<ApiResponse<Course>> {
    return apiUtils.get<ApiResponse<Course>>(`/courses/${id}`);
  },

  // Criar novo curso
  async create(data: CreateCourseData): Promise<ApiResponse<Course>> {
    return apiUtils.post<ApiResponse<Course>>('/courses', data);
  },

  // Atualizar curso
  async update(id: number, data: UpdateCourseData): Promise<ApiResponse<Course>> {
    return apiUtils.put<ApiResponse<Course>>(`/courses/${id}`, data);
  },

  // Excluir curso
  async delete(id: number): Promise<ApiResponse<void>> {
    return apiUtils.delete<ApiResponse<void>>(`/courses/${id}`);
  },
};
