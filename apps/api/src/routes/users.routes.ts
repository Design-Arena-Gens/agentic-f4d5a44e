import { Router } from 'express';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { verifyToken } from '../middleware/verifyToken';
import { deleteUser, getUser, getUsers, updateUser } from '../controllers/users.controller';

const router = Router();

router.use(verifyToken);
router.use(authorizeRoles('ADMIN', 'SUPERADMIN'));

router.get('/', getUsers);
router.get('/:id', getUser);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
