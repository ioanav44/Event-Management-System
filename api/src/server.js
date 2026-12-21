// Punctul de pornire: porneste serverul HTTP pe portul din .env.
// `app` este separat de `server` ca sa putem testa aplicatia fara sa pornim serverul.
import app from './app.js';
import { config } from './config/env.js';

app.listen(config.port, () => {
  console.log(`API pornit pe http://localhost:${config.port} (${config.nodeEnv})`);
});
