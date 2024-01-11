import { Request, Response } from 'express';
import TeamService from '../services/team.service';
import mapStatusHTTP from '../utils/mapStatusHTTP';

// Controlador para manipular operações relacionadas a equipes
export default class TeamController {
  // Instância de TeamService para realizar a lógica de negócios
  private teamService: TeamService;

  // Construtor para inicializar o TeamController com uma instância de TeamService
  constructor() {
    this.teamService = new TeamService();
  }

  public async getAll(_req: Request, res: Response) {
    // Chamar o TeamService para obter todas as equipes
    const { status, data } = await this.teamService.getAll();
    return res.status(mapStatusHTTP(status)).json(data);
  }

  public async getById(req: Request, res: Response) {
    // Extrair o ID da equipe dos parâmetros da requisição
    const { id } = req.params;

    // Chamar o TeamService para obter a equipe com o ID especificado
    const { status, data } = await this.teamService.getById(Number(id));
    return res.status(mapStatusHTTP(status)).json(data);
  }
}
