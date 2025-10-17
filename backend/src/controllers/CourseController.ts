import { Request, Response } from 'express';
import CourseService from '../services/CourseService';
import { courseCreateSchema, courseUpdateSchema } from '../schemas/courseSchema';

class CourseController {
  async getAllCourses(req: Request, res: Response): Promise<void> {
    try {
      const { name, description, minWorkload, maxWorkload, startDate, endDate } = req.query;
      const filters: any = {};

      if (name) filters.name = name as string;
      if (description) filters.description = description as string;
      if (minWorkload) filters.minWorkload = Number(minWorkload);
      if (maxWorkload) filters.maxWorkload = Number(maxWorkload);
      if (startDate) filters.startDate = startDate as string;
      if (endDate) filters.endDate = endDate as string;

      const result = await CourseService.getAllCourses(filters);
      
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async getCourseById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      const result = await CourseService.getCourseById(Number(id));
      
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

  async createCourse(req: Request, res: Response): Promise<void> {
    try {
      // Validação com Joi
      const { error } = courseCreateSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await CourseService.createCourse(req.body);
      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: (error as Error).message
      });
    }
  }

  async updateCourse(req: Request, res: Response): Promise<void> {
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
      const { error } = courseUpdateSchema.validate(req.body);
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await CourseService.updateCourse(Number(id), req.body);
      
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

  async deleteCourse(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      
      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          success: false,
          message: 'ID inválido'
        });
        return;
      }

      const result = await CourseService.deleteCourse(Number(id));
      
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

export default new CourseController();
