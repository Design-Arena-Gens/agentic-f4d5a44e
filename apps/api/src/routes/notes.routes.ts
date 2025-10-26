import { Router } from 'express';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { verifyToken } from '../middleware/verifyToken';
import { createNote, getNotesByStudent } from '../controllers/notes.controller';

const router = Router();

router.use(verifyToken);

router.post('/', authorizeRoles('ADMIN', 'FACULTY'), createNote);
router.get('/student/:id', authorizeRoles('ADMIN', 'FACULTY', 'GUARDIAN', 'SUPERADMIN'), getNotesByStudent);

export default router;
