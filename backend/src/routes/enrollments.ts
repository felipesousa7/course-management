import express from 'express';
import EnrollmentController from '../controllers/EnrollmentController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Todas as rotas protegidas por autenticação
router.use(authenticateToken);

// GET /enrollments - Listar todas as inscrições com filtros opcionais
router.get('/', EnrollmentController.getAllEnrollments);

// GET /enrollments/person/:personId - Inscrições por pessoa
router.get('/person/:personId', EnrollmentController.getEnrollmentsByPerson);

// GET /enrollments/course/:courseId - Inscrições por curso
router.get('/course/:courseId', EnrollmentController.getEnrollmentsByCourse);

// GET /enrollments/:id - Buscar inscrição por ID
router.get('/:id', EnrollmentController.getEnrollmentById);

// POST /enrollments - Criar nova inscrição
router.post('/', EnrollmentController.createEnrollment);

// PUT /enrollments/:id - Atualizar status da inscrição
router.put('/:id', EnrollmentController.updateEnrollment);

// DELETE /enrollments/:id - Excluir inscrição
router.delete('/:id', EnrollmentController.deleteEnrollment);

export default router;
