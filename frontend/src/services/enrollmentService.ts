import { apiUtils } from './api';
import type { ApiResponse, PaginatedResponse, Enrollment, CreateEnrollmentData, UpdateEnrollmentData, EnrollmentFilters } from '../types';

export const enrollmentService = {
  // Listar todas as inscrições com filtros opcionais
  async getAll(filters?: EnrollmentFilters): Promise<PaginatedResponse<Enrollment>> {
    const queryString = apiUtils.buildQueryString(filters || {});
    return apiUtils.get<PaginatedResponse<Enrollment>>(`/enrollments?${queryString}`);
  },

  // Buscar inscrição por ID
  async getById(id: number): Promise<ApiResponse<Enrollment>> {
    return apiUtils.get<ApiResponse<Enrollment>>(`/enrollments/${id}`);
  },

  // Buscar inscrições por pessoa
  async getByPerson(personId: number): Promise<PaginatedResponse<Enrollment>> {
    return apiUtils.get<PaginatedResponse<Enrollment>>(`/enrollments/person/${personId}`);
  },

  // Buscar inscrições por curso
  async getByCourse(courseId: number): Promise<PaginatedResponse<Enrollment>> {
    return apiUtils.get<PaginatedResponse<Enrollment>>(`/enrollments/course/${courseId}`);
  },

  // Criar nova inscrição
  async create(data: CreateEnrollmentData): Promise<ApiResponse<Enrollment>> {
    return apiUtils.post<ApiResponse<Enrollment>>('/enrollments', data);
  },

  // Atualizar status da inscrição
  async update(id: number, data: UpdateEnrollmentData): Promise<ApiResponse<Enrollment>> {
    return apiUtils.put<ApiResponse<Enrollment>>(`/enrollments/${id}`, data);
  },

  // Excluir inscrição
  async delete(id: number): Promise<ApiResponse<void>> {
    return apiUtils.delete<ApiResponse<void>>(`/enrollments/${id}`);
  },
};
