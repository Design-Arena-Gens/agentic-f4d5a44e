import { Router } from 'express';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { verifyToken } from '../middleware/verifyToken';
import { forwardExplain, forwardPredict, forwardRetrain } from '../controllers/ai.controller';

const router = Router();

router.use(verifyToken);
router.post('/predict', authorizeRoles('ADMIN', 'FACULTY', 'SUPERADMIN', 'STUDENT'), forwardPredict);
router.post('/explain', authorizeRoles('ADMIN', 'FACULTY', 'SUPERADMIN'), forwardExplain);
router.post('/retrain', authorizeRoles('SUPERADMIN'), forwardRetrain);

export default router;
