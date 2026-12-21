import { Router } from 'express';

const router = Router();

// GET /api/health -> verifica rapid ca API-ul functioneaza
router.get('/', (req, res) => {
  res.status(200).json({
    status: 'ok',
    time: new Date().toISOString(),
  });
});

export default router;
