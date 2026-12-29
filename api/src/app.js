// Construieste aplicatia Express: middleware-uri, rute si tratarea erorilor.
// Ordinea conteaza: o cerere trece prin middleware-uri de sus in jos.
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { config, isProduction } from './config/env.js';
import { createHealthRouter } from './routes/health.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// 1. Securitate: helmet adauga headere HTTP de protectie
app.use(helmet());

// 2. CORS: doar frontend-ul nostru are voie sa apeleze API-ul din browser
app.use(cors({ origin: config.clientUrl }));

// 3. Logging: fiecare cerere apare in consola (metoda, ruta, status, durata)
app.use(morgan(isProduction ? 'combined' : 'dev'));

// 4. Body JSON: transforma corpul cererii in obiectul `req.body`
app.use(express.json({ limit: '1mb' }));

// 5. Rutele aplicatiei
app.use('/api/health', createHealthRouter());

// 6. Daca nicio ruta nu a raspuns -> 404
app.use(notFound);

// 7. Tratarea centralizata a erorilor (mereu ultimul)
app.use(errorHandler);

export default app;
