import PersonRepository from '../repositories/PersonRepository';
import { Prisma } from '@prisma/client';
import { validateCPF, validateEmail, formatCPF } from '../utils/validators';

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

type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  message: string;
  total?: number;
  errors?: string[];
};

class PersonService {
  async getAllPeople(filters: PersonFilters = {}): Promise<ApiResponse<PersonWithEnrollments[]>> {
    try {
      const people = await PersonRepository.findAll(filters);
      
      // Formatar dados para resposta
      const formattedPeople = people.map(person => ({
        ...person,
        cpf: formatCPF(person.cpf)
      }));

      return {
        success: true,
        data: formattedPeople,
        message: 'Pessoas listadas com sucesso',
        total: formattedPeople.length
      };
    } catch (error) {
      throw new Error(`Erro ao buscar pessoas: ${(error as Error).message}`);
    }
  }

  async getPersonById(id: number): Promise<ApiResponse<PersonWithEnrollments>> {
    try {
      const person = await PersonRepository.findById(id);
      
      if (!person) {
        return {
          success: false,
          message: 'Pessoa não encontrada'
        };
      }

      // Formatar dados para resposta
      const formattedPerson = {
        ...person,
        cpf: formatCPF(person.cpf)
      };

      return {
        success: true,
        data: formattedPerson,
        message: 'Pessoa encontrada com sucesso'
      };
    } catch (error) {
      throw new Error(`Erro ao buscar pessoa: ${(error as Error).message}`);
    }
  }

  async createPerson(personData: Prisma.PersonCreateInput): Promise<ApiResponse<PersonWithEnrollments>> {
    try {
      // Validações de negócio
      if (typeof personData.cpf === 'string' && !validateCPF(personData.cpf)) {
        throw new Error('CPF inválido');
      }

      if (typeof personData.email === 'string' && !validateEmail(personData.email)) {
        throw new Error('Email inválido');
      }

      // Verificar se CPF já existe
      if (typeof personData.cpf === 'string') {
        const existingPersonByCpf = await PersonRepository.findByCpf(personData.cpf.replace(/[^\d]/g, ''));
        if (existingPersonByCpf) {
          throw new Error('CPF já cadastrado');
        }
      }

      // Verificar se email já existe
      if (typeof personData.email === 'string') {
        const existingPersonByEmail = await PersonRepository.findByEmail(personData.email);
        if (existingPersonByEmail) {
          throw new Error('Email já cadastrado');
        }
      }

      // Processar dados antes de enviar para o repository
      const processedData = {
        ...personData,
        cpf: typeof personData.cpf === 'string' ? personData.cpf.replace(/[^\d]/g, '') : personData.cpf
      };

      const person = await PersonRepository.create(processedData);
      
      // Formatar dados para resposta
      const formattedPerson = {
        ...person,
        cpf: formatCPF(person.cpf)
      };

      return {
        success: true,
        data: formattedPerson,
        message: 'Pessoa criada com sucesso'
      };
    } catch (error) {
      console.error('Erro ao criar pessoa:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint')) {
          if (error.message.includes('email')) {
            throw new Error('Este email já está cadastrado');
          }
          if (error.message.includes('cpf')) {
            throw new Error('Este CPF já está cadastrado');
          }
        }
        if (error.message.includes('Invalid value')) {
          throw new Error('Data de nascimento inválida');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('já cadastrado') || error.message.includes('inválido')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async updatePerson(id: number, personData: Prisma.PersonUpdateInput): Promise<ApiResponse<PersonWithEnrollments>> {
    try {
      const existingPerson = await PersonRepository.findById(id);
      if (!existingPerson) {
        throw new Error('Pessoa não encontrada');
      }

      // Validações de negócio se dados estão sendo atualizados
      if (personData.cpf && typeof personData.cpf === 'string' && !validateCPF(personData.cpf)) {
        throw new Error('CPF inválido');
      }

      if (personData.email && typeof personData.email === 'string' && !validateEmail(personData.email)) {
        throw new Error('Email inválido');
      }

      // Verificar se CPF já existe (excluindo pessoa atual)
      if (personData.cpf && typeof personData.cpf === 'string') {
        const existingPersonByCpf = await PersonRepository.findByCpf(personData.cpf.replace(/[^\d]/g, ''));
        if (existingPersonByCpf && existingPersonByCpf.id !== id) {
          throw new Error('CPF já cadastrado');
        }
      }

      // Verificar se email já existe (excluindo pessoa atual)
      if (personData.email && typeof personData.email === 'string') {
        const existingPersonByEmail = await PersonRepository.findByEmail(personData.email);
        if (existingPersonByEmail && existingPersonByEmail.id !== id) {
          throw new Error('Email já cadastrado');
        }
      }

      // Processar dados antes de enviar para o repository
      const processedData: Prisma.PersonUpdateInput = {};
      
      if (personData.name !== undefined) processedData.name = personData.name;
      if (personData.email !== undefined) processedData.email = personData.email;
      
      if (personData.cpf !== undefined) {
        processedData.cpf = typeof personData.cpf === 'string' ? personData.cpf.replace(/[^\d]/g, '') : personData.cpf;
      }

      const person = await PersonRepository.update(id, processedData);
      
      // Formatar dados para resposta
      const formattedPerson = {
        ...person,
        cpf: formatCPF(person.cpf)
      };

      return {
        success: true,
        data: formattedPerson,
        message: 'Pessoa atualizada com sucesso'
      };
    } catch (error) {
      console.error('Erro ao atualizar pessoa:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Unique constraint')) {
          if (error.message.includes('email')) {
            throw new Error('Este email já está cadastrado');
          }
          if (error.message.includes('cpf')) {
            throw new Error('Este CPF já está cadastrado');
          }
        }
        if (error.message.includes('Invalid value')) {
          throw new Error('Data de nascimento inválida');
        }
        if (error.message.includes('Record to update not found')) {
          throw new Error('Pessoa não encontrada');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('já cadastrado') || error.message.includes('inválido') || error.message.includes('não encontrada')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

  async deletePerson(id: number): Promise<ApiResponse> {
    try {
      const existingPerson = await PersonRepository.findById(id);
      if (!existingPerson) {
        throw new Error('Pessoa não encontrada');
      }

      // Verificar se pessoa tem inscrições ativas
      const activeEnrollments = existingPerson.enrollments?.filter(
        (enrollment: any) => enrollment.status === 'active'
      );

      if (activeEnrollments && activeEnrollments.length > 0) {
        throw new Error('Não é possível excluir pessoa com inscrições ativas');
      }

      await PersonRepository.delete(id);
      
      return {
        success: true,
        message: 'Pessoa excluída com sucesso'
      };
    } catch (error) {
      console.error('Erro ao excluir pessoa:', error);
      
      // Tratar erros específicos do Prisma
      if (error instanceof Error) {
        if (error.message.includes('Record to delete does not exist')) {
          throw new Error('Pessoa não encontrada');
        }
        if (error.message.includes('Foreign key constraint')) {
          throw new Error('Não é possível excluir pessoa com inscrições ativas');
        }
        // Se já é uma mensagem amigável, apenas repassa
        if (error.message.includes('não encontrada') || error.message.includes('inscrições ativas')) {
          throw error;
        }
      }
      
      throw new Error('Erro interno do servidor');
    }
  }

}

export default new PersonService();
