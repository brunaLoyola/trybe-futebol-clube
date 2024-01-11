import { Request, Router, Response } from 'express';
import Validations from '../middlewares/validations';
import UserController from '../controllers/user.controller';
import { RequestWithRole } from '../Interfaces';

// Instância do controlador de usuário.
const userController = new UserController();

const router = Router();

// Rota para lidar com a requisição de login.
router.post(
  '/',
  Validations.validateLoginFields,
  (req: Request, res: Response) => userController.login(req, res),
);

// Rota para obter o papel (role) do usuário autenticado.
router.get('/role', Validations.validateToken, (req: Request, res: Response) => {
  res.status(200).json({ role: (req as RequestWithRole).role });
});

export default router;
