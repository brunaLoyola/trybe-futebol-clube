import { NextFunction, Request, Response } from 'express';
import { RequestWithRole } from '../Interfaces';
import JWT from '../utils/JWT';
import MatchModel from '../models/match.model';

export default class Validations {
  // Método estático para validar um endereço de e-mail usando uma expressão regular.
  static validateEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailRegex.test(email);
  }

  // Middleware para validar os campos de login.
  static validateLoginFields(req: Request, res: Response, next: NextFunction): Response | void {
    const { email, password } = req.body;

    // Verifica se todos os campos necessários estão preenchidos.
    if (!email || !password) return res.status(400).json({ message: 'All fields must be filled' });

    // Verifica se o e-mail é válido e a senha tem pelo menos 6 caracteres.
    if (!Validations.validateEmail(email) || password.length < 6) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    next();
  }

  // Middleware para validar um token de autenticação.
  static validateToken(req: Request, res: Response, next: NextFunction): Response | void {
    const { authorization } = req.headers;
    if (!authorization) return res.status(401).json({ message: 'Token not found' });

    const token = authorization.split(' ')[1];

    const role = JWT.verify(token);

    if (!role) return res.status(401).json({ message: 'Token must be a valid token' });

    if (typeof role !== 'boolean') (req as RequestWithRole).role = role;

    next();
  }

  // Método privado para validar se as equipes em uma partida são válidas.
  private static async validateTeams(homeTeamId: number, awayTeamId: number) {
    const model = new MatchModel();
    const homeTeam = await model.findById(Number(homeTeamId));
    const awayTeam = await model.findById(Number(awayTeamId));

    if (!homeTeam || !awayTeam) {
      return false;
    }
    return true;
  }

  // Middleware assíncrono para validar os parâmetros de uma nova partida.
  static async validateNewMatch(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    const { homeTeamId, awayTeamId, homeTeamGoals, awayTeamGoals } = req.body;

    // Verifica se todos os parâmetros necessários estão presentes.
    if (!homeTeamId || !awayTeamId || homeTeamGoals === null || awayTeamGoals === null) {
      return res.status(422).json({ message: 'Missing parameters' });
    }

    // Verifica se as equipes são diferentes.
    if (awayTeamId === homeTeamId) {
      return res.status(422)
        .json({ message: 'It is not possible to create a match with two equal teams' });
    }

    // Verifica se as equipes são válidas.
    const hasValidTeams = await Validations.validateTeams(Number(homeTeamId), Number(awayTeamId));

    if (!hasValidTeams) {
      return res.status(404).json({ message: 'There is no team with such id!' });
    }

    next();
  }
}
