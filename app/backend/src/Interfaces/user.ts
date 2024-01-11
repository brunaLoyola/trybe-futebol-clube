import { Identifiable } from '.';

// Define a interface ILogin que representa os dados necessários para login
export interface ILogin {
  email: string;
  password: string;
}

// Define a interface IUser que estende as interfaces Identifiable e ILogin
export default interface IUser extends Identifiable, ILogin {
  role: string;
  username: string;
}

// Define a interface IUserModel que possui um método para buscar um usuário por e-mail
export interface IUserModel {
  findbyEmail(email: IUser['email']): Promise<IUser | null>;
}

// Define a interface IToken que representa um objeto contendo um token
export interface IToken {
  token: string;
}
