import { Request, Router, Response } from 'express';
import TeamController from '../controllers/team.controller';

const teamController = new TeamController(); // Cria uma instância do controlador TeamController.

const router = Router(); // Cria um objeto de roteador Express.

// Define uma rota para obter todas as equipes.
router.get('/', (req: Request, res: Response) => teamController.getAll(req, res));

// Define uma rota para obter uma equipe pelo seu ID.
router.get('/:id', (req: Request, res: Response) => teamController.getById(req, res));

export default router;
