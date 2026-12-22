// Eroare cu cod HTTP: o aruncam din rute si o prinde `errorHandler`.
// Exemplu: throw new HttpError(404, 'Evenimentul nu exista');
// Pentru validare: throw new HttpError(400, 'Date invalide', { title: 'Titlul este obligatoriu' });
export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    if (details) this.details = details;
  }
}
