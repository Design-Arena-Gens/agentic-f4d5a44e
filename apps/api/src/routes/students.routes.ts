import { Router } from 'express';
import { authorizeRoles } from '../middleware/authorizeRoles';
import { verifyToken } from '../middleware/verifyToken';
import {
  createStudentNote,
  getStudent,
  getStudentMetrics,
  importStudents,
  listStudentNotes,
  listStudents
} from '../controllers/students.controller';

const router = Router();

router.use(verifyToken);

router.get('/', authorizeRoles('ADMIN', 'FACULTY', 'SUPERADMIN'), listStudents);
router.get('/:id', authorizeRoles('ADMIN', 'FACULTY', 'GUARDIAN', 'SUPERADMIN'), getStudent);
router.post('/import', authorizeRoles('ADMIN'), importStudents);
router.get('/:id/metrics', authorizeRoles('ADMIN', 'FACULTY', 'SUPERADMIN', 'STUDENT'), getStudentMetrics);
router.post('/:id/notes', authorizeRoles('ADMIN', 'FACULTY'), createStudentNote);
router.get('/:id/notes', authorizeRoles('ADMIN', 'FACULTY', 'GUARDIAN', 'SUPERADMIN'), listStudentNotes);

export default router;
