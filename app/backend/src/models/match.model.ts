import Sequelize = require('sequelize');
import SequelizeTeam from '../database/models/SequelizeTeams';
import IMatch, { IMatchModel, MatchDataUpdate, MatchToPost } from '../Interfaces/match';
import SequelizeMatch from '../database/models/SequelizeMatch';

export default class MatchModel implements IMatchModel {
  private model = SequelizeMatch;

  // Retorna todas as partidas com opção de filtro por progresso.
  async findAll(inProgress: string): Promise<IMatch[]> {
    const queryOptions = {
      include: [
        {
          model: SequelizeTeam,
          as: 'homeTeam',
          attributes: ['teamName'],
        },
        {
          model: SequelizeTeam,
          as: 'awayTeam',
          attributes: ['teamName'] },
      ],
      where: {},
    };

    if (inProgress === 'true') queryOptions.where = { inProgress: true };
    if (inProgress === 'false') queryOptions.where = { inProgress: false };

    const dbData = await this.model.findAll(queryOptions);
    return dbData;
  }

  // Retorna partidas com base no ID de uma equipe e na opção de ser mandante ou visitante.
  async findByIdForLb(teamId: number, homeOrAway: string | null): Promise<IMatch[]> {
    if (homeOrAway) {
      const parameter = homeOrAway === 'home' ? 'homeTeamId' : 'awayTeamId';
      const dbData = await this.model.findAll({
        where: { [parameter]: teamId, inProgress: false },
      });
      return dbData;
    }

    const dbData = await this.model.findAll({
      where: {
        [Sequelize.Op.or]: [
          { awayTeamId: teamId },
          { homeTeamId: teamId },
        ],
        inProgress: false,
      },
    });
    return dbData;
  }

  // Busca uma partida pelo ID.
  async findById(id: number): Promise<IMatch | null> {
    const match = await this.model.findByPk(id);
    return match;
  }

  // Finaliza uma partida com base no ID.
  async finishMatch(id: number): Promise<void> {
    await this.model.update({ inProgress: false }, { where: { id } });
  }

  // Atualiza os dados de uma partida com base no ID.
  async update(matchData: MatchDataUpdate): Promise<void> {
    const { id, homeTeamGoals, awayTeamGoals } = matchData;
    await this.model.update({ homeTeamGoals, awayTeamGoals }, { where: { id } });
  }

  // Cria uma nova partida.
  async post(newMatchData: MatchToPost): Promise<IMatch> {
    const postedMatch = await this.model.create(newMatchData);
    return postedMatch;
  }
}
