import express from 'express';
import CourseController from '../controllers/CourseController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Todas as rotas protegidas por autenticação
router.use(authenticateToken);

// GET /courses - Listar todos os cursos com filtros opcionais
router.get('/', CourseController.getAllCourses);

// GET /courses/:id - Buscar curso por ID
router.get('/:id', CourseController.getCourseById);

// POST /courses - Criar novo curso
router.post('/', CourseController.createCourse);

// PUT /courses/:id - Atualizar curso
router.put('/:id', CourseController.updateCourse);

// DELETE /courses/:id - Excluir curso
router.delete('/:id', CourseController.deleteCourse);

export default router;
