// Ruleaza cand nicio ruta nu a raspuns la cerere: raspunde cu 404 Not Found.
export function notFound(req, res) {
  res.status(404).json({
    error: `Ruta ${req.method} ${req.originalUrl} nu exista`,
  });
}
