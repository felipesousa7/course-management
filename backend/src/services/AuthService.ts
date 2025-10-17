import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'sua-chave-secreta-super-segura';
const JWT_EXPIRES_IN = '24h';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

export class AuthService {
  static async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      // Verificar se email já existe
      const existingUser = await prisma.user.findUnique({
        where: { email: userData.email }
      });

      if (existingUser) {
        return {
          success: false,
          message: 'Email já cadastrado'
        };
      }

      // Hash da senha
      const hashedPassword = await bcrypt.hash(userData.password, 10);

      // Criar usuário
      const user = await prisma.user.create({
        data: {
          name: userData.name,
          email: userData.email,
          password: hashedPassword
        }
      });

      // Gerar token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      return {
        success: true,
        message: 'Usuário criado com sucesso',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      };
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      return {
        success: false,
        message: 'Erro interno do servidor'
      };
    }
  }

  static async login(loginData: LoginData): Promise<AuthResponse> {
    try {
      // Buscar usuário
      const user = await prisma.user.findUnique({
        where: { email: loginData.email }
      });

      if (!user) {
        return {
          success: false,
          message: 'Email ou senha incorretos'
        };
      }

      // Verificar senha
      const isPasswordValid = await bcrypt.compare(loginData.password, user.password);

      if (!isPasswordValid) {
        return {
          success: false,
          message: 'Email ou senha incorretos'
        };
      }

      // Gerar token
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );

      return {
        success: true,
        message: 'Login realizado com sucesso',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      };
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      return {
        success: false,
        message: 'Erro interno do servidor'
      };
    }
  }

  static async verifyToken(token: string): Promise<{ userId: number; email: string } | null> {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { userId: number; email: string };
      return decoded;
    } catch (error) {
      return null;
    }
  }
}
