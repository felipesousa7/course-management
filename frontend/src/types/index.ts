// Tipos para Pessoa
export interface Person {
  id: number;
  name: string;
  email: string;
  cpf: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePersonData {
  name: string;
  email: string;
  cpf: string;
}

export interface UpdatePersonData extends Partial<CreatePersonData> {}

// Tipos para Curso
export interface Course {
  id: number;
  name: string;
  description?: string;
  workload: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseData {
  name: string;
  description?: string;
  workload: number;
  startDate?: string;
  endDate?: string;
}

export interface UpdateCourseData extends Partial<CreateCourseData> {}

// Tipos para Inscrição
export interface Enrollment {
  id: number;
  personId: number;
  courseId: number;
  active: boolean;
  grade?: number;
  enrollmentDate: string;
  createdAt: string;
  updatedAt: string;
  person?: Person;
  course?: Course;
}

export interface CreateEnrollmentData {
  personId: number;
  courseId: number;
  active?: boolean;
  grade?: number;
}

export interface UpdateEnrollmentData {
  active?: boolean;
  grade?: number;
}

// Tipos para API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  message: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Tipos para filtros
export interface PersonFilters {
  name?: string;
  email?: string;
  cpf?: string;
}

export interface CourseFilters {
  name?: string;
  description?: string;
  minWorkload?: number;
  maxWorkload?: number;
  startDate?: string;
  endDate?: string;
}

export interface EnrollmentFilters {
  personName?: string;
  courseName?: string;
  active?: boolean;
  enrollmentDate?: string;
  personCpf?: string;
}

// Tipos para Autenticação
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}