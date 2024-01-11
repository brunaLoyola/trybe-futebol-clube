import { Request, Response } from 'express';
import mapStatusHTTP from '../utils/mapStatusHTTP';
import LbService from '../services/leader.service';

export default class LbController {
  // Instância do serviço responsável por operações relacionadas à classificação.
  constructor(
    private lbService = new LbService(),
  ) {}

  // Método assíncrono para obter a classificação (leaderboard) com base no caminho da requisição.
  public async getLb(req: Request, res: Response) {
    // Verifica se o caminho da requisição indica classificação por time da casa (home) ou time visitante (away).
    if (req.path === '/home' || req.path === '/away') {
      const homeOrAway = req.path === '/home' ? 'home' : 'away';
      const { status, data } = await this.lbService.getAll(homeOrAway);
      return res.status(mapStatusHTTP(status)).json(data);
    }

    // Caso o caminho da requisição não indique um filtro específico, obtém a classificação geral.
    const { status, data } = await this.lbService.getAll(null);
    return res.status(mapStatusHTTP(status)).json(data);
  }
}
