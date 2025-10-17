import prisma from '../database/client';
import { Prisma } from '@prisma/client';

type PersonWithEnrollments = Prisma.PersonGetPayload<{
  include: {
    enrollments: {
      include: {
        course: true;
      };
    };
  };
}>;

type PersonFilters = {
  name?: string;
  email?: string;
  cpf?: string;
};

class PersonRepository {
  async findAll(filters: PersonFilters = {}): Promise<PersonWithEnrollments[]> {
    try {
      const whereClause: Prisma.PersonWhereInput = {};
      
      if (filters.name) {
        whereClause.name = {
          contains: filters.name,
          mode: 'insensitive'
        };
      }
      
      if (filters.email) {
        whereClause.email = {
          contains: filters.email,
          mode: 'insensitive'
        };
      }
      
      if (filters.cpf) {
        whereClause.cpf = filters.cpf;
      }

      return await prisma.person.findMany({
        where: whereClause,
        include: {
          enrollments: {
            include: {
              course: true
            }
          }
        },
        orderBy: {
          name: 'asc'
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar pessoas: ${(error as Error).message}`);
    }
  }

  async findById(id: number): Promise<PersonWithEnrollments | null> {
    try {
      return await prisma.person.findUnique({
        where: { id },
        include: {
          enrollments: {
            include: {
              course: true
            }
          }
        }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar pessoa por ID: ${(error as Error).message}`);
    }
  }

  async findByCpf(cpf: string): Promise<Prisma.PersonGetPayload<{}> | null> {
    try {
      return await prisma.person.findUnique({
        where: { cpf }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar pessoa por CPF: ${(error as Error).message}`);
    }
  }

  async findByEmail(email: string): Promise<Prisma.PersonGetPayload<{}> | null> {
    try {
      return await prisma.person.findUnique({
        where: { email }
      });
    } catch (error) {
      throw new Error(`Erro ao buscar pessoa por email: ${(error as Error).message}`);
    }
  }

  async create(data: Prisma.PersonCreateInput): Promise<PersonWithEnrollments> {
    return await prisma.person.create({
      data,
      include: {
        enrollments: {
          include: {
            course: true
          }
        }
      }
    });
  }

  async update(id: number, data: Prisma.PersonUpdateInput): Promise<PersonWithEnrollments> {
    return await prisma.person.update({
      where: { id },
      data,
      include: {
        enrollments: {
          include: {
            course: true
          }
        }
      }
    });
  }

  async delete(id: number): Promise<Prisma.PersonGetPayload<{}>> {
    return await prisma.person.delete({
      where: { id }
    });
  }

}

export default new PersonRepository();
