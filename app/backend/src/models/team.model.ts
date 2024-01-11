import SequelizeTeam from '../database/models/SequelizeTeams';
import ITeam, { ITeamModel } from '../Interfaces/team';

export default class TeamModel implements ITeamModel {
  private model = SequelizeTeam; // Armazena o modelo SequelizeTeam em uma propriedade privada.

  // Método para encontrar uma equipe pelo seu ID.
  async findById(id: ITeam['id']): Promise<ITeam | null> {
    const dbData = await this.model.findByPk(id); // Procura a equipe no banco de dados com base no ID.
    if (dbData == null) return null; // Se não encontrou a equipe, retorna null.

    const { teamName }: ITeam = dbData; // Extrai o nome da equipe da resposta do banco de dados.
    return { id, teamName }; // Retorna um objeto de equipe com o ID e o nome.
  }

  // Método para encontrar todas as equipes.
  async findAll(): Promise<ITeam[]> {
    const dbData = await this.model.findAll(); // Obtém todas as equipes do banco de dados.
    return dbData.map(({ id, teamName }) => (
      { id, teamName }
    ));
  }
}
