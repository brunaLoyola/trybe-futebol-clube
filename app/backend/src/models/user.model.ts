import IUser, { IUserModel } from '../Interfaces/user';
import SequelizeUser from '../database/models/SequelizeUser';

export default class UserModel implements IUserModel {
  // Define a propriedade privada 'model' como uma instância do modelo SequelizeUser
  private model = SequelizeUser;

  // Implementa o método findbyEmail definido na interface IUserModel
  async findbyEmail(email: string): Promise<IUser | null> {
    const user = await this.model.findOne({ where: { email } });

    if (!user) return null;
    return user.dataValues;
  }
}
