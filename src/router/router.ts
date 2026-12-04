import { Router, type Request, type Response } from 'express';
import v1Router from './v1Router.js';

const router = Router();

router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

router.use('/v1', v1Router);

export default router;
