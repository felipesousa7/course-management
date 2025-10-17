import EnrollmentRepository from '../repositories/EnrollmentRepository';
import PersonRepository from '../repositories/PersonRepository';
import CourseRepository from '../repositories/CourseRepository';
import { Prisma } from '@prisma/client';

type FormattedEnrollment = {
  id: number;
  personId: number;
  courseId: number;
  active: boolean;
  grade: number | null;
  enrollmentDate: Date;
  createdAt: Date;
  updatedAt: Date;
  person: any;
  course: any;
};

type EnrollmentFilters = {
  personName?: string;
  courseName?: string;
  active?: boolean;
};

type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  message: string;
  total?: number;
  errors?: string[];
};

class EnrollmentService {
  async getAllEnrollments(filters: EnrollmentFilters = {}): Promise<ApiResponse<FormattedEnrollment[]>> {
    try {
      const enrollments = await EnrollmentRepository.findAll(filters);
      
      // Formatar dados para resposta
      const formattedEnrollments = enrollments.map(enrollment => ({
        ...enrollment,
        grade: enrollment.grade ? Number(enrollment.grade) : null,
        person: {
          ...enrollment.person,
          cpf: enrollment.person.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
        },
        course: {
          ...enrollment.course
        }
      }));

      return {
        success: true,
        data: formattedEnrollments,
        message: 'Inscrições listadas com sucesso',
        total: formattedEnrollments.length
      };
    } catch (error) {
      throw new Error(`Erro ao buscar inscrições: ${(error as Error).message}`);
    }
  }

  async getEnrollmentById(id: number): Promise<ApiResponse<FormattedEnrollment>> {
    try {
      const enrollment = await EnrollmentRepository.findById(id);
      
      if (!enrollment) {
        return {
          success: false,
          message: 'Inscrição não encontrada'
        };
      }

      // Formatar dados para resposta
      const formattedEnrollment = {
        ...enrollment,
        grade: enrollment.grade ? Number(enrollment.grade) : null,
        person: {
          ...enrollment.person,
          cpf: enrollment.person.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
        },
        course: {
          ...enrollment.course
        }
      };

      return {
        success: true,
        data: formattedEnrollment,
        message: 'Inscrição encontrada com sucesso'
      };
    } catch (error) {
      throw new Error(`Erro ao buscar inscrição: ${(error as Error).message}`);
    }
  }

  async createEnrollment(enrollmentData: Prisma.EnrollmentCreateInput): Promise<ApiResponse<FormattedEnrollment>> {
    try {
      // Validações de negócio
      if (!enrollmentData.person || !enrollmentData.course) {
        throw new Error('Pessoa e curso são obrigatórios');
      }

      const personId = typeof enrollmentData.person === 'object' ? enrollmentData.person.connect?.id : enrollmentData.person;
      const courseId = typeof enrollmentData.course === 'object' ? enrollmentData.course.connect?.id : enrollmentData.course;

      if (!personId || !courseId) {
        throw new Error('IDs de pessoa e curso são obrigatórios');
      }

      // Verificar se pessoa existe
      const person = await PersonRepository.findById(Number(personId));
      if (!person) {
        throw new Error('Pessoa não encontrada');
      }

      // Verificar se curso existe
      const course = await CourseRepository.findById(Number(courseId));
      if (!course) {
        throw new Error('Curso não encontrado');
      }

      // Verificar se já existe inscrição para esta pessoa neste curso
      const existingEnrollment = await EnrollmentRepository.findByPersonAndCourse(Number(personId), Number(courseId));
      if (existingEnrollment) {
        throw new Error('Pessoa já está inscrita neste curso');
      }

      const enrollment = await EnrollmentRepository.create(enrollmentData);
      
      // Formatar dados para resposta
      const formattedEnrollment = {
        ...enrollment,
        grade: enrollment.grade ? Number(enrollment.grade) : null,
        person: {
          ...enrollment.person,
          cpf: enrollment.person.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
        },
        course: {
          ...enrollment.course
        }
      };

      return {
        success: true,
        data: formattedEnrollment,
        message: 'Inscrição criada com sucesso'
      };
    } catch (error) {
      console.error('Erro ao criar inscrição:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint')) {
          throw new Error('Esta pessoa já está inscrita neste curso');
        }
        if (error.message.includes('Foreign key constraint')) {
          if (error.message.includes('personId')) {
            throw new Error('Pessoa não encontrada');
          }
          if (error.message.includes('courseId')) {
            throw new Error('Curso não encontrado');
          }
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('já está inscrita') || error.message.includes('não encontrada')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async updateEnrollment(id: number, enrollmentData: Prisma.EnrollmentUpdateInput): Promise<ApiResponse<FormattedEnrollment>> {
    try {
      const existingEnrollment = await EnrollmentRepository.findById(id);
      if (!existingEnrollment) {
        throw new Error('Inscrição não encontrada');
      }

      // Processar dados antes de enviar para o repository
      const processedData: Prisma.EnrollmentUpdateInput = {};
      
      if (enrollmentData.person !== undefined) {
        processedData.person = enrollmentData.person;
      }
      
      if (enrollmentData.course !== undefined) {
        processedData.course = enrollmentData.course;
      }
      
      if (enrollmentData.active !== undefined) {
        processedData.active = typeof enrollmentData.active === 'string' ? enrollmentData.active === 'true' : enrollmentData.active;
      }
      
      if (enrollmentData.grade !== undefined) {
        processedData.grade = typeof enrollmentData.grade === 'string' ? parseFloat(enrollmentData.grade) : enrollmentData.grade;
      }

      const enrollment = await EnrollmentRepository.update(id, processedData);
      
      // Formatar dados para resposta
      const formattedEnrollment = {
        ...enrollment,
        grade: enrollment.grade ? Number(enrollment.grade) : null,
        person: {
          ...enrollment.person,
          cpf: enrollment.person.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
        },
        course: {
          ...enrollment.course
        }
      };

      return {
        success: true,
        data: formattedEnrollment,
        message: 'Inscrição atualizada com sucesso'
      };
    } catch (error) {
      console.error('Erro ao atualizar inscrição:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Record to update not found')) {
          throw new Error('Inscrição não encontrada');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('não encontrada')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async deleteEnrollment(id: number): Promise<ApiResponse> {
    try {
      const existingEnrollment = await EnrollmentRepository.findById(id);
      if (!existingEnrollment) {
        throw new Error('Inscrição não encontrada');
      }

      await EnrollmentRepository.delete(id);
      
      return {
        success: true,
        message: 'Inscrição excluída com sucesso'
      };
    } catch (error) {
      console.error('Erro ao excluir inscrição:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Record to delete does not exist')) {
          throw new Error('Inscrição não encontrada');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('não encontrada')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async getEnrollmentsByPerson(personId: number): Promise<ApiResponse<FormattedEnrollment[]>> {
    try {
      const enrollments = await EnrollmentRepository.getEnrollmentsByPerson(personId);
      
      // Formatar dados para resposta
      const formattedEnrollments = enrollments.map(enrollment => ({
        ...enrollment,
        grade: enrollment.grade ? Number(enrollment.grade) : null,
        person: {
          ...enrollment.person,
          cpf: enrollment.person.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
        },
        course: {
          ...enrollment.course
        }
      }));

      return {
        success: true,
        data: formattedEnrollments,
        message: 'Inscrições da pessoa listadas com sucesso',
        total: formattedEnrollments.length
      };
    } catch (error) {
      throw new Error(`Erro ao buscar inscrições da pessoa: ${(error as Error).message}`);
    }
  }

  async getEnrollmentsByCourse(courseId: number): Promise<ApiResponse<FormattedEnrollment[]>> {
    try {
      const enrollments = await EnrollmentRepository.getEnrollmentsByCourse(courseId);
      
      // Formatar dados para resposta
      const formattedEnrollments = enrollments.map(enrollment => ({
        ...enrollment,
        grade: enrollment.grade ? Number(enrollment.grade) : null,
        person: {
          ...enrollment.person,
          cpf: enrollment.person.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
        },
        course: {
          ...enrollment.course
        }
      }));

      return {
        success: true,
        data: formattedEnrollments,
        message: 'Inscrições do curso listadas com sucesso',
        total: formattedEnrollments.length
      };
    } catch (error) {
      throw new Error(`Erro ao buscar inscrições do curso: ${(error as Error).message}`);
    }
  }

}

export default new EnrollmentService();
