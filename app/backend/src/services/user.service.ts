import * as bcrypt from 'bcryptjs';
import { ILogin, IToken, IUserModel } from '../Interfaces/user';
import UserModel from '../models/user.model';
import { ServiceMessage, ServiceResponse } from '../Interfaces/serviceResponse';
import JWT from '../utils/JWT';

export default class UserService {
  constructor(
    private userModel: IUserModel = new UserModel(),
  ) {}

  // Método para autenticar um usuário
  public async login(data: ILogin): Promise<ServiceResponse<IToken | ServiceMessage>> {
    // Busca um usuário pelo e-mail fornecido
    const user = await this.userModel.findbyEmail(data.email);

    if (!user || !bcrypt.compareSync(data.password, user.password)) {
      return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
    }

    // Gera um token JWT contendo o papel (role) do usuário
    const token = JWT.sign({ role: user.role });
    return { status: 'SUCCESSFUL', data: { token } };
  }
}
