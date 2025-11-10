import { Router } from 'express';
import { auth, requireRole } from '../middleware/auth.js';
import { getMyProfile, upsertMyProfile } from '../controllers/candidate.controller.js';

const router = Router();
router.use(auth, requireRole('candidate'));
router.get('/me', getMyProfile);
router.put('/me', upsertMyProfile);

export default router;
