import { Router } from 'express';
import { searchWithAI } from '../controllers/aiController';

const router = Router();

router.post('/search', searchWithAI);

export default router;
