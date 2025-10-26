import { Router } from 'express';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { verifyToken } from '../middleware/verifyToken';
import { createAlert, listAlerts, markAlertRead } from '../controllers/alerts.controller';

const router = Router();

router.use(verifyToken);

router.get('/', authorizeRoles('ADMIN', 'FACULTY', 'SUPERADMIN'), listAlerts);
router.post('/', authorizeRoles('ADMIN', 'FACULTY'), createAlert);
router.patch('/:id/read', authorizeRoles('ADMIN', 'FACULTY'), markAlertRead);

export default router;
