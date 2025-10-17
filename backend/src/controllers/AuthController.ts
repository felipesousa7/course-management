import { Request, Response } from 'express';
import { AuthService } from '../services/AuthService';
import { userCreateSchema, userLoginSchema } from '../schemas/userSchema';
import { AuthenticatedRequest } from '../middleware/auth';

export class AuthController {
  static async register(req: Request, res: Response): Promise<void> {
    try {
      const { error, value } = userCreateSchema.validate(req.body);

      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await AuthService.register(value);

      if (!result.success) {
        res.status(400).json(result);
        return;
      }

      res.status(201).json(result);
    } catch (error) {
      console.error('Erro no controller de registro:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  }

  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { error, value } = userLoginSchema.validate(req.body);

      if (error) {
        res.status(400).json({
          success: false,
          message: 'Dados inválidos',
          errors: error.details.map(detail => detail.message)
        });
        return;
      }

      const result = await AuthService.login(value);

      if (!result.success) {
        res.status(401).json(result);
        return;
      }

      res.json(result);
    } catch (error) {
      console.error('Erro no controller de login:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  }

  static async me(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      // Este endpoint será protegido pelo middleware de autenticação
      res.json({
        success: true,
        message: 'Usuário autenticado',
        user: req.user
      });
    } catch (error) {
      console.error('Erro no controller me:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor'
      });
    }
  }
}
