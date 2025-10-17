import CourseRepository from '../repositories/CourseRepository';
import { Prisma } from '@prisma/client';
import { getCourseStatus } from '../utils/validators';

type FormattedCourse = {
  id: number;
  name: string;
  description: string | null;
  workload: number;
  startDate: Date | null;
  endDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
  status: 'upcoming' | 'active' | 'finished';
  enrollmentCount: number;
  enrollments: any[];
};

type CourseFilters = {
  name?: string;
  description?: string;
  status?: 'upcoming' | 'active' | 'finished';
};

type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  message: string;
  total?: number;
  errors?: string[];
};

class CourseService {
  async getAllCourses(filters: CourseFilters = {}): Promise<ApiResponse<FormattedCourse[]>> {
    try {
      const courses = await CourseRepository.findAll(filters);
      
      // Formatar dados para resposta
      const formattedCourses = courses.map(course => ({
        ...course,
        status: course.startDate && course.endDate ? getCourseStatus(course.startDate, course.endDate) : 'upcoming',
        enrollmentCount: course.enrollments?.length || 0
      }));

      return {
        success: true,
        data: formattedCourses,
        message: 'Cursos listados com sucesso',
        total: formattedCourses.length
      };
    } catch (error) {
      throw new Error(`Erro ao buscar cursos: ${(error as Error).message}`);
    }
  }

  async getCourseById(id: number): Promise<ApiResponse<FormattedCourse>> {
    try {
      const course = await CourseRepository.findById(id);
      
      if (!course) {
        return {
          success: false,
          message: 'Curso não encontrado'
        };
      }

      // Formatar dados para resposta
      const formattedCourse = {
        ...course,
        status: course.startDate && course.endDate ? getCourseStatus(course.startDate, course.endDate) : 'upcoming',
        enrollmentCount: course.enrollments?.length || 0
      };

      return {
        success: true,
        data: formattedCourse,
        message: 'Curso encontrado com sucesso'
      };
    } catch (error) {
      throw new Error(`Erro ao buscar curso: ${(error as Error).message}`);
    }
  }

  async createCourse(courseData: Prisma.CourseCreateInput): Promise<ApiResponse<FormattedCourse>> {
    try {
      // Validações de negócio
      if (courseData.startDate && courseData.endDate) {
        const startDate = new Date(courseData.startDate as Date);
        const endDate = new Date(courseData.endDate as Date);
        
        if (endDate <= startDate) {
          throw new Error('Data de fim deve ser posterior à data de início');
        }
      }

      // Verificar se já existe curso com mesmo nome
      if (typeof courseData.name === 'string') {
        const existingCourse = await CourseRepository.findByName(courseData.name);
        if (existingCourse) {
          throw new Error('Já existe um curso com este nome');
        }
      }

      // Processar dados antes de enviar para o repository
      const processedData = {
        ...courseData,
        workload: typeof courseData.workload === 'string' ? parseInt(courseData.workload) : courseData.workload,
        startDate: courseData.startDate ? new Date(courseData.startDate) : null,
        endDate: courseData.endDate ? new Date(courseData.endDate) : null
      };

      const course = await CourseRepository.create(processedData);
      
      // Formatar dados para resposta
      const formattedCourse = {
        ...course,
        status: course.startDate && course.endDate ? getCourseStatus(course.startDate, course.endDate) : 'upcoming',
        enrollmentCount: 0
      };

      return {
        success: true,
        data: formattedCourse,
        message: 'Curso criado com sucesso'
      };
    } catch (error) {
      console.error('Erro ao criar curso:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Invalid value')) {
          if (error.message.includes('workload')) {
            throw new Error('Carga horária deve ser um número válido');
          }
          if (error.message.includes('startDate') || error.message.includes('endDate')) {
            throw new Error('Data inválida');
          }
          throw new Error('Dados inválidos');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('posterior') || error.message.includes('mesmo nome')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async updateCourse(id: number, courseData: Prisma.CourseUpdateInput): Promise<ApiResponse<FormattedCourse>> {
    try {
      const existingCourse = await CourseRepository.findById(id);
      if (!existingCourse) {
        throw new Error('Curso não encontrado');
      }

      // Validações de negócio se dados estão sendo atualizados
      if (courseData.startDate && courseData.endDate) {
        const startDate = new Date(courseData.startDate as Date);
        const endDate = new Date(courseData.endDate as Date);
        
        if (endDate <= startDate) {
          throw new Error('Data de fim deve ser posterior à data de início');
        }
      }

      // Verificar se nome já existe (excluindo curso atual)
      if (typeof courseData.name === 'string') {
        const existingCourseByName = await CourseRepository.findByName(courseData.name);
        if (existingCourseByName && existingCourseByName.id !== id) {
          throw new Error('Já existe um curso com este nome');
        }
      }

      // Processar dados antes de enviar para o repository
      const processedData: Prisma.CourseUpdateInput = {};
      
      if (courseData.name !== undefined) processedData.name = courseData.name;
      if (courseData.description !== undefined) processedData.description = courseData.description;
      if (courseData.workload !== undefined) {
        processedData.workload = typeof courseData.workload === 'string' ? parseInt(courseData.workload) : courseData.workload;
      }
      
      if (courseData.startDate !== undefined) {
        processedData.startDate = typeof courseData.startDate === 'string' ? new Date(courseData.startDate) : courseData.startDate;
      }
      
      if (courseData.endDate !== undefined) {
        processedData.endDate = typeof courseData.endDate === 'string' ? new Date(courseData.endDate) : courseData.endDate;
      }

      const course = await CourseRepository.update(id, processedData);
      
      // Formatar dados para resposta
      const formattedCourse = {
        ...course,
        status: course.startDate && course.endDate ? getCourseStatus(course.startDate, course.endDate) : 'upcoming',
        enrollmentCount: course.enrollments?.length || 0
      };

      return {
        success: true,
        data: formattedCourse,
        message: 'Curso atualizado com sucesso'
      };
    } catch (error) {
      console.error('Erro ao atualizar curso:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Invalid value')) {
          if (error.message.includes('workload')) {
            throw new Error('Carga horária deve ser um número válido');
          }
          if (error.message.includes('startDate') || error.message.includes('endDate')) {
            throw new Error('Data inválida');
          }
          throw new Error('Dados inválidos');
        }
        if (error.message.includes('Record to update not found')) {
          throw new Error('Curso não encontrado');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('posterior') || error.message.includes('mesmo nome') || error.message.includes('não encontrado')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async deleteCourse(id: number): Promise<ApiResponse> {
    try {
      const existingCourse = await CourseRepository.findById(id);
      if (!existingCourse) {
        throw new Error('Curso não encontrado');
      }

      // O cascade delete do Prisma vai remover automaticamente as inscrições relacionadas
      await CourseRepository.delete(id);
      
      return {
        success: true,
        message: 'Curso excluído com sucesso'
      };
    } catch (error) {
      console.error('Erro ao excluir curso:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Record to delete does not exist')) {
          throw new Error('Curso não encontrado');
        }
        if (error.message.includes('Foreign key constraint')) {
          throw new Error('Não é possível excluir curso com inscrições ativas');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('não encontrado') || error.message.includes('inscrições ativas')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

}

export default new CourseService();
