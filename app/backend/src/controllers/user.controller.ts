import { Request, Response } from 'express';
import mapStatusHTTP from '../utils/mapStatusHTTP';
import UserService from '../services/user.service';

// Classe responsável por controlar as operações relacionadas ao usuário
export default class UserController {
  // Construtor que aceita uma instância de UserService ou cria uma nova se não for fornecida
  constructor(private userService = new UserService()) {}

  public async login(req: Request, res: Response): Promise<Response> {
    // Chama o método de login do UserService e obtém o status e os dados resultantes
    const { status, data } = await this.userService.login(req.body);

    if (status !== 'SUCCESSFUL') {
      return res.status(mapStatusHTTP(status)).json(data);
    }
    return res.status(200).json(data);
  }
}
