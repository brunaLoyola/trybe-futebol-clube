import { Request, Response, Router } from 'express';
import queryString from '../middlewares/queryString';
import MatchController from '../controllers/match.controller';
import Validations from '../middlewares/validations';

const matchController = new MatchController();

const router = Router();

// Rota GET para obter todas as partidas, com suporte a manipulação de query string.
router.get(
  '/',
  queryString,
  (req: Request, res: Response) => matchController.getAll(req, res),
);

// Rota POST para criar uma nova partida, com validações de token e parâmetros da partida.
router.post(
  '/',
  Validations.validateToken,
  Validations.validateNewMatch,
  (req: Request, res: Response) => matchController.post(req, res),
);

// Rota PATCH para atualizar uma partida, com validação de token.
router.patch(
  '/:id',
  Validations.validateToken,
  (req: Request, res: Response) => matchController.update(req, res),
);

// Rota PATCH para encerrar uma partida, com validação de token.
router.patch(
  '/:id/finish',
  Validations.validateToken,
  (req: Request, res: Response) => matchController.finishMatch(req, res),
);

export default router;
