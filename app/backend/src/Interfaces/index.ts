import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';

// Define um tipo para uma nova entidade que exclui a propriedade 'id'.
export type NewEntity<T> = Omit<T, 'id'>;

// Define um tipo para identificadores, assumindo que o ID é do tipo number.
export type ID = number;

// Define uma interface para objetos identificáveis que possuem uma propriedade 'id'.
export type Identifiable = { id: ID };

// Define uma interface que estende a interface Request do Express e adiciona a propriedade 'role' com o tipo JwtPayload.
export interface RequestWithRole extends Request {
  role: JwtPayload;
}
