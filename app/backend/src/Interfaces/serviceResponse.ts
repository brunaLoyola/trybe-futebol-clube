export type ServiceMessage = { message: string };

// Define um conjunto de tipos literais que representam possíveis tipos de erros em respostas de serviços.
type ServiceResponseErrorType = 'UNAUTHORIZED' | 'NOT_FOUND' | 'CONFLICT' | 'BAD_REQUEST';

// Define um tipo que representa um erro em uma resposta de serviço, incluindo um status e uma mensagem.
export type ServiceResponseError = {
  status: ServiceResponseErrorType;
  data: ServiceMessage;
};

// Define um tipo que representa uma resposta de sucesso em uma resposta de serviço, incluindo um status e dados genéricos.
export type ServiceResponseSuccess<T> = {
  status: 'SUCCESSFUL' | 'CREATED';
  data: T;
};

// Define um tipo que representa uma resposta de serviço, que pode ser um erro ou sucesso, usando generics para dados genéricos.
export type ServiceResponse<T = ServiceMessage> = ServiceResponseError | ServiceResponseSuccess<T>;
