import { ServiceResponse } from '../Interfaces/serviceResponse';
import IMatch, { IMatchModel } from '../Interfaces/match';
import { ITeamModel } from '../Interfaces/team';
import MatchModel from '../models/match.model';
import TeamModel from '../models/team.model';

// Define os tipos para a estrutura do leaderboard
type SimpleLeaderboard = {
  totalPoints: number,
  totalGames: number,
  totalVictories: number,
  totalDraws: number,
  totalLosses: number,
  goalsFavor: number,
  goalsOwn: number,
};

interface Leaderboard extends SimpleLeaderboard {
  name?: string,
  goalsBalance: number,
  efficiency: number,
}

type Result = 'totalVictories' | 'totalLosses' | 'totalDraws';

// Define a classe LbService
export default class LbService {
  constructor(
    private teamModel: ITeamModel = new TeamModel(),
    private matchModel: IMatchModel = new MatchModel(),
  ) { }

  // Função auxiliar para criar um objeto de informações iniciais da equipe
  private static createTeamInfoObj(): SimpleLeaderboard {
    return {
      totalPoints: 0,
      totalGames: 0,
      totalVictories: 0,
      totalDraws: 0,
      totalLosses: 0,
      goalsFavor: 0,
      goalsOwn: 0,
    };
  }

  // Função auxiliar para editar as informações da equipe com base em uma partida
  private static editTeamInfo(teamId: number, match: IMatch): SimpleLeaderboard {
    const teamInfo = LbService.createTeamInfoObj();
    let points: number;
    let result: Result;
    if (teamId === match.homeTeamId) {
      [points, result] = LbService.calculatePoints(match.homeTeamGoals, match.awayTeamGoals);
      teamInfo.goalsFavor = match.homeTeamGoals;
      teamInfo.goalsOwn = match.awayTeamGoals;
    } else {
      [points, result] = LbService.calculatePoints(match.awayTeamGoals, match.homeTeamGoals);
      teamInfo.goalsOwn = match.homeTeamGoals;
      teamInfo.goalsFavor = match.awayTeamGoals;
    }
    teamInfo.totalPoints += points;
    teamInfo[result] += 1;
    teamInfo.totalGames += 1;
    return teamInfo;
  }

  // Função auxiliar para calcular a eficiência da equipe
  private static calcEffi(totalPoints: number, totalGames: number): number {
    return Number(((totalPoints / (totalGames * 3)) * 100).toFixed(2));
  }

  // Função auxiliar para calcular os pontos com base nos gols marcados e sofridos
  private static calculatePoints(mainGoals: number, opponentGoals: number): [number, Result] {
    const goalsDifference = mainGoals - opponentGoals;
    if (goalsDifference > 0) return [3, 'totalVictories'];
    if (goalsDifference < 0) return [0, 'totalLosses'];
    return [1, 'totalDraws'];
  }

  // Função auxiliar para reduzir as informações da equipe
  private static reduceTeamInfo(allTeamInfo: SimpleLeaderboard[]): Leaderboard {
    const reduce = allTeamInfo.reduce((acc, teamInfo) => {
      acc.totalPoints += teamInfo.totalPoints;
      acc.totalGames += teamInfo.totalGames;
      acc.totalVictories += teamInfo.totalVictories;
      acc.totalDraws += teamInfo.totalDraws;
      acc.totalLosses += teamInfo.totalLosses;
      acc.goalsFavor += teamInfo.goalsFavor;
      acc.goalsOwn += teamInfo.goalsOwn;
      return acc;
    }, LbService.createTeamInfoObj());

    return {
      ...reduce,
      goalsBalance: reduce.goalsFavor - reduce.goalsOwn,
      efficiency: LbService.calcEffi(reduce.totalPoints, reduce.totalGames),
    };
  }

  // Função auxiliar para classificar o leaderboard
  private static sortLb(lb: Leaderboard[]): Leaderboard[] {
    return lb.sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;

      if (b.totalVictories !== a.totalVictories) return b.totalVictories - a.totalVictories;

      if (b.goalsBalance !== a.goalsBalance) return b.goalsBalance - a.goalsBalance;

      return b.goalsFavor - a.goalsFavor;
    });
  }

  // Método público para obter todos os dados do leaderboard
  public async getAll(homeOrAway: string | null): Promise<ServiceResponse<Leaderboard[]>> {
    const teams = await this.teamModel.findAll();

    const promises = teams.map(async (team) => {
      const matches = await this.matchModel.findByIdForLb(team.id, homeOrAway);
      const teamInfoForAllMatches: SimpleLeaderboard[] = [];

      matches.forEach((match) => {
        const teamInfoForMatch = LbService.editTeamInfo(team.id, match);
        teamInfoForAllMatches.push(teamInfoForMatch);
      });

      const finalTeamInfo = LbService.reduceTeamInfo(teamInfoForAllMatches);
      finalTeamInfo.name = team.teamName;
      return finalTeamInfo;
    });

    const teamsLb = await Promise.all(promises);
    const sortedTeamsLb = LbService.sortLb(teamsLb);
    return { status: 'SUCCESSFUL', data: sortedTeamsLb };
  }
}
