import TeamModel from '../models/team.model';
import ITeam, { ITeamModel } from '../Interfaces/team';
import { ServiceResponse } from '../Interfaces/serviceResponse';

export default class TeamService {
  constructor(
    private teamModel: ITeamModel = new TeamModel(),
  ) { }

  // Método para buscar todas as equipes.
  public async getAll(): Promise<ServiceResponse<ITeam[]>> {
    // Chama o modelo para obter todas as equipes do banco de dados.
    const teams = await this.teamModel.findAll();
    return { status: 'SUCCESSFUL', data: teams };
  }

  // Método para buscar uma equipe pelo seu ID.
  public async getById(id: number): Promise<ServiceResponse<ITeam>> {
    const team = await this.teamModel.findById(id); // Chama o modelo para obter uma equipe pelo seu ID.

    // Verifica se a equipe não foi encontrada.
    if (!team) {
      // Retorna uma resposta de erro "NOT_FOUND".
      return { status: 'NOT_FOUND', data: { message: `team ${id} not found` } };
    }

    // Retorna uma resposta de sucesso com os dados da equipe encontrada.
    return { status: 'SUCCESSFUL', data: team };
  }
}
