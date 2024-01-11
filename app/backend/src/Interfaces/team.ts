import { Identifiable } from '.';
import { ICRUDModelReader } from './ICRUDModel';

// Define a interface ITeam que representa a estrutura de um objeto de equipe.
export default interface ITeam extends Identifiable {
  teamName: string; // Campo para o nome da equipe.
}

// Define um tipo que representa um modelo de dados para operações de leitura (Read) em equipes.
export type ITeamModel = ICRUDModelReader<ITeam>;
