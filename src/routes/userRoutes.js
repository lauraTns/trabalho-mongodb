import { Router } from 'express';
import { createUser, listUsers, deleteUser } from '../controllers/userController.js';

const router = Router();

router.post('/', createUser);
router.get('/', listUsers);
router.delete('/:id', deleteUser);

export default router;