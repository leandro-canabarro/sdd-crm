import type { ErrorRequestHandler, RequestHandler } from 'express';
import { AppError } from './errors.js';

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Recurso não encontrado.' } });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof AppError) {
    res.status(error.status).json({ error: { code: error.code, message: error.message } });
    return;
  }
  const malformedJson = error instanceof SyntaxError && 'body' in error;
  if (malformedJson) {
    res.status(400).json({ error: { code: 'INVALID_INPUT', message: 'O corpo da requisição não é um JSON válido.' } });
    return;
  }
  console.error('Erro inesperado:', error);
  res.status(500).json({ error: { code: 'INTERNAL', message: 'Falha inesperada. Tente novamente e consulte o log da API.' } });
};
