import { Request, Response } from 'express';
import MatchService from '../services/match.service';
import mapStatusHTTP from '../utils/mapStatusHTTP';

export default class MatchController {
  // Instância de MatchService para realizar a lógica de negócios
  private matchService: MatchService;

  // Construtor para inicializar o MatchController com uma instância de MatchService
  constructor() {
    this.matchService = new MatchService();
  }

  public async getAll(req: Request, res: Response) {
    const { inProgress } = req.query;

    // Chamar o MatchService para obter todas as partidas com o status em andamento especificado
    const { status, data } = await this.matchService.getAll(inProgress as string);
    return res.status(mapStatusHTTP(status)).json(data);
  }

  public async finishMatch(req: Request, res: Response) {
    // Extrair o ID da partida dos parâmetros da requisição
    const { id } = req.params;

    // Chamar o MatchService para finalizar a partida com o ID especificado
    const { status, data } = await this.matchService.finishMatch(Number(id));
    return res.status(mapStatusHTTP(status)).json(data);
  }

  public async update(req: Request, res: Response) {
    // Extrair o ID da partida dos parâmetros
    const { id } = req.params;

    // Extrair os gols da equipe da casa e da equipe visitante do corpo da requisição
    const { homeTeamGoals, awayTeamGoals } = req.body;

    // Criar objeto de dados da partida para atualização
    const matchData = {
      id: Number(id),
      homeTeamGoals: Number(homeTeamGoals),
      awayTeamGoals: Number(awayTeamGoals),
    };

    const { status, data } = await this.matchService.update(matchData);
    return res.status(mapStatusHTTP(status)).json(data);
  }

  public async post(req: Request, res: Response) {
    // Criar objeto de dados para a nova partida com status em andamento
    const newMatchData = {
      ...req.body,
      inProgress: true,
    };

    // Chamar o MatchService para criar a nova partida
    const { status, data } = await this.matchService.post(newMatchData);
    return res.status(mapStatusHTTP(status)).json(data);
  }
}
