import { isProduction } from '../config/env.js';

// Middleware-ul de erori: Express il recunoaste dupa cei 4 parametri (err, req, res, next).
// Orice `throw` sau `next(err)` dintr-o ruta ajunge aici.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Daca eroarea are un cod HTTP (ex. 400, 404, 409) il folosim, altfel 500.
  const status = err.status || 500;

  if (status >= 500) {
    console.error('[EROARE]', err);
  }

  res.status(status).json({
    error: status >= 500 && isProduction ? 'Eroare interna a serverului' : err.message,
    // `details` contine erorile de validare pe campuri (folosit de la etapa 7)
    ...(err.details && { details: err.details }),
  });
}
