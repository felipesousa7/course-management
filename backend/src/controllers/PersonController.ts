import { Request, Response } from 'express';
import PersonService from '../services/PersonService';
import { personCreateSchema, personUpdateSchema } from '../schemas/personSchema';

class PersonController {
  async getAllPeople(req: Request, res: Response): Promise<void> {
    try {
      const { name, email, cpf } = req.query;
      const filters: any = {};

      if (name) filters.name = name as string;
      if (email) filters.email = email as string;
      if (cpf) filters.cpf = cpf as string;

      const result = await PersonService.getAllPeople(filters);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async getPersonById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      const result = await PersonService.getPersonById(Number(id));
      
      if (!result.success) {
        res.status(404).json(result);
        return;
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async createPerson(req: Request, res: Response): Promise<void> {
    try {
      // Validação com Joi
      const { error } = personCreateSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await PersonService.createPerson(req.body);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async updatePerson(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      // Validação com Joi
      const { error } = personUpdateSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await PersonService.updatePerson(Number(id), req.body);
      
      if (!result.success) {
        res.status(404).json(result);
        return;
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async deletePerson(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      const result = await PersonService.deletePerson(Number(id));
      
      if (!result.success) {
        res.status(404).json(result);
        return;
      }

      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

}

export default new PersonController();
