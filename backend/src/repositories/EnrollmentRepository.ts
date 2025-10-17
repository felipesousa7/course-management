import prisma from '../database/client';
import { Prisma } from '@prisma/client';

type EnrollmentWithRelations = Prisma.EnrollmentGetPayload<{
  include: {
    person: true;
    course: true;
  };
}>;

type EnrollmentFilters = {
  personName?: string;
  courseName?: string;
  active?: boolean;
  enrollmentDate?: string;
  personCpf?: string;
};

class EnrollmentRepository {
  async findAll(filters: EnrollmentFilters = {}): Promise<EnrollmentWithRelations[]> {
    try {
      const whereClause: Prisma.EnrollmentWhereInput = {};
      
      if (filters.personName) {
        whereClause.person = {
          name: {
            contains: filters.personName,
            mode: 'insensitive'
          }
        };
      }
      
      if (filters.courseName) {
        whereClause.course = {
          name: {
            contains: filters.courseName,
            mode: 'insensitive'
          }
        };
      }
      
      if (filters.active !== undefined) {
        whereClause.active = filters.active;
      }

      if (filters.enrollmentDate) {
        // Criar data no formato YYYY-MM-DD para evitar problemas de timezone
        const dateStr = filters.enrollmentDate; // formato: 2025-10-12
        const startOfDay = new Date(dateStr + 'T00:00:00.000Z');
        const endOfDay = new Date(dateStr + 'T23:59:59.999Z');
        
        whereClause.enrollmentDate = {
          gte: startOfDay,
          lte: endOfDay
        };
      }

      if (filters.personCpf) {
        if (whereClause.person) {
          whereClause.person.cpf = filters.personCpf;
        } else {
          whereClause.person = {
            cpf: filters.personCpf
          };
        }
      }

      return await prisma.enrollment.findMany({
        where: whereClause,
        include: {
          person: true,
          course: true
        },
        orderBy: {
          enrollmentDate: 'desc'
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar inscrições: ${(error as Error).message}`);
    }
  }

  async findById(id: number): Promise<EnrollmentWithRelations | null> {
    try {
      return await prisma.enrollment.findUnique({
        where: { id },
        include: {
          person: true,
          course: true
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar inscrição por ID: ${(error as Error).message}`);
    }
  }

  async findByPersonAndCourse(personId: number, courseId: number): Promise<Prisma.EnrollmentGetPayload<{}> | null> {
    try {
      return await prisma.enrollment.findUnique({
        where: {
          personId_courseId: {
            personId,
            courseId
          }
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar inscrição por pessoa e curso: ${(error as Error).message}`);
    }
  }

  async create(data: Prisma.EnrollmentCreateInput): Promise<EnrollmentWithRelations> {
    return await prisma.enrollment.create({
      data,
      include: {
        person: true,
        course: true
      }
    });
  }

  async update(id: number, data: Prisma.EnrollmentUpdateInput): Promise<EnrollmentWithRelations> {
    return await prisma.enrollment.update({
      where: { id },
      data,
      include: {
        person: true,
        course: true
      }
    });
  }

  async delete(id: number): Promise<Prisma.EnrollmentGetPayload<{}>> {
    return await prisma.enrollment.delete({
      where: { id }
    });
  }


  async getEnrollmentsByPerson(personId: number): Promise<EnrollmentWithRelations[]> {
    try {
      return await prisma.enrollment.findMany({
        where: { personId },
        include: {
          person: true,
          course: true
        },
        orderBy: {
          enrollmentDate: 'desc'
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar inscrições por pessoa: ${(error as Error).message}`);
    }
  }

  async getEnrollmentsByCourse(courseId: number): Promise<EnrollmentWithRelations[]> {
    try {
      return await prisma.enrollment.findMany({
        where: { courseId },
        include: {
          person: true,
          course: true
        },
        orderBy: {
          enrollmentDate: 'desc'
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar inscrições por curso: ${(error as Error).message}`);
    }
  }
}

export default new EnrollmentRepository();
