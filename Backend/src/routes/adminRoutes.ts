import { Router } from 'express';
import { triggerScrape } from '../controllers/adminController';

const router = Router();

router.post('/scrape', triggerScrape);

export default router;
