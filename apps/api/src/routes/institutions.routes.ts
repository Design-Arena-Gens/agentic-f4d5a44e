import { Router } from 'express';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { verifyToken } from '../middleware/verifyToken';
import { createInstitution, deleteInstitution, listInstitutions, updateInstitution } from '../controllers/institutions.controller';

const router = Router();

router.use(verifyToken);
router.use(authorizeRoles('SUPERADMIN'));

router.get('/', listInstitutions);
router.post('/', createInstitution);
router.patch('/:id', updateInstitution);
router.delete('/:id', deleteInstitution);

export default router;
