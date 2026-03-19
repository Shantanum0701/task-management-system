import { Router } from 'express';
import { createTask, getTasks, updateTask, deleteTask, toggleTaskStatus } from '../controllers/tasks';
import { authenticateToken } from '../middlewares/auth';

const router = Router();

router.use(authenticateToken);

router.post('/', createTask);
router.get('/', getTasks);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);
router.patch('/:id/toggle', toggleTaskStatus);

export default router;
