import MatchModel from '../models/match.model';
import IMatch, { IMatchModel, MatchDataUpdate, MatchToPost } from '../Interfaces/match';
import { ServiceResponse } from '../Interfaces/serviceResponse';

// Serviço responsável por interagir com o modelo de dados de partidas.
export default class MatchService {
  constructor(
    private matchModel: IMatchModel = new MatchModel(),
  ) { }

  // Método para obter todas as partidas com a opção de filtrar por estado de andamento.
  public async getAll(inProgress: string): Promise<ServiceResponse<IMatch[]>> {
    const matches = await this.matchModel.findAll(inProgress);

    return { status: 'SUCCESSFUL', data: matches };
  }

  // Método para encerrar uma partida com base no ID.
  public async finishMatch(id: number): Promise<ServiceResponse> {
    await this.matchModel.finishMatch(id);

    return { status: 'SUCCESSFUL', data: { message: 'Finished' } };
  }

  // Método para atualizar os detalhes de uma partida com base nos dados fornecidos.
  public async update(matchData: MatchDataUpdate): Promise<ServiceResponse> {
    await this.matchModel.update(matchData);

    return { status: 'SUCCESSFUL', data: { message: 'Match updated' } };
  }

  // Método para criar uma nova partida com os dados fornecidos.
  public async post(newMatchData: MatchToPost): Promise<ServiceResponse<IMatch>> {
    const postedMatch = await this.matchModel.post(newMatchData);
    return { status: 'CREATED', data: postedMatch };
  }
}
