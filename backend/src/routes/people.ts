import express from 'express';
import PersonController from '../controllers/PersonController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Todas as rotas protegidas por autenticação
router.use(authenticateToken);

// GET /people - Listar todas as pessoas com filtros opcionais
router.get('/', PersonController.getAllPeople);

// GET /people/:id - Buscar pessoa por ID
router.get('/:id', PersonController.getPersonById);

// POST /people - Criar nova pessoa
router.post('/', PersonController.createPerson);

// PUT /people/:id - Atualizar pessoa
router.put('/:id', PersonController.updatePerson);

// DELETE /people/:id - Excluir pessoa
router.delete('/:id', PersonController.deletePerson);

export default router;
