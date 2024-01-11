import { NextFunction, Request, Response } from 'express';

// Middleware para manipular a string de consulta 'inProgress'.
const queryString = (req: Request, _res: Response, next: NextFunction) => {
  const { inProgress } = req.query as { inProgress: string };
  const isValueValid = inProgress === 'true' || inProgress === 'false';

  // Atualiza 'inProgress' com base na condição, senão, define como uma string vazia.
  req.query.inProgress = isValueValid ? inProgress : '';

  next();
};

export default queryString;
