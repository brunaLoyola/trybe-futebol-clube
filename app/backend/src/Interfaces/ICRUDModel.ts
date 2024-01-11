import { ID } from '.';

// Interface que define a operação de criação (Create) em um modelo de dados genérico T.
export interface ICRUDModelCreator<T> {
  create(data: Partial<T>): Promise<T>; // Método para criar uma nova entidade com dados parciais e retornar a entidade criada.
}

// Interface que define a operação de leitura (Read) em um modelo de dados genérico T.
export interface ICRUDModelReader<T> {
  findAll(): Promise<T[]>; // Método para encontrar todas as entidades do modelo e retorná-las como uma lista.
  findById(id: ID): Promise<T | null>; // Método para encontrar uma entidade pelo ID e retorná-la (ou nulo se não encontrada).
}

// Interface que define a operação de atualização (Update) em um modelo de dados genérico T.
export interface ICRUDModelUpdater<T> {
  update(id: ID, data: Partial<T>): Promise<T | null>; // Método para atualizar uma entidade pelo ID com dados parciais e retornar a entidade atualizada (ou nulo se não encontrada).
}

// Interface que define a operação de exclusão (Delete) em um modelo de dados genérico T.
export interface ICRUDModelDeleter {
  delete(id: ID): Promise<number>; // Método para excluir uma entidade pelo ID e retornar o número de registros afetados (geralmente 1 ou 0).
}

// Interface que combina todas as operações CRUD em um único modelo de dados genérico T.
export interface ICRUDModel<T>
  extends ICRUDModelCreator<T>,
  ICRUDModelReader<T>,
  ICRUDModelUpdater<T>,
  ICRUDModelDeleter { }

// Interface que combina apenas as operações CRUDU (Create, Read, Update) em um único modelo de dados genérico T.
export interface ICRUModel<T>
  extends ICRUDModelCreator<T>, ICRUDModelReader<T>, ICRUDModelUpdater<T> { }
