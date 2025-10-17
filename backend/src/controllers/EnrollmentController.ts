import { Request, Response } from 'express';
import EnrollmentService from '../services/EnrollmentService';
import { enrollmentCreateSchema, enrollmentUpdateSchema } from '../schemas/enrollmentSchema';

class EnrollmentController {
  async getAllEnrollments(req: Request, res: Response): Promise<void> {
    try {
      const { personName, courseName, active, enrollmentDate, personCpf } = req.query;
      const filters: any = {};

      if (personName) filters.personName = personName as string;
      if (courseName) filters.courseName = courseName as string;
      if (active !== undefined && active !== '') {
        filters.active = String(active) === 'true';
      }
      if (enrollmentDate) filters.enrollmentDate = enrollmentDate as string;
      if (personCpf) filters.personCpf = personCpf as string;

      const result = await EnrollmentService.getAllEnrollments(filters);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async getEnrollmentById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      const result = await EnrollmentService.getEnrollmentById(Number(id));
      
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

  async createEnrollment(req: Request, res: Response): Promise<void> {
    try {
      // Validação com Joi
      const { error } = enrollmentCreateSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      // Converter para formato Prisma
      const enrollmentData = {
        person: {
          connect: { id: req.body.personId }
        },
        course: {
          connect: { id: req.body.courseId }
        },
        active: req.body.active !== undefined ? req.body.active : true,
        grade: req.body.grade || null
      };

      const result = await EnrollmentService.createEnrollment(enrollmentData);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async updateEnrollment(req: Request, res: Response): Promise<void> {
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
      const { error } = enrollmentUpdateSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await EnrollmentService.updateEnrollment(Number(id), req.body);
      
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

  async deleteEnrollment(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      const result = await EnrollmentService.deleteEnrollment(Number(id));
      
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

  async getEnrollmentsByPerson(req: Request, res: Response): Promise<void> {
    try {
      const { personId } = req.params;
      
      if (!personId || isNaN(Number(personId))) {
        res.status(400).json({
          success: false,
          message: 'ID da pessoa inválido'
        });
        return;
      }

      const result = await EnrollmentService.getEnrollmentsByPerson(Number(personId));
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async getEnrollmentsByCourse(req: Request, res: Response): Promise<void> {
    try {
      const { courseId } = req.params;
      
      if (!courseId || isNaN(Number(courseId))) {
        res.status(400).json({
          success: false,
          message: 'ID do curso inválido'
        });
        return;
      }

      const result = await EnrollmentService.getEnrollmentsByCourse(Number(courseId));
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

}

export default new EnrollmentController();
