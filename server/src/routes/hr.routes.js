import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { listCandidates, getCandidate } from '../controllers/hr.controller.js';

const router = Router();
router.use(auth, requireRole('hr'));
router.get('/candidates', listCandidates);
router.get('/candidates/:id', getCandidate);

export default router;
