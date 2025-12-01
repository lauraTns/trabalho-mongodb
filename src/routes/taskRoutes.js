import { Router } from 'express';
import {
  createTask,
  listTasks,
  markDone,
  deleteTask,
  topTags
} from '../controllers/taskController.js';

const router = Router();

router.post('/', createTask);
router.get('/', listTasks);
router.patch('/:id/done', markDone);
router.delete('/:id', deleteTask);
router.get('/analytics/top-tags', topTags);

export default router;