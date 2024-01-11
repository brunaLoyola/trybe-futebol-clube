import { Identifiable } from '.';

// Define um tipo que representa os gols de uma equipe em uma partida.
type TeamGoals = {
  homeTeamGoals: number;
  awayTeamGoals: number;
};

// Define um tipo que representa os IDs de duas equipes em uma partida.
type TeamIds = {
  homeTeamId: number;
  awayTeamId: number;
};

// Define uma interface para atualizar dados de partida, estendendo Identifiable e TeamGoals.
export interface MatchDataUpdate extends Identifiable, TeamGoals {}

// Define uma interface para criar uma nova partida, estendendo TeamIds, TeamGoals e adicionando o status inProgress.
export interface MatchToPost extends TeamIds, TeamGoals {
  inProgress: boolean;
}

// Define uma interface principal para representar uma partida, estendendo Identifiable e MatchToPost.
export default interface IMatch extends Identifiable, MatchToPost {}

// Define uma interface que estende IMatch e adiciona informações sobre os nomes das equipes.
export interface IMatchWithTeamNames extends IMatch {
  homeTeam: { teamName: string | undefined };
  awayTeam: { teamName: string | undefined };
}

// Define uma interface para o modelo de dados de partida (CRUD operations).
export interface IMatchModel {
  findAll(inProgress: string): Promise<IMatch[]>;
  findById(id: number): Promise<IMatch | null>;
  finishMatch(id: number): Promise<void>;
  update(matchData: MatchDataUpdate): Promise<void>;
  post(newMatchData: MatchToPost): Promise<IMatch>;
  findByIdForLb(teamId: number, homeOrAway: string | null): Promise<IMatch[]>;
}
