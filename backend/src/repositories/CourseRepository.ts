import prisma from '../database/client';
import { Prisma } from '@prisma/client';

type CourseWithEnrollments = Prisma.CourseGetPayload<{
  include: {
    enrollments: {
      include: {
        person: true;
      };
    };
  };
}>;

type CourseFilters = {
  name?: string;
  description?: string;
  minWorkload?: number;
  maxWorkload?: number;
  startDate?: string;
  endDate?: string;
};

class CourseRepository {
  async findAll(filters: CourseFilters = {}): Promise<CourseWithEnrollments[]> {
    try {
      const whereClause: Prisma.CourseWhereInput = {};
      
      if (filters.name) {
        whereClause.name = {
          contains: filters.name,
          mode: 'insensitive'
        };
      }
      
      if (filters.description) {
        whereClause.description = {
          contains: filters.description,
          mode: 'insensitive'
        };
      }

      if (filters.minWorkload !== undefined) {
        whereClause.workload = {
          gte: filters.minWorkload
        };
      }

      if (filters.maxWorkload !== undefined) {
        if (whereClause.workload && typeof whereClause.workload === 'object') {
          whereClause.workload.lte = filters.maxWorkload;
        } else {
          whereClause.workload = {
            lte: filters.maxWorkload
          };
        }
      }

      if (filters.startDate) {
        whereClause.startDate = {
          gte: new Date(filters.startDate)
        };
      }

      if (filters.endDate) {
        whereClause.endDate = {
          lte: new Date(filters.endDate)
        };
      }

      return await prisma.course.findMany({
        where: whereClause,
        include: {
          enrollments: {
            include: {
              person: true
            }
          }
        },
        orderBy: {
          name: 'asc'
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar cursos: ${(error as Error).message}`);
    }
  }

  async findById(id: number): Promise<CourseWithEnrollments | null> {
    try {
      return await prisma.course.findUnique({
        where: { id },
        include: {
          enrollments: {
            include: {
              person: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar curso por ID: ${(error as Error).message}`);
    }
  }

  async findByName(name: string): Promise<Prisma.CourseGetPayload<{}> | null> {
    try {
      return await prisma.course.findFirst({
        where: { 
          name: {
            equals: name,
            mode: 'insensitive'
          }
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar curso por nome: ${(error as Error).message}`);
    }
  }

  async create(data: Prisma.CourseCreateInput): Promise<CourseWithEnrollments> {
    return await prisma.course.create({
      data,
      include: {
        enrollments: {
          include: {
            person: true
          }
        }
      }
    });
  }

  async update(id: number, data: Prisma.CourseUpdateInput): Promise<CourseWithEnrollments> {
    return await prisma.course.update({
      where: { id },
      data,
      include: {
        enrollments: {
          include: {
            person: true
          }
        }
      }
    });
  }

  async delete(id: number): Promise<Prisma.CourseGetPayload<{}>> {
    return await prisma.course.delete({
      where: { id }
    });
  }

}

export default new CourseRepository();
